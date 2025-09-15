import * as React from "react";
import { cn } from "@/lib/utils";

type Side = "right" | "left";

interface SheetProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  side?: Side;
  children: React.ReactNode;
}

export function Sheet({
  open,
  onOpenChange,
  side = "right",
  children,
}: SheetProps) {
  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onOpenChange(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onOpenChange]);

  return (
    <div
      className={cn(
        "fixed inset-0 z-50 transition-opacity",
        open
          ? "pointer-events-auto opacity-100"
          : "pointer-events-none opacity-0"
      )}
      aria-hidden={!open}
    >
      <button
        type="button"
        aria-label="Close panel"
        className={cn(
          "absolute inset-0 bg-black/40",
          open ? "opacity-100" : "opacity-0",
          "transition-opacity"
        )}
        onClick={() => onOpenChange(false)}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") onOpenChange(false);
        }}
      />
      <div
        className={cn(
          "absolute top-0 h-full w-96 max-w-[90vw] bg-card shadow-xl border",
          side === "right" ? "right-0" : "left-0",
          open
            ? side === "right"
              ? "translate-x-0"
              : "-translate-x-0"
            : side === "right"
            ? "translate-x-full"
            : "-translate-x-full",
          "transition-transform will-change-transform"
        )}
        role="dialog"
        aria-modal="true"
      >
        {children}
      </div>
    </div>
  );
}

export function SheetHeader({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("p-4 border-b", className)} {...props} />;
}

export function SheetContent({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("p-4 space-y-4", className)} {...props} />;
}

export function SheetFooter({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn("p-4 border-t flex gap-2 justify-end", className)}
      {...props}
    />
  );
}
