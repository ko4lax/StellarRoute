import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { SlippageWarningModal } from "../SlippageWarningModal";

describe("SlippageWarningModal", () => {
  const defaultProps = {
    isOpen: true,
    onClose: () => {},
    onConfirm: () => {},
    slippage: 12,
    fromAmount: "100",
    fromSymbol: "XLM",
    toAmount: "45.6789",
    toSymbol: "USDC",
  };

  it("renders title when open", () => {
    render(<SlippageWarningModal {...defaultProps} />);
    expect(screen.getByText("High Slippage Warning")).toBeDefined();
  });

  it("displays slippage value", () => {
    render(<SlippageWarningModal {...defaultProps} />);
    expect(screen.getAllByText("12%").length).toBeGreaterThanOrEqual(1);
  });

  it("renders confirm and cancel buttons", () => {
    render(<SlippageWarningModal {...defaultProps} />);
    expect(screen.getAllByText("Confirm Swap").length).toBeGreaterThanOrEqual(
      1,
    );
    expect(screen.getAllByText("Cancel").length).toBeGreaterThanOrEqual(1);
  });

  it("renders risk acknowledgment checkbox label", () => {
    render(<SlippageWarningModal {...defaultProps} />);
    // Shadcn/ui checkbox renders as role="checkbox" button
    expect(screen.getAllByRole("checkbox").length).toBeGreaterThanOrEqual(1);
  });
});
