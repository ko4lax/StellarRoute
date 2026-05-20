"use client";

import { Button } from "@/components/ui/button";
import { Loader2 } from "lucide-react";
import type { SwapValidationResult } from "@/lib/swap-validation";
import { useSwapI18n } from "@/lib/swap-i18n";
import { SlippageWarningModal } from "./SlippageWarningModal";
import { getSlippageTier } from "@/lib/slippage";
import { useState, useEffect } from "react";

interface SwapCTAProps {
  validation: SwapValidationResult;
  isLoading: boolean;
  isOnline?: boolean;
  onSwap: () => void;
  /** Current slippage tolerance in percent — shown in warning modal when high. */
  slippage?: number;
  /** Swap details for the warning modal context. */
  swapDetails?: {
    fromAmount: string;
    fromSymbol: string;
    toAmount: string;
    toSymbol: string;
  };
}

export function SwapCTA({
  validation,
  isLoading,
  isOnline = true,
  onSwap,
  slippage,
  swapDetails,
}: SwapCTAProps) {
  const { t } = useSwapI18n();
  const [showWarning, setShowWarning] = useState(false);

  // Reset acknowledgment when swap parameters change
  useEffect(() => {
    setShowWarning(false);
  }, [slippage, swapDetails?.fromAmount, swapDetails?.fromSymbol, swapDetails?.toAmount, swapDetails?.toSymbol]);

  let label = t("swap.cta.reviewSwap");
  let disabled = false;

  const hasPairIssue = validation.issues.some((issue) => issue.field === "pair");
  const hasAmountIssue = validation.issues.some(
    (issue) => issue.field === "amount",
  );
  const hasSlippageIssue = validation.issues.some(
    (issue) => issue.field === "slippage",
  );

  if (!isOnline) {
    label = t("swap.cta.offline");
    disabled = true;
  } else if (hasPairIssue) {
    label = t("swap.cta.selectTokens");
    disabled = true;
  } else if (hasAmountIssue) {
    label = t("swap.cta.enterAmount");
    disabled = true;
  } else if (hasSlippageIssue) {
    label = t("swap.cta.invalidSlippage");
    disabled = true;
  } else if (isLoading) {
    label = t("swap.cta.loadingQuote");
    disabled = true;
  }

  const handleClick = () => {
    if (disabled) return;

    // If slippage is high tier, show warning modal before proceeding
    if (slippage !== undefined && getSlippageTier(slippage) === "high") {
      setShowWarning(true);
      return;
    }

    onSwap();
  };

  const handleConfirmSwap = () => {
    setShowWarning(false);
    onSwap();
  };

  return (
    <>
      <Button
        className="mt-2 h-14 w-full text-lg font-medium shadow-md transition-all active:scale-[0.98]"
        size="lg"
        disabled={disabled}
        onClick={handleClick}
      >
        {isLoading && <Loader2 className="mr-2 h-5 w-5 animate-spin" />}
        {label}
      </Button>

      {swapDetails && (
        <SlippageWarningModal
          isOpen={showWarning}
          onClose={() => setShowWarning(false)}
          onConfirm={handleConfirmSwap}
          slippage={slippage ?? 0}
          fromAmount={swapDetails.fromAmount}
          fromSymbol={swapDetails.fromSymbol}
          toAmount={swapDetails.toAmount}
          toSymbol={swapDetails.toSymbol}
        />
      )}
    </>
  );
}
