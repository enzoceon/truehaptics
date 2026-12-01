import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import AIBuilder from "../components/AIBuilder";

// Mock scrollIntoView
window.HTMLElement.prototype.scrollIntoView = vi.fn();

describe("AIBuilder Component", () => {
  beforeEach(() => {
    localStorage.clear();
    vi.restoreAllMocks();
  });

  it("renders the empty state with title and suggestions cleanly", () => {
    render(<AIBuilder />);
    expect(screen.getByText(/Describe any physical vibration/i)).toBeInTheDocument();
    expect(screen.getByText("Create a car engine starting vibration")).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/Describe any haptic, sound, or code.../i)).toBeInTheDocument();
  });

  it("safely handles and recovers from corrupted or invalid localStorage messages", () => {
    localStorage.setItem("truehaptics_ai_chat_messages", JSON.stringify([
      null,
      {},
      { role: "assistant", content: null },
      { role: "invalid", content: 123 },
    ]));

    // Should not throw or crash
    expect(() => render(<AIBuilder />)).not.toThrow();
  });

  it("clicking a suggestion dispatches message and renders tactile card", async () => {
    render(<AIBuilder />);
    const suggestionBtn = screen.getByText("Create a car engine starting vibration");
    fireEvent.click(suggestionBtn);

    await waitFor(() => {
      expect(screen.getByText("Play")).toBeInTheDocument();
      expect(screen.getByText("Loop")).toBeInTheDocument();
      expect(screen.getByText("Edit")).toBeInTheDocument();
      expect(screen.queryByText("Playground")).not.toBeInTheDocument();
    }, { timeout: 5000 });
  });

  it("submitting a prompt via input triggers generation and renders choice slots", async () => {
    render(<AIBuilder />);
    const input = screen.getByPlaceholderText(/Describe any haptic, sound, or code.../i);
    fireEvent.change(input, { target: { value: "Make a double-tap notification" } });

    const sendBtn = screen.getByRole("button", { name: "" });
    fireEvent.click(sendBtn);

    await waitFor(() => {
      expect(screen.getByText(/Suggested Actions & Variations/i)).toBeInTheDocument();
    }, { timeout: 5000 });
  });
});
