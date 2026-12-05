import {
	CircleCheckIcon,
	InfoIcon,
	LoaderIcon,
	OctagonXIcon,
	TriangleAlertIcon,
} from "lucide-react";
import { Toaster as Sonner, type ToasterProps } from "sonner";
import { useTheme } from "@/shared/theme";

/** Toasts as small glass panels (component-specs: Toast). */
function Toaster(props: ToasterProps) {
	const { resolved } = useTheme();
	return (
		<Sonner
			theme={resolved}
			position="bottom-right"
			gap={8}
			icons={{
				success: <CircleCheckIcon className="size-icon-sm text-ok" />,
				info: <InfoIcon className="size-icon-sm text-blue" />,
				warning: <TriangleAlertIcon className="size-icon-sm text-wait" />,
				error: <OctagonXIcon className="size-icon-sm text-danger" />,
				loading: <LoaderIcon className="size-icon-sm animate-spin text-ink-3" />,
			}}
			toastOptions={{
				unstyled: true,
				classNames: {
					toast: "glass flex w-(--w-toast) items-start gap-2.5 rounded-md px-3.5 py-3 text-base text-ink",
					icon: "mt-0.75",
					title: "font-medium",
					description: "mt-0.5 text-xs text-ink-2",
					actionButton:
						"ml-auto h-(--h-control-sm) rounded-full bg-primary px-2.5 text-xs font-medium text-on-primary",
				},
			}}
			{...props}
		/>
	);
}

export { Toaster };
