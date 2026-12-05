import { CheckIcon, CopyIcon, KeyRoundIcon, Trash2Icon } from "lucide-react";
import { type FormEvent, useState } from "react";
import { toast } from "sonner";
import { FormField } from "@/components/form-field";
import { Button } from "@/components/ui/button";
import {
	Dialog,
	DialogBody,
	DialogContent,
	DialogDescription,
	DialogFooter,
	DialogHeader,
	DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { formatDateTime } from "@/shared/format";
import type { IssuedAgentSession, User } from "./model";
import { useIssueSession, useRevokeSession } from "./queries";

/** Issue a one-time agent bearer token for a user, or revoke it. */
export function AgentSessionDialog({
	open,
	onOpenChange,
	user,
}: {
	open: boolean;
	onOpenChange: (open: boolean) => void;
	user: User;
}) {
	return (
		<Dialog open={open} onOpenChange={onOpenChange}>
			<DialogContent>
				{open ? <AgentSessionBody user={user} onDone={() => onOpenChange(false)} /> : null}
			</DialogContent>
		</Dialog>
	);
}

function AgentSessionBody({ user, onDone }: { user: User; onDone: () => void }) {
	const [hours, setHours] = useState("24");
	const [revokeId, setRevokeId] = useState("");
	const [issued, setIssued] = useState<IssuedAgentSession | null>(null);
	const [copied, setCopied] = useState(false);
	const issue = useIssueSession();
	const revoke = useRevokeSession();

	const parsedHours = Number(hours);
	const hoursError =
		hours.trim().length > 0 && (!Number.isFinite(parsedHours) || parsedHours <= 0)
			? "Enter a positive number of hours."
			: null;

	const submit = (event: FormEvent) => {
		event.preventDefault();
		if (hoursError !== null) return;
		issue.mutate(
			{
				userId: user.id,
				...(hours.trim().length > 0 ? { lifetimeHours: parsedHours } : {}),
			},
			{
				onSuccess: (session) => {
					setIssued(session);
					toast.success(`Issued agent token for ${user.name}`);
				},
				onError: (error) =>
					toast.error("Could not issue token", { description: error.message }),
			},
		);
	};

	const copyToken = async () => {
		if (issued === null) return;
		try {
			await navigator.clipboard.writeText(issued.token);
			setCopied(true);
			toast.success("Copied bearer token");
			setTimeout(() => setCopied(false), 1800);
		} catch {
			toast.error("Could not copy to clipboard");
		}
	};

	const handleRevoke = (sessionId: string) => {
		const trimmed = sessionId.trim();
		if (trimmed.length === 0) return;
		revoke.mutate(trimmed, {
			onSuccess: () => {
				toast.success("Revoked agent session");
				if (issued?.sessionId === trimmed) setIssued(null);
				setRevokeId("");
			},
			onError: (error) =>
				toast.error("Could not revoke session", { description: error.message }),
		});
	};

	if (issued !== null) {
		return (
			<>
				<DialogHeader>
					<DialogTitle>Agent token issued</DialogTitle>
					<DialogDescription>
						Copy this bearer token now. Only its hash is stored, so it cannot be shown
						again.
					</DialogDescription>
				</DialogHeader>
				<DialogBody>
					<div className="flex flex-col gap-2 rounded-callout bg-surface px-2.5 py-2.5 shadow-hairline">
						<div className="flex items-center justify-between gap-2">
							<span className="eyebrow">Bearer token</span>
							<Button size="sm" variant="ghost" onClick={() => void copyToken()}>
								{copied ? <CheckIcon /> : <CopyIcon />}
								{copied ? "Copied" : "Copy"}
							</Button>
						</div>
						<code className="break-all font-mono text-2xs text-ink">
							{issued.token}
						</code>
					</div>
					<div className="flex flex-col gap-1 text-2xs text-ink-3">
						<span>Session id: {issued.sessionId}</span>
						<span>Expires: {formatDateTime(issued.expiresAt)}</span>
					</div>
				</DialogBody>
				<DialogFooter>
					<Button
						type="button"
						variant="ghost"
						disabled={revoke.isPending}
						onClick={() => handleRevoke(issued.sessionId)}
					>
						<Trash2Icon />
						{revoke.isPending ? "Revoking…" : "Revoke session"}
					</Button>
					<Button type="button" variant="primary" onClick={onDone}>
						Done
					</Button>
				</DialogFooter>
			</>
		);
	}

	return (
		<form onSubmit={submit} noValidate className="contents">
			<DialogHeader>
				<DialogTitle>Agent tokens for {user.name}</DialogTitle>
				<DialogDescription>
					Issue an MCP bearer token acting as {user.name}, or revoke an existing session
					by id.
				</DialogDescription>
			</DialogHeader>
			<DialogBody>
				<FormField
					id="session-lifetime"
					label="Lifetime (hours)"
					hint="Leave blank to use the platform default."
					error={hoursError}
				>
					<Input
						id="session-lifetime"
						type="number"
						min={1}
						step="any"
						value={hours}
						aria-invalid={hoursError !== null}
						onChange={(event) => setHours(event.target.value)}
					/>
				</FormField>

				<div className="mt-2 border-t border-rule pt-3">
					<FormField
						id="revoke-session-id"
						label="Revoke existing session"
						hint="Paste a session id to invalidate its bearer token immediately."
					>
						<div className="flex items-center gap-2">
							<Input
								id="revoke-session-id"
								placeholder="Session id"
								value={revokeId}
								onChange={(event) => setRevokeId(event.target.value)}
							/>
							<Button
								type="button"
								variant="ghost"
								disabled={revoke.isPending || revokeId.trim().length === 0}
								onClick={() => handleRevoke(revokeId)}
							>
								<Trash2Icon />
								{revoke.isPending ? "Revoking…" : "Revoke"}
							</Button>
						</div>
					</FormField>
				</div>
			</DialogBody>
			<DialogFooter>
				<Button type="button" variant="ghost" disabled={issue.isPending} onClick={onDone}>
					Cancel
				</Button>
				<Button type="submit" variant="primary" disabled={issue.isPending}>
					<KeyRoundIcon />
					{issue.isPending ? "Issuing…" : "Issue token"}
				</Button>
			</DialogFooter>
		</form>
	);
}
