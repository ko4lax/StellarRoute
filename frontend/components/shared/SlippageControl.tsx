import { useMemo } from 'react';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { getSlippageTier, getSlippageTierDescription, type SlippageTier } from '@/lib/slippage';
import { cn } from '@/lib/utils';

export interface SlippageControlProps {
  value: number;
  onChange: (value: number) => void;
  isLoading?: boolean;
  error?: string;
}

const tierStyles: Record<SlippageTier, { bg: string; text: string; dot: string }> = {
  low: { bg: 'bg-green-500/10', text: 'text-green-500', dot: 'bg-green-500' },
  medium: { bg: 'bg-yellow-500/10', text: 'text-yellow-500', dot: 'bg-yellow-500' },
  high: { bg: 'bg-red-500/10', text: 'text-red-500', dot: 'bg-red-500' },
};

export function SlippageControl({ value, onChange, isLoading, error }: SlippageControlProps) {
  const isInvalid = useMemo(() => Number.isNaN(value) || value < 0 || value > 50, [value]);
  const tier = useMemo(() => !isInvalid ? getSlippageTier(value) : null, [value, isInvalid]);
  const tierInfo = tier ? getSlippageTierDescription(tier) : null;
  const styles = tier ? tierStyles[tier] : null;

  if (isLoading) {
    return (
      <Card className="p-3" role="status" aria-busy="true">
        <p className="text-sm text-muted-foreground">Loading slippage control…</p>
      </Card>
    );
  }

  return (
    <Card className="p-3">
      <div className="flex items-center justify-between">
        <label className="block text-sm font-medium">Slippage tolerance (%)</label>
        {styles && tier && (
          <span className={cn('inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium', styles.bg, styles.text)}>
            <span className={cn('h-1.5 w-1.5 rounded-full', styles.dot)} />
            {tierInfo?.title}
          </span>
        )}
      </div>
      <Input
        type="number"
        step="0.1"
        min={0}
        max={50}
        value={value.toString()}
        onChange={(event) => onChange(Number(event.target.value))}
        className="mt-1 max-w-[120px]"
      />
      {error && <p className="text-xs text-destructive mt-1">{error}</p>}
      {isInvalid && !error && <p className="text-xs text-warning mt-1">Value must be between 0 and 50%</p>}
      {tierInfo && !error && !isInvalid && (
        <p className={cn('text-xs mt-1', styles?.text ?? 'text-muted-foreground')}>
          {tierInfo.description}
        </p>
      )}
    </Card>
  );
}
