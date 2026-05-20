import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ViewState } from '@/components/shared/ViewState';
import { useViewState } from '@/components/shared/hooks/useViewState';
import { PathStep } from '@/types';

export interface QuoteCardProps {
  fromAmount?: string;
  toAmount?: string;
  price?: string;
  slippage?: number;
  path?: PathStep[];
  isLoading?: boolean;
  error?: string;
  onRetry?: () => void;
}

export function QuoteCard({
  fromAmount,
  toAmount,
  price,
  slippage,
  path,
  isLoading,
  error,
  onRetry,
}: QuoteCardProps) {
  const data = fromAmount && toAmount && price ? { fromAmount, toAmount, price } : null;

  const { variant } = useViewState({
    data,
    isLoading: isLoading ?? false,
    error,
  });

  if (variant === "loading") {
    return (
      <Card className="p-4">
        <ViewState
          variant="loading"
          title="Loading quote"
          description="Fetching the best available rate..."
          size="sm"
        />
      </Card>
    );
  }

  if (variant === "error") {
    return (
      <Card className="p-4 border-destructive">
        <ViewState
          variant="error"
          title="Quote error"
          description={error ?? "An unexpected error occurred"}
          size="sm"
          retry={onRetry}
        />
      </Card>
    );
  }

  if (variant === "empty") {
    return (
      <Card className="p-4">
        <ViewState
          variant="empty"
          title="No quote data"
          description="Enter an amount to see a quote"
          size="sm"
        />
      </Card>
    );
  }

  return (
    <Card className="p-4">
      <div className="mb-2 text-sm font-semibold">Quote Details</div>
      <div className="grid grid-cols-1 gap-2 text-sm">
        <div>From: {fromAmount}</div>
        <div>To: {toAmount}</div>
        <div>Price: {price}</div>
        {typeof slippage === 'number' && <div>Slippage tolerance: {slippage}%</div>}
        {path && path.length > 0 && (
          <div>
            Route: <Badge variant="secondary" className="text-xs">{path.length} hop{path.length === 1 ? '' : 's'}</Badge>
          </div>
        )}
      </div>
    </Card>
  );
}
