import { createFileRoute, Outlet } from "@tanstack/react-router";

export const Route = createFileRoute("/users")({
	staticData: { crumb: "Users" },
	component: Outlet,
});
