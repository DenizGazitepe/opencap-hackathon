import { MutationCache, QueryCache, QueryClient } from "@tanstack/react-query";
import { isNotFound, isUnauthorized } from "./console-api";

export function createQueryClient(onUnauthorized?: () => void) {
	const handleError = (error: unknown) => {
		if (isUnauthorized(error)) {
			onUnauthorized?.();
		}
	};

	return new QueryClient({
		queryCache: new QueryCache({ onError: handleError }),
		mutationCache: new MutationCache({ onError: handleError }),
		defaultOptions: {
			queries: {
				staleTime: 30_000,
				retry: (failureCount, error) =>
					!isNotFound(error) && !isUnauthorized(error) && failureCount < 2,
				refetchOnWindowFocus: false,
			},
		},
	});
}
