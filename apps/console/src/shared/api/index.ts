import { createMockApi } from "@/mocks/mock-api";
import { readMockOptions } from "@/mocks/options";
import type { ConsoleApi } from "./console-api";
import { createHttpApi } from "./http-api";

const rawPlatformUrl = import.meta.env["VITE_PLATFORM_URL"];
const platformUrl = typeof rawPlatformUrl === "string" ? rawPlatformUrl.trim() : undefined;

/**
 * The one API instance the console uses. Connects to the Platform Worker via
 * `@opencap/api` when `VITE_PLATFORM_URL` is configured, and falls back to the
 * in-memory mock adapter for offline UI development and Playwright tests.
 */
export const api: ConsoleApi =
	platformUrl && platformUrl.length > 0
		? createHttpApi(platformUrl)
		: createMockApi(readMockOptions());

export { ApiError, isNotFound, isUnauthorized, type ConsoleApi } from "./console-api";
