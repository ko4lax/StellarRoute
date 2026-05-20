'use client';

import { useMemo } from 'react';
import { Card } from '@/components/ui/card';
import { ViewState } from '@/components/shared/ViewState';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { TrendingUp, TrendingDown } from 'lucide-react';

interface OrderbookEntry {
  price: string;
  amount: string;
  total: string;
}

interface OrderbookData {
  bids: OrderbookEntry[];
  asks: OrderbookEntry[];
}

interface OrderbookDepthPanelProps {
  data: OrderbookData | null;
  loading: boolean;
  error: string | null;
  onRetry?: () => void;
  maxRows?: number;
}

function DepthRow({
  entry,
  side,
  maxTotal,
}: {
  entry: OrderbookEntry;
  side: 'bid' | 'ask';
  maxTotal: number;
}) {
  const total = parseFloat(entry.total);
  const depthPct = maxTotal > 0 ? (total / maxTotal) * 100 : 0;

  return (
    <div className="relative grid grid-cols-3 text-xs py-1 px-2 rounded hover:bg-muted/40 transition-colors">
      {/* Depth bar */}
      <div
        className={cn(
          'absolute inset-y-0 right-0 rounded transition-all duration-300',
          side === 'bid'
            ? 'bg-emerald-500/10 dark:bg-emerald-500/15'
            : 'bg-red-500/10 dark:bg-red-500/15',
        )}
        style={{ width: `${depthPct}%` }}
      />
      {/* Price (left) */}
      <span
        className={cn(
          'relative z-10 font-mono tabular-nums',
          side === 'bid' ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-500 dark:text-red-400',
        )}
      >
        {entry.price}
      </span>
      {/* Amount (middle) */}
      <span className="relative z-10 font-mono tabular-nums text-right text-muted-foreground">
        {entry.amount}
      </span>
      {/* Total (right) */}
      <span className="relative z-10 font-mono tabular-nums text-right text-muted-foreground">
        {entry.total}
      </span>
    </div>
  );
}

export function OrderbookDepthPanel({
  data,
  loading,
  error,
  onRetry,
  maxRows = 10,
}: OrderbookDepthPanelProps) {
  const { bids, asks, maxBidTotal, maxAskTotal } = useMemo(() => {
    if (!data) return { bids: [], asks: [], maxBidTotal: 0, maxAskTotal: 0 };

    const sortedBids = [...data.bids]
      .sort((a, b) => parseFloat(b.price) - parseFloat(a.price))
      .slice(0, maxRows);

    const sortedAsks = [...data.asks]
      .sort((a, b) => parseFloat(a.price) - parseFloat(b.price))
      .slice(0, maxRows);

    const maxBidTotal = sortedBids.reduce((max, entry) => Math.max(max, parseFloat(entry.total)), 0);
    const maxAskTotal = sortedAsks.reduce((max, entry) => Math.max(max, parseFloat(entry.total)), 0);

    return { bids: sortedBids, asks: sortedAsks, maxBidTotal, maxAskTotal };
  }, [data, maxRows]);

  if (loading) {
    return (
      <div className="min-h-[200px] flex items-center justify-center">
        <ViewState variant="loading" title="Loading depth" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-[200px] flex items-center justify-center">
        <ViewState
          variant="error"
          title="Could not load depth"
          description={error}
          action={
            onRetry && (
              <Button type="button" variant="outline" size="sm" onClick={onRetry}>
                Retry
              </Button>
            )
          }
        />
      </div>
    );
  }

  if (!bids.length && !asks.length) {
    return (
      <div className="min-h-[200px] flex items-center justify-center">
        <ViewState variant="empty" title="No depth data" description="No bids or asks for this pair." />
      </div>
    );
  }

  return (
    <div className="grid gap-3 md:grid-cols-2">
      {/* Bids column */}
      <Card className="p-3 space-y-2">
        <div className="flex items-center gap-2 text-sm font-semibold text-emerald-600 dark:text-emerald-400">
          <TrendingUp className="h-4 w-4" />
          Bids
        </div>
        {/* Header */}
        <div className="grid grid-cols-3 text-xs text-muted-foreground font-medium px-2 pb-1 border-b border-border/40">
          <span>Price</span>
          <span className="text-right">Amount</span>
          <span className="text-right">Total</span>
        </div>
        <div className="space-y-0.5 max-h-[320px] overflow-y-auto">
          {bids.map((entry, i) => (
            <DepthRow key={`bid-${entry.price}-${i}`} entry={entry} side="bid" maxTotal={maxBidTotal} />
          ))}
        </div>
      </Card>

      {/* Asks column */}
      <Card className="p-3 space-y-2">
        <div className="flex items-center gap-2 text-sm font-semibold text-red-500 dark:text-red-400">
          <TrendingDown className="h-4 w-4" />
          Asks
        </div>
        {/* Header */}
        <div className="grid grid-cols-3 text-xs text-muted-foreground font-medium px-2 pb-1 border-b border-border/40">
          <span>Price</span>
          <span className="text-right">Amount</span>
          <span className="text-right">Total</span>
        </div>
        <div className="space-y-0.5 max-h-[320px] overflow-y-auto">
          {asks.map((entry, i) => (
            <DepthRow key={`ask-${entry.price}-${i}`} entry={entry} side="ask" maxTotal={maxAskTotal} />
          ))}
        </div>
      </Card>
    </div>
  );
}
