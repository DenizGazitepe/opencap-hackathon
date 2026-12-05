import {
	columnFilteringFeature,
	createFilteredRowModel,
	createSortedRowModel,
	filterFn_includesString,
	globalFilteringFeature,
	rowSortingFeature,
	sortFn_alphanumeric,
	sortFn_basic,
	sortFn_datetime,
	tableFeatures,
} from "@tanstack/react-table";

/**
 * The one feature registry all console tables share (Table v9): client-side
 * sorting and a global text filter. Prerequisite features come before their
 * row-model slots. Kept at module scope so it stays stable between renders.
 */
export const consoleTableFeatures = tableFeatures({
	rowSortingFeature,
	sortedRowModel: createSortedRowModel(),
	sortFns: { alphanumeric: sortFn_alphanumeric, basic: sortFn_basic, datetime: sortFn_datetime },
	columnFilteringFeature,
	globalFilteringFeature,
	filteredRowModel: createFilteredRowModel(),
	filterFns: { includesString: filterFn_includesString },
});

export type ConsoleTableFeatures = typeof consoleTableFeatures;
