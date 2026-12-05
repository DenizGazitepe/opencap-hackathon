import { queryOptions } from "@tanstack/react-query";
import { api } from "@/shared/api";

export const accessRulesQuery = () =>
	queryOptions({ queryKey: ["access-rules", "list"], queryFn: () => api.listAccessRules() });
