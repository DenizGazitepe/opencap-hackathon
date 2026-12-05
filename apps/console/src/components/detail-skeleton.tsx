import { Skeleton } from "@/components/ui/skeleton";

/** Pending state for detail pages: title line plus the two panel columns. */
export function DetailSkeleton() {
	return (
		<div aria-busy className="flex flex-col gap-5">
			<Skeleton className="h-5 w-56" />
			<div className="grid gap-4 lg:grid-cols-[5fr_7fr]">
				<Skeleton className="h-64 rounded-lg" />
				<Skeleton className="h-64 rounded-lg" />
			</div>
		</div>
	);
}
