import { assert, layer } from "@effect/vitest";
import {
	AccessRule,
	Bundle,
	BundleFile,
	BundleFileSummary,
	IssuedSession,
	User,
} from "@opencap/api";
import { AuthSession } from "@opencap/auth";
import {
	accessLog,
	accessRules,
	bundles,
	concepts,
	Db,
	sessionBundles,
	users as usersTable,
} from "@opencap/db";
import { DbTest, LocalD1 } from "@opencap/db/testing";
import { BundleStore } from "@opencap/storage";
import { eq } from "drizzle-orm";
import * as ConfigProvider from "effect/ConfigProvider";
import * as Context from "effect/Context";
import * as Effect from "effect/Effect";
import * as Layer from "effect/Layer";
import * as Schema from "effect/Schema";
import * as McpClient from "effect/ai/McpClient";
import * as McpProtocol from "effect/ai/McpProtocol";
import * as HttpClient from "effect/http/HttpClient";
import * as HttpClientRequest from "effect/http/HttpClientRequest";
import * as HttpClientResponse from "effect/http/HttpClientResponse";
import * as HttpEffect from "effect/http/HttpEffect";
import draftRfpResponse from "../skills/draft-rfp-response/SKILL.md?raw";
import recommendBidStrategy from "../skills/recommend-bid-strategy/SKILL.md?raw";
import selectKnowledgeBundles from "../skills/select-knowledge-bundles/SKILL.md?raw";
import { makeFetch } from "../src/App.ts";
import { VIEW_URI } from "../src/mcp/ChooseKnowledge.ts";

const origin = "http://platform.test";
const adminEmail = "admin@opencap.local";
const adminPassword = "test admin password";

/**
 * An `HttpClient` that sends every request to the platform's Worker `fetch`
 * handler, on a fresh local D1. Like a Worker, it builds the router on the
 * first request.
 */
const PlatformClient = Layer.effect(
	HttpClient.HttpClient,
	Effect.gen(function* () {
		const d1 = yield* LocalD1;
		const { fetch } = yield* makeFetch(
			Effect.succeed(d1),
			Effect.succeed(BundleStore.layerMemory),
		).pipe(
			Effect.provideService(
				ConfigProvider.ConfigProvider,
				ConfigProvider.fromUnknown({ OPENCAP_ADMIN_PASSWORD: adminPassword }),
			),
		);
		const context = yield* Effect.context();
		const handler = HttpEffect.toWebHandler(fetch);
		return HttpClient.make((request, _url, signal) =>
			HttpClientRequest.toWeb(request, { signal }).pipe(
				Effect.flatMap((web) => Effect.promise(() => handler(web, context))),
				Effect.map((response) => HttpClientResponse.fromWeb(request, response)),
				Effect.orDie,
			),
		);
	}),
);

const TestLayer = PlatformClient.pipe(Layer.provideMerge(DbTest));

const request = (method: "GET" | "POST" | "PUT" | "PATCH" | "DELETE" | "OPTIONS", path: string) =>
	HttpClientRequest.make(method)(`${origin}${path}`);

/** Sends a request to the platform, with `token` as its bearer token when given. */
const send = Effect.fnUntraced(function* (
	req: HttpClientRequest.HttpClientRequest,
	token?: string,
) {
	const http = yield* HttpClient.HttpClient;
	return yield* http
		.execute(token === undefined ? req : HttpClientRequest.bearerToken(req, token))
		.pipe(Effect.orDie);
});

const status = (req: HttpClientRequest.HttpClientRequest, token?: string) =>
	Effect.map(send(req, token), (response) => response.status);

const decode =
	<S extends Schema.Constraint>(schema: S) =>
	(response: HttpClientResponse.HttpClientResponse) => {
		assert.strictEqual(response.status, 200);
		return HttpClientResponse.schemaBodyJson(schema)(response).pipe(Effect.orDie);
	};

const decodeIssued = decode(IssuedSession);

const login = Effect.fnUntraced(function* (email = adminEmail, password = adminPassword) {
	const response = yield* send(
		request("POST", "/api/auth/login").pipe(
			HttpClientRequest.bodyJsonUnsafe({ email, password }),
		),
	);
	return (yield* decodeIssued(response)).token;
});

/** The JSON body of `POST /api/admin/users`. */
type CreateUserBody = {
	readonly id?: string;
	readonly name: string;
	readonly role?: string;
	readonly teamId?: string;
	readonly email?: string;
	readonly password?: string;
};

const createUserRequest = (body: CreateUserBody) =>
	request("POST", "/api/admin/users").pipe(HttpClientRequest.bodyJsonUnsafe(body));

const decodeCreated = (response: HttpClientResponse.HttpClientResponse) => {
	assert.strictEqual(response.status, 201);
	return HttpClientResponse.schemaBodyJson(User)(response).pipe(Effect.orDie);
};

/** An MCP client for `/mcp` that sends `token` as its bearer token. */
const mcpClient = Effect.fnUntraced(function* (token: string | undefined) {
	const http = yield* HttpClient.HttpClient;
	const context = yield* Layer.build(
		McpClient.layerHttp({
			name: "platform-test",
			version: "0.0.0",
			protocol: McpProtocol.v2026_07_28,
			extensions: { skills: true },
			url: `${origin}/mcp`,
		}).pipe(
			Layer.provide(
				Layer.succeed(
					HttpClient.HttpClient,
					token === undefined
						? http
						: HttpClient.mapRequest(http, HttpClientRequest.bearerToken(token)),
				),
			),
		),
	);
	return Context.get(context, McpClient.McpClient);
});

const listTools = (token: string) =>
	Effect.flatMap(mcpClient(token), (client) => client.listTools());

/** A raw JSON-RPC POST to `/mcp`, to read the HTTP status and headers. */
const mcpPost = (token?: string) =>
	send(
		request("POST", "/mcp").pipe(
			HttpClientRequest.bodyJsonUnsafe({
				jsonrpc: "2.0",
				id: 1,
				method: "tools/list",
				params: {},
			}),
		),
		token,
	);

/** A one-line concept file with a sensitivity label. */
const labelled = (sensitivity: string, body: string) =>
	`---\ntitle: ${body}\nsensitivity: ${sensitivity}\n---\n\n${body}\n`;

/** Teams, personas and agent sessions, set up through the admin API. */
const seedExamples = Effect.fnUntraced(function* (adminToken: string) {
	const put = Effect.fnUntraced(function* (req: HttpClientRequest.HttpClientRequest) {
		assert.strictEqual(yield* status(req, adminToken), 200);
	});
	yield* put(
		request("PUT", "/api/admin/teams/ferrostahl").pipe(
			HttpClientRequest.bodyJsonUnsafe({ name: "Ferrostahl account team" }),
		),
	);
	yield* put(
		request("PUT", "/api/admin/teams/alutech").pipe(
			HttpClientRequest.bodyJsonUnsafe({ name: "AluTech account team" }),
		),
	);
	yield* put(
		request("PUT", "/api/admin/users/delphine-achterberg").pipe(
			HttpClientRequest.bodyJsonUnsafe({
				name: "Delphine Achterberg",
				role: "bid-manager",
				teamId: "ferrostahl",
			}),
		),
	);
	yield* put(
		request("PUT", "/api/admin/users/teodoro-landvik").pipe(
			HttpClientRequest.bodyJsonUnsafe({
				name: "Teodoro Landvik",
				role: "bid-manager",
				teamId: "alutech",
			}),
		),
	);
	const delphine = yield* send(
		request("POST", "/api/admin/users/delphine-achterberg/sessions").pipe(
			HttpClientRequest.bodyJsonUnsafe({}),
		),
		adminToken,
	).pipe(Effect.flatMap(decodeIssued));
	const teodoro = yield* send(
		request("POST", "/api/admin/users/teodoro-landvik/sessions").pipe(
			HttpClientRequest.bodyJsonUnsafe({ lifetimeHours: 2 }),
		),
		adminToken,
	).pipe(Effect.flatMap(decodeIssued));
	return { delphine, teodoro };
});

layer(TestLayer, { timeout: 60_000 })("Platform", (it) => {
	it.effect("MCP rejects requests without a valid agent session token", () =>
		Effect.gen(function* () {
			const missing = yield* mcpPost();
			assert.strictEqual(missing.status, 401);
			assert.strictEqual(missing.headers["www-authenticate"], 'Bearer realm="opencap"');

			const invalid = yield* mcpPost("ocp_not-a-real-session");
			assert.strictEqual(invalid.status, 401);
			assert.strictEqual(
				invalid.headers["www-authenticate"],
				'Bearer realm="opencap", error="invalid_token"',
			);

			const adminToken = yield* login();
			assert.strictEqual((yield* mcpPost(adminToken)).status, 401);

			yield* Effect.flip(mcpClient(undefined));
		}).pipe(Effect.scoped),
	);

	it.effect("MCP tools see the session of the token that called them", () =>
		Effect.gen(function* () {
			const sessions = yield* seedExamples(yield* login());

			for (const [issued, userId, teamId] of [
				[sessions.delphine, "delphine-achterberg", "ferrostahl"],
				[sessions.teodoro, "teodoro-landvik", "alutech"],
			] as const) {
				const client = yield* mcpClient(issued.token);
				const tools = yield* client.listTools();
				assert.deepStrictEqual(tools.map((tool) => tool.name).toSorted(), [
					"access_log",
					"choose_knowledge",
					"confirm_knowledge",
					"delete_bundle_file",
					"follow_links",
					"gather_evidence",
					"hello",
					"list_bundle_files",
					"list_bundles",
					"read_bundle_file",
					"read_concept",
					"read_draft",
					"read_proposal_skill",
					"report_step",
					"save_draft",
					"search_concepts",
					"session_activity",
					"whoami",
					"write_bundle_file",
				]);
				const whoami = tools.find((tool) => tool.name === "whoami");
				assert.isDefined(whoami);
				const result = yield* client.callTool({ tool: whoami, arguments: {} });
				const session = yield* Schema.decodeUnknownEffect(Schema.toCodecJson(AuthSession))(
					result.structuredContent,
				);
				assert.strictEqual(session.sessionId, issued.session.sessionId);
				assert.strictEqual(session.kind, "agent");
				assert.strictEqual(session.principal.userId, userId);
				assert.strictEqual(session.principal.teamId, teamId);
			}
		}).pipe(Effect.scoped),
	);

	it.effect("revoking an agent session locks its token out of MCP", () =>
		Effect.gen(function* () {
			const adminToken = yield* login();
			const sessions = yield* seedExamples(adminToken);
			yield* listTools(sessions.delphine.token);

			assert.strictEqual(
				yield* status(
					request("DELETE", `/api/admin/sessions/${sessions.delphine.session.sessionId}`),
					adminToken,
				),
				204,
			);
			assert.strictEqual((yield* mcpPost(sessions.delphine.token)).status, 401);
			yield* Effect.flip(listTools(sessions.delphine.token));
			yield* listTools(sessions.teodoro.token);
		}).pipe(Effect.scoped),
	);

	it.effect("serves the portable proposal skill files and their manifests over MCP", () =>
		Effect.gen(function* () {
			const adminToken = yield* login();
			const sessions = yield* seedExamples(adminToken);
			const sourceByName = new Map([
				["draft-rfp-response", draftRfpResponse],
				["recommend-bid-strategy", recommendBidStrategy],
				["select-knowledge-bundles", selectKnowledgeBundles],
			]);
			const client = yield* mcpClient(sessions.delphine.token);
			const skills = yield* client.listSkills();
			assert.sameMembers(
				skills.map((skill) => skill.frontmatter.name),
				Array.from(sourceByName.keys()),
			);

			for (const listed of skills) {
				const skill = yield* client.getSkill({ uri: listed.uri });
				assert.deepStrictEqual(skill, listed);
				assert.isArray(skill.resources);
				const result = yield* client.readSkillResource({ skill, uri: skill.uri });
				const source = sourceByName.get(skill.frontmatter.name);
				const content = result.contents[0];
				assert.strictEqual(content && "text" in content ? content.text : undefined, source);
			}
		}).pipe(Effect.scoped),
	);

	it.effect("links choose_knowledge to its inline MCP Apps view", () =>
		Effect.gen(function* () {
			const adminToken = yield* login();
			const sessions = yield* seedExamples(adminToken);
			const db = yield* Db;
			yield* db.insert(bundles).values([
				{ id: "portfolio/sap", group: "portfolio", title: "SAP", description: "SAP" },
				{
					id: "account/alutech",
					group: "account",
					title: "AluTech",
					description: "AluTech",
				},
			]);
			yield* db.insert(accessRules).values([
				{
					subjectKind: "everyone",
					bundlePattern: "portfolio/*",
					effect: "allow",
					reason: "Portfolios are open",
				},
				{
					subjectKind: "everyone",
					bundlePattern: "account/*",
					sensitivity: "public",
					effect: "allow",
					reason: "Public customer facts",
				},
			]);
			const client = yield* mcpClient(sessions.delphine.token);
			const tools = yield* client.listTools();
			const tool = tools.find((t) => t.name === "choose_knowledge");
			assert.isDefined(tool);
			assert.deepStrictEqual(tool["_meta"]?.["ui"], { resourceUri: VIEW_URI });

			const view = yield* client.readResource({ uri: VIEW_URI });
			const content = view.contents[0]!;
			assert.strictEqual(content.mimeType, "text/html;profile=mcp-app");
			const html = "text" in content ? content.text : "";
			assert.include(html, "ui/initialize");
			// Bundlers may rewrite non-ASCII in String.raw templates, so the page stays ASCII.
			assert.notMatch(html, /[^\t\n\r -~]/);

			const result = yield* client.callTool({
				tool,
				arguments: {
					task: "Angebot Ferrostahl",
					picks: [
						{ bundle: "portfolio/sap", reason: "RfP nennt S/4HANA" },
						{ bundle: "account/alutech", reason: "Wettbewerber" },
					],
				},
			});
			const data = yield* Schema.decodeUnknownEffect(
				Schema.Struct({
					bundles: Schema.Array(
						Schema.Struct({
							id: Schema.String,
							picked: Schema.Boolean,
							access: Schema.String,
						}),
					),
				}),
			)(result.structuredContent);
			const sap = data.bundles.find((b) => b.id === "portfolio/sap");
			const alutech = data.bundles.find((b) => b.id === "account/alutech");
			assert.isTrue(sap?.picked);
			assert.strictEqual(alutech?.access, "public");

			// Hosts that do not relay view tool calls: the view reads its session over HTTP.
			assert.deepStrictEqual(content["_meta"], { ui: { csp: { connectDomains: [origin] } } });
			const { view: direct } = yield* Schema.decodeUnknownEffect(
				Schema.Struct({
					view: Schema.Struct({ origin: Schema.String, token: Schema.String }),
				}),
			)(result.structuredContent);
			assert.strictEqual(direct.origin, origin);
			const activity = yield* send(request("GET", "/view/activity"), direct.token).pipe(
				Effect.flatMap(decode(Schema.Struct({ selection: Schema.Array(Schema.String) }))),
			);
			assert.deepStrictEqual(activity.selection.toSorted(), [
				"account/alutech",
				"portfolio/sap",
			]);
			assert.strictEqual(yield* status(request("GET", "/view/activity")), 401);
			// A view token is not a session token, and a session token is not a view token.
			assert.strictEqual(
				yield* status(request("GET", "/view/activity"), sessions.delphine.token),
				401,
			);
			assert.strictEqual(yield* status(request("POST", "/mcp"), direct.token), 401);
			assert.strictEqual(
				yield* status(request("GET", "/view/draft?name=bid-note"), direct.token),
				404,
			);
			yield* db.delete(bundles);
			yield* db.delete(accessRules);
		}).pipe(Effect.scoped),
	);

	it.effect(
		"the proposal workspace gathers evidence, keeps drafts and builds the source map",
		() =>
			Effect.gen(function* () {
				const sessions = yield* seedExamples(yield* login());
				const db = yield* Db;
				yield* db.insert(bundles).values([
					{ id: "portfolio/sap", group: "portfolio", title: "SAP", description: "SAP" },
					{
						id: "account/ferrostahl",
						group: "account",
						title: "Ferrostahl",
						description: "Ferrostahl",
					},
				]);
				yield* db.insert(concepts).values([
					{
						id: "portfolio/sap/cutover-factory",
						bundleId: "portfolio/sap",
						path: "cutover-factory.md",
						title: "Cutover factory",
						sensitivity: "public",
						frontmatter: { maturity: "proven", status: "active" },
						body: "Rehearsed weekend cutover with a tested fallback.",
					},
					{
						id: "account/ferrostahl/project-health",
						bundleId: "account/ferrostahl",
						path: "project-health.md",
						title: "Project health",
						sensitivity: "confidential",
						body: "The running cutover project is behind plan.",
					},
				]);
				yield* db.insert(accessRules).values([
					{
						subjectKind: "everyone",
						bundlePattern: "portfolio/*",
						effect: "allow",
						reason: "Portfolios are open",
					},
					{
						subjectKind: "team",
						subjectId: "ferrostahl",
						bundlePattern: "account/ferrostahl",
						effect: "allow",
						reason: "Own account",
					},
				]);

				const client = yield* mcpClient(sessions.delphine.token);
				const tools = yield* client.listTools();
				const call = (name: string, args: Schema.JsonObject) => {
					const tool = tools.find((t) => t.name === name);
					assert.isDefined(tool, name);
					return client.callTool({ tool, arguments: args });
				};

				const evidence = yield* call("gather_evidence", {
					topics: [{ id: "R3", query: "cutover" }],
				});
				const gathered = yield* Schema.decodeUnknownEffect(
					Schema.Struct({
						topics: Schema.Array(
							Schema.Struct({ id: Schema.String, hits: Schema.Array(Schema.Any) }),
						),
						concepts: Schema.Array(
							Schema.Struct({
								id: Schema.String,
								maturity: Schema.NullOr(Schema.String),
							}),
						),
					}),
				)(evidence.structuredContent);
				assert.strictEqual(gathered.topics[0]?.hits.length, 2);
				assert.sameMembers(
					gathered.concepts.map((c) => c.id),
					["portfolio/sap/cutover-factory", "account/ferrostahl/project-health"],
				);
				assert.strictEqual(
					gathered.concepts.find((c) => c.id === "portfolio/sap/cutover-factory")
						?.maturity,
					"proven",
				);

				yield* call("report_step", { id: "evidence", label: "Evidenz", status: "running" });
				yield* call("report_step", {
					id: "evidence",
					label: "Evidenz",
					status: "done",
					detail: "1 Anforderung",
				});

				const saved = yield* call("save_draft", {
					name: "bid-presentation",
					title: "Bid presentation",
					format: "html",
					audience: "customer",
					content: "<!doctype html><p>C01 C02 C03 C04</p>",
					claims: [
						{
							id: "C01",
							requirement: "R3",
							statement: "Rehearsed cutover",
							kind: "fact",
							concepts: ["portfolio/sap/cutover-factory"],
						},
						{
							id: "C02",
							requirement: "R3",
							statement: "Project status",
							kind: "fact",
							concepts: ["account/ferrostahl/project-health"],
						},
						{
							id: "C03",
							statement: "Unread source",
							kind: "fact",
							concepts: ["portfolio/sap/never-opened"],
						},
						{ id: "C04", statement: "No evidence yet", kind: "gap", concepts: [] },
					],
				});
				const check = yield* Schema.decodeUnknownEffect(
					Schema.Struct({
						sourceMap: Schema.NullOr(Schema.String),
						check: Schema.Struct({
							unverified: Schema.Array(Schema.String),
							confidentialInCustomerDraft: Schema.Array(Schema.String),
							gaps: Schema.Array(Schema.String),
						}),
					}),
				)(saved.structuredContent);
				assert.strictEqual(check.sourceMap, "source-map");
				assert.deepStrictEqual(check.check, {
					unverified: ["C03"],
					confidentialInCustomerDraft: ["C02"],
					gaps: ["C04"],
				});

				const map = yield* call("read_draft", { name: "source-map" });
				const mapText = yield* Schema.decodeUnknownEffect(
					Schema.Struct({ audience: Schema.String, content: Schema.String }),
				)(map.structuredContent);
				assert.strictEqual(mapText.audience, "internal");
				assert.include(mapText.content, "Generated by the platform");
				assert.include(mapText.content, "`portfolio/sap/never-opened` (NOT ACCESSED)");

				assert.isTrue(
					(yield* call("save_draft", {
						name: "source-map",
						title: "Mine",
						format: "markdown",
						audience: "internal",
						content: "x",
					})).isError,
				);

				const activity = yield* Schema.decodeUnknownEffect(
					Schema.Struct({
						steps: Schema.Array(
							Schema.Struct({ id: Schema.String, status: Schema.String }),
						),
						drafts: Schema.Array(Schema.Struct({ name: Schema.String })),
						opened: Schema.Array(Schema.Struct({ id: Schema.String })),
						totals: Schema.Struct({ opened: Schema.Finite, denied: Schema.Finite }),
					}),
				)((yield* call("session_activity", {})).structuredContent);
				assert.deepStrictEqual(activity.steps, [{ id: "evidence", status: "done" }]);
				assert.sameMembers(
					activity.drafts.map((d) => d.name),
					["bid-presentation", "source-map"],
				);
				assert.strictEqual(activity.totals.opened, 2);
				assert.strictEqual(activity.totals.denied, 0);

				// Another session sees none of it.
				const other = yield* mcpClient(sessions.teodoro.token);
				const otherTools = yield* other.listTools();
				const otherCall = (name: string, args: Schema.JsonObject) =>
					other.callTool({
						tool: otherTools.find((t) => t.name === name)!,
						arguments: args,
					});
				assert.isTrue(
					(yield* otherCall("read_draft", { name: "bid-presentation" })).isError,
				);
				const otherActivity = yield* Schema.decodeUnknownEffect(
					Schema.Struct({
						drafts: Schema.Array(Schema.Any),
						steps: Schema.Array(Schema.Any),
					}),
				)((yield* otherCall("session_activity", {})).structuredContent);
				assert.strictEqual(otherActivity.drafts.length, 0);
				assert.strictEqual(otherActivity.steps.length, 0);

				yield* db.delete(bundles);
				yield* db.delete(accessRules);
			}).pipe(Effect.scoped),
	);

	it.effect("admin sign-in accepts only the admin's password and ends on logout", () =>
		Effect.gen(function* () {
			assert.strictEqual(
				yield* status(
					request("POST", "/api/auth/login").pipe(
						HttpClientRequest.bodyJsonUnsafe({ email: adminEmail, password: "guess" }),
					),
				),
				401,
			);

			const token = yield* login();
			const me = yield* send(request("GET", "/api/auth/me"), token).pipe(
				Effect.flatMap(decode(AuthSession)),
			);
			assert.strictEqual(me.kind, "admin");
			assert.isTrue(me.principal.isAdmin);

			assert.strictEqual(yield* status(request("POST", "/api/auth/logout"), token), 204);
			assert.strictEqual(yield* status(request("GET", "/api/auth/me"), token), 401);
		}),
	);

	it.effect("demoting an admin ends their admin sessions for good", () =>
		Effect.gen(function* () {
			const token = yield* login();
			const putSecond = (isAdmin: boolean) =>
				status(
					request("PUT", "/api/admin/users/second-admin").pipe(
						HttpClientRequest.bodyJsonUnsafe({
							name: "Second admin",
							email: "second@opencap.local",
							isAdmin,
							password: "second password",
						}),
					),
					token,
				);
			assert.strictEqual(yield* putSecond(true), 200);
			const second = yield* login("second@opencap.local", "second password");
			assert.strictEqual(yield* status(request("GET", "/api/auth/me"), second), 200);

			assert.strictEqual(yield* putSecond(false), 200);
			assert.strictEqual(yield* status(request("GET", "/api/auth/me"), second), 401);
			assert.strictEqual(
				yield* status(
					request("PUT", "/api/admin/users/second-admin").pipe(
						HttpClientRequest.bodyJsonUnsafe({ name: "Second admin", isAdmin: true }),
					),
					token,
				),
				200,
			);
			// Promoting them again does not bring the old session back.
			assert.strictEqual(yield* status(request("GET", "/api/auth/me"), second), 401);
		}),
	);

	it.effect("the admin API refuses missing and agent tokens", () =>
		Effect.gen(function* () {
			const adminToken = yield* login();
			const sessions = yield* seedExamples(adminToken);
			const teams = request("GET", "/api/admin/teams");
			assert.strictEqual(yield* status(teams), 401);
			assert.strictEqual(yield* status(teams, sessions.delphine.token), 401);
			assert.strictEqual(yield* status(teams, adminToken), 200);
		}),
	);

	it.effect("admins manage teams, users and bundle ownership", () =>
		Effect.gen(function* () {
			const db = yield* Db;
			const token = yield* login();
			yield* seedExamples(token);

			const usersResponse = yield* send(request("GET", "/api/admin/users"), token);
			assert.notInclude(yield* Effect.orDie(usersResponse.text), "pbkdf2");
			const users = yield* decode(Schema.Array(User))(usersResponse);
			assert.deepStrictEqual(
				users.find((user) => user.id === "delphine-achterberg"),
				new User({
					id: "delphine-achterberg",
					name: "Delphine Achterberg",
					role: "bid-manager",
					teamId: "ferrostahl",
					email: null,
					isAdmin: false,
					hasPassword: false,
				}),
			);

			assert.strictEqual(
				yield* status(
					request("PUT", "/api/admin/users/someone").pipe(
						HttpClientRequest.bodyJsonUnsafe({
							name: "Someone",
							teamId: "no-such-team",
						}),
					),
					token,
				),
				404,
			);
			assert.strictEqual(
				yield* status(
					request("PUT", "/api/admin/users/someone").pipe(
						HttpClientRequest.bodyJsonUnsafe({ name: "Someone", email: adminEmail }),
					),
					token,
				),
				409,
			);

			yield* db.insert(bundles).values({
				id: "account/ferrostahl",
				group: "account",
				title: "Ferrostahl",
				description: "What 3C knows about Ferrostahl",
			});
			const owned = yield* send(
				request("PATCH", "/api/admin/bundles/account/ferrostahl").pipe(
					HttpClientRequest.bodyJsonUnsafe({ ownerTeam: "ferrostahl" }),
				),
				token,
			).pipe(Effect.flatMap(decode(Bundle)));
			assert.strictEqual(owned.ownerTeam, "ferrostahl");
			const listed = yield* send(request("GET", "/api/admin/bundles"), token).pipe(
				Effect.flatMap(decode(Schema.Array(Bundle))),
			);
			assert.deepStrictEqual(
				listed.map((bundle) => bundle.id),
				["account/ferrostahl"],
			);
			const deleteTeam = request("DELETE", "/api/admin/teams/ferrostahl");
			assert.strictEqual(yield* status(deleteTeam, token), 409);
			const deleteBundle = request("DELETE", "/api/admin/bundles/account/ferrostahl");
			assert.strictEqual(yield* status(deleteBundle, token), 204);
			assert.strictEqual(yield* status(deleteBundle, token), 404);
			assert.strictEqual(yield* status(deleteTeam, token), 204);
			assert.strictEqual(
				yield* status(request("DELETE", "/api/admin/teams/alutech"), token),
				204,
			);
		}),
	);

	it.effect("admins create users without overwriting existing ones", () =>
		Effect.gen(function* () {
			const token = yield* login();
			yield* seedExamples(token);
			const create = (body: CreateUserBody) => send(createUserRequest(body), token);

			const zoe = yield* create({
				name: "Zoë Brandt",
				email: " Zoe@Example.com ",
				role: "account-member",
				teamId: "ferrostahl",
				password: "zoe password",
			}).pipe(Effect.flatMap(decodeCreated));
			assert.deepStrictEqual(
				zoe,
				new User({
					id: "zoe-brandt",
					name: "Zoë Brandt",
					role: "account-member",
					teamId: "ferrostahl",
					email: "zoe@example.com",
					isAdmin: false,
					hasPassword: true,
				}),
			);
			const fetched = yield* send(request("GET", "/api/admin/users/zoe-brandt"), token).pipe(
				Effect.flatMap(decode(User)),
			);
			assert.deepStrictEqual(fetched, zoe);

			// A second user with the same name gets the next free id.
			const namesake = yield* create({ name: "Zoë Brandt" }).pipe(
				Effect.flatMap(decodeCreated),
			);
			assert.strictEqual(namesake.id, "zoe-brandt-2");

			// A chosen id is used as is, and never overwrites another user.
			const chosen = yield* create({ id: "zb", name: "ZB" }).pipe(
				Effect.flatMap(decodeCreated),
			);
			assert.strictEqual(chosen.id, "zb");
			assert.strictEqual((yield* create({ id: "zoe-brandt", name: "Impostor" })).status, 409);
			assert.strictEqual(
				(yield* create({ name: "Other", email: "ZOE@example.com" })).status,
				409,
			);
			assert.deepStrictEqual(
				yield* send(request("GET", "/api/admin/users/zoe-brandt"), token).pipe(
					Effect.flatMap(decode(User)),
				),
				zoe,
			);

			// Names without Latin letters share the slug `user`; past the counter, a random suffix finds a free id.
			const db = yield* Db;
			yield* db.insert(usersTable).values(
				["user", ...Array.from({ length: 19 }, (_, i) => `user-${i + 2}`)].map((id) => ({
					id,
					name: "张伟",
				})),
			);
			const zhang = yield* create({ name: "张伟" }).pipe(Effect.flatMap(decodeCreated));
			assert.match(zhang.id, /^user-[0-9a-z]+$/);
			assert.isFalse(/^user-([2-9]|1[0-9]|20)$/.test(zhang.id));

			assert.strictEqual(
				(yield* create({ name: "Lost", teamId: "no-such-team" })).status,
				404,
			);
			// Deleting a user removes the rules that name them, so a later user with the same id starts clean.
			const allowAll = { bundlePattern: "*", sensitivity: null, effect: "allow" };
			const putRules = request("PUT", "/api/admin/access-rules").pipe(
				HttpClientRequest.bodyJsonUnsafe({
					rules: [
						{ ...allowAll, subjectKind: "user", subjectId: "zb", reason: "user rule" },
						{
							...allowAll,
							subjectKind: "team",
							subjectId: "ferrostahl",
							reason: "team rule",
						},
					],
				}),
			);
			assert.strictEqual(yield* status(putRules, token), 200);
			assert.strictEqual(yield* status(request("DELETE", "/api/admin/users/zb"), token), 204);
			const rules = yield* send(request("GET", "/api/admin/access-rules"), token).pipe(
				Effect.flatMap(decode(Schema.Array(AccessRule))),
			);
			assert.deepStrictEqual(
				rules.map((r) => r.reason),
				["team rule"],
			);

			assert.strictEqual((yield* create({ id: "Not An Id", name: "Bad" })).status, 400);
			assert.strictEqual((yield* create({ name: "" })).status, 400);
			assert.strictEqual(yield* status(createUserRequest({ name: "Anonymous" })), 401);
			assert.strictEqual(
				yield* status(request("GET", "/api/admin/users/nobody"), token),
				404,
			);
		}),
	);

	it.effect("the console's cross-origin requests pass the CORS preflight", () =>
		Effect.gen(function* () {
			const preflight = yield* send(
				request("OPTIONS", "/api/admin/users").pipe(
					HttpClientRequest.setHeaders({
						origin: "http://console.test",
						"access-control-request-method": "POST",
						"access-control-request-headers":
							"authorization,content-type,b3,traceparent",
					}),
				),
			);
			const allowed = (preflight.headers["access-control-allow-headers"] ?? "")
				.toLowerCase()
				.split(",")
				.map((header) => header.trim());
			for (const header of ["authorization", "content-type", "b3", "traceparent"]) {
				assert.include(allowed, header);
			}
		}),
	);

	it.effect("admins and MCP agents share R2-backed knowledge bundles and files", () =>
		Effect.gen(function* () {
			const db = yield* Db;
			const adminToken = yield* login();
			const sessions = yield* seedExamples(adminToken);

			// Create a bundle via Admin HTTP API.
			const created = yield* send(
				request("PUT", "/api/admin/bundles/portfolio/cloud").pipe(
					HttpClientRequest.bodyJsonUnsafe({
						title: "3C.Cloud",
						description: "Cloud portfolio",
						ownerTeam: "ferrostahl",
					}),
				),
				adminToken,
			).pipe(Effect.flatMap(decode(Bundle)));
			assert.strictEqual(created.id, "portfolio/cloud");
			// Every signed-in user may read public and internal cloud content, nothing more.
			yield* db.insert(accessRules).values(
				(["public", "internal"] as const).map((sensitivity) => ({
					subjectKind: "everyone" as const,
					subjectId: null,
					bundlePattern: "portfolio/*",
					sensitivity,
					effect: "allow" as const,
					reason: "Public and internal portfolio content is open to every 3C employee.",
				})),
			);
			yield* db.insert(accessRules).values({
				subjectKind: "team",
				subjectId: "ferrostahl",
				bundlePattern: "portfolio/cloud",
				sensitivity: null,
				effect: "allow",
				reason: "The owning team works with all of its bundle.",
			});

			// Upload a file via HTTP API with createOnly, then verify duplicate create returns 409.
			const uploaded = yield* send(
				request(
					"PUT",
					"/api/bundles/portfolio/cloud/file?path=items%2Flanding-zone.md",
				).pipe(
					HttpClientRequest.bodyJsonUnsafe({
						content: `---\ntitle: Landing Zone\nsensitivity: internal\ntags: [cloud]\n---\n\nInitial content.\n`,
						createOnly: true,
					}),
				),
				adminToken,
			).pipe(Effect.flatMap(decode(BundleFile)));
			assert.strictEqual(uploaded.path, "items/landing-zone.md");

			assert.strictEqual(
				yield* status(
					request(
						"PUT",
						"/api/bundles/portfolio/cloud/file?path=items%2Flanding-zone.md",
					).pipe(
						HttpClientRequest.bodyJsonUnsafe({
							content: "duplicate",
							createOnly: true,
						}),
					),
					sessions.delphine.token,
				),
				409,
			);

			// Signed-in agent sessions can read/write bundle files over HTTP; anonymous gets 401.
			assert.strictEqual(
				yield* status(
					request(
						"GET",
						"/api/bundles/portfolio/cloud/file?path=items%2Flanding-zone.md",
					),
					sessions.delphine.token,
				),
				200,
			);
			assert.strictEqual(
				yield* status(
					request(
						"GET",
						"/api/bundles/portfolio/cloud/file?path=items%2Flanding-zone.md",
					),
				),
				401,
			);

			// The access policy guards raw files: a confidential file stays hidden
			// from readers without a confidential rule, and only the owning team writes.
			yield* send(
				request("PUT", "/api/bundles/portfolio/cloud/file?path=items%2Fpricing.md").pipe(
					HttpClientRequest.bodyJsonUnsafe({
						content: `---\ntitle: Pricing\nsensitivity: confidential\n---\n\nMargins.\n`,
					}),
				),
				adminToken,
			);
			assert.strictEqual(
				yield* status(
					request("GET", "/api/bundles/portfolio/cloud/file?path=items%2Fpricing.md"),
					sessions.teodoro.token,
				),
				404,
			);
			const teodoroFiles = yield* send(
				request("GET", "/api/bundles/portfolio/cloud/files"),
				sessions.teodoro.token,
			).pipe(Effect.flatMap(decode(Schema.Array(BundleFileSummary))));
			assert.deepStrictEqual(
				teodoroFiles.map((file) => file.path),
				["items/landing-zone.md"],
			);
			assert.strictEqual(
				yield* status(
					request(
						"PUT",
						"/api/bundles/portfolio/cloud/file?path=items%2Flanding-zone.md",
					).pipe(HttpClientRequest.bodyJsonUnsafe({ content: "Overwritten." })),
					sessions.teodoro.token,
				),
				403,
			);
			const teodoroClient = yield* mcpClient(sessions.teodoro.token);
			const teodoroTools = yield* teodoroClient.listTools();
			const teodoroRead = yield* teodoroClient.callTool({
				tool: teodoroTools.find((tool) => tool.name === "read_bundle_file")!,
				arguments: { bundleId: "portfolio/cloud", path: "items/pricing.md" },
			});
			assert.isTrue(teodoroRead.isError);

			// Path traversal is rejected with 400.
			assert.strictEqual(
				yield* status(
					request("GET", "/api/bundles/portfolio/cloud/file?path=..%2Fsecret.md"),
					adminToken,
				),
				400,
			);

			// MCP agent lists bundles, lists files, reads the file, and writes an update.
			const client = yield* mcpClient(sessions.delphine.token);
			const tools = yield* client.listTools();
			const toolByName = (name: string) => {
				const found = tools.find((tool) => tool.name === name);
				assert.isDefined(found);
				return found;
			};

			const listedBundles = yield* client.callTool({
				tool: toolByName("list_bundles"),
				arguments: {},
			});
			const listed = yield* Schema.decodeUnknownEffect(
				Schema.Array(Schema.Struct({ id: Schema.String })),
			)(listedBundles.structuredContent);
			assert.deepStrictEqual(
				listed.map((bundle) => bundle.id),
				["portfolio/cloud"],
			);

			const readResult = yield* client.callTool({
				tool: toolByName("read_bundle_file"),
				arguments: { bundleId: "portfolio/cloud", path: "items/landing-zone.md" },
			});
			const readFile = yield* Schema.decodeUnknownEffect(Schema.toCodecJson(BundleFile))(
				readResult.structuredContent,
			);
			assert.include(readFile.content, "Initial content.");

			yield* client.callTool({
				tool: toolByName("write_bundle_file"),
				arguments: {
					bundleId: "portfolio/cloud",
					path: "items/landing-zone.md",
					content: `---\ntitle: Landing Zone v2\nsensitivity: confidential\ntags: [cloud, v2]\n---\n\nUpdated via MCP.\n`,
				},
			});

			// HTTP API sees the MCP edit immediately (using an agent session token).
			const afterMcpEdit = yield* send(
				request("GET", "/api/bundles/portfolio/cloud/file?path=items%2Flanding-zone.md"),
				sessions.delphine.token,
			).pipe(Effect.flatMap(decode(BundleFile)));
			assert.include(afterMcpEdit.content, "Updated via MCP.");

			const files = yield* send(
				request("GET", "/api/bundles/portfolio/cloud/files"),
				sessions.delphine.token,
			).pipe(Effect.flatMap(decode(Schema.Array(BundleFileSummary))));
			assert.deepStrictEqual(
				files.map((file) => file.path),
				["items/landing-zone.md", "items/pricing.md"],
			);

			// D1 concept row was updated in sync.
			const indexed = (yield* db.select().from(concepts)).find(
				(row) => row.id === "portfolio/cloud/items/landing-zone",
			);
			assert.strictEqual(indexed?.title, "Landing Zone v2");
			assert.strictEqual(indexed?.sensitivity, "confidential");

			// Delete via MCP and confirm 404 via HTTP API.
			yield* client.callTool({
				tool: toolByName("delete_bundle_file"),
				arguments: { bundleId: "portfolio/cloud", path: "items/landing-zone.md" },
			});
			assert.strictEqual(
				yield* status(
					request(
						"GET",
						"/api/bundles/portfolio/cloud/file?path=items%2Flanding-zone.md",
					),
					sessions.delphine.token,
				),
				404,
			);
			yield* db.delete(accessRules);
		}).pipe(Effect.scoped),
	);
	it.effect("file tools keep to the selection, the stored level and confidential writes", () =>
		Effect.gen(function* () {
			const db = yield* Db;
			const adminToken = yield* login();
			const { delphine, teodoro } = yield* seedExamples(adminToken);
			for (const [id, ownerTeam] of [
				["account/ferrostahl", "ferrostahl"],
				["account/alutech", "alutech"],
			] as const) {
				yield* send(
					request("PUT", `/api/admin/bundles/${id}`).pipe(
						HttpClientRequest.bodyJsonUnsafe({ title: id, description: id, ownerTeam }),
					),
					adminToken,
				);
			}
			yield* db.insert(accessRules).values([
				{
					subjectKind: "team",
					subjectId: "ferrostahl",
					bundlePattern: "account/ferrostahl",
					sensitivity: null,
					effect: "allow",
					reason: "The account team owns its bundle.",
				},
				{
					subjectKind: "everyone",
					subjectId: null,
					bundlePattern: "account/*",
					sensitivity: "public",
					effect: "allow",
					reason: "Public account facts are open to everyone.",
				},
			]);
			const put = (token: string, bundleId: string, path: string, content: string) =>
				status(
					request(
						"PUT",
						`/api/bundles/${bundleId}/file?path=${encodeURIComponent(path)}`,
					).pipe(HttpClientRequest.bodyJsonUnsafe({ content })),
					token,
				);
			const get = (token: string, bundleId: string, path: string) =>
				status(
					request(
						"GET",
						`/api/bundles/${bundleId}/file?path=${encodeURIComponent(path)}`,
					),
					token,
				);

			// Only an admin publishes below confidential: the owner team writes
			// confidential content, but neither a rewrite nor a new file can make
			// it public, so it cannot reach the competitor's public view.
			assert.strictEqual(
				yield* put(
					adminToken,
					"account/ferrostahl",
					"profile.md",
					labelled("public", "Profile"),
				),
				200,
			);
			assert.strictEqual(
				yield* put(
					delphine.token,
					"account/ferrostahl",
					"deal.md",
					labelled("confidential", "Margins"),
				),
				200,
			);
			assert.strictEqual(
				yield* put(
					delphine.token,
					"account/ferrostahl",
					"deal.md",
					labelled("public", "Margins"),
				),
				403,
			);
			assert.strictEqual(
				yield* put(
					delphine.token,
					"account/ferrostahl",
					"copy.md",
					labelled("public", "Margins"),
				),
				403,
			);
			const client = yield* mcpClient(delphine.token);
			const tools = yield* client.listTools();
			const tool = (name: string) => {
				const found = tools.find((candidate) => candidate.name === name);
				assert.isDefined(found);
				return found;
			};
			yield* client.callTool({
				tool: tool("delete_bundle_file"),
				arguments: { bundleId: "account/ferrostahl", path: "deal.md" },
			});
			const recreated = yield* client.callTool({
				tool: tool("write_bundle_file"),
				arguments: {
					bundleId: "account/ferrostahl",
					path: "deal.md",
					content: labelled("public", "Margins"),
				},
			});
			assert.isTrue(recreated.isError);
			assert.strictEqual(yield* get(teodoro.token, "account/ferrostahl", "deal.md"), 404);

			// A stale index that calls confidential bytes public serves nothing:
			// the level of the stored file is checked again before it is returned.
			assert.strictEqual(
				yield* put(
					delphine.token,
					"account/ferrostahl",
					"deal.md",
					labelled("confidential", "Margins"),
				),
				200,
			);
			yield* db
				.update(concepts)
				.set({ sensitivity: "public" })
				.where(eq(concepts.id, "account/ferrostahl/deal"));
			assert.strictEqual(yield* get(teodoro.token, "account/ferrostahl", "deal.md"), 404);
			assert.strictEqual(yield* get(teodoro.token, "account/ferrostahl", "profile.md"), 200);
			const teodoroOpens = yield* db
				.select({ decision: accessLog.decision })
				.from(accessLog)
				.where(eq(accessLog.conceptId, "account/ferrostahl/deal"));
			assert.isTrue(teodoroOpens.every((entry) => entry.decision === "denied"));

			// Files match the index by exact path: an unindexed `profile.MD` does
			// not borrow the public level of `profile.md`.
			assert.strictEqual(
				yield* put(
					delphine.token,
					"account/ferrostahl",
					"profile.MD",
					labelled("confidential", "Hidden"),
				),
				200,
			);
			const teodoroListing = yield* send(
				request("GET", "/api/bundles/account/ferrostahl/files"),
				teodoro.token,
			).pipe(Effect.flatMap(decode(Schema.Array(BundleFileSummary))));
			assert.notInclude(
				teodoroListing.map((file) => file.path),
				"profile.MD",
			);
			assert.strictEqual(yield* get(teodoro.token, "account/ferrostahl", "profile.MD"), 404);

			// A deny rule on the bundle stops even its owner team from changing it.
			const [denyRule] = yield* db
				.insert(accessRules)
				.values({
					subjectKind: "user",
					subjectId: "delphine-achterberg",
					bundlePattern: "account/ferrostahl",
					sensitivity: "confidential",
					effect: "deny",
					reason: "Off this account.",
				})
				.returning({ id: accessRules.id });
			assert.strictEqual(
				yield* put(
					delphine.token,
					"account/ferrostahl",
					"deal.md",
					labelled("confidential", "X"),
				),
				403,
			);
			yield* db.delete(accessRules).where(eq(accessRules.id, denyRule!.id));

			// The selection limits the session: after choosing only AluTech, the
			// Ferrostahl bundle is out of reach for reads and writes alike.
			yield* db
				.insert(sessionBundles)
				.values({ sessionId: delphine.session.sessionId, bundleId: "account/alutech" });
			assert.strictEqual(yield* get(delphine.token, "account/ferrostahl", "profile.md"), 404);
			assert.strictEqual(
				yield* status(
					request("GET", "/api/bundles/account/ferrostahl/files"),
					delphine.token,
				),
				404,
			);
			assert.strictEqual(
				yield* put(
					delphine.token,
					"account/ferrostahl",
					"deal.md",
					labelled("confidential", "New"),
				),
				403,
			);
			const outside = yield* client.callTool({
				tool: tool("read_bundle_file"),
				arguments: { bundleId: "account/ferrostahl", path: "profile.md" },
			});
			assert.isTrue(outside.isError);
			assert.strictEqual(yield* get(delphine.token, "account/alutech", "profile.md"), 404);
			yield* db
				.update(sessionBundles)
				.set({ bundleId: "account/ferrostahl" })
				.where(eq(sessionBundles.sessionId, delphine.session.sessionId));
			assert.strictEqual(yield* get(delphine.token, "account/ferrostahl", "profile.md"), 200);

			// An agent token of an admin user follows the policy and its selection
			// too; only admin console sessions manage every bundle.
			const me = yield* send(request("GET", "/api/auth/me"), adminToken).pipe(
				Effect.flatMap(decode(AuthSession)),
			);
			const adminAgent = yield* send(
				request("POST", `/api/admin/users/${me.principal.userId}/sessions`).pipe(
					HttpClientRequest.bodyJsonUnsafe({}),
				),
				adminToken,
			).pipe(Effect.flatMap(decodeIssued));
			assert.strictEqual(yield* get(adminAgent.token, "account/ferrostahl", "deal.md"), 404);
			assert.strictEqual(
				yield* put(
					adminAgent.token,
					"account/ferrostahl",
					"deal.md",
					labelled("confidential", "X"),
				),
				403,
			);
			yield* db
				.insert(sessionBundles)
				.values({ sessionId: adminAgent.session.sessionId, bundleId: "account/alutech" });
			assert.strictEqual(
				yield* get(adminAgent.token, "account/ferrostahl", "profile.md"),
				404,
			);

			// Overlapping selection changes leave one of them, never an empty
			// selection (which would open every readable bundle).
			const changes = yield* Effect.forEach(
				Array.from({ length: 8 }, (_, index) =>
					index % 2 === 0 ? "account/ferrostahl" : "account/alutech",
				),
				(bundleId) =>
					client.callTool({
						tool: tool("confirm_knowledge"),
						arguments: { bundles: [bundleId] },
					}),
				{ concurrency: 8 },
			);
			assert.isTrue(changes.every((change) => change.isError !== true));
			const left = yield* db
				.select({ bundleId: sessionBundles.bundleId })
				.from(sessionBundles)
				.where(eq(sessionBundles.sessionId, delphine.session.sessionId));
			assert.isAbove(left.length, 0);

			// A change whose bundles are all rejected keeps the selection as it is.
			yield* client.callTool({
				tool: tool("confirm_knowledge"),
				arguments: { bundles: ["account/unknown"] },
			});
			const kept = yield* db
				.select({ bundleId: sessionBundles.bundleId })
				.from(sessionBundles)
				.where(eq(sessionBundles.sessionId, delphine.session.sessionId));
			assert.deepStrictEqual(kept, left);

			yield* db.delete(sessionBundles);
			yield* db.delete(accessRules);
		}).pipe(Effect.scoped),
	);
});

layer(TestLayer, { timeout: 60_000 })("Platform Worker", (it) => {
	it.effect("the first request leaves nothing of itself in the router", () =>
		Effect.gen(function* () {
			// The router is built while handling this request.
			assert.strictEqual((yield* mcpPost()).status, 401);

			assert.strictEqual(
				yield* status(
					request("POST", "/api/auth/login").pipe(
						HttpClientRequest.bodyJsonUnsafe({ email: adminEmail, password: "guess" }),
					),
				),
				401,
			);
			const token = yield* login();
			assert.strictEqual(yield* status(request("GET", "/api/auth/me"), token), 200);
			assert.strictEqual(yield* status(request("GET", "/api/auth/me")), 401);
		}),
	);
});
