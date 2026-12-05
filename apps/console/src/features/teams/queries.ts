import { queryOptions, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useCallback } from "react";
import { api } from "@/shared/api";
import type { TeamInput } from "./model";

export const teamKeys = {
	list: ["teams", "list"] as const,
};

export const teamsQuery = () =>
	queryOptions({
		queryKey: teamKeys.list,
		queryFn: () => api.listTeams(),
		staleTime: 5 * 60_000,
	});

export function usePutTeam() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: ({ id, input }: { id: string; input: TeamInput }) => api.putTeam(id, input),
		onSuccess: () => queryClient.invalidateQueries({ queryKey: teamKeys.list }),
	});
}

export function useDeleteTeam() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (id: string) => api.deleteTeam(id),
		onSuccess: () => queryClient.invalidateQueries({ queryKey: teamKeys.list }),
	});
}

/**
 * Team lookup by id, for owner and membership labels. The returned function
 * is stable until the team list changes, so table columns can depend on it.
 */
export function useTeamName() {
	const { data } = useQuery(teamsQuery());
	return useCallback(
		(id: string | null) =>
			id === null ? "No team" : (data?.find((team) => team.id === id)?.name ?? id),
		[data],
	);
}
