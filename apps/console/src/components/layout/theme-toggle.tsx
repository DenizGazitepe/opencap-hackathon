import { MoonIcon, SunIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { useTheme } from "@/shared/theme";

/** Top-bar switch between the light and dark theme (an explicit choice; Settings offers "System"). */
export function ThemeToggle() {
	const { resolved, setPreference } = useTheme();
	const next = resolved === "dark" ? "light" : "dark";
	const label = next === "light" ? "Switch to light theme" : "Switch to dark theme";
	return (
		<Tooltip>
			<TooltipTrigger
				render={
					<Button
						variant="ghost"
						size="icon-sm"
						aria-label={label}
						onClick={() => setPreference(next)}
					/>
				}
			>
				{resolved === "dark" ? <SunIcon /> : <MoonIcon />}
			</TooltipTrigger>
			<TooltipContent side="bottom" align="end">
				{label}
			</TooltipContent>
		</Tooltip>
	);
}
