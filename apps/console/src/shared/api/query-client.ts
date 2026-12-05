import { QueryClient } from "@tanstack/react-query";
import { isNotFound } from "./console-api";

export function createQueryClient() {
	return new QueryClient({
		defaultOptions: {
			queries: {
				staleTime: 30_000,
				retry: (failureCount, error) => !isNotFound(error) && failureCount < 2,
				refetchOnWindowFocus: false,
			},
		},
	});
}
