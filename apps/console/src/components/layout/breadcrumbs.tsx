import { Link, useMatches } from "@tanstack/react-router";
import { Fragment } from "react";
import {
	Breadcrumb,
	BreadcrumbItem,
	BreadcrumbLink,
	BreadcrumbList,
	BreadcrumbPage,
	BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";

declare module "@tanstack/react-router" {
	interface StaticDataRouteOption {
		/** Breadcrumb label for this route; detail routes return `crumb` from their loader instead. */
		crumb?: string;
	}
}

const loaderCrumb = (data: unknown) =>
	typeof data === "object" && data !== null && "crumb" in data && typeof data.crumb === "string"
		? data.crumb
		: undefined;

/** Breadcrumbs from the matched routes: `staticData.crumb` or a loader's `{ crumb }`. */
export function Breadcrumbs() {
	const crumbs = useMatches({
		select: (matches) =>
			matches.flatMap((match) => {
				const label = match.staticData.crumb ?? loaderCrumb(match.loaderData);
				return label === undefined
					? []
					: [{ id: match.id, label, pathname: match.pathname }];
			}),
	});

	return (
		<Breadcrumb className="min-w-0">
			<BreadcrumbList>
				{crumbs.map((crumb, index) => (
					<Fragment key={crumb.id}>
						{index > 0 ? <BreadcrumbSeparator /> : null}
						<BreadcrumbItem>
							{index === crumbs.length - 1 ? (
								<BreadcrumbPage>{crumb.label}</BreadcrumbPage>
							) : (
								<BreadcrumbLink asChild>
									<Link to={crumb.pathname}>{crumb.label}</Link>
								</BreadcrumbLink>
							)}
						</BreadcrumbItem>
					</Fragment>
				))}
			</BreadcrumbList>
		</Breadcrumb>
	);
}
