import { queryOptions, useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "@tanstack/react-router";
import { api } from "@/shared/api";
import type { UserInput } from "./model";

export const userKeys = {
	all: ["users"] as const,
	list: () => [...userKeys.all, "list"] as const,
	detail: (id: string) => [...userKeys.all, "detail", id] as const,
	me: () => [...userKeys.all, "me"] as const,
};

export const usersQuery = () =>
	queryOptions({ queryKey: userKeys.list(), queryFn: () => api.listUsers() });

export const userQuery = (id: string) =>
	queryOptions({ queryKey: userKeys.detail(id), queryFn: () => api.getUser(id) });

export const meQuery = () =>
	queryOptions({
		queryKey: userKeys.me(),
		queryFn: () => api.me(),
		staleTime: Number.POSITIVE_INFINITY,
	});

export function useCreateUser() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (input: UserInput) => api.createUser(input),
		onSuccess: (user) => {
			queryClient.setQueryData(userKeys.detail(user.id), user);
			return queryClient.invalidateQueries({ queryKey: userKeys.list() });
		},
	});
}

export function useUpdateUser() {
	const queryClient = useQueryClient();
	const router = useRouter();
	return useMutation({
		mutationFn: ({ id, input }: { id: string; input: UserInput }) => api.updateUser(id, input),
		onSuccess: (user) => {
			queryClient.setQueryData(userKeys.detail(user.id), user);
			// Rerun route loaders so breadcrumbs pick up a changed name.
			void router.invalidate();
			return queryClient.invalidateQueries({ queryKey: userKeys.all });
		},
	});
}
