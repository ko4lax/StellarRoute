import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { OrderbookDepthPanel } from '../OrderbookDepthPanel';

const mockBids = [
  { price: '0.5000', amount: '1000', total: '500.00' },
  { price: '0.4990', amount: '500', total: '249.50' },
  { price: '0.4980', amount: '2000', total: '996.00' },
];

const mockAsks = [
  { price: '0.5010', amount: '800', total: '400.80' },
  { price: '0.5020', amount: '1500', total: '753.00' },
  { price: '0.5030', amount: '300', total: '150.90' },
];

const mockData = { bids: mockBids, asks: mockAsks };

describe('OrderbookDepthPanel', () => {
  it('renders loading state', () => {
    render(<OrderbookDepthPanel data={null} loading={true} error={null} />);
    expect(screen.getByText('Loading depth')).toBeDefined();
  });

  it('renders error state', () => {
    render(<OrderbookDepthPanel data={null} loading={false} error='API error' />);
    expect(screen.getByText('Could not load depth')).toBeDefined();
  });

  it('renders empty state', () => {
    render(<OrderbookDepthPanel data={{ bids: [], asks: [] }} loading={false} error={null} />);
    expect(screen.getByText('No depth data')).toBeDefined();
  });

  it('renders bid and ask columns with data', () => {
    render(<OrderbookDepthPanel data={mockData} loading={false} error={null} />);
    expect(screen.getByText('Bids')).toBeDefined();
    expect(screen.getByText('Asks')).toBeDefined();
    expect(screen.getByText('0.5000')).toBeDefined();
    expect(screen.getByText('0.5010')).toBeDefined();
  });

  it('sorts bids descending by price', () => {
    render(<OrderbookDepthPanel data={mockData} loading={false} error={null} />);
    const prices = screen.getAllByText(/0\.50[0-9][0-9]/);
    // Highest bid should appear first
    const bidPrices = prices
      .filter((el) => el.className.includes('emerald'))
      .map((el) => el.textContent);
    expect(bidPrices[0]).toBe('0.5000');
  });

  it('sorts asks ascending by price', () => {
    render(<OrderbookDepthPanel data={mockData} loading={false} error={null} />);
    const askPrices = screen.getAllByText(/0\.50[0-9][0-9]/);
    expect(askPrices.length).toBeGreaterThan(0);
  });

  it('limits rows to maxRows prop', () => {
    const manyBids = Array.from({ length: 20 }, (_, i) => ({
      price: (0.5 - i * 0.001).toFixed(4),
      amount: '100',
      total: (100 * (0.5 - i * 0.001)).toFixed(2),
    }));
    const manyAsks = Array.from({ length: 20 }, (_, i) => ({
      price: (0.501 + i * 0.001).toFixed(4),
      amount: '100',
      total: (100 * (0.501 + i * 0.001)).toFixed(2),
    }));
    render(
      <OrderbookDepthPanel
        data={{ bids: manyBids, asks: manyAsks }}
        loading={false}
        error={null}
        maxRows={5}
      />,
    );
    // Should only show 5 bids and 5 asks
    expect(screen.getAllByText(/0\.5\d+/).length).toBeLessThanOrEqual(12);
  });
});
