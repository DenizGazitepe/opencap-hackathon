import { useRef } from "react";

type AutoFocusHandler = (event: Event) => void;

/**
 * Restores focus to the element that had it when an overlay opened. Radix only
 * restores focus to a `Trigger`; our dialogs and sheets open from page state,
 * so without this, focus falls back to `document.body` on close.
 */
export function useReturnFocus(handlers: {
	onOpenAutoFocus?: AutoFocusHandler | undefined;
	onCloseAutoFocus?: AutoFocusHandler | undefined;
}) {
	const opener = useRef<HTMLElement | null>(null);
	return {
		onOpenAutoFocus: (event: Event) => {
			opener.current =
				document.activeElement instanceof HTMLElement ? document.activeElement : null;
			handlers.onOpenAutoFocus?.(event);
		},
		onCloseAutoFocus: (event: Event) => {
			handlers.onCloseAutoFocus?.(event);
			const target = opener.current;
			if (!event.defaultPrevented && target !== null && target.isConnected) {
				event.preventDefault();
				target.focus();
			}
		},
	};
}
