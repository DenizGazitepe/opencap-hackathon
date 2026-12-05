import { useQuery } from "@tanstack/react-query";
import { type FormEvent, useState } from "react";
import { toast } from "sonner";
import { FormField } from "@/components/form-field";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";
import {
	Sheet,
	SheetBody,
	SheetContent,
	SheetDescription,
	SheetFooter,
	SheetHeader,
	SheetTitle,
} from "@/components/ui/sheet";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { teamsQuery } from "@/features/teams/queries";
import { api } from "@/shared/api";
import type { Bundle, BundleGroup, BundleInput } from "./model";
import { useRegisterBundle, useUpdateBundle } from "./queries";

const NO_TEAM = "none";
const ID_PATTERN = /^(account|portfolio)\/[a-z0-9][a-z0-9-]*$/;

const toInput = (bundle: Bundle | undefined): BundleInput => ({
	id: bundle?.id ?? "",
	group: bundle?.group ?? "portfolio",
	title: bundle?.title ?? "",
	description: bundle?.description ?? "",
	ownerTeam: bundle?.ownerTeam ?? null,
	domains: bundle?.domains ?? [],
	source: bundle?.source ?? { kind: "git", repository: "", path: "", ref: "main" },
	mcpEnabled: bundle?.mcp.enabled ?? true,
});

const groupOf = (id: string): BundleGroup => (id.startsWith("account/") ? "account" : "portfolio");

function validate(input: BundleInput, requireSource: boolean) {
	return {
		id: ID_PATTERN.test(input.id) ? null : "Use account/<name> or portfolio/<name>, lowercase.",
		title: input.title.trim().length === 0 ? "Give the bundle a short title." : null,
		description:
			input.description.trim().length < 20
				? "Describe the bundle in a sentence; agents use it to choose bundles."
				: null,
		repository:
			requireSource && input.source.repository.trim().length === 0
				? "Enter the Git repository."
				: null,
		path:
			requireSource && input.source.path.trim().length === 0
				? "Enter the bundle folder in the repository."
				: null,
	};
}

const failed = (error: Error) =>
	toast.error("Could not save the bundle", { description: error.message });

/** Register (or edit) a knowledge bundle in a side sheet. */
export function BundleFormSheet({
	open,
	onOpenChange,
	bundle,
	onSaved,
}: {
	open: boolean;
	onOpenChange: (open: boolean) => void;
	bundle?: Bundle;
	onSaved?: (bundle: Bundle) => void;
}) {
	return (
		<Sheet open={open} onOpenChange={onOpenChange}>
			<SheetContent>
				{open ? (
					<BundleForm
						bundle={bundle}
						onDone={() => onOpenChange(false)}
						onSaved={onSaved}
					/>
				) : null}
			</SheetContent>
		</Sheet>
	);
}

function BundleForm({
	bundle,
	onDone,
	onSaved,
}: {
	bundle: Bundle | undefined;
	onDone: () => void;
	onSaved: ((bundle: Bundle) => void) | undefined;
}) {
	const editing = bundle !== undefined;
	const [input, setInput] = useState(() => toInput(bundle));
	const [submitted, setSubmitted] = useState(false);
	const teams = useQuery(teamsQuery());
	const ownerItems = [
		{ value: NO_TEAM, label: "No owner" },
		...(teams.data ?? []).map((team) => ({ value: team.id, label: team.name })),
	];
	const register = useRegisterBundle();
	const update = useUpdateBundle();
	const pending = register.isPending || update.isPending;
	const showMockFields = api.mode === "mock";
	const errors = validate(input, showMockFields);
	const shown = submitted
		? errors
		: { id: null, title: null, description: null, repository: null, path: null };
	const set = <K extends keyof BundleInput>(key: K, value: BundleInput[K]) =>
		setInput((current) => ({ ...current, [key]: value }));
	const setSource = (key: "repository" | "path" | "ref", value: string) =>
		setInput((current) => ({ ...current, source: { ...current.source, [key]: value } }));

	const submit = (event: FormEvent) => {
		event.preventDefault();
		setSubmitted(true);
		if (Object.values(errors).some((error) => error !== null)) return;
		const done = (saved: Bundle) => {
			toast.success(editing ? `Saved ${saved.title}` : `Registered ${saved.id}`, {
				description: editing
					? undefined
					: "Indexing started. Agents can use it once it is connected.",
			});
			onSaved?.(saved);
			onDone();
		};
		const payload = { ...input, group: groupOf(input.id) };
		if (editing)
			update.mutate({ id: bundle.id, input: payload }, { onSuccess: done, onError: failed });
		else register.mutate(payload, { onSuccess: done, onError: failed });
	};

	return (
		<form onSubmit={submit} noValidate className="flex min-h-0 flex-1 flex-col">
			<SheetHeader>
				<SheetTitle>{editing ? `Edit ${bundle.title}` : "Register bundle"}</SheetTitle>
				<SheetDescription>
					An OKF 0.2 bundle: a folder of Markdown concepts with frontmatter. Registration
					reads it from the source and indexes it for search.
				</SheetDescription>
			</SheetHeader>
			<SheetBody className="gap-3.5 px-(--pad-x) py-3.5">
				<FormField
					id="bundle-id"
					label="Bundle id"
					hint={
						editing
							? "The id is the citation prefix and cannot change."
							: "e.g. portfolio/security"
					}
					error={shown.id}
				>
					<Input
						id="bundle-id"
						disabled={editing}
						value={input.id}
						aria-invalid={shown.id !== null}
						onChange={(event) => set("id", event.target.value.trim().toLowerCase())}
					/>
				</FormField>
				<FormField id="bundle-title" label="Title" error={shown.title}>
					<Input
						id="bundle-title"
						value={input.title}
						aria-invalid={shown.title !== null}
						onChange={(event) => set("title", event.target.value)}
					/>
				</FormField>
				<FormField
					id="bundle-description"
					label="Description"
					hint="Plain language. Shown to sales colleagues when they pick bundles."
					error={shown.description}
				>
					<Textarea
						id="bundle-description"
						rows={3}
						value={input.description}
						aria-invalid={shown.description !== null}
						onChange={(event) => set("description", event.target.value)}
					/>
				</FormField>
				<div className={showMockFields ? "grid grid-cols-2 gap-3" : undefined}>
					<FormField id="bundle-owner" label="Owner team">
						<Select
							items={ownerItems}
							value={input.ownerTeam ?? NO_TEAM}
							onValueChange={(value) =>
								set("ownerTeam", value === NO_TEAM ? null : value)
							}
						>
							<SelectTrigger id="bundle-owner">
								<SelectValue />
							</SelectTrigger>
							<SelectContent>
								{ownerItems.map((item) => (
									<SelectItem key={item.value} value={item.value}>
										{item.label}
									</SelectItem>
								))}
							</SelectContent>
						</Select>
					</FormField>
					{showMockFields ? (
						<FormField
							id="bundle-domains"
							label="Knowledge domains"
							hint="Comma separated"
						>
							<Input
								id="bundle-domains"
								value={input.domains.join(", ")}
								onChange={(event) =>
									set(
										"domains",
										event.target.value
											.split(",")
											.map((domain) => domain.trimStart()),
									)
								}
								onBlur={() =>
									set(
										"domains",
										input.domains
											.map((domain) => domain.trim())
											.filter((domain) => domain !== ""),
									)
								}
							/>
						</FormField>
					) : null}
				</div>

				{showMockFields ? (
					<>
						<p className="eyebrow mt-2">Source</p>
						<FormField
							id="bundle-repository"
							label="Git repository"
							error={shown.repository}
						>
							<Input
								id="bundle-repository"
								placeholder="github.com/org/repo"
								value={input.source.repository}
								aria-invalid={shown.repository !== null}
								onChange={(event) => setSource("repository", event.target.value)}
							/>
						</FormField>
						<div className="grid grid-cols-[1fr_120px] gap-3">
							<FormField id="bundle-path" label="Folder" error={shown.path}>
								<Input
									id="bundle-path"
									placeholder="bundles/portfolio/security"
									value={input.source.path}
									aria-invalid={shown.path !== null}
									onChange={(event) => setSource("path", event.target.value)}
								/>
							</FormField>
							<FormField id="bundle-ref" label="Ref">
								<Input
									id="bundle-ref"
									value={input.source.ref}
									onChange={(event) => setSource("ref", event.target.value)}
								/>
							</FormField>
						</div>

						<p className="eyebrow mt-2">MCP</p>
						<label
							htmlFor="bundle-mcp"
							className="flex items-center justify-between gap-3 rounded-callout bg-surface px-2.5 py-2 shadow-hairline"
						>
							<span className="flex flex-col">
								<span className="text-base text-ink">Expose to agents</span>
								<span className="text-2xs text-ink-3">
									Users can select it for their session; access rules still apply.
								</span>
							</span>
							<Switch
								id="bundle-mcp"
								checked={input.mcpEnabled}
								onCheckedChange={(checked) => set("mcpEnabled", checked)}
							/>
						</label>
					</>
				) : null}
			</SheetBody>
			<SheetFooter>
				<Button type="button" variant="ghost" onClick={onDone}>
					Cancel
				</Button>
				<Button type="submit" variant="primary" disabled={pending}>
					{pending ? "Saving…" : editing ? "Save changes" : "Register bundle"}
				</Button>
			</SheetFooter>
		</form>
	);
}
