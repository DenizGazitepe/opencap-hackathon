import { queryOptions, useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "@/shared/api";
import type { AccessRuleInput } from "./model";

export const accessKeys = {
	rules: ["access-rules", "list"] as const,
	logAll: ["access-log"] as const,
	log: (filter?: { sessionId?: string; userId?: string }) =>
		["access-log", filter?.userId ?? "", filter?.sessionId ?? ""] as const,
};

export const accessRulesQuery = () =>
	queryOptions({ queryKey: accessKeys.rules, queryFn: () => api.listAccessRules() });

export const accessLogQuery = (filter?: { sessionId?: string; userId?: string }) =>
	queryOptions({
		queryKey: accessKeys.log(filter),
		queryFn: () => api.listAccessLog(filter),
	});

const ACCESS_RULES_MUTATION_SCOPE = { id: "access-rules" } as const;

export function useCreateAccessRule() {
	const queryClient = useQueryClient();
	return useMutation({
		scope: ACCESS_RULES_MUTATION_SCOPE,
		mutationFn: (input: AccessRuleInput) => api.createAccessRule(input),
		onSuccess: () => queryClient.invalidateQueries({ queryKey: accessKeys.rules }),
	});
}

export function useUpdateAccessRule() {
	const queryClient = useQueryClient();
	return useMutation({
		scope: ACCESS_RULES_MUTATION_SCOPE,
		mutationFn: ({ ruleId, input }: { ruleId: number; input: AccessRuleInput }) =>
			api.updateAccessRule(ruleId, input),
		onSuccess: () => queryClient.invalidateQueries({ queryKey: accessKeys.rules }),
	});
}

export function useDeleteAccessRule() {
	const queryClient = useQueryClient();
	return useMutation({
		scope: ACCESS_RULES_MUTATION_SCOPE,
		mutationFn: (ruleId: number) => api.deleteAccessRule(ruleId),
		onSuccess: () => queryClient.invalidateQueries({ queryKey: accessKeys.rules }),
	});
}
