import { describe, it, expect } from "vitest";
import {
  parseSlippageInput,
  isValidSlippage,
  getSlippageWarning,
  getSlippageWarningLevel,
  getSlippageTier,
  getSlippageTierDescription,
} from "./slippage";

describe("Slippage Utils", () => {
  it("parses valid input", () => {
    expect(parseSlippageInput("0.5")).toBe(0.5);
    expect(parseSlippageInput("1")).toBe(1);
  });

  it("rejects invalid input", () => {
    expect(parseSlippageInput("")).toBeNull();
    expect(parseSlippageInput("abc")).toBeNull();
  });

  it("validates slippage bounds", () => {
    expect(isValidSlippage(0.5)).toBe(true);
    expect(isValidSlippage(50)).toBe(true);
    expect(isValidSlippage(0)).toBe(true);
    expect(isValidSlippage(-1)).toBe(false);
    expect(isValidSlippage(100)).toBe(false);
  });

  it("detects low slippage warning", () => {
    expect(getSlippageWarning(0.05)).toContain("Very low");
  });

  it("detects high slippage warning", () => {
    expect(getSlippageWarning(5)).toContain("High slippage");
  });

  it("detects normal slippage", () => {
    expect(getSlippageWarning(0.5)).toBeNull();
  });

  it("reports warning levels", () => {
    expect(getSlippageWarningLevel(0.05)).toBe("low");
    expect(getSlippageWarningLevel(5)).toBe("high");
    expect(getSlippageWarningLevel(0.5)).toBeNull();
  });

  it("classifies low slippage tier below 1%", () => {
    expect(getSlippageTier(0)).toBe("low");
    expect(getSlippageTier(0.5)).toBe("low");
    expect(getSlippageTier(0.99)).toBe("low");
  });

  it("classifies medium slippage tier from 1% to 5%", () => {
    expect(getSlippageTier(1)).toBe("medium");
    expect(getSlippageTier(2.5)).toBe("medium");
    expect(getSlippageTier(5)).toBe("medium");
  });

  it("classifies high slippage tier above 5%", () => {
    expect(getSlippageTier(5.01)).toBe("high");
    expect(getSlippageTier(10)).toBe("high");
    expect(getSlippageTier(50)).toBe("high");
  });

  it("describes low tier correctly", () => {
    const desc = getSlippageTierDescription("low");
    expect(desc.title).toBe("Low Slippage");
    expect(desc.severity).toBe("warning");
  });

  it("describes medium tier correctly", () => {
    const desc = getSlippageTierDescription("medium");
    expect(desc.title).toBe("Normal Slippage");
    expect(desc.severity).toBe("warning");
  });

  it("describes high tier correctly", () => {
    const desc = getSlippageTierDescription("high");
    expect(desc.title).toBe("High Slippage");
    expect(desc.severity).toBe("destructive");
  });
});
