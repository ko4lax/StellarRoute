import { useMemo } from "react";

type ViewStateVariant = "loading" | "empty" | "error";

export interface UseViewStateOptions<T> {
  /** The data to check for emptiness */
  data: T | null | undefined;
  /** Whether data is still loading */
  isLoading: boolean;
  /** Error object or string, if any */
  error: Error | string | null | undefined;
  /**
   * Optional callback to determine if data is "empty".
   * Defaults to `(d) => d == null` (null/undefined check).
   */
  isEmpty?: (data: T) => boolean;
}

export interface UseViewStateResult {
  variant: ViewStateVariant | null;
  /** True when the resolved state is loading */
  isLoading: boolean;
  /** True when the resolved state is empty */
  isEmpty: boolean;
  /** True when the resolved state is error */
  isError: boolean;
  /** True when there is data and it's not empty/loading/error */
  hasData: boolean;
}

/**
 * Determines the current ViewState variant from data/loading/error signals.
 *
 * Returns `null` for `variant` when there is data (success).
 *
 * Priority: error > loading > empty > success (null)
 */
export function useViewState<T>({
  data,
  isLoading,
  error,
  isEmpty,
}: UseViewStateOptions<T>): UseViewStateResult {
  return useMemo<UseViewStateResult>(() => {
    const hasError = error != null;
    const hasLoading = isLoading;
    const hasData = data != null;
    const dataIsEmpty =
      hasData && !hasLoading && !hasError
        ? isEmpty
          ? isEmpty(data)
          : false
        : false;

    let variant: ViewStateVariant | null = null;

    if (hasError) {
      variant = "error";
    } else if (hasLoading) {
      variant = "loading";
    } else if (!hasData || dataIsEmpty) {
      variant = "empty";
    }

    return {
      variant,
      isLoading: variant === "loading",
      isEmpty: variant === "empty",
      isError: variant === "error",
      hasData: variant === null,
    };
  }, [data, isLoading, error, isEmpty]);
}
