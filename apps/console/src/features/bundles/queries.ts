import { queryOptions, useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "@tanstack/react-router";
import { api } from "@/shared/api";
import type { Bundle, BundleInput } from "./model";

export const bundleKeys = {
	all: ["bundles"] as const,
	list: () => [...bundleKeys.all, "list"] as const,
	detail: (id: string) => [...bundleKeys.all, "detail", id] as const,
};

/** While any bundle syncs, poll so its status advances without a reload. */
const pollWhileSyncing = (bundles: ReadonlyArray<Bundle> | undefined) =>
	bundles?.some((bundle) => bundle.status === "syncing") === true ? 1200 : false;

export const bundlesQuery = () =>
	queryOptions({
		queryKey: bundleKeys.list(),
		queryFn: () => api.listBundles(),
		refetchInterval: (query) => pollWhileSyncing(query.state.data),
	});

export const bundleQuery = (id: string) =>
	queryOptions({
		queryKey: bundleKeys.detail(id),
		queryFn: () => api.getBundle(id),
		refetchInterval: (query) => (query.state.data?.status === "syncing" ? 1200 : false),
	});

function useBundleMutation<Variables>(mutationFn: (variables: Variables) => Promise<Bundle>) {
	const queryClient = useQueryClient();
	const router = useRouter();
	return useMutation({
		mutationFn,
		onSuccess: (bundle) => {
			queryClient.setQueryData(bundleKeys.detail(bundle.id), bundle);
			// Rerun route loaders so breadcrumbs pick up a changed title.
			void router.invalidate();
			return queryClient.invalidateQueries({ queryKey: bundleKeys.list() });
		},
	});
}

export const useRegisterBundle = () =>
	useBundleMutation((input: BundleInput) => api.registerBundle(input));

export const useUpdateBundle = () =>
	useBundleMutation(({ id, input }: { id: string; input: BundleInput }) =>
		api.updateBundle(id, input),
	);

export const useSyncBundle = () => useBundleMutation((id: string) => api.syncBundle(id));

export const useSetBundleEnabled = () =>
	useBundleMutation(({ id, enabled }: { id: string; enabled: boolean }) =>
		api.setBundleEnabled(id, enabled),
	);
