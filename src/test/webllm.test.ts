import { describe, it, expect, vi, beforeEach } from "vitest";
import {
  extractThinking,
  extractPatterns,
  extractActions,
  extractChoiceSlots,
  removeTechnicalBlocks,
  sanitizePattern,
  parseRequestedDurationMs,
  isGenericOrMonotonicPattern,
  PRIMARY_MODEL_ID,
  FALLBACK_MODEL_ID,
  WASM_MODEL_ID,
  checkWebGPUSupport,
} from "../lib/webllm";

describe("TrueHaptics Neural AI Parser & Runtime", () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  describe("Model Registry Configuration", () => {
    it("configures WebLLM Llama-3.2-1B-Instruct and WASM SmolLM2-360M model identifiers", () => {
      expect(PRIMARY_MODEL_ID).toBe("Llama-3.2-1B-Instruct-q4f16_1-MLC");
      expect(FALLBACK_MODEL_ID).toBe("Llama-3.2-1B-Instruct-q4f32_1-MLC");
      expect(WASM_MODEL_ID).toBe("onnx-community/SmolLM2-360M-Instruct-ONNX");
    });

    it("detects non-WebGPU environments cleanly and selects WASM neural runtime", async () => {
      const compat = await checkWebGPUSupport();
      expect(compat.isSupported).toBe(false);
      expect(compat.selectedModel).toBe(WASM_MODEL_ID);
    });
  });

  describe("extractPatterns", () => {
    it("extracts structured json blocks with pattern array", () => {
      const output = `Here is a vibration:
\`\`\`json
{
  "name": "Engine Startup",
  "description": "Rumbling crank pulses",
  "pattern": [60, 40, 70, 35, 120]
}
\`\`\`
\`\`\`action
{"type":"play","pattern":[60, 40, 70, 35, 120]}
\`\`\`
Enjoy!`;

      const patterns = extractPatterns(output);
      expect(patterns).toHaveLength(1);
      expect(patterns[0].name).toBe("Engine Startup");
      expect(patterns[0].pattern).toEqual([60, 40, 70, 35, 120]);
    });

    it("extracts multiple patterns from a single response", () => {
      const output = `\`\`\`json
{"name": "Pulse A", "description": "First", "pattern": [20, 40, 20]}
\`\`\`

\`\`\`json
{"name": "Pulse B", "description": "Second", "pattern": [50, 30, 80]}
\`\`\``;

      const patterns = extractPatterns(output);
      expect(patterns).toHaveLength(2);
      expect(patterns[0].name).toBe("Pulse A");
      expect(patterns[1].name).toBe("Pulse B");
    });

    it("extracts raw JSON objects without code backticks", () => {
      const output = `Result: {"name": "Click", "description": "Quick click", "pattern": [15, 30]}`;
      const patterns = extractPatterns(output);
      expect(patterns).toHaveLength(1);
      expect(patterns[0].name).toBe("Click");
      expect(patterns[0].pattern).toEqual([15, 30]);
    });

    it("clamps pattern durations between 1ms and 10000ms", () => {
      const clean = sanitizePattern([-5, 0, 45, 99999]);
      expect(clean).toEqual([1, 1, 45, 10000]);
    });
  });

  describe("extractActions", () => {
    it("extracts play action from action block", () => {
      const output = `\`\`\`action
{"type":"play","pattern":[100, 50, 100]}
\`\`\``;
      const actions = extractActions(output);
      expect(actions).toHaveLength(1);
      expect(actions[0].type).toBe("play");
      expect(actions[0].pattern).toEqual([100, 50, 100]);
    });

    it("extracts stop action", () => {
      const output = `\`\`\`action
{"type":"stop"}
\`\`\``;
      const actions = extractActions(output);
      expect(actions).toHaveLength(1);
      expect(actions[0].type).toBe("stop");
    });

    it("ignores playground action to prevent public spamming", () => {
      const output = `\`\`\`action
{"type":"playground","name":"Phonk","pattern":[80,40],"description":"Heavy"}
\`\`\``;
      const actions = extractActions(output);
      expect(actions).toHaveLength(0);
    });

    it("synthesizes play action fallback when a pattern exists without explicit action block", () => {
      const actions = extractActions("plain text", [
        { name: "Test", description: "Desc", pattern: [20, 40, 20] },
      ]);
      expect(actions).toHaveLength(1);
      expect(actions[0].type).toBe("play");
      expect(actions[0].pattern).toEqual([20, 40, 20]);
    });
  });

  describe("extractChoiceSlots", () => {
    it("extracts interactive choice slots from slots blocks", () => {
      const output = `Here are some options:
\`\`\`slots
[
  {"label": "Faster Tempo", "actionPrompt": "make it 30% faster", "icon": "zap"},
  {"label": "Heavier Punch", "actionPrompt": "make it heavier", "icon": "flame"}
]
\`\`\``;
      const slots = extractChoiceSlots(output);
      expect(slots).toHaveLength(2);
      expect(slots[0].label).toBe("Faster Tempo");
      expect(slots[0].actionPrompt).toBe("make it 30% faster");
      expect(slots[1].label).toBe("Heavier Punch");
    });
  });

  describe("extractThinking", () => {
    it("streams open thinking blocks live and marks completion once closed", () => {
      const streaming = extractThinking("<think>Analyzing Billie Eilish Lovely tempo");
      expect(streaming.isThinking).toBe(true);
      expect(streaming.thinking).toBe("Analyzing Billie Eilish Lovely tempo");

      const done = extractThinking("<think>Analyzed tempo and bass</think>Here is your pattern:");
      expect(done.isThinking).toBe(false);
      expect(done.thinking).toBe("Analyzed tempo and bass");
    });

    it("ignores pattern arrays inside an active thinking block so cards wait for final answer", () => {
      const raw = "<think>Maybe [10, 20, 30]?</think>Final response";
      expect(extractPatterns(raw)).toEqual([]);
    });
  });

  describe("removeTechnicalBlocks", () => {
    it("strips json, action, slots, and think blocks leaving pure conversational explanation", () => {
      const rawText = `<think>Internal reasoning about blast envelope.</think>I have generated an explosion!

\`\`\`json
{
  "name": "Blast",
  "description": "Shockwave",
  "pattern": [150, 50]
}
\`\`\`

\`\`\`action
{"type":"play","pattern":[150, 50]}
\`\`\`

\`\`\`slots
[{"label":"Faster","actionPrompt":"faster"}]
\`\`\`

Feel the shockwave!`;

      const cleaned = removeTechnicalBlocks(rawText);
      expect(cleaned).not.toContain("<think>");
      expect(cleaned).not.toContain("```json");
      expect(cleaned).not.toContain("```action");
      expect(cleaned).not.toContain("```slots");
      expect(cleaned).toContain("I have generated an explosion!");
      expect(cleaned).toContain("Feel the shockwave!");
    });

    it("extracts pattern, slots, and message cleanly from JSON-mode responses", () => {
      const jsonModeReply = JSON.stringify({
        message: "Cranking starter motor pulses ramping into steady idle.",
        name: "V8 Engine Startup",
        description: "Starter crank to idle",
        pattern: [65, 40, 80, 35, 105, 25, 140],
        slots: [{ label: "Faster", actionPrompt: "Make it faster", icon: "zap" }],
      });

      expect(removeTechnicalBlocks(jsonModeReply)).toBe(
        "Cranking starter motor pulses ramping into steady idle."
      );
      const patterns = extractPatterns(jsonModeReply);
      expect(patterns).toHaveLength(1);
      expect(patterns[0].name).toBe("V8 Engine Startup");
      expect(patterns[0].pattern).toEqual([65, 40, 80, 35, 105, 25, 140]);

      const slots = extractChoiceSlots(jsonModeReply);
      expect(slots).toHaveLength(1);
      expect(slots[0].label).toBe("Faster");

      // Also verifies progressive streaming JSON never leaks raw braces
      expect(removeTechnicalBlocks('{"message": "Cranking starter')).toBe("Cranking starter");
    });

    it("parses requested durations and expands neural motifs for 1-2 minute detailed haptics", () => {
      expect(parseRequestedDurationMs("create a 1 minute detailed rainstorm")).toBe(60000);
      expect(parseRequestedDurationMs("make a 2 minutes long song haptic")).toBe(120000);
      expect(parseRequestedDurationMs("30 seconds heartbeat")).toBe(30000);
      expect(parseRequestedDurationMs("quick double tap")).toBeUndefined();

      const jsonReply = JSON.stringify({
        message: "Expanding rainstorm motif across a full minute.",
        name: "Rainstorm Evolution",
        description: "Rolling thunder and steady rain",
        pattern: [120, 80, 180, 100, 240, 140],
        targetDurationMs: 60000,
        slots: [],
      });

      const patterns = extractPatterns(jsonReply, 60000);
      expect(patterns).toHaveLength(1);
      const totalDuration = patterns[0].pattern.reduce((sum, v) => sum + v, 0);
      expect(totalDuration).toBeGreaterThanOrEqual(58000);
      expect(patterns[0].pattern.length).toBeGreaterThan(20);
    });

    it("compiles structured neural acoustic phases and extracts acousticAnalysis", () => {
      const phasedReply = JSON.stringify({
        name: "Steam Train Whistle",
        acousticAnalysis: "Two sustained brass whistle blasts separated by a breath gap, then rhythmic rail chugs.",
        description: "Dual horn sustain into rhythmic chug",
        phases: [
          { stage: "First Blast", vibrateMs: 650, pauseMs: 180, repeats: 1 },
          { stage: "Second Blast", vibrateMs: 900, pauseMs: 320, repeats: 1 },
          { stage: "Rail Chugs", vibrateMs: 65, pauseMs: 95, repeats: 4 },
        ],
        pattern: [100, 50],
        message: "Two long horn blasts followed by four rail chugs.",
        slots: [{ label: "Louder blasts", actionPrompt: "Make the blasts longer" }],
      });

      expect(extractThinking(phasedReply).thinking).toContain("Two sustained brass whistle blasts");
      const bounded = extractPatterns(phasedReply);
      expect(bounded).toHaveLength(1);
      expect(bounded[0].pattern.reduce((s, v) => s + v, 0)).toBeLessThanOrEqual(500);
      expect(bounded[0].pattern.length % 2).toBe(1);

      const timed = extractPatterns(phasedReply, 2600);
      expect(timed[0].pattern).toEqual([650, 180, 900, 320, 65, 95, 65, 95, 65, 95, 65]);
    });

    it("extracts designRationale, description, category, exact totalDuration, and enforces 500ms ceiling", () => {
      const engineReply = JSON.stringify({
        name: "Crisp Mechanical Latch",
        description: "Sharp double-click snap with a deliberate settle pause.",
        category: "Mechanical",
        pattern: [18, 45, 28, 30],
        totalDuration: 121,
        designRationale: "Short initial pre-click followed by a slightly heavier latch engagement.",
      });

      expect(extractThinking(engineReply).thinking).toBe(
        "Short initial pre-click followed by a slightly heavier latch engagement."
      );
      expect(removeTechnicalBlocks(engineReply)).toBe(
        "Sharp double-click snap with a deliberate settle pause."
      );
      const patterns = extractPatterns(engineReply);
      expect(patterns).toHaveLength(1);
      expect(patterns[0].category).toBe("Mechanical");
      expect(patterns[0].pattern).toEqual([18, 45, 28]);
      expect(patterns[0].totalDuration).toBe(91);

      const oversized = JSON.stringify({
        name: "Oversized Pulse",
        description: "Test ceiling.",
        category: "Alert",
        pattern: [200, 100, 250, 100, 200],
        totalDuration: 850,
        designRationale: "Must stay under 500ms for default Android feedback.",
      });
      const clamped = extractPatterns(oversized);
      const clampedSum = clamped[0].pattern.reduce((s, v) => s + v, 0);
      expect(clampedSum).toBeLessThanOrEqual(500);
      expect(clamped[0].totalDuration).toBe(clampedSum);
      expect(clamped[0].pattern.length % 2).toBe(1);
    });

    it("detects monotonic ramps, flat uniform repetition, and near-duplicate session patterns", () => {
      expect(isGenericOrMonotonicPattern([50, 49, 48, 47, 46])).toContain("monotonic");
      expect(isGenericOrMonotonicPattern([40, 40, 40, 40, 40])).toContain("uniform");
      expect(isGenericOrMonotonicPattern([30, 50, 90, 50, 30], [[32, 48, 92, 50, 31]])).toContain(
        "too similar"
      );
      expect(isGenericOrMonotonicPattern([18, 42, 26, 95, 110], [[32, 48, 92, 50, 31]])).toBeNull();
    });
  });
});
