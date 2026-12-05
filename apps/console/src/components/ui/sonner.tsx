import {
	CircleCheckIcon,
	InfoIcon,
	LoaderIcon,
	OctagonXIcon,
	TriangleAlertIcon,
} from "lucide-react";
import { Toaster as Sonner, type ToasterProps } from "sonner";

/** Toasts as small glass panels (component-specs: Toast). */
function Toaster(props: ToasterProps) {
	return (
		<Sonner
			theme="dark"
			position="bottom-right"
			gap={8}
			icons={{
				success: <CircleCheckIcon className="size-[13px] text-ok" />,
				info: <InfoIcon className="size-[13px] text-blue" />,
				warning: <TriangleAlertIcon className="size-[13px] text-wait" />,
				error: <OctagonXIcon className="size-[13px] text-danger" />,
				loading: <LoaderIcon className="size-[13px] animate-spin text-ink-3" />,
			}}
			toastOptions={{
				unstyled: true,
				classNames: {
					toast: "glass flex w-[340px] items-start gap-2.5 rounded-md px-3.5 py-3 text-base text-ink",
					icon: "mt-[3px]",
					title: "font-medium",
					description: "mt-0.5 text-xs text-ink-2",
					actionButton:
						"ml-auto h-(--h-control-sm) rounded-full bg-white px-2.5 text-xs font-medium text-on-light",
				},
			}}
			{...props}
		/>
	);
}

export { Toaster };
