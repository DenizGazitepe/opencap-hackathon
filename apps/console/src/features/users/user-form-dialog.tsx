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
import { teamsQuery } from "@/features/teams/queries";
import { api } from "@/shared/api";
import {
	isUserRole,
	roleLabel,
	roleLabels,
	userRoles,
	userStatuses,
	type User,
	type UserInput,
} from "./model";
import { useCreateUser, useUpdateUser } from "./queries";
import { userStatusLabel } from "./user-status-badge";

const NO_TEAM = "none";

/** New users default to "employee"; existing users keep their stored role, even a custom one. */
const roleOf = (user: User | undefined) => (user === undefined ? "employee" : user.role);

const toInput = (user: User | undefined): UserInput => ({
	name: user?.name ?? "",
	email: user?.email ?? "",
	role: roleOf(user),
	teamId: user?.teamId ?? null,
	status: user?.status ?? "invited",
	password: "",
});

function validate(input: UserInput) {
	return {
		name: input.name.trim().length < 2 ? "Enter the person's full name." : null,
		email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.email.trim())
			? null
			: "Enter a valid email address.",
	};
}

const statusItems = userStatuses.map((status) => ({
	value: status,
	label: userStatusLabel(status),
}));

const failed = (error: Error) =>
	toast.error("Could not save the user", { description: error.message });

/** Create or edit a user. Opens as a dialog; `user` switches it to edit mode. */
export function UserFormDialog({
	open,
	onOpenChange,
	user,
	onSaved,
}: {
	open: boolean;
	onOpenChange: (open: boolean) => void;
	user?: User;
	onSaved?: (user: User) => void;
}) {
	return (
		<Dialog open={open} onOpenChange={onOpenChange}>
			<DialogContent>
				{open ? (
					<UserForm user={user} onDone={() => onOpenChange(false)} onSaved={onSaved} />
				) : null}
			</DialogContent>
		</Dialog>
	);
}

function UserForm({
	user,
	onDone,
	onSaved,
}: {
	user: User | undefined;
	onDone: () => void;
	onSaved: ((user: User) => void) | undefined;
}) {
	const [input, setInput] = useState(() => toInput(user));
	const [submitted, setSubmitted] = useState(false);
	const teams = useQuery(teamsQuery());
	const teamItems = [
		{ value: NO_TEAM, label: "No team" },
		...(teams.data ?? []).map((team) => ({ value: team.id, label: team.name })),
	];
	const create = useCreateUser();
	const update = useUpdateUser();
	const pending = create.isPending || update.isPending;
	const errors = validate(input);
	const shown = submitted ? errors : { name: null, email: null };
	const set = <K extends keyof UserInput>(key: K, value: UserInput[K]) =>
		setInput((current) => ({ ...current, [key]: value }));

	const submit = (event: FormEvent) => {
		event.preventDefault();
		setSubmitted(true);
		if (errors.name !== null || errors.email !== null) return;
		const done = (saved: User) => {
			toast.success(user === undefined ? `Invited ${saved.name}` : `Saved ${saved.name}`);
			onSaved?.(saved);
			onDone();
		};
		if (user === undefined) create.mutate(input, { onSuccess: done, onError: failed });
		else update.mutate({ id: user.id, input }, { onSuccess: done, onError: failed });
	};

	return (
		<form onSubmit={submit} noValidate className="contents">
			<DialogHeader>
				<DialogTitle>
					{user === undefined ? "Invite user" : `Edit ${user.name}`}
				</DialogTitle>
				<DialogDescription>
					Role and team decide which knowledge bundles the person's agent may read.
				</DialogDescription>
			</DialogHeader>
			<DialogBody>
				<FormField id="user-name" label="Full name" error={shown.name}>
					<Input
						id="user-name"
						value={input.name}
						aria-invalid={shown.name !== null}
						onChange={(event) => set("name", event.target.value)}
					/>
				</FormField>
				<FormField id="user-email" label="Work email" error={shown.email}>
					<Input
						id="user-email"
						type="email"
						value={input.email}
						aria-invalid={shown.email !== null}
						onChange={(event) => set("email", event.target.value)}
					/>
				</FormField>
				<div className="grid grid-cols-2 gap-3">
					<FormField id="user-role" label="Role">
						<Select
							items={roleLabels}
							value={isUserRole(input.role) ? input.role : null}
							onValueChange={(value) => {
								if (isUserRole(value)) set("role", value);
							}}
						>
							<SelectTrigger id="user-role">
								<SelectValue placeholder={roleLabel(input.role)} />
							</SelectTrigger>
							<SelectContent>
								{userRoles.map((role) => (
									<SelectItem key={role} value={role}>
										{roleLabels[role]}
									</SelectItem>
								))}
							</SelectContent>
						</Select>
					</FormField>
					<FormField id="user-team" label="Team">
						<Select
							items={teamItems}
							value={input.teamId ?? NO_TEAM}
							onValueChange={(value) =>
								set("teamId", value === NO_TEAM ? null : value)
							}
						>
							<SelectTrigger id="user-team">
								<SelectValue />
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
				</div>
				{user === undefined || api.mode === "http" ? null : (
					<FormField id="user-status" label="Status">
						<Select
							items={statusItems}
							value={input.status}
							onValueChange={(value) => {
								const next = userStatuses.find((status) => status === value);
								if (next !== undefined) set("status", next);
							}}
						>
							<SelectTrigger id="user-status">
								<SelectValue />
							</SelectTrigger>
							<SelectContent>
								{statusItems.map((item) => (
									<SelectItem key={item.value} value={item.value}>
										{item.label}
									</SelectItem>
								))}
							</SelectContent>
						</Select>
					</FormField>
				)}
				<FormField
					id="user-password"
					label="Password"
					hint={
						user === undefined
							? "Optional. Required only for admin console sign-in."
							: "Leave blank to keep the current password."
					}
				>
					<Input
						id="user-password"
						type="password"
						autoComplete="new-password"
						value={input.password ?? ""}
						onChange={(event) => set("password", event.target.value)}
					/>
				</FormField>
			</DialogBody>
			<DialogFooter>
				<Button type="button" variant="ghost" onClick={onDone}>
					Cancel
				</Button>
				<Button type="submit" variant="primary" disabled={pending}>
					{pending ? "Saving…" : user === undefined ? "Send invite" : "Save changes"}
				</Button>
			</DialogFooter>
		</form>
	);
}
