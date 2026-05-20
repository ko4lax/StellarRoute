import { describe, it, expect } from "vitest";
import { renderHook } from "@testing-library/react";
import { useViewState } from "../useViewState";

describe("useViewState", () => {
  it("returns loading variant when isLoading is true", () => {
    const { result } = renderHook(() =>
      useViewState({ data: null, isLoading: true, error: null })
    );
    expect(result.current.variant).toBe("loading");
    expect(result.current.isLoading).toBe(true);
    expect(result.current.isEmpty).toBe(false);
    expect(result.current.isError).toBe(false);
    expect(result.current.hasData).toBe(false);
  });

  it("returns error variant when error is present (even if loading)", () => {
    const { result } = renderHook(() =>
      useViewState({
        data: null,
        isLoading: true,
        error: new Error("Something broke"),
      })
    );
    // Error takes priority over loading
    expect(result.current.variant).toBe("error");
    expect(result.current.isLoading).toBe(false);
    expect(result.current.isError).toBe(true);
    expect(result.current.hasData).toBe(false);
  });

  it("returns error variant for string error", () => {
    const { result } = renderHook(() =>
      useViewState({ data: null, isLoading: false, error: "API error" })
    );
    expect(result.current.variant).toBe("error");
    expect(result.current.isError).toBe(true);
  });

  it("returns empty variant when data is null and no error/loading", () => {
    const { result } = renderHook(() =>
      useViewState({ data: null, isLoading: false, error: null })
    );
    expect(result.current.variant).toBe("empty");
    expect(result.current.isEmpty).toBe(true);
    expect(result.current.hasData).toBe(false);
  });

  it("returns empty variant when data is undefined", () => {
    const { result } = renderHook(() =>
      useViewState({ data: undefined, isLoading: false, error: null })
    );
    expect(result.current.variant).toBe("empty");
    expect(result.current.isEmpty).toBe(true);
  });

  it("returns null variant (hasData) when data is present", () => {
    const { result } = renderHook(() =>
      useViewState({ data: [1, 2, 3], isLoading: false, error: null })
    );
    expect(result.current.variant).toBeNull();
    expect(result.current.hasData).toBe(true);
    expect(result.current.isEmpty).toBe(false);
    expect(result.current.isError).toBe(false);
    expect(result.current.isLoading).toBe(false);
  });

  it("uses isEmpty callback to determine empty state", () => {
    const { result } = renderHook(() =>
      useViewState({
        data: [],
        isLoading: false,
        error: null,
        isEmpty: (arr: number[]) => arr.length === 0,
      })
    );
    expect(result.current.variant).toBe("empty");
    expect(result.current.isEmpty).toBe(true);
    expect(result.current.hasData).toBe(false);
  });

  it("returns hasData when isEmpty callback returns false", () => {
    const { result } = renderHook(() =>
      useViewState({
        data: [1],
        isLoading: false,
        error: null,
        isEmpty: (arr: number[]) => arr.length === 0,
      })
    );
    expect(result.current.variant).toBeNull();
    expect(result.current.hasData).toBe(true);
    expect(result.current.isEmpty).toBe(false);
  });

  it("treats empty objects as hasData when no isEmpty callback", () => {
    // Without isEmpty callback, any non-null data is "has data"
    const { result } = renderHook(() =>
      useViewState({ data: [], isLoading: false, error: null })
    );
    expect(result.current.variant).toBeNull();
    expect(result.current.hasData).toBe(true);
  });

  it("recomputes when isLoading changes", () => {
    const { result, rerender } = renderHook(
      ({ isLoading }) =>
        useViewState({ data: null, isLoading, error: null }),
      { initialProps: { isLoading: true } }
    );
    expect(result.current.variant).toBe("loading");

    rerender({ isLoading: false });
    expect(result.current.variant).toBe("empty");
  });

  it("recomputes when error changes", () => {
    const { result, rerender } = renderHook(
      ({ error }) =>
        useViewState({ data: null, isLoading: false, error }),
      { initialProps: { error: null as string | null } }
    );
    expect(result.current.variant).toBe("empty");

    rerender({ error: "New error" });
    expect(result.current.variant).toBe("error");
  });

  it("recomputes when data changes", () => {
    const { result, rerender } = renderHook(
      ({ data }) =>
        useViewState({ data, isLoading: false, error: null }),
      { initialProps: { data: null as string[] | null } }
    );
    expect(result.current.variant).toBe("empty");

    rerender({ data: ["item"] });
    expect(result.current.variant).toBeNull();
    expect(result.current.hasData).toBe(true);
  });
});
