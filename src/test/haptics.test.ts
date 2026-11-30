import { describe, it, expect } from "vitest";
import {
  LIBRARY_PRESET_COUNT,
  LIBRARY_CATEGORY_COUNT,
  getAllPresets,
  getAllCategories,
  getPresetsByCategory,
  getCategoryLabel,
  getPattern,
  getPatternArray,
  getPatternDuration,
  getPatternCode,
  isHapticsSupported,
  trigger,
  stopVibration,
} from "@/lib/haptics";

describe("TrueHaptics Library", () => {
  it("provides authentic deduplicated preset and category counts", () => {
    expect(LIBRARY_PRESET_COUNT).toBeGreaterThan(2500);
    expect(LIBRARY_CATEGORY_COUNT).toBeGreaterThan(200);

    const allPresets = getAllPresets();
    expect(allPresets.length).toBe(LIBRARY_PRESET_COUNT);

    const allCategories = getAllCategories();
    expect(allCategories.length).toBe(LIBRARY_CATEGORY_COUNT);
  });

  it("ensures presets contain valid fields and no synthetic filler tags", () => {
    const allPresets = getAllPresets();

    for (const preset of allPresets) {
      expect(preset.type).toBeTruthy();
      expect(preset.label).toBeTruthy();
      expect(preset.category).toBeTruthy();
      expect(preset.pattern).toBeDefined();

      // Ensure no synthetic expansion markers remain
      expect(preset.type).not.toContain("--bal-");
      expect(preset.type).not.toMatch(/-\d{2,}$/);
      expect(preset.label).not.toMatch(/\s+([2-9]|\d{2,})$/);
    }
  });

  it("retrieves presets by category correctly", () => {
    const basicPresets = getPresetsByCategory("basic");
    expect(basicPresets.length).toBeGreaterThan(0);
    for (const p of basicPresets) {
      expect(p.category).toBe("basic");
    }

    const uiPresets = getPresetsByCategory("ui");
    expect(uiPresets.length).toBeGreaterThan(0);
    for (const p of uiPresets) {
      expect(p.category).toBe("ui");
    }
  });

  it("calculates pattern duration and array correctly", () => {
    const allPresets = getAllPresets();
    const firstPreset = allPresets[0];

    const pat = getPattern(firstPreset.type);
    const patArr = getPatternArray(firstPreset.type);
    const duration = getPatternDuration(firstPreset.type);

    expect(patArr).toBeInstanceOf(Array);
    expect(duration).toBeGreaterThan(0);

    const sum = patArr.reduce((a, b) => a + b, 0);
    expect(duration).toBe(sum);
  });

  it("generates correct code snippet representation", () => {
    const allPresets = getAllPresets();
    const firstPreset = allPresets[0];

    const code = getPatternCode(firstPreset.type);
    expect(code).toContain("navigator.vibrate");
  });

  it("provides human-readable labels for all categories", () => {
    const categories = getAllCategories();
    for (const cat of categories) {
      const label = getCategoryLabel(cat);
      expect(label).toBeTruthy();
      expect(typeof label).toBe("string");
      expect(label.length).toBeGreaterThan(0);
    }
  });

  it("handles trigger and stopVibration safely", () => {
    // navigator.vibrate is either mocked or undefined in node environment
    expect(() => trigger("light")).not.toThrow();
    expect(() => stopVibration()).not.toThrow();
  });
});
