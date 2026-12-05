import { queryOptions, useMutation, useQueryClient } from "@tanstack/react-query";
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
	return useMutation({
		mutationFn: ({ id, input }: { id: string; input: UserInput }) => api.updateUser(id, input),
		onSuccess: (user) => {
			queryClient.setQueryData(userKeys.detail(user.id), user);
			return queryClient.invalidateQueries({ queryKey: userKeys.all });
		},
	});
}
