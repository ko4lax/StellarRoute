import { describe, it, expect, vi, afterEach } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ViewState } from "../ViewState";

afterEach(() => {
  cleanup();
});

describe("ViewState", () => {
  it("renders loading variant with spinner and text", () => {
    render(
      <ViewState
        variant="loading"
        title="Loading"
        description="Please wait..."
      />
    );
    expect(screen.getByRole("status")).toBeInTheDocument();
    expect(screen.getByText("Loading")).toBeInTheDocument();
    expect(screen.getByText("Please wait...")).toBeInTheDocument();
    // Should have an animated spinner icon
    const svg = screen
      .getByRole("status")
      .querySelector("svg[aria-hidden='true']");
    expect(svg).toBeInTheDocument();
  });

  it("renders empty variant with icon and text", () => {
    render(
      <ViewState
        variant="empty"
        title="Nothing here"
        description="No data available"
      />
    );
    expect(screen.getByRole("status")).toBeInTheDocument();
    expect(screen.getByText("Nothing here")).toBeInTheDocument();
    expect(screen.getByText("No data available")).toBeInTheDocument();
  });

  it("renders error variant with alert role", () => {
    render(
      <ViewState
        variant="error"
        title="Error occurred"
        description="Something went wrong"
      />
    );
    expect(screen.getByRole("alert")).toBeInTheDocument();
    expect(screen.getByText("Error occurred")).toBeInTheDocument();
    expect(screen.getByText("Something went wrong")).toBeInTheDocument();
  });

  it("renders action element when provided", () => {
    render(
      <ViewState
        variant="empty"
        title="Empty"
        description="No items"
        action={<button>Create item</button>}
      />
    );
    expect(screen.getByRole("button", { name: "Create item" })).toBeInTheDocument();
  });

  it("renders retry button for error variant", () => {
    const onRetry = vi.fn();
    render(
      <ViewState
        variant="error"
        title="Error"
        description="Failed to load"
        retry={onRetry}
      />
    );
    const retryBtn = screen.getByRole("button", { name: "Try again" });
    expect(retryBtn).toBeInTheDocument();
  });

  it("calls retry callback on click", async () => {
    const onRetry = vi.fn();
    const user = userEvent.setup();
    render(
      <ViewState
        variant="error"
        title="Error"
        description="Failed to load"
        retry={onRetry}
      />
    );
    await user.click(screen.getByRole("button", { name: "Try again" }));
    expect(onRetry).toHaveBeenCalledTimes(1);
  });

  it("does not render retry button for non-error variants", () => {
    const onRetry = vi.fn();
    render(
      <ViewState
        variant="loading"
        title="Loading"
        description="Please wait"
        retry={onRetry}
      />
    );
    expect(
      screen.queryByRole("button", { name: "Try again" })
    ).not.toBeInTheDocument();
  });

  it("applies custom className", () => {
    const { container } = render(
      <ViewState
        variant="empty"
        title="Test"
        description="Desc"
        className="my-custom-class"
      />
    );
    const root = container.firstElementChild;
    expect(root?.className).toContain("my-custom-class");
  });

  it("renders with sm size", () => {
    const { container } = render(
      <ViewState
        variant="empty"
        title="Small"
        description="Small description"
        size="sm"
      />
    );
    const root = container.firstElementChild;
    // sm uses p-4
    expect(root?.className).toContain("p-4");
    // md uses p-6, so not that
    expect(root?.className).not.toContain("p-6");
  });

  it("renders with lg size", () => {
    const { container } = render(
      <ViewState
        variant="empty"
        title="Large"
        description="Large description"
        size="lg"
      />
    );
    const root = container.firstElementChild;
    expect(root?.className).toContain("p-8");
  });

  it("defaults to md size", () => {
    const { container } = render(
      <ViewState
        variant="empty"
        title="Default"
        description="Default size"
      />
    );
    const root = container.firstElementChild;
    expect(root?.className).toContain("p-6");
  });

  it("renders both action and retry for error variant", () => {
    const onRetry = vi.fn();
    render(
      <ViewState
        variant="error"
        title="Error"
        description="Failed"
        action={<button>Custom action</button>}
        retry={onRetry}
      />
    );
    expect(
      screen.getByRole("button", { name: "Custom action" })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Try again" })
    ).toBeInTheDocument();
  });
});
