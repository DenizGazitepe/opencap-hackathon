import * as Effect from "effect/Effect";
import * as Schema from "effect/Schema";
import * as Tool from "effect/ai/Tool";
import * as Toolkit from "effect/ai/Toolkit";

const Hello = Tool.make("hello", {
	description:
		"Greets someone by name. Use it to check that the platform's MCP server is reachable.",
	parameters: Schema.Struct({
		name: Schema.String.annotate({ description: "Who to greet, e.g. 'Ada'" }),
	}),
	success: Schema.String,
});

export const HelloToolkit = Toolkit.make(Hello);

export const HelloHandlers = HelloToolkit.toLayer({
	hello: ({ name }) => Effect.succeed(`Hello, ${name}! The OpenCap platform is listening.`),
});
