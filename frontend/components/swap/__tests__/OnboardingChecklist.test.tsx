import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import { OnboardingChecklist } from '../OnboardingChecklist';

// Mock localStorage
const localStorageMock = (() => {
  let store: Record<string, string> = {};
  return {
    getItem: vi.fn((key: string) => store[key] ?? null),
    setItem: vi.fn((key: string, value: string) => {
      store[key] = value;
    }),
    clear: vi.fn(() => {
      store = {};
    }),
  };
})();
Object.defineProperty(window, 'localStorage', { value: localStorageMock });

describe('OnboardingChecklist', () => {
  beforeEach(() => {
    cleanup();
    localStorageMock.clear();
    vi.clearAllMocks();
  });

  it('renders onboarding overlay on first visit', () => {
    render(<OnboardingChecklist isWalletConnected={false} />);
    expect(screen.getByText('Welcome to StellarRoute')).toBeDefined();
    expect(screen.getByText('Connect a wallet')).toBeDefined();
  });

  it('does not render when already dismissed in localStorage', () => {
    localStorageMock.setItem('stellarroute-onboarding-dismissed', 'true');
    render(<OnboardingChecklist isWalletConnected={false} />);
    expect(screen.queryByText('Welcome to StellarRoute')).toBeNull();
  });

  it('shows all 4 steps', () => {
    render(<OnboardingChecklist isWalletConnected={false} />);
    expect(screen.getByText('Connect a wallet')).toBeDefined();
    expect(screen.getByText('Pick a trading pair')).toBeDefined();
    expect(screen.getByText('Review price impact')).toBeDefined();
    expect(screen.getByText('Confirm and swap')).toBeDefined();
  });

  it('shows "connect wallet" button when wallet not connected', () => {
    render(<OnboardingChecklist isWalletConnected={false} />);
    expect(screen.getByText('Connect wallet to begin')).toBeDefined();
  });

  it('shows "start swapping" button when wallet connected', () => {
    render(<OnboardingChecklist isWalletConnected={true} />);
    expect(screen.getByText('Start swapping')).toBeDefined();
  });

  it('dismisses overlay when close button is clicked', () => {
    render(<OnboardingChecklist isWalletConnected={false} />);
    fireEvent.click(screen.getByLabelText('Close onboarding'));
    expect(screen.queryByText('Welcome to StellarRoute')).toBeNull();
  });

  it('persists dismiss in localStorage when checkbox is checked', () => {
    render(<OnboardingChecklist isWalletConnected={false} />);
    // Check "don't show again" checkbox
    const checkbox = screen.getByRole('checkbox');
    fireEvent.click(checkbox);
    // Close
    fireEvent.click(screen.getByText('Connect wallet to begin'));
    expect(localStorageMock.setItem).toHaveBeenCalledWith(
      'stellarroute-onboarding-dismissed',
      'true',
    );
  });

  it('shows checkbox for "don\'t show again"', () => {
    render(<OnboardingChecklist isWalletConnected={false} />);
    expect(
      screen.getByText("Don't show this again"),
    ).toBeDefined();
  });
});
