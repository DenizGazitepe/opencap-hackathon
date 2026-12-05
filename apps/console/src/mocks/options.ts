import type { ConsoleApi } from "@/shared/api/console-api";

export type MockMethod = Exclude<keyof ConsoleApi, "mode" | "isAuthenticated">;

/**
 * Test and demo knobs for the mock adapter, read from
 * `sessionStorage["opencap:mock"]` (JSON), e.g.
 * `{"latencyMs": 1500, "fail": ["listBundles"]}`. Playwright sets it with an
 * init script to show loading and error states deterministically.
 */
export type MockOptions = {
	/** Extra latency added to every call. */
	latencyMs: number;
	/** Methods that fail with a 503 `ApiError`. */
	fail: ReadonlyArray<MockMethod>;
};

export const STORAGE_KEY = "opencap:mock";

const defaults: MockOptions = { latencyMs: 0, fail: [] };

export function readMockOptions(): MockOptions {
	try {
		const raw = globalThis.sessionStorage?.getItem(STORAGE_KEY);
		if (raw === null || raw === undefined) return defaults;
		const parsed: unknown = JSON.parse(raw);
		if (typeof parsed !== "object" || parsed === null) return defaults;
		const latency = "latencyMs" in parsed ? parsed.latencyMs : 0;
		const fail = "fail" in parsed && Array.isArray(parsed.fail) ? parsed.fail : [];
		return {
			latencyMs: typeof latency === "number" && latency > 0 ? Math.min(latency, 10_000) : 0,
			fail: fail.filter((name): name is MockMethod => typeof name === "string"),
		};
	} catch {
		return defaults;
	}
}
