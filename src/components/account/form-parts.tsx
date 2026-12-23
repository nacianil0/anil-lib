import type { ReactNode } from "react";
import { CircleAlert } from "lucide-react";
import { buttonPrimary } from "@/components/ui/classes";
import { cn } from "@/lib/utils";

/**
 * Sends the form. While it is on its way the button says so and does nothing, but it is
 * not `disabled`: that would drop the focus to the top of the page.
 */
export function SubmitButton({
  pending,
  pendingLabel,
  className = buttonPrimary,
  children,
}: {
  pending: boolean;
  pendingLabel: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <button type="submit" aria-disabled={pending || undefined} className={className}>
      {pending ? pendingLabel : children}
    </button>
  );
}

const box = "rounded-md border px-3 py-2.5 font-sans text-sm leading-snug";

/** What went wrong with the whole form rather than with one of its fields. */
export function FormError({ id, children }: { id?: string; children?: ReactNode }) {
  if (!children) return null;
  return (
    <p
      id={id}
      role="alert"
      className={cn(box, "flex gap-2 border-accent bg-accent-soft text-accent")}
    >
      <CircleAlert className="mt-px h-4 w-4 shrink-0" aria-hidden="true" />
      <span className="min-w-0">{children}</span>
    </p>
  );
}

/** News that is nobody's mistake. */
export function Notice({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <p role="status" className={cn(box, "border-cool-soft bg-cool-soft text-cool", className)}>
      {children}
    </p>
  );
}
