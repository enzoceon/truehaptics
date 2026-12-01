import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent, waitFor, act } from "@testing-library/react";

vi.mock("../lib/webllm", async () => {
  const actual = await vi.importActual<typeof import("../lib/webllm")>("../lib/webllm");
  return {
    ...actual,
    initializeLocalEngine: vi.fn().mockResolvedValue({}),
    streamLocalChat: vi.fn(async (conversation: { role: string; content: string }[], opts?: any) => {
      const prompt = conversation[conversation.length - 1]?.content || "";
      let reply = "";
      if (prompt.toLowerCase().includes("engine")) {
        reply = `<think>Analyzing starter crank cadence and combustion idle settle.</think>Here is a crank-to-idle pattern:\n\n\`\`\`json\n{"name":"Engine Startup","description":"Starter pulses into smooth idle","pattern":[60,40,70,35,120]}\n\`\`\`\n\n\`\`\`action\n{"type":"play","pattern":[60,40,70,35,120]}\n\`\`\``;
      } else {
        reply = `<think>Evaluating dual-pulse tactile separation at 60ms.</think>Double tap notification pattern:\n\n\`\`\`tsx\nconst pattern = [18, 60, 22];\nnavigator.vibrate(pattern);\n\`\`\`\n\n\`\`\`json\n{"name":"Double Tap","description":"Crisp dual tap","pattern":[18,60,22]}\n\`\`\`\n\n\`\`\`action\n{"type":"play","pattern":[18,60,22]}\n\`\`\`\n\n\`\`\`slots\n[{"label":"Faster","actionPrompt":"Make it faster","icon":"zap"}]\n\`\`\``;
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
    delete (window as any).SpeechRecognition;
    delete (window as any).webkitSpeechRecognition;
  });

  it("renders the empty state with title and suggestions cleanly", () => {
    render(<AIBuilder />);
    expect(screen.getByText(/Describe any physical vibration/i)).toBeInTheDocument();
    expect(screen.getByText("Create a car engine starting vibration")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("Describe any haptic or sound")).toBeInTheDocument();
  });

  it("safely handles and recovers from corrupted or invalid localStorage messages", () => {
    localStorage.setItem(
      "truehaptics_ai_chat_messages",
      JSON.stringify([null, {}, { role: "assistant", content: null }, { role: "invalid", content: 123 }])
    );

    expect(() => render(<AIBuilder />)).not.toThrow();
  });

  it("clicking a suggestion dispatches message, renders reasoning toggle and tactile card without Playground button", async () => {
    render(<AIBuilder />);
    const suggestionBtn = screen.getByText("Create a car engine starting vibration");
    fireEvent.click(suggestionBtn);

    await waitFor(
      () => {
        expect(screen.getByText("Reasoning Process")).toBeInTheDocument();
        expect(screen.getByText("Play")).toBeInTheDocument();
        expect(screen.getByText("Loop")).toBeInTheDocument();
        expect(screen.getByText("Edit")).toBeInTheDocument();
        expect(screen.queryByText("Playground")).not.toBeInTheDocument();
      },
      { timeout: 5000 }
    );
  });

  it("submitting a prompt renders colorful code block and choice slots", async () => {
    render(<AIBuilder />);
    const input = screen.getByPlaceholderText("Describe any haptic or sound");
    fireEvent.change(input, { target: { value: "Make a double-tap notification" } });

    const sendBtn = screen.getByRole("button", { name: "" });
    fireEvent.click(sendBtn);

    await waitFor(
      () => {
        expect(screen.getByText(/Suggested Actions & Variations/i)).toBeInTheDocument();
        expect(screen.getByText("tsx")).toBeInTheDocument();
      },
      { timeout: 5000 }
    );
  });

  it("keeps voice-to-text running across pauses until user clicks Stop Mic", async () => {
    vi.useFakeTimers();
    const instances: any[] = [];
    class MockSpeechRecognition {
      continuous = false;
      interimResults = false;
      maxAlternatives = 1;
      lang = "";
      onstart: any = null;
      onresult: any = null;
      onerror: any = null;
      onend: any = null;
      start = vi.fn(() => {
        this.onstart?.();
      });
      stop = vi.fn(() => {
        this.onend?.();
      });
      abort = vi.fn();
      constructor() {
        instances.push(this);
      }
    }
    (window as any).SpeechRecognition = MockSpeechRecognition;

    render(<AIBuilder />);
    const micBtn = screen.getByTitle("Start voice input");
    fireEvent.click(micBtn);

    expect(instances).toHaveLength(1);
    expect(instances[0].continuous).toBe(true);

    // Simulate spoken phrase + natural browser pause triggering onend
    act(() => {
      instances[0].onresult?.({
        resultIndex: 0,
        results: [{ isFinal: true, 0: { transcript: "make a heartbeat" } }],
      });
      instances[0].onend?.();
      // Advance restart debounce timer; must auto-restart and keep listening!
      vi.advanceTimersByTime(200);
    });
    expect(instances).toHaveLength(2);
    expect(screen.getByText("Listening. Tap stop when finished.")).toBeInTheDocument();
    expect(screen.queryByTitle("Clear chat")).not.toBeInTheDocument();

    // User clicks Stop Mic explicitly
    act(() => {
      fireEvent.click(screen.getByText("Stop Mic"));
    });
    expect(screen.queryByText("Listening. Tap stop when finished.")).not.toBeInTheDocument();
    vi.useRealTimers();
  });
});
