// Server-safe. A message in the flow of the page (not a toast): a tone, an icon, a title, a text, an action.
// danger and warning are announced at once (role="alert"); info and success politely (role="status").
import type * as React from "react";
import { tv, type VariantProps } from "tailwind-variants";

// The alert is its own container: under 28rem of its own width the action drops under the text, aligned with it; wider,
// it stays beside it. Its width decides, not the page's (an alert can sit in a narrow side column).
// Soft tones (a tint, a tinted border, a coloured icon): the text stays a text role — the invariant status tokens are
// too light for small text on a light surface (WCAG AA).
export const alertVariants = tv({
  slots: {
    root: "@container relative grid w-full grid-cols-[auto_minmax(0,1fr)_auto] items-start rounded-xl border p-4 text-sm text-fg",
    icon: "col-start-1 mr-3 mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center [&>svg]:h-5 [&>svg]:w-5",
    content: "col-start-2 flex min-w-0 flex-col gap-1",
    title: "font-semibold text-fg",
    description: "text-fg-secondary",
    action: "col-start-2 row-start-2 mt-3 flex items-center gap-2 justify-self-start @md:col-start-3 @md:row-start-1 @md:ml-3 @md:mt-0 @md:self-center",
  },
  variants: {
    tone: {
      info: { root: "border-info/40 bg-info/10", icon: "text-info" },
      success: { root: "border-success/40 bg-success/10", icon: "text-success" },
      warning: { root: "border-warning/50 bg-warning/10", icon: "text-warning" },
      danger: { root: "border-danger/50 bg-danger/10", icon: "text-danger" },
    },
  },
  defaultVariants: { tone: "info" },
});

export type AlertTone = NonNullable<VariantProps<typeof alertVariants>["tone"]>;

export type AlertProps = Omit<React.ComponentProps<"div">, "title"> & {
  /** The tone: `danger` and `warning` are announced at once (`role="alert"`), `info` and `success` politely. */
  tone?: AlertTone;
  /** A decorative icon (hidden from assistive technology). */
  icon?: React.ReactNode;
  /** The headline, in bold above the text. */
  title?: React.ReactNode;
  /** What to do: a Button, a link. */
  action?: React.ReactNode;
};

export function Alert({ tone = "info", icon, title, action, className, children, ...props }: Readonly<AlertProps>) {
  const s = alertVariants({ tone });
  return (
    <div role={tone === "danger" || tone === "warning" ? "alert" : "status"} data-tone={tone} className={s.root({ className })} {...props}>
      {icon && (
        <span aria-hidden className={s.icon()}>
          {icon}
        </span>
      )}
      <div className={s.content()}>
        {title && <p className={s.title()}>{title}</p>}
        {children && <div className={s.description()}>{children}</div>}
      </div>
      {action && <div className={s.action()}>{action}</div>}
    </div>
  );
}
