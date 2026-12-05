import * as Effect from "effect/Effect";
import * as Schema from "effect/Schema";
import * as HttpClient from "effect/http/HttpClient";
import * as HttpClientRequest from "effect/http/HttpClientRequest";
import * as HttpClientResponse from "effect/http/HttpClientResponse";
import { r2ConceptPath } from "../mcp/Evidence.ts";

const ObjectPage = HttpClientResponse.schemaBodyJson(
	Schema.Struct({
		success: Schema.Literal(true),
		result: Schema.Array(Schema.Struct({ key: Schema.String })),
		result_info: Schema.optionalKey(
			Schema.Struct({
				cursor: Schema.optionalKey(Schema.String),
				is_truncated: Schema.Boolean,
			}),
		),
	}),
);

function objectsPath(accountId: string, bucket: string) {
	return `/accounts/${encodeURIComponent(accountId)}/r2/buckets/${encodeURIComponent(bucket)}/objects`;
}

export const loadR2Evidence = Effect.fnUntraced(function* (options: {
	accountId: string;
	bucket: string;
	token: string;
	prefix: string;
	jurisdiction: string | undefined;
}) {
	const client = yield* HttpClient.HttpClient;
	const objects = objectsPath(options.accountId, options.bucket);
	const request = (path: string, urlParams?: Record<string, string>) =>
		HttpClientRequest.get(`https://api.cloudflare.com/client/v4${path}`, {
			urlParams,
			headers: options.jurisdiction ? { "cf-r2-jurisdiction": options.jurisdiction } : {},
		}).pipe(HttpClientRequest.bearerToken(options.token));
	const files: Array<{ key: string; bundleId: string; id: string }> = [];
	let cursor: string | undefined;
	while (true) {
		const params = cursor ? { prefix: options.prefix, cursor } : { prefix: options.prefix };
		const page = yield* client
			.execute(request(objects, params))
			.pipe(
				Effect.flatMap(HttpClientResponse.filterStatusOk),
				Effect.flatMap(ObjectPage),
				Effect.timeout("15 seconds"),
			);
		for (const { key } of page.result) {
			if (!key.startsWith(options.prefix)) continue;
			const concept = r2ConceptPath(key.slice(options.prefix.length));
			if (concept) files.push({ key, ...concept });
		}
		if (!page.result_info?.is_truncated) break;
		const next = page.result_info.cursor;
		if (!next || next === cursor)
			return yield* Effect.fail("R2 returned an invalid pagination cursor.");
		cursor = next;
	}
	if (files.length === 0) {
		return yield* Effect.fail(
			"No OKF Markdown concepts found. Check the R2 bucket, prefix and object layout.",
		);
	}
	const content = yield* Effect.forEach(
		files,
		({ key, id, bundleId }) => {
			const encodedKey = key.split("/").map(encodeURIComponent).join("/");
			return client.execute(request(`${objects}/${encodedKey}`)).pipe(
				Effect.flatMap(HttpClientResponse.filterStatusOk),
				Effect.flatMap((response) => response.text),
				Effect.map((markdown) => ({ id, bundleId, markdown })),
				Effect.timeout("15 seconds"),
			);
		},
		{ concurrency: 8 },
	);
	return content;
});
