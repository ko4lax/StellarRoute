'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { X, Wallet, Repeat2, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { cn } from '@/lib/utils';

const STORAGE_KEY = 'stellarroute-onboarding-dismissed';

interface OnboardingStep {
  id: string;
  title: string;
  description: string;
  icon: typeof Wallet;
}

const STEPS: OnboardingStep[] = [
  {
    id: 'wallet',
    title: 'Connect a wallet',
    description:
      'Link your Stellar wallet to start trading. Your funds stay in your wallet until you confirm a swap.',
    icon: Wallet,
  },
  {
    id: 'select-pair',
    title: 'Pick a trading pair',
    description:
      'Choose the tokens you want to swap. StellarRoute aggregates liquidity across SDEX, AMMs, and more for the best rate.',
    icon: Repeat2,
  },
  {
    id: 'review-impact',
    title: 'Review price impact',
    description:
      'Check the swap preview for estimated output, price impact, route details, and fees before confirming.',
    icon: AlertTriangle,
  },
  {
    id: 'confirm',
    title: 'Confirm and swap',
    description:
      'Approve the transaction in your wallet and wait for on-chain confirmation. Stellar settlement is fast — usually a few seconds.',
    icon: CheckCircle2,
  },
];

interface OnboardingChecklistProps {
  /**
   * Whether a wallet is already connected — used to pre-highlight the first step.
   */
  isWalletConnected: boolean;
}

export function OnboardingChecklist({
  isWalletConnected,
}: OnboardingChecklistProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [dontShowAgain, setDontShowAgain] = useState(false);
  const [dismissed, setDismissed] = useState(true);

  useEffect(() => {
    // Check localStorage on mount
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored === 'true') {
        setDismissed(true);
        return;
      }
    } catch {
      // localStorage not available
    }
    setDismissed(false);
    setIsOpen(true);
  }, []);

  const handleDismiss = () => {
    if (dontShowAgain) {
      try {
        localStorage.setItem(STORAGE_KEY, 'true');
      } catch {
        // localStorage not available
      }
    }
    setIsOpen(false);
    setDismissed(true);
  };

  // Determine which step is "current" based on wallet connection
  const currentStepIndex = isWalletConnected ? 1 : 0;

  if (dismissed || !isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm">
      <Card className="relative mx-auto w-full max-w-md p-6 shadow-2xl border-border/40 animate-in fade-in zoom-in-95 duration-200">
        {/* Close button */}
        <button
          type="button"
          onClick={handleDismiss}
          className="absolute right-4 top-4 text-muted-foreground hover:text-foreground transition-colors"
          aria-label="Close onboarding"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Header */}
        <div className="mb-6 pr-8">
          <h2 className="text-xl font-bold tracking-tight">
            Welcome to StellarRoute
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Here&apos;s how to make your first swap in a few simple steps.
          </p>
        </div>

        {/* Steps */}
        <div className="space-y-4">
          {STEPS.map((step, index) => {
            const isCompleted = index < currentStepIndex;
            const isCurrent = index === currentStepIndex;
            const isUpcoming = index > currentStepIndex;
            const Icon = step.icon;

            return (
              <div
                key={step.id}
                className={cn(
                  'flex items-start gap-4 rounded-xl p-4 transition-colors',
                  isCurrent && 'bg-muted/50 border border-border/20',
                  isCompleted && 'opacity-70',
                  isUpcoming && 'opacity-40',
                )}
              >
                {/* Step indicator */}
                <div
                  className={cn(
                    'flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-bold',
                    isCompleted && 'bg-primary text-primary-foreground',
                    isCurrent && 'bg-primary/20 text-primary border-2 border-primary',
                    isUpcoming && 'bg-muted text-muted-foreground',
                  )}
                >
                  {isCompleted ? (
                    <CheckCircle2 className="h-5 w-5" />
                  ) : (
                    <span>{index + 1}</span>
                  )}
                </div>

                {/* Step content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <Icon
                      className={cn(
                        'h-4 w-4',
                        isCurrent && 'text-primary',
                        isCompleted && 'text-primary',
                        isUpcoming && 'text-muted-foreground',
                      )}
                    />
                    <h3
                      className={cn(
                        'text-sm font-semibold',
                        isCurrent && 'text-foreground',
                        isUpcoming && 'text-muted-foreground',
                      )}
                    >
                      {step.title}
                    </h3>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                    {step.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Action area */}
        <div className="mt-6 space-y-4">
          <Button
            className="w-full h-11 rounded-xl font-semibold"
            onClick={handleDismiss}
          >
            {isWalletConnected ? 'Start swapping' : 'Connect wallet to begin'}
          </Button>

          <label className="flex cursor-pointer items-center justify-center gap-2 text-xs text-muted-foreground hover:text-foreground transition-colors">
            <Checkbox
              checked={dontShowAgain}
              onCheckedChange={(checked) =>
                setDontShowAgain(checked === true)
              }
            />
            <span>Don&apos;t show this again</span>
          </label>
        </div>
      </Card>
    </div>
  );
}
