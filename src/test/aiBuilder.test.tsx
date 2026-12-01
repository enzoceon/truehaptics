import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";

vi.mock("../lib/webllm", async () => {
  const actual = await vi.importActual<typeof import("../lib/webllm")>("../lib/webllm");
  return {
    ...actual,
    initializeLocalEngine: vi.fn().mockResolvedValue({}),
    streamLocalChat: vi.fn(async (conversation: { role: string; content: string }[], opts?: any) => {
      const prompt = conversation[conversation.length - 1]?.content || "";
      let reply = "";
      if (prompt.toLowerCase().includes("engine")) {
        reply = `Here is a crank-to-idle pattern:\n\n\`\`\`json\n{"name":"Engine Startup","description":"Starter pulses into smooth idle","pattern":[60,40,70,35,120]}\n\`\`\`\n\n\`\`\`action\n{"type":"play","pattern":[60,40,70,35,120]}\n\`\`\``;
      } else {
        reply = `Double tap notification pattern:\n\n\`\`\`json\n{"name":"Double Tap","description":"Crisp dual tap","pattern":[18,60,22]}\n\`\`\`\n\n\`\`\`action\n{"type":"play","pattern":[18,60,22]}\n\`\`\`\n\n\`\`\`slots\n[{"label":"Faster","actionPrompt":"Make it faster","icon":"zap"}]\n\`\`\``;
      }
      opts?.onChunk?.(reply, reply);
      return reply;
    }),
  };
});

import AIBuilder from "../components/AIBuilder";

// Mock scrollIntoView
window.HTMLElement.prototype.scrollIntoView = vi.fn();

describe("AIBuilder Component", () => {
  beforeEach(() => {
    localStorage.clear();
    vi.clearAllMocks();
  });

  it("renders the empty state with title and suggestions cleanly", () => {
    render(<AIBuilder />);
    expect(screen.getByText(/Describe any physical vibration/i)).toBeInTheDocument();
    expect(screen.getByText("Create a car engine starting vibration")).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/Describe any haptic, sound, or code.../i)).toBeInTheDocument();
  });

  it("safely handles and recovers from corrupted or invalid localStorage messages", () => {
    localStorage.setItem(
      "truehaptics_ai_chat_messages",
      JSON.stringify([null, {}, { role: "assistant", content: null }, { role: "invalid", content: 123 }])
    );

    expect(() => render(<AIBuilder />)).not.toThrow();
  });

  it("clicking a suggestion dispatches message and renders tactile card without Playground button", async () => {
    render(<AIBuilder />);
    const suggestionBtn = screen.getByText("Create a car engine starting vibration");
    fireEvent.click(suggestionBtn);

    await waitFor(
      () => {
        expect(screen.getByText("Play")).toBeInTheDocument();
        expect(screen.getByText("Loop")).toBeInTheDocument();
        expect(screen.getByText("Edit")).toBeInTheDocument();
        expect(screen.queryByText("Playground")).not.toBeInTheDocument();
      },
      { timeout: 5000 }
    );
  });

  it("submitting a prompt via input triggers generation and renders choice slots", async () => {
    render(<AIBuilder />);
    const input = screen.getByPlaceholderText(/Describe any haptic, sound, or code.../i);
    fireEvent.change(input, { target: { value: "Make a double-tap notification" } });

    const sendBtn = screen.getByRole("button", { name: "" });
    fireEvent.click(sendBtn);

    await waitFor(
      () => {
        expect(screen.getByText(/Suggested Actions & Variations/i)).toBeInTheDocument();
      },
      { timeout: 5000 }
    );
  });
});
