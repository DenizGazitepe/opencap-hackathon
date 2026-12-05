import { TerminalIcon } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import {
	Dialog,
	DialogBody,
	DialogContent,
	DialogDescription,
	DialogHeader,
	DialogTitle,
	DialogTrigger,
} from "@/components/ui/dialog";

const installCommand =
	"claude plugin install opencap --marketplace https://github.com/DenizGazitepe/opencap-hackathon.git";

const configureCommand = "/plugin configure opencap@opencap-hackathon";

const installPrompt =
	`Install the OpenCap plugin by running this terminal command: ${installCommand}\n` +
	`After installation, tell me to run ${configureCommand} ` +
	"and paste my OpenCap agent session token into the masked field. Do not ask me to paste it into chat.";

const claudeCodeUrl = `claude-cli://open?q=${encodeURIComponent(installPrompt)}`;

export function ClaudeCodeInstall() {
	return (
		<Dialog>
			<DialogTrigger render={<Button size="sm" />}>
				<TerminalIcon />
				Install in Claude Code
			</DialogTrigger>
			<DialogContent>
				<DialogHeader>
					<DialogTitle>Install OpenCap</DialogTitle>
					<DialogDescription>
						Review the install prompt, then press Enter in Claude Code.
					</DialogDescription>
				</DialogHeader>
				<DialogBody>
					<div>
						<a href={claudeCodeUrl} className={buttonVariants({ variant: "primary" })}>
							<TerminalIcon />
							Open in Claude Code
						</a>
					</div>
					<div className="flex flex-col gap-1">
						<p className="text-xs text-ink-3">
							If Claude Code doesn’t open, run this in your terminal.
						</p>
						<code className="text-xs break-all text-ink select-all">
							{installCommand}
						</code>
					</div>
					<div className="flex flex-col gap-1">
						<p className="text-xs text-ink-3">
							After installation, run this inside Claude Code.
						</p>
						<code className="text-xs break-all text-ink select-all">
							{configureCommand}
						</code>
						<p className="text-xs text-ink-3">
							Ask the pitch team for your agent session token and paste it into the
							masked field.
						</p>
					</div>
				</DialogBody>
			</DialogContent>
		</Dialog>
	);
}
