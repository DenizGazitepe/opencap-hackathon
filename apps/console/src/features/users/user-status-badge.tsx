import { Badge, type BadgeTone } from "@/components/ui/badge";
import type { UserStatus } from "./model";

const status: Record<UserStatus, { label: string; tone: BadgeTone }> = {
	active: { label: "Active", tone: "ok" },
	invited: { label: "Invited", tone: "info" },
	suspended: { label: "Suspended", tone: "neutral" },
};

export function UserStatusBadge({ value }: { value: UserStatus }) {
	return <Badge tone={status[value].tone}>{status[value].label}</Badge>;
}

export const userStatusLabel = (value: UserStatus) => status[value].label;
