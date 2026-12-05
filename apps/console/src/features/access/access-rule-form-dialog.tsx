import { useQuery } from "@tanstack/react-query";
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
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { teamsQuery } from "@/features/teams/queries";
import { roleLabels, userRoles } from "@/features/users/model";
import { usersQuery } from "@/features/users/queries";
import {
	type AccessRule,
	type AccessRuleInput,
	ruleEffects,
	sensitivityLevels,
	subjectKinds,
} from "./model";
import { useCreateAccessRule, useUpdateAccessRule } from "./queries";

const ALL_LEVELS = "all";

const subjectKindLabels: Record<AccessRuleInput["subjectKind"], string> = {
	everyone: "Everyone",
	team: "Team",
	role: "Role",
	user: "User",
};

const effectLabels: Record<AccessRuleInput["effect"], string> = {
	allow: "Allow",
	deny: "Deny",
};

const sensitivityLabels = {
	[ALL_LEVELS]: "All levels",
	public: "Public",
	internal: "Internal",
	confidential: "Confidential",
} as const;

export type AccessRuleDefaults = Partial<AccessRuleInput>;

/** Create or edit an access policy rule in a dialog. */
export function AccessRuleFormDialog({
	open,
	onOpenChange,
	rule,
	defaults,
	onSaved,
}: {
	open: boolean;
	onOpenChange: (open: boolean) => void;
	rule?: AccessRule | undefined;
	defaults?: AccessRuleDefaults;
	onSaved?: (rule: AccessRule) => void;
}) {
	return (
		<Dialog open={open} onOpenChange={onOpenChange}>
			<DialogContent>
				{open ? (
					<AccessRuleForm
						rule={rule}
						defaults={defaults}
						onDone={() => onOpenChange(false)}
						onSaved={onSaved}
					/>
				) : null}
			</DialogContent>
		</Dialog>
	);
}

const initialRuleInput = (
	rule: AccessRule | undefined,
	defaults: AccessRuleDefaults | undefined,
): AccessRuleInput => {
	const base = rule ?? defaults;
	return {
		subjectKind: base?.subjectKind ?? "team",
		subjectId: base?.subjectId ?? null,
		bundlePattern: base?.bundlePattern ?? "*",
		sensitivity: base?.sensitivity ?? null,
		effect: base?.effect ?? "allow",
		reason: base?.reason ?? "",
	};
};

function AccessRuleForm({
	rule,
	defaults,
	onDone,
	onSaved,
}: {
	rule: AccessRule | undefined;
	defaults: AccessRuleDefaults | undefined;
	onDone: () => void;
	onSaved: ((rule: AccessRule) => void) | undefined;
}) {
	const editing = rule !== undefined;
	const [input, setInput] = useState<AccessRuleInput>(() => initialRuleInput(rule, defaults));
	const [submitted, setSubmitted] = useState(false);

	const teams = useQuery(teamsQuery());
	const users = useQuery(usersQuery());
	const create = useCreateAccessRule();
	const update = useUpdateAccessRule();
	const pending = create.isPending || update.isPending;

	const set = <K extends keyof AccessRuleInput>(key: K, value: AccessRuleInput[K]) =>
		setInput((current) => ({ ...current, [key]: value }));

	const errors = {
		subjectId:
			input.subjectKind !== "everyone" &&
			(input.subjectId === null || input.subjectId.trim().length === 0)
				? `Select a ${input.subjectKind}.`
				: null,
		bundlePattern:
			input.bundlePattern.trim().length === 0
				? "Enter *, prefix/*, or a bundle id such as account/ferrostahl."
				: null,
		reason:
			input.reason.trim().length === 0
				? "Explain why this rule exists so admins can audit it later."
				: null,
	};
	const shown = submitted ? errors : { subjectId: null, bundlePattern: null, reason: null };

	const submit = (event: FormEvent) => {
		event.preventDefault();
		setSubmitted(true);
		if (Object.values(errors).some((error) => error !== null)) return;
		const payload: AccessRuleInput = {
			...input,
			subjectId: input.subjectKind === "everyone" ? null : input.subjectId,
			bundlePattern: input.bundlePattern.trim(),
			reason: input.reason.trim(),
		};
		const done = (saved: AccessRule) => {
			toast.success(editing ? `Updated rule #${saved.id}` : "Added access rule");
			onSaved?.(saved);
			onDone();
		};
		const onError = (error: Error) =>
			toast.error(editing ? "Could not update rule" : "Could not create rule", {
				description: error.message,
			});
		if (editing)
			update.mutate({ ruleId: rule.id, input: payload }, { onSuccess: done, onError });
		else create.mutate(payload, { onSuccess: done, onError });
	};

	const teamItems = (teams.data ?? []).map((team) => ({ value: team.id, label: team.name }));
	const userItems = (users.data ?? []).map((user) => ({
		value: user.id,
		label: `${user.name} (${user.id})`,
	}));
	const customRoles = Array.from(
		new Set(
			(users.data ?? [])
				.map((user) => user.role)
				.filter(
					(role): role is string =>
						role !== null &&
						role.length > 0 &&
						!(userRoles as ReadonlyArray<string>).includes(role),
				),
		),
	);
	const roleItems = [
		...userRoles.map((role) => ({ value: role, label: roleLabels[role] })),
		...customRoles.map((role) => ({ value: role, label: role })),
	];

	return (
		<form onSubmit={submit} noValidate className="contents">
			<DialogHeader>
				<DialogTitle>{editing ? `Edit rule #${rule.id}` : "Add access rule"}</DialogTitle>
				<DialogDescription>
					Default deny: access needs a matching allow rule and no matching deny rule.
				</DialogDescription>
			</DialogHeader>
			<DialogBody>
				<FormField id="rule-effect" label="Effect">
					<Select
						items={effectLabels}
						value={input.effect}
						onValueChange={(value) => {
							const next = ruleEffects.find((item) => item === value);
							if (next !== undefined) set("effect", next);
						}}
					>
						<SelectTrigger id="rule-effect">
							<SelectValue />
						</SelectTrigger>
						<SelectContent>
							{ruleEffects.map((effect) => (
								<SelectItem key={effect} value={effect}>
									{effectLabels[effect]}
								</SelectItem>
							))}
						</SelectContent>
					</Select>
				</FormField>

				<div className="grid grid-cols-2 gap-3">
					<FormField id="rule-subject-kind" label="Subject">
						<Select
							items={subjectKindLabels}
							value={input.subjectKind}
							onValueChange={(value) => {
								const next = subjectKinds.find((item) => item === value);
								if (next !== undefined) {
									setInput((current) => ({
										...current,
										subjectKind: next,
										subjectId: null,
									}));
								}
							}}
						>
							<SelectTrigger id="rule-subject-kind">
								<SelectValue />
							</SelectTrigger>
							<SelectContent>
								{subjectKinds.map((kind) => (
									<SelectItem key={kind} value={kind}>
										{subjectKindLabels[kind]}
									</SelectItem>
								))}
							</SelectContent>
						</Select>
					</FormField>

					{input.subjectKind === "everyone" ? (
						<FormField id="rule-subject-none" label="Target">
							<Input id="rule-subject-none" value="All signed-in users" disabled />
						</FormField>
					) : input.subjectKind === "team" ? (
						<FormField id="rule-subject-id" label="Team" error={shown.subjectId}>
							<Select
								items={teamItems}
								value={input.subjectId}
								onValueChange={(value) => set("subjectId", value)}
							>
								<SelectTrigger id="rule-subject-id">
									<SelectValue placeholder="Choose team" />
								</SelectTrigger>
								<SelectContent>
									{teamItems.map((item) => (
										<SelectItem key={item.value} value={item.value}>
											{item.label}
										</SelectItem>
									))}
								</SelectContent>
							</Select>
						</FormField>
					) : input.subjectKind === "role" ? (
						<FormField id="rule-subject-id" label="Role" error={shown.subjectId}>
							<Select
								items={roleItems}
								value={input.subjectId}
								onValueChange={(value) => set("subjectId", value)}
							>
								<SelectTrigger id="rule-subject-id">
									<SelectValue placeholder="Choose role" />
								</SelectTrigger>
								<SelectContent>
									{roleItems.map((item) => (
										<SelectItem key={item.value} value={item.value}>
											{item.label}
										</SelectItem>
									))}
								</SelectContent>
							</Select>
						</FormField>
					) : (
						<FormField id="rule-subject-id" label="User" error={shown.subjectId}>
							<Select
								items={userItems}
								value={input.subjectId}
								onValueChange={(value) => set("subjectId", value)}
							>
								<SelectTrigger id="rule-subject-id">
									<SelectValue placeholder="Choose user" />
								</SelectTrigger>
								<SelectContent>
									{userItems.map((item) => (
										<SelectItem key={item.value} value={item.value}>
											{item.label}
										</SelectItem>
									))}
								</SelectContent>
							</Select>
						</FormField>
					)}
				</div>

				<div className="grid grid-cols-2 gap-3">
					<FormField
						id="rule-bundle-pattern"
						label="Bundle pattern"
						hint="*, portfolio/*, account/*, or bundle id"
						error={shown.bundlePattern}
					>
						<Input
							id="rule-bundle-pattern"
							value={input.bundlePattern}
							aria-invalid={shown.bundlePattern !== null}
							onChange={(event) => set("bundlePattern", event.target.value)}
						/>
					</FormField>
					<FormField id="rule-sensitivity" label="Sensitivity">
						<Select
							items={sensitivityLabels}
							value={input.sensitivity ?? ALL_LEVELS}
							onValueChange={(value) => {
								if (value === ALL_LEVELS) {
									set("sensitivity", null);
									return;
								}
								const next = sensitivityLevels.find((level) => level === value);
								if (next !== undefined) set("sensitivity", next);
							}}
						>
							<SelectTrigger id="rule-sensitivity">
								<SelectValue />
							</SelectTrigger>
							<SelectContent>
								<SelectItem value={ALL_LEVELS}>All levels</SelectItem>
								{sensitivityLevels.map((level) => (
									<SelectItem key={level} value={level}>
										{sensitivityLabels[level]}
									</SelectItem>
								))}
							</SelectContent>
						</Select>
					</FormField>
				</div>

				<FormField id="rule-reason" label="Reason" error={shown.reason}>
					<Textarea
						id="rule-reason"
						rows={2}
						placeholder="e.g. Account team manages its own confidential account content"
						value={input.reason}
						aria-invalid={shown.reason !== null}
						onChange={(event) => set("reason", event.target.value)}
					/>
				</FormField>
			</DialogBody>
			<DialogFooter>
				<Button type="button" variant="ghost" onClick={onDone}>
					Cancel
				</Button>
				<Button type="submit" variant="primary" disabled={pending}>
					{pending ? "Saving…" : editing ? "Save changes" : "Add rule"}
				</Button>
			</DialogFooter>
		</form>
	);
}
