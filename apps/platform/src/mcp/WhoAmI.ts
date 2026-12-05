import { AuthSession, CurrentSession } from "@opencap/auth";
import * as Tool from "effect/ai/Tool";
import * as Toolkit from "effect/ai/Toolkit";

const WhoAmI = Tool.make("whoami", {
	description:
		"Shows who this agent session acts for: the user, their team and role, and when the session expires.",
	parameters: Tool.EmptyParams,
	success: AuthSession,
	dependencies: [CurrentSession],
});

export const WhoAmIToolkit = Toolkit.make(WhoAmI);

export const WhoAmIHandlers = WhoAmIToolkit.toLayer({
	whoami: () => CurrentSession,
});
