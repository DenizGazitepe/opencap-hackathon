import { queryOptions, useQuery } from "@tanstack/react-query";
import { useCallback } from "react";
import { api } from "@/shared/api";

export const teamsQuery = () =>
	queryOptions({
		queryKey: ["teams", "list"],
		queryFn: () => api.listTeams(),
		staleTime: 5 * 60_000,
	});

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
