import { queryOptions, useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "@tanstack/react-router";
import { api } from "@/shared/api";
import type { Bundle, BundleInput } from "./model";

export const bundleKeys = {
	all: ["bundles"] as const,
	list: () => [...bundleKeys.all, "list"] as const,
	detail: (id: string) => [...bundleKeys.all, "detail", id] as const,
	files: (id: string) => [...bundleKeys.all, "files", id] as const,
	file: (id: string, path: string) => [...bundleKeys.all, "file", id, path] as const,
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

export function useDeleteBundle() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (id: string) => api.deleteBundle(id),
		onSuccess: (_data, id) => {
			queryClient.removeQueries({ queryKey: bundleKeys.detail(id) });
			queryClient.removeQueries({ queryKey: bundleKeys.files(id) });
			queryClient.removeQueries({ queryKey: [...bundleKeys.all, "file", id] });
			return queryClient.invalidateQueries({ queryKey: bundleKeys.list() });
		},
	});
}

export const useSyncBundle = () => useBundleMutation((id: string) => api.syncBundle(id));

export const useSetBundleEnabled = () =>
	useBundleMutation(({ id, enabled }: { id: string; enabled: boolean }) =>
		api.setBundleEnabled(id, enabled),
	);

export const bundleFilesQuery = (bundleId: string) =>
	queryOptions({
		queryKey: bundleKeys.files(bundleId),
		queryFn: () => api.listBundleFiles(bundleId),
	});

export const bundleFileQuery = (bundleId: string, path: string) =>
	queryOptions({
		queryKey: bundleKeys.file(bundleId, path),
		queryFn: () => api.getBundleFile(bundleId, path),
	});

export const useSaveBundleFile = (bundleId: string) => {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: ({
			path,
			content,
			createOnly,
		}: {
			path: string;
			content: string;
			createOnly?: boolean;
		}) =>
			api.putBundleFile(
				bundleId,
				path,
				content,
				createOnly === undefined ? undefined : { createOnly },
			),
		onSuccess: (file) => {
			queryClient.setQueryData(bundleKeys.file(bundleId, file.path), file);
			void queryClient.invalidateQueries({ queryKey: bundleKeys.files(bundleId) });
			void queryClient.invalidateQueries({ queryKey: bundleKeys.detail(bundleId) });
		},
	});
};

export const useDeleteBundleFile = (bundleId: string) => {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (path: string) => api.deleteBundleFile(bundleId, path),
		onSuccess: (_data, path) => {
			queryClient.removeQueries({ queryKey: bundleKeys.file(bundleId, path) });
			void queryClient.invalidateQueries({ queryKey: bundleKeys.files(bundleId) });
			void queryClient.invalidateQueries({ queryKey: bundleKeys.detail(bundleId) });
		},
	});
};
