import { AlertTriangle, Inbox, Loader2, RotateCcw } from "lucide-react";
import { ReactNode } from "react";
import { Button } from "@/components/ui/button";

type ViewStateVariant = "loading" | "empty" | "error";

type ViewStateSize = "sm" | "md" | "lg";

interface ViewStateProps {
  variant: ViewStateVariant;
  title: string;
  description: string;
  action?: ReactNode;
  /** Optional retry callback for error states — rendered as a "Try again" button */
  retry?: () => void;
  /** Size variant: sm | md (default) | lg */
  size?: ViewStateSize;
  className?: string;
}

const sizePadding: Record<ViewStateSize, string> = {
  sm: "gap-2 p-4",
  md: "gap-3 p-6",
  lg: "gap-4 p-8",
};

const iconSizeClass: Record<ViewStateSize, string> = {
  sm: "h-4 w-4",
  md: "h-6 w-6",
  lg: "h-8 w-8",
};

const titleSizeClass: Record<ViewStateSize, string> = {
  sm: "text-xs",
  md: "text-sm",
  lg: "text-base",
};

const descSizeClass: Record<ViewStateSize, string> = {
  sm: "text-xs",
  md: "text-sm",
  lg: "text-sm",
};

function renderIcon(variant: ViewStateVariant, size: ViewStateSize) {
  const sizeCls = iconSizeClass[size];
  switch (variant) {
    case "loading":
      return (
        <Loader2
          className={`${sizeCls} animate-spin text-muted-foreground`}
          aria-hidden="true"
        />
      );
    case "empty":
      return (
        <Inbox className={`${sizeCls} text-muted-foreground`} aria-hidden="true" />
      );
    case "error":
      return (
        <AlertTriangle className={`${sizeCls} text-destructive`} aria-hidden="true" />
      );
  }
}

export function ViewState({
  variant,
  title,
  description,
  action,
  retry,
  size = "md",
  className,
}: ViewStateProps) {
  const role = variant === "error" ? "alert" : "status";

  return (
    <div
      role={role}
      className={`flex flex-col items-center justify-center rounded-xl border border-dashed text-center ${sizePadding[size]} ${className ?? ""}`}
    >
      {renderIcon(variant, size)}
      <div className="space-y-1">
        <h3 className={`font-semibold ${titleSizeClass[size]}`}>{title}</h3>
        <p className={`text-muted-foreground ${descSizeClass[size]}`}>{description}</p>
      </div>
      {(action || (retry && variant === "error")) ? (
        <div className="flex flex-col items-center gap-2">
          {action}
          {retry && variant === "error" && (
            <Button
              variant="outline"
              size="sm"
              onClick={retry}
              aria-label="Try again"
            >
              <RotateCcw className="mr-1 h-3 w-3" aria-hidden="true" />
              Try again
            </Button>
          )}
        </div>
      ) : null}
    </div>
  );
}
