"use client";

import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { AlertTriangle, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface SlippageWarningModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  slippage: number;
  fromAmount: string;
  fromSymbol: string;
  toAmount: string;
  toSymbol: string;
}

export function SlippageWarningModal({
  isOpen,
  onClose,
  onConfirm,
  slippage,
  fromAmount,
  fromSymbol,
  toAmount,
  toSymbol,
}: SlippageWarningModalProps) {
  const [isChecked, setIsChecked] = useState(false);

  const handleConfirm = () => {
    if (isChecked) {
      onConfirm();
      onClose();
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[420px] p-0 overflow-hidden border-border/40 bg-background/95 backdrop-blur-xl rounded-[32px] shadow-2xl">
        <div className="p-8 space-y-6">
          <DialogHeader>
            <div className="mx-auto w-16 h-16 bg-destructive/10 rounded-full flex items-center justify-center mb-4 animate-pulse">
              <AlertTriangle className="h-8 w-8 text-destructive" />
            </div>
            <DialogTitle className="text-2xl font-bold text-center tracking-tight">
              High Slippage Warning
            </DialogTitle>
            <DialogDescription className="text-center text-muted-foreground pt-2">
              Your slippage tolerance is set to {slippage}%, which is
              unusually high. This increases the risk of frontrunning and
              receiving a significantly worse price.
            </DialogDescription>
          </DialogHeader>

          <div className="bg-muted/30 rounded-2xl p-6 border border-border/20 space-y-4">
            <div className="flex items-center justify-between text-sm font-medium">
              <div className="flex items-center gap-2">
                <span className="text-muted-foreground">Swap</span>
                <span className="text-foreground">
                  {fromAmount} {fromSymbol}
                </span>
              </div>
              <ArrowRight className="h-4 w-4 text-muted-foreground" />
              <div className="flex items-center gap-2">
                <span className="text-muted-foreground">For</span>
                <span className="text-foreground">
                  {parseFloat(toAmount).toFixed(4)} {toSymbol}
                </span>
              </div>
            </div>

            <div className="pt-4 border-t border-border/20 flex justify-between items-center">
              <span className="text-sm font-semibold text-muted-foreground">
                Slippage Tolerance
              </span>
              <span className="text-lg font-black text-destructive tabular-nums">
                {slippage}%
              </span>
            </div>
          </div>

          <div
            className="flex items-start space-x-3 p-4 bg-muted/20 rounded-xl cursor-pointer hover:bg-muted/30 transition-colors"
            onClick={() => setIsChecked(!isChecked)}
          >
            <Checkbox
              id="slippage-risk-confirm"
              checked={isChecked}
              onCheckedChange={(checked) => setIsChecked(checked === true)}
              className="mt-1"
            />
            <label
              htmlFor="slippage-risk-confirm"
              className="text-sm font-medium leading-relaxed select-none cursor-pointer"
            >
              I understand that setting a high slippage tolerance may result in
              a worse execution price due to frontrunning or price manipulation.
            </label>
          </div>
        </div>

        <DialogFooter className="flex flex-col sm:flex-row gap-3 p-8 bg-muted/10 border-t border-border/20">
          <Button
            variant="outline"
            onClick={onClose}
            className="flex-1 h-12 rounded-xl font-bold"
          >
            Cancel
          </Button>
          <Button
            variant="destructive"
            disabled={!isChecked}
            onClick={handleConfirm}
            className={cn(
              "flex-1 h-12 rounded-xl font-bold shadow-lg shadow-destructive/20 transition-all active:scale-95",
              !isChecked && "opacity-50 grayscale",
            )}
          >
            Confirm Swap
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
