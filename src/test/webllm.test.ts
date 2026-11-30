import { describe, it, expect, vi, beforeEach } from "vitest";
import {
  checkWebGPUSupport,
  extractPatterns,
  extractActions,
  removeTechnicalBlocks,
  PRIMARY_MODEL_ID,
  FALLBACK_MODEL_ID,
} from "../lib/webllm";
import { saveCustomPresetToPlayground } from "../hooks/useCustomPresets";

describe("WebLLM & Local AI Engine", () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  describe("WebGPU Hardware Support Detection", () => {
    it("reports unsupported when navigator.gpu is undefined", async () => {
      const originalGpu = (navigator as any).gpu;
      delete (navigator as any).gpu;

      const result = await checkWebGPUSupport();
      expect(result.isSupported).toBe(false);
      expect(result.reason).toContain("WebGPU is not supported");

      if (originalGpu) {
        (navigator as any).gpu = originalGpu;
      }
    });

    it("detects shader-f16 feature and selects primary f16 model", async () => {
      (navigator as any).gpu = {
        requestAdapter: vi.fn().mockResolvedValue({
          features: new Set(["shader-f16"]),
          requestAdapterInfo: vi.fn().mockResolvedValue({
            description: "NVIDIA GeForce RTX 4090",
          }),
        }),
      };

      const result = await checkWebGPUSupport();
      expect(result.isSupported).toBe(true);
      expect(result.hasF16).toBe(true);
      expect(result.selectedModel).toBe(PRIMARY_MODEL_ID);
      expect(result.gpuName).toBe("NVIDIA GeForce RTX 4090");
    });

    it("falls back to f32 model when shader-f16 is missing", async () => {
      (navigator as any).gpu = {
        requestAdapter: vi.fn().mockResolvedValue({
          features: new Set([]),
          requestAdapterInfo: vi.fn().mockResolvedValue({
            description: "Basic GPU Adapter",
          }),
        }),
      };

      const result = await checkWebGPUSupport();
      expect(result.isSupported).toBe(true);
      expect(result.hasF16).toBe(false);
      expect(result.selectedModel).toBe(FALLBACK_MODEL_ID);
    });
  });

  describe("extractPatterns", () => {
    it("extracts structured json blocks with pattern array", () => {
      const modelOutput = `Here is a car engine startup vibration:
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
Feel the power!`;

      const patterns = extractPatterns(modelOutput);
      expect(patterns).toHaveLength(1);
      expect(patterns[0].name).toBe("Engine Startup");
      expect(patterns[0].description).toBe("Rumbling crank pulses");
      expect(patterns[0].pattern).toEqual([60, 40, 70, 35, 120]);
    });

    it("extracts multiple pattern blocks", () => {
      const modelOutput = `
\`\`\`json
{
  "name": "Tap 1",
  "description": "First tap",
  "pattern": [20, 30]
}
\`\`\`
And here is variation 2:
\`\`\`json
{
  "name": "Tap 2",
  "description": "Second tap",
  "pattern": [40, 50]
}
\`\`\`
`;
      const patterns = extractPatterns(modelOutput);
      expect(patterns).toHaveLength(2);
      expect(patterns[0].name).toBe("Tap 1");
      expect(patterns[1].name).toBe("Tap 2");
    });

    it("extracts raw JSON objects without markdown backticks", () => {
      const modelOutput = `Result: {"name": "Double Click", "description": "Crisp clicks", "pattern": [15, 30, 20]}`;
      const patterns = extractPatterns(modelOutput);
      expect(patterns).toHaveLength(1);
      expect(patterns[0].name).toBe("Double Click");
      expect(patterns[0].pattern).toEqual([15, 30, 20]);
    });

    it("falls back to extracting bare array pattern", () => {
      const modelOutput = `I created this vibration sequence: [50, 100, 50, 200] for you.`;
      const patterns = extractPatterns(modelOutput);
      expect(patterns).toHaveLength(1);
      expect(patterns[0].pattern).toEqual([50, 100, 50, 200]);
    });

    it("clamps pattern durations between 1ms and 10000ms", () => {
      const modelOutput = `\`\`\`json
{
  "name": "Extreme Durations",
  "description": "Boundary test",
  "pattern": [-10, 0, 50, 99999]
}
\`\`\``;
      const patterns = extractPatterns(modelOutput);
      expect(patterns).toHaveLength(1);
      expect(patterns[0].pattern).toEqual([1, 1, 50, 10000]);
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
      const output = `Stopping all vibrations now.
\`\`\`action
{"type":"stop"}
\`\`\``;
      const actions = extractActions(output);
      expect(actions).toHaveLength(1);
      expect(actions[0].type).toBe("stop");
    });

    it("extracts playground action", () => {
      const output = `\`\`\`action
{"type":"playground","name":"Phonk Bass","pattern":[80,40,80],"description":"Heavy kick"}
\`\`\``;
      const actions = extractActions(output);
      expect(actions).toHaveLength(1);
      expect(actions[0].type).toBe("playground");
      expect(actions[0].name).toBe("Phonk Bass");
      expect(actions[0].pattern).toEqual([80, 40, 80]);
    });

    it("automatically synthesizes play action when patterns exist without action block", () => {
      const output = `No explicit action block here.`;
      const fallbackPatterns = [
        {
          name: "Subtle Tap",
          description: "Gentle confirmation",
          pattern: [25, 50, 25],
        },
      ];
      const actions = extractActions(output, fallbackPatterns);
      expect(actions).toHaveLength(1);
      expect(actions[0].type).toBe("play");
      expect(actions[0].pattern).toEqual([25, 50, 25]);
    });
  });

  describe("removeTechnicalBlocks", () => {
    it("strips json and action code blocks leaving pure conversational explanation", () => {
      const rawText = `I have generated a heartbeat that accelerates!

\`\`\`json
{
  "name": "Accelerating Heartbeat",
  "description": "Lub-dub pulses",
  "pattern": [40, 120, 50, 400]
}
\`\`\`

\`\`\`action
{"type":"play","pattern":[40, 120, 50, 400]}
\`\`\`

The intervals between pulses shorten from 400ms down to 100ms.`;

      const cleaned = removeTechnicalBlocks(rawText);
      expect(cleaned).not.toContain("```json");
      expect(cleaned).not.toContain("```action");
      expect(cleaned).toContain("I have generated a heartbeat that accelerates!");
      expect(cleaned).toContain("The intervals between pulses shorten from 400ms down to 100ms.");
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

      // Verify localStorage was updated
      const raw = localStorage.getItem("truehaptics_custom_presets_v1");
      expect(raw).toBeTruthy();
      const list = JSON.parse(raw!);
      expect(list.some((p: any) => p.label === "Test Blast")).toBe(true);

      // Verify window event was dispatched
      expect(dispatchSpy).toHaveBeenCalled();
    });
  });
});
