import { CheckIcon } from "lucide-react";
import { Badge, type BadgeTone } from "@/components/ui/badge";
import { cn } from "@/shared/utils";
import type { BundleStatus } from "./model";

const status: Record<BundleStatus, { label: string; tone: BadgeTone }> = {
	connected: { label: "Connected", tone: "ok" },
	syncing: { label: "Syncing", tone: "info" },
	stale: { label: "Stale", tone: "wait" },
	error: { label: "Sync failed", tone: "danger" },
	disabled: { label: "Disabled", tone: "neutral" },
};

export const bundleStatusLabel = (value: BundleStatus) => status[value].label;

/**
 * Status tag that cross-fades in place (250ms) as a sync moves
 * Syncing → Connected, like the Lio inbox rows (Reading → Read ✓).
 */
export function BundleStatusBadge({ value }: { value: BundleStatus }) {
	return (
		<Badge tone={status[value].tone} aria-live="polite">
			{value === "syncing" ? <SyncPip /> : null}
			{value === "connected" ? <CheckIcon strokeWidth={2.4} /> : null}
			{status[value].label}
		</Badge>
	);
}

/** The running ring from the Lio checks (`pul`: 700ms ease-in-out alternate). */
function SyncPip({ className }: { className?: string }) {
	return (
		<span
			aria-hidden
			className={cn(
				"size-1.5 rounded-full bg-accent shadow-(--ring-running)",
				"motion-safe:animate-[pulse-ring_700ms_ease-in-out_infinite_alternate]",
				className,
			)}
		/>
	);
}
