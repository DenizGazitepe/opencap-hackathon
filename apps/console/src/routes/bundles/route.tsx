import { createFileRoute, Outlet } from "@tanstack/react-router";

export const Route = createFileRoute("/bundles")({
	staticData: { crumb: "Knowledge bundles" },
	component: Outlet,
});
