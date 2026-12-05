import { useQuery } from "@tanstack/react-query";
import { FilePlusIcon, FileTextIcon, SaveIcon, Trash2Icon } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Panel, PanelHeader } from "@/components/panel";
import { EmptyState, ErrorState } from "@/components/states";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { Textarea } from "@/components/ui/textarea";
import { formatBytes, formatDateTime } from "@/shared/format";
import { cn } from "@/shared/utils";
import {
	bundleFileQuery,
	bundleFilesQuery,
	useDeleteBundleFile,
	useSaveBundleFile,
} from "./queries";

export function BundleFilesPanel({ bundleId }: { bundleId: string }) {
	const filesQuery = useQuery(bundleFilesQuery(bundleId));
	const [selectedPath, setSelectedPath] = useState<string | null>(null);
	const [creating, setCreating] = useState(false);
	const [newPath, setNewPath] = useState("");
	const [draft, setDraft] = useState("");

	const files = filesQuery.data ?? [];
	const activePath = selectedPath ?? files[0]?.path ?? null;

	const fileQuery = useQuery({
		...bundleFileQuery(bundleId, activePath ?? ""),
		enabled: activePath !== null,
	});

	const saveFile = useSaveBundleFile(bundleId);
	const deleteFile = useDeleteBundleFile(bundleId);

	useEffect(() => {
		if (fileQuery.data !== undefined) {
			setDraft(fileQuery.data.content);
		}
	}, [fileQuery.data?.path, fileQuery.data?.etag, fileQuery.data?.content]);

	const isDirty = fileQuery.data !== undefined && draft !== fileQuery.data.content;

	const handleSave = () => {
		if (activePath === null) return;
		saveFile.mutate(
			{ path: activePath, content: draft },
			{
				onSuccess: () => toast.success(`Saved ${activePath}`),
				onError: (error) =>
					toast.error("Could not save file", { description: error.message }),
			},
		);
	};

	const handleCreate = () => {
		const trimmed = newPath.trim();
		if (trimmed.length === 0) return;
		const normalized = trimmed.endsWith(".md") ? trimmed : `${trimmed}.md`;
		const stem = normalized.split("/").at(-1)?.replace(/\.md$/, "") ?? "concept";
		const template = `---\ntype: Concept\ntitle: ${stem}\nsensitivity: internal\ntags: []\n---\n\n# ${stem}\n\n`;
		saveFile.mutate(
			{ path: normalized, content: template, createOnly: true },
			{
				onSuccess: () => {
					setSelectedPath(normalized);
					setCreating(false);
					setNewPath("");
					toast.success(`Created ${normalized}`);
				},
				onError: (error) =>
					toast.error("Could not create file", { description: error.message }),
			},
		);
	};

	const handleDelete = () => {
		if (activePath === null) return;
		const target = activePath;
		deleteFile.mutate(target, {
			onSuccess: () => {
				setSelectedPath(null);
				toast.success(`Deleted ${target}`);
			},
			onError: (error) =>
				toast.error("Could not delete file", { description: error.message }),
		});
	};

	return (
		<Panel className="mt-4">
			<PanelHeader icon={FileTextIcon} title="Files">
				<span className="text-2xs text-ink-3 tabular-nums">{files.length}</span>
				<Button
					size="sm"
					onClick={() => setCreating((open) => !open)}
					aria-expanded={creating}
				>
					<FilePlusIcon />
					New file
				</Button>
			</PanelHeader>

			{creating ? (
				<div className="flex items-center gap-2 border-b border-rule px-(--pad-x) py-2">
					<Input
						value={newPath}
						onChange={(event) => setNewPath(event.target.value)}
						onKeyDown={(event) => {
							if (event.key === "Enter") handleCreate();
							if (event.key === "Escape") setCreating(false);
						}}
						placeholder="e.g. notes/bid-strategy.md"
						aria-label="New file path"
						className="max-w-sm"
					/>
					<Button
						size="sm"
						variant="primary"
						disabled={saveFile.isPending || newPath.trim().length === 0}
						onClick={handleCreate}
					>
						Create
					</Button>
					<Button size="sm" onClick={() => setCreating(false)}>
						Cancel
					</Button>
				</div>
			) : null}

			{filesQuery.isError ? (
				<ErrorState
					title="Could not load bundle files"
					error={filesQuery.error}
					onRetry={() => void filesQuery.refetch()}
					className="py-8"
				/>
			) : filesQuery.isPending ? (
				<div className="flex flex-col gap-2 p-4">
					<Skeleton className="h-7 w-full" />
					<Skeleton className="h-7 w-full" />
					<Skeleton className="h-7 w-2/3" />
				</div>
			) : files.length === 0 ? (
				<EmptyState
					icon={FileTextIcon}
					title="No files in this bundle"
					hint="Create a Markdown file or upload a bundle to start editing concepts."
					className="py-10"
				/>
			) : (
				<div className="grid lg:grid-cols-[260px_minmax(0,1fr)]">
					<div
						role="listbox"
						aria-label="Bundle files"
						className="max-h-112 overflow-y-auto border-b border-rule lg:border-r lg:border-b-0"
					>
						{files.map((file) => {
							const active = file.path === activePath;
							return (
								<button
									key={file.path}
									type="button"
									role="option"
									aria-selected={active}
									onClick={() => setSelectedPath(file.path)}
									className={cn(
										"flex w-full items-center justify-between gap-2 border-b border-rule px-(--pad-x) py-2 text-left text-base transition-colors last:border-b-0",
										active
											? "bg-row-active text-ink"
											: "text-ink-2 hover:bg-surface hover:text-ink",
									)}
								>
									<span className="truncate font-mono text-2xs">{file.path}</span>
									<span className="shrink-0 text-2xs text-ink-3 tabular-nums">
										{formatBytes(file.sizeBytes)}
									</span>
								</button>
							);
						})}
					</div>

					<div className="flex flex-col">
						{activePath === null ? null : fileQuery.isError ? (
							<ErrorState
								title={`Could not read ${activePath}`}
								error={fileQuery.error}
								onRetry={() => void fileQuery.refetch()}
								className="py-8"
							/>
						) : fileQuery.isPending ? (
							<div className="flex flex-col gap-2 p-4">
								<Skeleton className="h-5 w-48" />
								<Skeleton className="h-64 w-full" />
							</div>
						) : (
							<>
								<div className="flex flex-wrap items-center justify-between gap-2 border-b border-rule px-(--pad-x) py-2">
									<div className="flex min-w-0 flex-col">
										<span className="truncate font-mono text-base text-ink">
											{fileQuery.data.path}
										</span>
										<span className="text-2xs text-ink-3 tabular-nums">
											{formatBytes(fileQuery.data.sizeBytes)} · Updated{" "}
											{formatDateTime(fileQuery.data.updatedAt)}
										</span>
									</div>
									<div className="flex items-center gap-2">
										<Button
											size="sm"
											disabled={deleteFile.isPending}
											onClick={handleDelete}
										>
											<Trash2Icon />
											Delete
										</Button>
										<Button
											size="sm"
											variant="primary"
											disabled={!isDirty || saveFile.isPending}
											onClick={handleSave}
										>
											<SaveIcon />
											{saveFile.isPending ? "Saving" : "Save"}
										</Button>
									</div>
								</div>
								<div className="p-(--pad-x)">
									<Textarea
										value={draft}
										onChange={(event) => setDraft(event.target.value)}
										aria-label={`Markdown content of ${activePath}`}
										className="min-h-80 font-mono text-xs leading-relaxed"
									/>
								</div>
							</>
						)}
					</div>
				</div>
			)}
		</Panel>
	);
}
