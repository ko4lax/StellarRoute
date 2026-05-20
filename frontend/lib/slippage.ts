export const SLIPPAGE_PRESETS = [0.1, 0.5, 1];

export const MIN_SLIPPAGE = 0;
export const MAX_SLIPPAGE = 50;

export const LOW_SLIPPAGE_WARNING_THRESHOLD = 0.1;
export const HIGH_SLIPPAGE_WARNING_THRESHOLD = 1;

export const SLIPPAGE_TIER_THRESHOLDS = {
  LOW: 1,
  HIGH: 5,
} as const;

export type SlippageTier = "low" | "medium" | "high";

export function parseSlippageInput(value: string): number | null {
  if (value.trim() === "") return null;

  const parsed = Number(value);

  if (Number.isNaN(parsed)) return null;

  return parsed;
}

export function isValidSlippage(value: number): boolean {
  return value >= MIN_SLIPPAGE && value <= MAX_SLIPPAGE;
}

export function getSlippageTier(value: number): SlippageTier {
  if (value < SLIPPAGE_TIER_THRESHOLDS.LOW) return "low";
  if (value > SLIPPAGE_TIER_THRESHOLDS.HIGH) return "high";
  return "medium";
}

export function getSlippageTierDescription(
  tier: SlippageTier,
): { title: string; description: string; severity: "warning" | "destructive" } {
  switch (tier) {
    case "low":
      return {
        title: "Low Slippage",
        description:
          "Your slippage tolerance is very low. The transaction may fail if the price moves even slightly.",
        severity: "warning",
      };
    case "medium":
      return {
        title: "Normal Slippage",
        description:
          "Your slippage tolerance is within the normal range for most trades.",
        severity: "warning",
      };
    case "high":
      return {
        title: "High Slippage",
        description:
          "High slippage increases the risk of frontrunning and receiving a significantly worse price. Explicit acknowledgment is required to proceed.",
        severity: "destructive",
      };
  }
}

export function getSlippageWarning(value: number | null): string | null {
  if (value === null) return null;

  if (value < LOW_SLIPPAGE_WARNING_THRESHOLD) {
    return "Very low slippage may cause the swap to fail.";
  }

  if (value > HIGH_SLIPPAGE_WARNING_THRESHOLD) {
    return "High slippage increases the risk of receiving a worse price.";
  }

  return null;
}

export function getSlippageWarningLevel(
  value: number | null,
): "low" | "high" | null {
  if (value === null) return null;

  if (value < LOW_SLIPPAGE_WARNING_THRESHOLD) {
    return "low";
  }

  if (value > HIGH_SLIPPAGE_WARNING_THRESHOLD) {
    return "high";
  }

  return null;
}
