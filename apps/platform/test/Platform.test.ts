import { assert, layer } from "@effect/vitest";
import {
	AccessLogEntry,
	AccessRule,
	Bundle,
	BundleFile,
	BundleFileSummary,
	IssuedSession,
	User,
} from "@opencap/api";
import { AuthSession } from "@opencap/auth";
import { accessRules, bundles, concepts, Db, sessionBundles } from "@opencap/db";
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
import accessPolicy from "../config/access-policy.json" with { type: "json" };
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

const request = (method: "GET" | "POST" | "PUT" | "PATCH" | "DELETE", path: string) =>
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

/** The access policy of `config/access-policy.json`, applied through the admin API. */
const seedPolicy = Effect.fnUntraced(function* (adminToken: string) {
	yield* send(
		request("PUT", "/api/admin/access-rules").pipe(
			HttpClientRequest.bodyJsonUnsafe({ rules: accessPolicy.rules }),
		),
		adminToken,
	).pipe(Effect.flatMap(decode(Schema.Array(AccessRule))));
});

/** Sets a session's bundle selection, as `confirm_knowledge` does. */
const selectBundles = Effect.fnUntraced(function* (
	sessionId: string,
	bundleIds: ReadonlyArray<string>,
) {
	const db = yield* Db;
	yield* db.delete(sessionBundles).where(eq(sessionBundles.sessionId, sessionId));
	for (const bundleId of bundleIds) {
		yield* db.insert(sessionBundles).values({ sessionId, bundleId });
	}
});

/** Registers a bundle and uploads its files as the admin. */
const seedBundle = Effect.fnUntraced(function* (
	adminToken: string,
	bundleId: string,
	ownerTeam: string | null,
	files: Record<string, string>,
) {
	assert.strictEqual(
		yield* status(
			request("PUT", `/api/admin/bundles/${bundleId}`).pipe(
				HttpClientRequest.bodyJsonUnsafe({
					title: bundleId,
					description: `Test bundle ${bundleId}`,
					ownerTeam,
				}),
			),
			adminToken,
		),
		200,
	);
	for (const [path, content] of Object.entries(files)) {
		assert.strictEqual(
			yield* status(
				request(
					"PUT",
					`/api/bundles/${bundleId}/file?path=${encodeURIComponent(path)}`,
				).pipe(HttpClientRequest.bodyJsonUnsafe({ content })),
				adminToken,
			),
			200,
		);
	}
});

const concept = (title: string, sensitivity: string, body: string) =>
	`---\ntitle: ${title}\nsensitivity: ${sensitivity}\n---\n\n${body}\n`;

/** Calls MCP tools by name as the session of `token`. */
const mcpTools = Effect.fnUntraced(function* (token: string) {
	const client = yield* mcpClient(token);
	const tools = yield* client.listTools();
	return (name: string, args: Record<string, string | ReadonlyArray<string>> = {}) => {
		const tool = tools.find((candidate) => candidate.name === name);
		assert.isDefined(tool, name);
		return client.callTool({ tool, arguments: args });
	};
});

type ToolResult = Effect.Success<ReturnType<Effect.Success<ReturnType<typeof mcpTools>>>>;

/** The text blocks of a tool result. */
const resultText = (result: ToolResult) =>
	result.content.flatMap((block) => (block.type === "text" ? [block.text] : [])).join("\n");

/** The structured result of a successful tool call. */
const toolOk =
	<S extends Schema.Constraint>(schema: S) =>
	(result: ToolResult) => {
		assert.notStrictEqual(result.isError, true, resultText(result));
		return Schema.decodeUnknownEffect(Schema.toCodecJson(schema))(
			result.structuredContent,
		).pipe(Effect.orDie);
	};

/** The text of a failed tool call. */
const toolError = (result: ToolResult) => {
	assert.isTrue(result.isError, "expected the tool call to fail");
	return resultText(result);
};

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
					"hello",
					"list_bundle_files",
					"list_bundles",
					"read_bundle_file",
					"read_concept",
					"search_concepts",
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
			assert.include("text" in content ? content.text : "", "ui/initialize");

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

	it.effect("admins and MCP agents share R2-backed knowledge bundles and files", () =>
		Effect.gen(function* () {
			const db = yield* Db;
			const adminToken = yield* login();
			const sessions = yield* seedExamples(adminToken);
			yield* seedPolicy(adminToken);

			// Create a bundle via Admin HTTP API.
			const created = yield* send(
				request("PUT", "/api/admin/bundles/account/ferrostahl").pipe(
					HttpClientRequest.bodyJsonUnsafe({
						title: "Ferrostahl",
						description: "What 3C knows about Ferrostahl",
						ownerTeam: "ferrostahl",
					}),
				),
				adminToken,
			).pipe(Effect.flatMap(decode(Bundle)));
			assert.strictEqual(created.id, "account/ferrostahl");

			// Upload a file via HTTP API with createOnly, then verify duplicate create returns 409.
			const fileUrl = "/api/bundles/account/ferrostahl/file?path=systems%2Fsap-landscape.md";
			const uploaded = yield* send(
				request("PUT", fileUrl).pipe(
					HttpClientRequest.bodyJsonUnsafe({
						content: concept("SAP landscape", "internal", "Initial content."),
						createOnly: true,
					}),
				),
				adminToken,
			).pipe(Effect.flatMap(decode(BundleFile)));
			assert.strictEqual(uploaded.path, "systems/sap-landscape.md");

			// The MCP agent selects the bundle for its session first.
			const call = yield* mcpTools(sessions.delphine.token);
			yield* selectBundles(sessions.delphine.session.sessionId, ["account/ferrostahl"]);

			assert.strictEqual(
				yield* status(
					request("PUT", fileUrl).pipe(
						HttpClientRequest.bodyJsonUnsafe({
							content: "duplicate",
							createOnly: true,
						}),
					),
					sessions.delphine.token,
				),
				409,
			);

			// The agent session reads its selected bundle over HTTP; anonymous gets 401.
			assert.strictEqual(
				yield* status(request("GET", fileUrl), sessions.delphine.token),
				200,
			);
			assert.strictEqual(yield* status(request("GET", fileUrl)), 401);

			// Path traversal is rejected with 400.
			assert.strictEqual(
				yield* status(
					request("GET", "/api/bundles/account/ferrostahl/file?path=..%2Fsecret.md"),
					adminToken,
				),
				400,
			);

			// The MCP agent reads the file and writes an update.

			const readFile = yield* call("read_bundle_file", {
				bundleId: "account/ferrostahl",
				path: "systems/sap-landscape.md",
			}).pipe(Effect.flatMap(toolOk(BundleFile)));
			assert.include(readFile.content, "Initial content.");

			yield* call("write_bundle_file", {
				bundleId: "account/ferrostahl",
				path: "systems/sap-landscape.md",
				content: concept("SAP landscape v2", "confidential", "Updated via MCP."),
			}).pipe(Effect.flatMap(toolOk(BundleFile)));

			// HTTP API sees the MCP edit immediately (using an agent session token).
			const afterMcpEdit = yield* send(request("GET", fileUrl), sessions.delphine.token).pipe(
				Effect.flatMap(decode(BundleFile)),
			);
			assert.include(afterMcpEdit.content, "Updated via MCP.");

			const files = yield* send(
				request("GET", "/api/bundles/account/ferrostahl/files"),
				sessions.delphine.token,
			).pipe(Effect.flatMap(decode(Schema.Array(BundleFileSummary))));
			assert.deepStrictEqual(
				files.map((file) => file.path),
				["systems/sap-landscape.md"],
			);

			// D1 concept row was updated in sync.
			const indexed = yield* db.select().from(concepts);
			assert.strictEqual(indexed.length, 1);
			assert.strictEqual(indexed[0]?.title, "SAP landscape v2");
			assert.strictEqual(indexed[0]?.sensitivity, "confidential");

			// Delete via MCP and confirm 404 via HTTP API.
			yield* call("delete_bundle_file", {
				bundleId: "account/ferrostahl",
				path: "systems/sap-landscape.md",
			}).pipe(Effect.flatMap(toolOk(Schema.Struct({ deleted: Schema.Boolean }))));
			assert.strictEqual(
				yield* status(request("GET", fileUrl), sessions.delphine.token),
				404,
			);
		}).pipe(Effect.scoped),
	);
});

/** Ferrostahl and AluTech bundles with one file per sensitivity, and the example policy. */
const seedAccounts = Effect.fnUntraced(function* () {
	const adminToken = yield* login();
	const sessions = yield* seedExamples(adminToken);
	yield* seedPolicy(adminToken);
	for (const [account, team] of [
		["account/ferrostahl", "ferrostahl"],
		["account/alutech", "alutech"],
	] as const) {
		yield* seedBundle(adminToken, account, team, {
			"index.md": `# ${account}\n\n- [Risks](commercial/risks.md): Price pressure on the ${team} renewal\n`,
			"profile/company-profile.md": concept("Company profile", "public", `${team} profile.`),
			"systems/sap-landscape.md": concept("SAP landscape", "internal", `${team} systems.`),
			"commercial/risks.md": concept("Risks", "confidential", `${team} SECRET margin.`),
		});
	}
	yield* seedBundle(adminToken, "portfolio/cloud", null, {
		"items/landing-zone.md": concept("Landing zone", "internal", "Cloud landing zone."),
	});
	return { adminToken, ...sessions };
});

layer(TestLayer, { timeout: 60_000 })("Platform access", (it) => {
	it.effect("agents see the bundles the policy allows and read only selected ones", () =>
		Effect.gen(function* () {
			const { teodoro } = yield* seedAccounts();
			const call = yield* mcpTools(teodoro.token);

			// Nothing is readable before it is selected.
			const read = (bundleId: string, path: string) =>
				call("read_bundle_file", { bundleId, path });
			assert.include(
				toolError(yield* read("portfolio/cloud", "items/landing-zone.md")),
				"Bundle not found or not selected: portfolio/cloud",
			);

			yield* selectBundles(teodoro.session.sessionId, ["portfolio/cloud"]);
			const landingZone = yield* read("portfolio/cloud", "items/landing-zone.md").pipe(
				Effect.flatMap(toolOk(BundleFile)),
			);
			assert.include(landingZone.content, "Cloud landing zone.");

			// A new selection replaces the old one from the next call on.
			yield* selectBundles(teodoro.session.sessionId, ["account/alutech"]);
			assert.include(
				toolError(yield* read("portfolio/cloud", "items/landing-zone.md")),
				"not selected",
			);
			const ownRisks = yield* read("account/alutech", "commercial/risks.md").pipe(
				Effect.flatMap(toolOk(BundleFile)),
			);
			assert.include(ownRisks.content, "alutech SECRET margin.");
		}).pipe(Effect.scoped),
	);

	it.effect("a competitor's team never gets confidential or internal account content", () =>
		Effect.gen(function* () {
			const { teodoro } = yield* seedAccounts();
			const call = yield* mcpTools(teodoro.token);
			yield* selectBundles(teodoro.session.sessionId, ["account/ferrostahl"]);

			const files = yield* call("list_bundle_files", { bundleId: "account/ferrostahl" }).pipe(
				Effect.flatMap(
					toolOk(
						Schema.Struct({
							bundleId: Schema.String,
							files: Schema.Array(BundleFileSummary),
						}),
					),
				),
			);
			assert.deepStrictEqual(
				files.files.map((file) => file.path),
				["profile/company-profile.md"],
			);

			const read = (path: string) =>
				call("read_bundle_file", { bundleId: "account/ferrostahl", path });
			const profile = yield* read("profile/company-profile.md").pipe(
				Effect.flatMap(toolOk(BundleFile)),
			);
			assert.include(profile.content, "ferrostahl profile.");

			// Hidden files fail exactly like files that do not exist, and leak nothing.
			for (const path of ["commercial/risks.md", "systems/sap-landscape.md", "index.md"]) {
				const denied = toolError(yield* read(path));
				const missing = toolError(yield* read(path.replace(/\.md$/, "-missing.md")));
				assert.strictEqual(
					denied,
					missing.replace(path.replace(/\.md$/, "-missing.md"), path),
				);
				assert.notInclude(denied, "SECRET");
				assert.notInclude(denied, "Price pressure");
			}

			// The stored bytes decide too, when the index lags behind them.
			const db = yield* Db;
			yield* db
				.update(concepts)
				.set({ sensitivity: "public" })
				.where(eq(concepts.id, "account/ferrostahl/commercial/risks"));
			assert.notInclude(toolError(yield* read("commercial/risks.md")), "SECRET");
			yield* db
				.update(concepts)
				.set({ sensitivity: "confidential" })
				.where(eq(concepts.id, "account/ferrostahl/commercial/risks"));

			// The same token gets the same answers from the HTTP routes.
			const http = (path: string) =>
				status(
					request(
						"GET",
						`/api/bundles/account/ferrostahl/file?path=${encodeURIComponent(path)}`,
					),
					teodoro.token,
				);
			assert.strictEqual(yield* http("profile/company-profile.md"), 200);
			assert.strictEqual(yield* http("commercial/risks.md"), 404);
			assert.strictEqual(yield* http("index.md"), 404);
			const listedOverHttp = yield* send(
				request("GET", "/api/bundles/account/ferrostahl/files"),
				teodoro.token,
			).pipe(Effect.flatMap(decode(Schema.Array(BundleFileSummary))));
			assert.deepStrictEqual(
				listedOverHttp.map((file) => file.path),
				["profile/company-profile.md"],
			);

			// No write path either, over MCP or HTTP.
			const write = toolError(
				yield* call("write_bundle_file", {
					bundleId: "account/ferrostahl",
					path: "commercial/risks.md",
					content: concept("Risks", "public", "overwritten"),
				}),
			);
			assert.include(write, "Not allowed to change account/ferrostahl");
			assert.strictEqual(
				yield* status(
					request(
						"PUT",
						"/api/bundles/account/ferrostahl/file?path=commercial%2Frisks.md",
					).pipe(HttpClientRequest.bodyJsonUnsafe({ content: "overwritten" })),
					teodoro.token,
				),
				403,
			);
			assert.strictEqual(
				yield* status(
					request(
						"DELETE",
						"/api/bundles/account/ferrostahl/file?path=commercial%2Frisks.md",
					),
					teodoro.token,
				),
				403,
			);
		}).pipe(Effect.scoped),
	);

	it.effect("owner teams edit their bundle but agents cannot publish below confidential", () =>
		Effect.gen(function* () {
			const { adminToken, delphine } = yield* seedAccounts();
			const call = yield* mcpTools(delphine.token);
			yield* selectBundles(delphine.session.sessionId, [
				"account/ferrostahl",
				"portfolio/cloud",
			]);

			// The owner team sees everything, including the reserved index.
			const index = yield* call("read_bundle_file", {
				bundleId: "account/ferrostahl",
				path: "index.md",
			}).pipe(Effect.flatMap(toolOk(BundleFile)));
			assert.include(index.content, "Price pressure");

			const downgrade = toolError(
				yield* call("write_bundle_file", {
					bundleId: "account/ferrostahl",
					path: "commercial/risks.md",
					content: concept("Risks", "public", "Now public?"),
				}),
			);
			assert.include(downgrade, "may only write confidential concepts");
			// Deleting and recreating it lower, or copying it to a new file, fails the same way.
			yield* call("delete_bundle_file", {
				bundleId: "account/ferrostahl",
				path: "commercial/risks.md",
			}).pipe(Effect.flatMap(toolOk(Schema.Struct({ deleted: Schema.Boolean }))));
			for (const path of ["commercial/risks.md", "profile/leak.md"]) {
				const published = toolError(
					yield* call("write_bundle_file", {
						bundleId: "account/ferrostahl",
						path,
						content: concept("Risks", "public", "ferrostahl SECRET margin."),
					}),
				);
				assert.include(published, "may only write confidential concepts");
			}
			// Without a sensitivity, a concept counts as confidential.
			yield* call("write_bundle_file", {
				bundleId: "account/ferrostahl",
				path: "commercial/risks.md",
				content: "# Risks\n\nRevised.\n",
			}).pipe(Effect.flatMap(toolOk(BundleFile)));

			// Portfolios are readable, but only their owner team changes them.
			const portfolioWrite = toolError(
				yield* call("write_bundle_file", {
					bundleId: "portfolio/cloud",
					path: "items/landing-zone.md",
					content: concept("Landing zone", "internal", "Edited."),
				}),
			);
			assert.include(portfolioWrite, "Not allowed to change portfolio/cloud");

			// The admin still manages every bundle through the console routes.
			assert.strictEqual(
				yield* status(
					request(
						"PUT",
						"/api/bundles/portfolio/cloud/file?path=items%2Flanding-zone.md",
					).pipe(
						HttpClientRequest.bodyJsonUnsafe({
							content: concept("Landing zone", "public", "Edited by admin."),
						}),
					),
					adminToken,
				),
				200,
			);
		}).pipe(Effect.scoped),
	);

	it.effect("the access log records each decision with its rule and reason", () =>
		Effect.gen(function* () {
			const { adminToken, teodoro } = yield* seedAccounts();
			const call = yield* mcpTools(teodoro.token);
			yield* selectBundles(teodoro.session.sessionId, ["account/ferrostahl"]);
			yield* call("read_bundle_file", {
				bundleId: "account/ferrostahl",
				path: "profile/company-profile.md",
			});
			yield* call("read_bundle_file", {
				bundleId: "account/ferrostahl",
				path: "commercial/risks.md",
			});

			const logUrl = `/api/admin/access-log?sessionId=${teodoro.session.sessionId}`;
			assert.strictEqual(yield* status(request("GET", logUrl), teodoro.token), 401);
			const entries = yield* send(request("GET", logUrl), adminToken).pipe(
				Effect.flatMap(decode(Schema.Array(AccessLogEntry))),
			);
			// The log lists the newest entry first.
			const opens = entries.filter((entry) => entry.action === "open").toReversed();
			assert.deepStrictEqual(
				opens.map((entry) => [entry.conceptId, entry.decision]),
				[
					["account/ferrostahl/profile/company-profile", "allowed"],
					["account/ferrostahl/commercial/risks", "denied"],
				],
			);
			const rules = yield* send(request("GET", "/api/admin/access-rules"), adminToken).pipe(
				Effect.flatMap(decode(Schema.Array(AccessRule))),
			);
			const denyRule = rules.find(
				(rule) =>
					rule.effect === "deny" &&
					rule.subjectId === "alutech" &&
					rule.bundlePattern === "account/ferrostahl",
			);
			assert.isDefined(denyRule);
			assert.strictEqual(opens[1]?.ruleId, denyRule.id);
			assert.strictEqual(opens[1]?.reason, denyRule.reason);
			assert.isTrue(entries.every((entry) => entry.userId === "teodoro-landvik"));
		}).pipe(Effect.scoped),
	);

	it.effect("admins change the policy as data, and it applies on the next call", () =>
		Effect.gen(function* () {
			const { adminToken, delphine } = yield* seedAccounts();
			const call = yield* mcpTools(delphine.token);
			yield* selectBundles(delphine.session.sessionId, ["account/alutech"]);
			const read = call("read_bundle_file", {
				bundleId: "account/alutech",
				path: "systems/sap-landscape.md",
			});
			toolError(yield* read);

			const grant = {
				subjectKind: "user",
				subjectId: "delphine-achterberg",
				bundlePattern: "account/alutech",
				sensitivity: "internal",
				effect: "allow",
				reason: "Temporary joint bid",
			};
			const putRules = (rules: ReadonlyArray<object>) =>
				send(
					request("PUT", "/api/admin/access-rules").pipe(
						HttpClientRequest.bodyJsonUnsafe({ rules }),
					),
					adminToken,
				).pipe(Effect.flatMap(decode(Schema.Array(AccessRule))));
			yield* putRules([...accessPolicy.rules, grant]);
			yield* read.pipe(Effect.flatMap(toolOk(BundleFile)));

			yield* putRules(accessPolicy.rules);
			toolError(yield* read);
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
