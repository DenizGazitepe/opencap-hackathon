const dateFormat = new Intl.DateTimeFormat("en-GB", {
	day: "2-digit",
	month: "short",
	year: "numeric",
});
const dateTimeFormat = new Intl.DateTimeFormat("en-GB", {
	day: "2-digit",
	month: "short",
	hour: "2-digit",
	minute: "2-digit",
});
const relativeFormat = new Intl.RelativeTimeFormat("en", { numeric: "auto" });
const numberFormat = new Intl.NumberFormat("en-US");

export const formatDate = (date: Date | null) => (date === null ? "—" : dateFormat.format(date));
export const formatDateTime = (date: Date | null) =>
	date === null ? "—" : dateTimeFormat.format(date);
export const formatNumber = (value: number) => numberFormat.format(value);

const units: ReadonlyArray<[Intl.RelativeTimeFormatUnit, number]> = [
	["day", 86_400_000],
	["hour", 3_600_000],
	["minute", 60_000],
];

export function formatRelative(date: Date | null, now = Date.now()) {
	if (date === null) return "Never";
	const diff = date.getTime() - now;
	for (const [unit, ms] of units) {
		if (Math.abs(diff) >= ms) return relativeFormat.format(Math.round(diff / ms), unit);
	}
	return "Just now";
}

export function formatBytes(bytes: number) {
	if (bytes < 1024) return `${bytes} B`;
	if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
	return `${(bytes / 1024 / 1024).toFixed(1)} MB`;
}
