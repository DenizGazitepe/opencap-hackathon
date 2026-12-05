import { useQuery } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import {
	PlugIcon,
	PlusIcon,
	ServerIcon,
	SlidersHorizontalIcon,
	Trash2Icon,
	UsersIcon,
} from "lucide-react";
import { type FormEvent, useState } from "react";
import { toast } from "sonner";
import { FilterTabs } from "@/components/data-table/toolbar";
import { FormField } from "@/components/form-field";
import { PageHeader } from "@/components/layout/page-header";
import { KeyValue, KeyValueList, Panel, PanelHeader } from "@/components/panel";
import { EmptyState, ErrorState } from "@/components/states";
import { Badge } from "@/components/ui/badge";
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
import { Skeleton } from "@/components/ui/skeleton";
import type { Team } from "@/features/teams/model";
import { teamsQuery, useDeleteTeam, usePutTeam } from "@/features/teams/queries";
import { api } from "@/shared/api";
import { useTheme } from "@/shared/theme";

export const Route = createFileRoute("/settings")({
	staticData: { crumb: "Settings" },
	component: SettingsPage,
});

function SettingsPage() {
	const teams = useQuery(teamsQuery());
	const deleteTeam = useDeleteTeam();
	const [addTeamOpen, setAddTeamOpen] = useState(false);
	const [deletingTeamId, setDeletingTeamId] = useState<string | null>(null);

	const handleDeleteTeam = (team: Team) => {
		setDeletingTeamId(team.id);
		deleteTeam.mutate(team.id, {
			onSuccess: () => toast.success(`Deleted team ${team.name}`),
			onError: (error) =>
				toast.error("Could not delete team", {
					description:
						error.message === "Conflict"
							? "This team still owns one or more bundles."
							: error.message,
				}),
			onSettled: () => setDeletingTeamId(null),
		});
	};

	return (
		<>
			<PageHeader
				title="Settings"
				description="Teams, platform connection, and console preferences."
			/>
			<div className="flex max-w-3xl flex-col gap-4">
				<Panel>
					<PanelHeader
						icon={UsersIcon}
						title="Teams"
						actions={
							<Button size="sm" variant="ghost" onClick={() => setAddTeamOpen(true)}>
								<PlusIcon />
								Add team
							</Button>
						}
					>
						<span className="text-2xs text-ink-3 tabular-nums">
							{teams.data?.length ?? 0}
						</span>
					</PanelHeader>
					{teams.isError ? (
						<ErrorState
							title="Could not load teams"
							error={teams.error}
							onRetry={() => void teams.refetch()}
							className="py-8"
						/>
					) : teams.isPending ? (
						<div className="flex flex-col gap-3 px-(--pad-x) py-3.5">
							<Skeleton className="h-3 w-1/2" />
							<Skeleton className="h-3 w-2/3" />
						</div>
					) : teams.data.length === 0 ? (
						<EmptyState
							icon={UsersIcon}
							title="No teams yet"
							hint="Create a team to assign bundle ownership and team-level access rules."
							className="py-8"
						/>
					) : (
						<ul>
							{teams.data.map((team) => (
								<li
									key={team.id}
									className="flex items-center gap-3 border-b border-dashed border-rule px-(--pad-x) py-2.5 last:border-b-0"
								>
									<span className="flex min-w-0 flex-1 flex-col leading-tight">
										<span className="truncate text-sm text-ink">
											{team.name}
										</span>
										<span className="truncate text-2xs text-ink-3">
											{team.id}
											{team.description ? ` · ${team.description}` : ""}
										</span>
									</span>
									<Button
										size="icon-sm"
										variant="ghost"
										aria-label={`Delete team ${team.name}`}
										disabled={deletingTeamId === team.id}
										onClick={() => handleDeleteTeam(team)}
									>
										<Trash2Icon />
									</Button>
								</li>
							))}
						</ul>
					)}
				</Panel>
				<Panel>
					<PanelHeader icon={ServerIcon} title="Management API" />
					<KeyValueList>
						<KeyValue label="Data source">
							{api.mode === "mock" ? (
								<span className="flex items-center gap-2">
									<Badge tone="wait">Mock data</Badge>
									<span className="text-callout text-ink-3">
										In-memory, resets on reload
									</span>
								</span>
							) : (
								<Badge tone="ok">Platform API</Badge>
							)}
						</KeyValue>
						<KeyValue label="Contract">
							<span className="text-ink-2">
								ConsoleApi · src/shared/api/console-api.ts
							</span>
						</KeyValue>
						<KeyValue label="Schema">
							<span className="text-ink-2">@opencap/db (D1, Drizzle)</span>
						</KeyValue>
					</KeyValueList>
				</Panel>
				<Panel>
					<PanelHeader icon={PlugIcon} title="Agent connection" />
					<KeyValueList>
						<KeyValue label="MCP endpoint">
							<span className="text-ink-2">/mcp on the Platform Worker</span>
						</KeyValue>
						<KeyValue label="Protocol">
							<span className="text-ink-2">MCP 2026-07-28, sessionless HTTP</span>
						</KeyValue>
						<KeyValue label="Bundle scope">
							<span className="text-ink-2">
								Per session, selected by the user; access rules always apply
							</span>
						</KeyValue>
					</KeyValueList>
				</Panel>
				<Panel>
					<PanelHeader icon={SlidersHorizontalIcon} title="Interface" />
					<KeyValueList>
						<KeyValue label="Theme">
							<ThemeSetting />
						</KeyValue>
						<KeyValue label="Motion">
							Follows the system's reduced-motion setting
						</KeyValue>
						<KeyValue label="Sidebar">
							<span className="text-ink-2">
								Toggle with{" "}
								<kbd className="rounded-xs bg-surface-2 px-1 text-2xs">Ctrl</kbd>{" "}
								<kbd className="rounded-xs bg-surface-2 px-1 text-2xs">B</kbd>
							</span>
						</KeyValue>
					</KeyValueList>
				</Panel>
			</div>
			<TeamFormDialog open={addTeamOpen} onOpenChange={setAddTeamOpen} />
		</>
	);
}

function ThemeSetting() {
	const { preference, setPreference } = useTheme();
	return (
		<FilterTabs
			label="Theme"
			value={preference}
			onChange={setPreference}
			options={[
				{ value: "system", label: "System" },
				{ value: "light", label: "Light" },
				{ value: "dark", label: "Dark" },
			]}
		/>
	);
}

function TeamFormDialog({
	open,
	onOpenChange,
}: {
	open: boolean;
	onOpenChange: (open: boolean) => void;
}) {
	return (
		<Dialog open={open} onOpenChange={onOpenChange}>
			<DialogContent>
				{open ? <TeamForm onDone={() => onOpenChange(false)} /> : null}
			</DialogContent>
		</Dialog>
	);
}

function TeamForm({ onDone }: { onDone: () => void }) {
	const [id, setId] = useState("");
	const [name, setName] = useState("");
	const [description, setDescription] = useState("");
	const [submitted, setSubmitted] = useState(false);
	const putTeam = usePutTeam();

	const idError =
		submitted && !/^[a-z0-9][a-z0-9-]*$/.test(id.trim())
			? "Use lowercase letters, numbers, and hyphens (e.g. team-security)."
			: null;
	const nameError = submitted && name.trim().length === 0 ? "Enter a team name." : null;

	const submit = (event: FormEvent) => {
		event.preventDefault();
		setSubmitted(true);
		if (!/^[a-z0-9][a-z0-9-]*$/.test(id.trim()) || name.trim().length === 0) return;
		putTeam.mutate(
			{
				id: id.trim(),
				input: {
					name: name.trim(),
					description: description.trim() || null,
				},
			},
			{
				onSuccess: (saved) => {
					toast.success(`Saved team ${saved.name}`);
					onDone();
				},
				onError: (error) =>
					toast.error("Could not save team", { description: error.message }),
			},
		);
	};

	return (
		<form onSubmit={submit} noValidate className="contents">
			<DialogHeader>
				<DialogTitle>Add team</DialogTitle>
				<DialogDescription>
					Teams own knowledge bundles and can be targeted by access rules.
				</DialogDescription>
			</DialogHeader>
			<DialogBody>
				<FormField id="team-id" label="Team id" hint="e.g. team-security" error={idError}>
					<Input
						id="team-id"
						value={id}
						aria-invalid={idError !== null}
						onChange={(event) => setId(event.target.value.trim().toLowerCase())}
					/>
				</FormField>
				<FormField id="team-name" label="Name" error={nameError}>
					<Input
						id="team-name"
						value={name}
						aria-invalid={nameError !== null}
						onChange={(event) => setName(event.target.value)}
					/>
				</FormField>
				<FormField id="team-description" label="Description" hint="Optional">
					<Input
						id="team-description"
						value={description}
						onChange={(event) => setDescription(event.target.value)}
					/>
				</FormField>
			</DialogBody>
			<DialogFooter>
				<Button type="button" variant="ghost" onClick={onDone}>
					Cancel
				</Button>
				<Button type="submit" variant="primary" disabled={putTeam.isPending}>
					{putTeam.isPending ? "Saving…" : "Save team"}
				</Button>
			</DialogFooter>
		</form>
	);
}
