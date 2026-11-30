import { describe, it, expect, vi, beforeEach } from "vitest";
import {
  extractPatterns,
  extractActions,
  extractChoiceSlots,
  removeTechnicalBlocks,
  streamLocalChat,
} from "../lib/webllm";
import {
  generateHapticResponse,
  sanitizePattern,
  setLastGeneratedPattern,
} from "../lib/hapticAI";
import { saveCustomPresetToPlayground } from "../hooks/useCustomPresets";

describe("TrueHaptics Intelligent AI Engine", () => {
  beforeEach(() => {
    vi.restoreAllMocks();
    setLastGeneratedPattern(null);
  });

  describe("Natural Language Haptic Generation", () => {
    it("generates a car engine startup pattern", () => {
      const res = generateHapticResponse("Create a car engine starting vibration");
      expect(res.patternResult).toBeDefined();
      expect(res.patternResult?.name).toBe("Engine Startup");
      expect(res.patternResult?.pattern.length).toBeGreaterThan(4);
      expect(res.actionCommand?.type).toBe("play");
      expect(res.questionSlots?.length).toBeGreaterThan(0);
    });

    it("generates an accelerating heartbeat pattern", () => {
      const res = generateHapticResponse("Generate a heartbeat that gets faster");
      expect(res.patternResult?.name).toBe("Accelerating Heartbeat");
      expect(res.patternResult?.pattern).toEqual([
        40, 120, 50, 400, 45, 90, 55, 300, 50, 70, 60, 200, 55, 50, 65,
      ]);
    });

    it("generates production code snippets for React, Flutter, Swift, and Android", () => {
      const res = generateHapticResponse("show me react code for this button click");
      expect(res.rawText).toContain("useHapticFeedback");
      expect(res.rawText).toContain("navigator.vibrate");
      expect(res.questionSlots?.some((s) => s.label.includes("Flutter"))).toBe(true);
    });

    it("generates complete multi-pattern suites for UI or gaming packs", () => {
      const res = generateHapticResponse("Create a complete mobile UI feedback pack");
      expect(res.patterns).toBeDefined();
      expect(res.patterns!.length).toBeGreaterThanOrEqual(3);
      expect(res.rawText).toContain("Button Snap");
    });

    it("generates a car horn pattern", () => {
      const res = generateHapticResponse("Make a realistic car horn vibration");
      expect(res.patternResult?.name).toBe("Car Horn");
      expect(res.patternResult?.pattern).toEqual([160, 60, 240]);
    });

    it("generates a phonk rhythm haptic", () => {
      const res = generateHapticResponse("Create a rhythmic phonk-inspired haptic");
      expect(res.patternResult?.name).toBe("Phonk 808 Drive");
      expect(res.patternResult?.pattern).toEqual([90, 30, 40, 20, 80, 40, 30, 20, 110, 60, 70]);
    });

    it("generates an explosion haptic", () => {
      const res = generateHapticResponse("Generate a powerful explosion vibration");
      expect(res.patternResult?.name).toBe("Seismic Explosion");
      expect(res.patternResult?.pattern[0]).toBeGreaterThanOrEqual(100);
    });

    it("generates a double tap notification", () => {
      const res = generateHapticResponse("Make a double-tap notification");
      expect(res.patternResult?.name).toBe("Double Tap");
      expect(res.patternResult?.pattern).toEqual([18, 60, 22]);
    });

    it("calculates exact tempo intervals for BPM requests", () => {
      const res = generateHapticResponse("Make a 120 bpm rhythm");
      expect(res.patternResult?.name).toContain("120 BPM");
      // 120 BPM = 500ms beat interval
      const pattern = res.patternResult!.pattern;
      expect(pattern[0] + pattern[1]).toBe(500);
    });

    it("handles stop commands cleanly", () => {
      const res = generateHapticResponse("stop");
      expect(res.actionCommand?.type).toBe("stop");
      expect(res.patternResult).toBeUndefined();
    });

    it("answers capability questions conversationally without forcing a pattern or preset", () => {
      const res = generateHapticResponse("can you actually make my haptics?");
      expect(res.patternResult).toBeUndefined();
      expect(res.actionCommand).toBeUndefined();
      expect(res.rawText).toContain("Yes, I can design and synthesize custom haptic patterns");
      expect(res.rawText).not.toContain("Can You Actually");
    });

    it("answers greetings naturally without dumping preset buttons or patterns", () => {
      const res = generateHapticResponse("hi");
      expect(res.patternResult).toBeUndefined();
      expect(res.rawText).toContain("Hello! I am your TrueHaptics AI assistant");
      expect(res.questionSlots).toBeUndefined();
    });

    it("answers technical questions directly without forcing a pattern", () => {
      const res = generateHapticResponse("what is the difference between ERM and LRA?");
      expect(res.patternResult).toBeUndefined();
      expect(res.rawText).toContain("ERM vs. LRA");
      expect(res.rawText).toContain("Eccentric Rotating Mass");
      expect(res.rawText).toContain("Linear Resonant Actuator");
    });
  });

  describe("Conversational Refinement & Modification", () => {
    it("modifies previous pattern to be faster when requested", () => {
      // Step 1: Initial pattern
      generateHapticResponse("Make a double-tap notification");
      // Step 2: Follow-up prompt
      const modified = generateHapticResponse("make it faster");
      expect(modified.patternResult?.name).toContain("Accelerated");
      expect(modified.patternResult?.pattern[0]).toBeLessThanOrEqual(18);
    });

    it("modifies previous pattern to be heavier when requested", () => {
      generateHapticResponse("Make a double-tap notification");
      const modified = generateHapticResponse("make it heavier and stronger");
      expect(modified.patternResult?.name).toContain("Heavy");
      expect(modified.patternResult?.pattern[0]).toBeGreaterThan(18);
    });

    it("reverses pattern when asked", () => {
      generateHapticResponse("Make a double-tap notification");
      const modified = generateHapticResponse("reverse it");
      expect(modified.patternResult?.name).toContain("Inverted");
      expect(modified.patternResult?.pattern).toEqual([22, 60, 18]);
    });

    it("loops previous pattern when asked to repeat", () => {
      generateHapticResponse("Make a double-tap notification");
      const res = generateHapticResponse("repeat it");
      expect(res.actionCommand?.type).toBe("repeat");
      expect(res.actionCommand?.pattern).toEqual([18, 60, 22]);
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

    it("extracts playground action", () => {
      const output = `\`\`\`action
{"type":"playground","name":"Phonk","pattern":[80,40],"description":"Heavy"}
\`\`\``;
      const actions = extractActions(output);
      expect(actions).toHaveLength(1);
      expect(actions[0].type).toBe("playground");
      expect(actions[0].name).toBe("Phonk");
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

  describe("removeTechnicalBlocks", () => {
    it("strips json and action code blocks leaving pure conversational explanation", () => {
      const rawText = `I have generated an explosion!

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

Feel the shockwave!`;

      const cleaned = removeTechnicalBlocks(rawText);
      expect(cleaned).not.toContain("```json");
      expect(cleaned).not.toContain("```action");
      expect(cleaned).toContain("I have generated an explosion!");
      expect(cleaned).toContain("Feel the shockwave!");
    });
  });

  describe("Streaming Chat", () => {
    it("streams generated text smoothly with onChunk callbacks", async () => {
      const chunks: string[] = [];
      const result = await streamLocalChat([{ role: "user", content: "Make a double-tap notification" }], {
        onChunk: (delta) => chunks.push(delta),
      });

      expect(chunks.length).toBeGreaterThan(1);
      expect(result).toContain("Double Tap");
    });
  });

  describe("Playground Integration", () => {
    it("saves custom preset into localStorage and fires custom-presets-updated event", () => {
      const dispatchSpy = vi.spyOn(window, "dispatchEvent");

      const saved = saveCustomPresetToPlayground({
        name: "Test Blast",
        pattern: [100, 50, 150],
        description: "Test description",
        categorySlug: "explosions",
        categoryLabel: "Explosions",
      });

      expect(saved.id).toBeDefined();
      expect(saved.label).toBe("Test Blast");
      expect(saved.pattern).toEqual([100, 50, 150]);
      expect(saved.description).toBe("Test description");

      const raw = localStorage.getItem("truehaptics_custom_presets_v1");
      expect(raw).toBeTruthy();
      const list = JSON.parse(raw!);
      expect(list.some((p: any) => p.label === "Test Blast")).toBe(true);
      expect(dispatchSpy).toHaveBeenCalled();
    });
  });
});
