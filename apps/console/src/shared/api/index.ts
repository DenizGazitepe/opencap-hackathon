import { createMockApi } from "@/mocks/mock-api";
import { readMockOptions } from "@/mocks/options";
import type { ConsoleApi } from "./console-api";

/**
 * The one API instance the console uses. There is no management HTTP API on
 * the platform yet, so the isolated mock adapter is the only implementation.
 * Add an HTTP adapter implementing `ConsoleApi` and select it here.
 */
export const api: ConsoleApi = createMockApi(readMockOptions());

export { ApiError, isNotFound, type ConsoleApi } from "./console-api";
