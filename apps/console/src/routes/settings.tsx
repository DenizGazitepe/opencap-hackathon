import { createFileRoute } from "@tanstack/react-router";
import { PlugIcon, ServerIcon, SlidersHorizontalIcon } from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { KeyValue, KeyValueList, Panel, PanelHeader } from "@/components/panel";
import { Badge } from "@/components/ui/badge";
import { FilterTabs } from "@/components/data-table/toolbar";
import { api } from "@/shared/api";
import { useTheme } from "@/shared/theme";

export const Route = createFileRoute("/settings")({
	staticData: { crumb: "Settings" },
	component: SettingsPage,
});

/** Read-only for now: shows how the console and agents connect to the platform. */
function SettingsPage() {
	return (
		<>
			<PageHeader
				title="Settings"
				description="How the console and agents connect to the platform."
			/>
			<div className="flex max-w-3xl flex-col gap-4">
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
