import { Button as ButtonPrimitive } from "@base-ui/react/button";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/shared/utils";

/** Buttons per component-specs: white pill primary (Lio `.btn`), hairline secondary, ghost, destructive. */
const buttonVariants = cva(
	[
		"inline-flex shrink-0 cursor-default items-center justify-center gap-1.5 font-medium whitespace-nowrap select-none",
		"transition-[background-color,color,box-shadow,transform,opacity] duration-press ease-standard outline-none",
		"focus-visible:shadow-focus active:scale-[.94] disabled:pointer-events-none disabled:opacity-40 data-disabled:pointer-events-none data-disabled:opacity-40",
		"[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-icon-sm",
	],
	{
		variants: {
			variant: {
				primary: "rounded-full bg-primary text-on-primary hover:bg-primary-hover",
				secondary: "rounded-sm bg-surface text-ink shadow-hairline hover:bg-surface-3",
				ghost: "rounded-sm text-ink-2 hover:bg-surface-2 hover:text-ink",
				destructive: "rounded-sm bg-danger-bg text-danger hover:bg-danger-bg/80",
				link: "rounded-xs px-0! text-blue hover:text-ink active:scale-100",
			},
			size: {
				default: "h-(--h-control) px-3 text-sm",
				sm: "h-(--h-control-sm) px-2.5 text-xs",
				icon: "size-(--h-control) rounded-sm",
				"icon-sm": "size-(--h-control-sm) rounded-xs",
			},
		},
		defaultVariants: {
			variant: "secondary",
			size: "default",
		},
	},
);

/**
 * A Base UI button. Compose other elements with `render`; links should not
 * render as buttons, style them with `buttonVariants` instead.
 */
function Button({
	className,
	variant,
	size,
	...props
}: ButtonPrimitive.Props & VariantProps<typeof buttonVariants>) {
	return (
		<ButtonPrimitive
			data-slot="button"
			className={cn(buttonVariants({ variant, size }), className)}
			{...props}
		/>
	);
}

export { Button, buttonVariants };
