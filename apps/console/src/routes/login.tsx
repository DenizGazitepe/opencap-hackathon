import { createFileRoute, redirect, useNavigate, useRouter } from "@tanstack/react-router";
import { CircleAlertIcon, LockIcon } from "lucide-react";
import { type FormEvent, useState } from "react";
import { ClaudeCodeInstall } from "@/components/claude-code-install";
import { FormField } from "@/components/form-field";
import { Panel, PanelHeader } from "@/components/panel";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useLogin } from "@/features/users/queries";
import { api } from "@/shared/api";

type LoginSearch = { redirect?: string };

const safeRedirect = (value: unknown): string | undefined => {
	if (typeof value !== "string" || !value.startsWith("/")) return undefined;
	const origin = typeof window === "undefined" ? "http://localhost" : window.location.origin;
	try {
		const resolved = new URL(value, origin);
		if (
			resolved.origin !== origin ||
			resolved.pathname.startsWith("//") ||
			resolved.pathname.startsWith("/login")
		) {
			return undefined;
		}
		return `${resolved.pathname}${resolved.search}${resolved.hash}`;
	} catch {
		return undefined;
	}
};

export const Route = createFileRoute("/login")({
	validateSearch: (search: Record<string, unknown>): LoginSearch => {
		const target = safeRedirect(search["redirect"]);
		return target === undefined ? {} : { redirect: target };
	},
	beforeLoad: ({ search }) => {
		if (api.isAuthenticated()) {
			throw search.redirect === undefined
				? redirect({ to: "/", replace: true })
				: redirect({ href: search.redirect, reloadDocument: true, replace: true });
		}
	},
	component: LoginPage,
});

function LoginPage() {
	const { redirect: redirectTo } = Route.useSearch();
	const navigate = useNavigate();
	const router = useRouter();
	const login = useLogin();
	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");
	const [submitted, setSubmitted] = useState(false);

	const emailError =
		submitted && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
			? "Enter your admin email address."
			: null;
	const passwordError = submitted && password.length === 0 ? "Enter your password." : null;

	const submit = (event: FormEvent) => {
		event.preventDefault();
		setSubmitted(true);
		if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) || password.length === 0) {
			return;
		}
		login.mutate(
			{ email, password },
			{
				onSuccess: () => {
					if (redirectTo === undefined) {
						void navigate({ to: "/", replace: true });
					} else {
						router.history.replace(redirectTo);
					}
				},
			},
		);
	};

	return (
		<main className="grid min-h-svh place-items-center bg-canvas px-4 py-8">
			<div className="flex w-full max-w-sm flex-col gap-4">
				<div className="flex items-center gap-2.5 px-1">
					<span
						aria-hidden
						className="grid size-(--h-chip) shrink-0 place-items-center rounded-xs bg-primary text-2xs font-semibold text-on-light"
					>
						OC
					</span>
					<div className="flex flex-col leading-tight">
						<h1 className="text-lg font-medium text-ink">OpenCap Console</h1>
						<p className="text-2xs text-ink-3">Admin sign-in</p>
					</div>
				</div>

				<Panel>
					<PanelHeader icon={LockIcon} title="Sign in" />
					<form
						onSubmit={submit}
						noValidate
						className="flex flex-col gap-3.5 px-(--pad-x) py-4"
					>
						{login.error === null ? null : (
							<div
								role="alert"
								className="flex items-start gap-2 rounded-callout bg-danger-bg px-2.5 py-2 text-callout text-ink-2"
							>
								<CircleAlertIcon className="mt-px size-icon-sm shrink-0 text-danger" />
								<span>
									{login.error.message === "Unauthorized"
										? "Invalid email or password."
										: login.error.message}
								</span>
							</div>
						)}
						<FormField id="login-email" label="Email" error={emailError}>
							<Input
								id="login-email"
								type="email"
								autoComplete="email"
								value={email}
								aria-invalid={emailError !== null}
								onChange={(event) => setEmail(event.target.value)}
							/>
						</FormField>
						<FormField id="login-password" label="Password" error={passwordError}>
							<Input
								id="login-password"
								type="password"
								autoComplete="current-password"
								value={password}
								aria-invalid={passwordError !== null}
								onChange={(event) => setPassword(event.target.value)}
							/>
						</FormField>
						<Button
							type="submit"
							variant="primary"
							disabled={login.isPending}
							className="mt-1 w-full justify-center"
						>
							{login.isPending ? "Signing in…" : "Sign in"}
						</Button>
					</form>
				</Panel>
				<div className="flex justify-center">
					<ClaudeCodeInstall />
				</div>
			</div>
		</main>
	);
}
