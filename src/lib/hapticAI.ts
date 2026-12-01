/**
 * TrueHaptics Output Parser & Validator
 *
 * Extracts, validates, and sanitizes structured haptic patterns, action commands,
 * live model reasoning (<think> blocks), and interactive follow-up slots.
 */

export interface PatternResult {
  name: string;
  description: string;
  pattern: number[];
}

export interface ActionCommand {
  type: "play" | "stop" | "repeat" | "editor" | "export";
  pattern?: number[];
  name?: string;
  description?: string;
}

export interface ChoiceSlot {
  label: string;
  actionPrompt: string;
  icon?: string;
}

const EMOJI_STRIP_REGEX = /[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0F}]/gu;

function stripEmojis(str: string): string {
  return str.replace(EMOJI_STRIP_REGEX, "").trim();
}

/**
 * Normalizes pattern values into valid positive millisecond integers [1..10000].
 */
export function sanitizePattern(pattern: number[]): number[] {
  return pattern
    .map((n) => Math.max(1, Math.min(10000, Math.round(Number(n)))))
    .filter((n) => !isNaN(n));
}

/**
 * Extracts live <think>...</think> reasoning emitted by thinking models.
 */
export function extractThinking(text: string = ""): {
  thinking: string;
  isThinking: boolean;
} {
  if (!text || typeof text !== "string") {
    return { thinking: "", isThinking: false };
  }
  const openMatch = /<think>/i.exec(text);
  if (!openMatch) {
    return { thinking: "", isThinking: false };
  }
  const afterOpen = text.slice(openMatch.index + openMatch[0].length);
  const closeMatch = /<\/think>/i.exec(afterOpen);
  if (!closeMatch) {
    return { thinking: afterOpen.trimStart(), isThinking: true };
  }
  return {
    thinking: afterOpen.slice(0, closeMatch.index).trim(),
    isThinking: false,
  };
}

function tryParseJsonObject(raw: string): any | null {
  try {
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
      return parsed;
    }
  } catch {}
  return null;
}

/**
 * Multi-tier extraction of pattern objects from model output.
 */
export function extractPatterns(text: string): PatternResult[] {
  if (!text || typeof text !== "string") return [];
  const cleanedText = text.replace(/<think>[\s\S]*?(?:<\/think>|$)/gi, "").trim();
  const patterns: PatternResult[] = [];

  // Tier 0: Direct JSON-mode top-level object { name, description, pattern, ... }
  if (cleanedText.startsWith("{")) {
    const parsed = tryParseJsonObject(cleanedText);
    if (parsed?.pattern && Array.isArray(parsed.pattern)) {
      const clean = sanitizePattern(parsed.pattern);
      if (clean.length > 0) {
        patterns.push({
          name: stripEmojis(String(parsed.name || "AI Pattern")) || "AI Pattern",
          description: stripEmojis(String(parsed.description || parsed.message || "Generated vibration sequence")),
          pattern: clean,
        });
        return patterns;
      }
    }
    // Partial/truncated JSON-mode recovery if stream ended before closing brace
    const partialPatMatch = /"pattern"\s*:\s*\[([\d\s,]+)/.exec(cleanedText);
    if (partialPatMatch) {
      const nums = partialPatMatch[1]
        .split(",")
        .map((s) => parseInt(s.trim(), 10))
        .filter((n) => !isNaN(n) && n > 0 && n <= 10000);
      if (nums.length > 0) {
        const nameMatch = /"name"\s*:\s*"((?:\\.|[^"\\])*)"/.exec(cleanedText);
        const descMatch = /"description"\s*:\s*"((?:\\.|[^"\\])*)"/.exec(cleanedText);
        patterns.push({
          name: stripEmojis(nameMatch?.[1] || "AI Pattern") || "AI Pattern",
          description: stripEmojis(descMatch?.[1] || "Generated vibration sequence"),
          pattern: nums,
        });
        return patterns;
      }
    }
  }

  // Tier 1: ```json { "name": ..., "pattern": [...] } ``` blocks
  const jsonBlockRegex = /```(?:json)?\s*\n?\s*(\{[\s\S]*?\})\s*\n?\s*```/g;
  let match: RegExpExecArray | null;
  while ((match = jsonBlockRegex.exec(cleanedText)) !== null) {
    const parsed = tryParseJsonObject(match[1]);
    if (parsed?.pattern && Array.isArray(parsed.pattern)) {
      const clean = sanitizePattern(parsed.pattern);
      if (clean.length > 0) {
        patterns.push({
          name: parsed.name || "AI Pattern",
          description: parsed.description || "Generated vibration sequence",
          pattern: clean,
        });
      }
    }
  }

  if (patterns.length > 0) return patterns;

  // Tier 2: Raw JSON object without code fences
  const rawJsonRegex =
    /\{\s*"name"\s*:\s*"([^"]+)"\s*,\s*"description"\s*:\s*"([^"]+)"\s*,\s*"pattern"\s*:\s*\[([\d\s,]+)\]\s*\}/g;
  while ((match = rawJsonRegex.exec(cleanedText)) !== null) {
    try {
      const name = match[1];
      const desc = match[2];
      const numbers = match[3]
        .split(",")
        .map((s) => parseInt(s.trim(), 10))
        .filter((n) => !isNaN(n) && n > 0 && n <= 10000);

      if (numbers.length > 0) {
        patterns.push({
          name,
          description: desc,
          pattern: numbers,
        });
      }
    } catch {}
  }

  if (patterns.length > 0) return patterns;

  // Tier 3: Isolated pattern array [num, num, num]
  const arrayRegex = /\[\s*(\d{1,5}(?:\s*,\s*\d{1,5}){1,80})\s*\]/g;
  while ((match = arrayRegex.exec(cleanedText)) !== null) {
    const numbers = match[1]
      .split(",")
      .map((s) => parseInt(s.trim(), 10))
      .filter((n) => !isNaN(n) && n > 0 && n <= 10000);

    if (numbers.length >= 2) {
      patterns.push({
        name: "Custom Haptic",
        description: "Synthesized tactile sequence",
        pattern: numbers,
      });
      break;
    }
  }

  return patterns;
}

/**
 * Extracts interactive choice/question slots from model output.
 */
export function extractChoiceSlots(text: string): ChoiceSlot[] {
  if (!text || typeof text !== "string") return [];
  const cleanedText = text.replace(/<think>[\s\S]*?(?:<\/think>|$)/gi, "").trim();
  const slots: ChoiceSlot[] = [];

  if (cleanedText.startsWith("{")) {
    const parsed = tryParseJsonObject(cleanedText);
    if (Array.isArray(parsed?.slots)) {
      for (const item of parsed.slots) {
        if (item?.label && item?.actionPrompt) {
          slots.push({
            label: stripEmojis(String(item.label)),
            actionPrompt: stripEmojis(String(item.actionPrompt)),
            icon: item.icon,
          });
        }
      }
      if (slots.length > 0) return slots;
    }
  }

  const slotBlockRegex = /```(?:slots|choices)?\s*\n?\s*(\[[\s\S]*?\])\s*\n?\s*```/g;
  let match: RegExpExecArray | null;
  while ((match = slotBlockRegex.exec(cleanedText)) !== null) {
    try {
      const parsed = JSON.parse(match[1]);
      if (Array.isArray(parsed)) {
        for (const item of parsed) {
          if (item.label && item.actionPrompt) {
            slots.push({
              label: item.label,
              actionPrompt: item.actionPrompt,
              icon: item.icon,
            });
          }
        }
      }
    } catch {}
  }
  return slots;
}

/**
 * Extracts action commands from model output.
 */
export function extractActions(text: string, patternsFallback?: PatternResult[]): ActionCommand[] {
  if (!text || typeof text !== "string") return [];
  const cleanedText = text.replace(/<think>[\s\S]*?(?:<\/think>|$)/gi, "");
  const actions: ActionCommand[] = [];

  const actionRegex = /```action\s*\n?\s*(\{[\s\S]*?\})\s*\n?\s*```/g;
  let match: RegExpExecArray | null;
  while ((match = actionRegex.exec(cleanedText)) !== null) {
    try {
      const parsed = JSON.parse(match[1]);
      if (parsed.type && parsed.type !== "playground") {
        actions.push({
          type: parsed.type,
          pattern: parsed.pattern ? sanitizePattern(parsed.pattern) : undefined,
          name: parsed.name,
          description: parsed.description,
        });
      }
    } catch {}
  }

  // Fallback: If pattern was generated but no explicit action was emitted, synthesize play action
  if (actions.length === 0 && patternsFallback && patternsFallback.length > 0) {
    actions.push({
      type: "play",
      pattern: patternsFallback[0].pattern,
      name: patternsFallback[0].name,
      description: patternsFallback[0].description,
    });
  }

  return actions;
}

/**
 * Removes technical JSON/action/slot/think blocks for clean markdown presentation.
 */
export function removeTechnicalBlocks(text: string = ""): string {
  if (!text || typeof text !== "string") return "";
  const withoutThink = text.replace(/<think>[\s\S]*?(?:<\/think>|$)/gi, "").trimStart();

  // If JSON-mode output is streaming or complete, extract only its human message field
  if (withoutThink.startsWith("{")) {
    const parsed = tryParseJsonObject(withoutThink);
    if (parsed && typeof parsed.message === "string") {
      return stripEmojis(parsed.message);
    }
    const streamingMsgMatch = /"message"\s*:\s*"((?:\\.|[^"\\])*)/.exec(withoutThink);
    if (streamingMsgMatch) {
      return stripEmojis(
        streamingMsgMatch[1]
          .replace(/\\n/g, "\n")
          .replace(/\\"/g, '"')
          .replace(/\\\\/g, "\\")
      );
    }
    return "";
  }

  return stripEmojis(
    withoutThink
      .replace(/```action[\s\S]*?(?:```|$)/gi, "")
      .replace(/```(?:slots|choices)[\s\S]*?(?:```|$)/gi, "")
      .replace(/```(?:json)?\s*\{[\s\S]*?"pattern"[\s\S]*?\}(?:\s*```|$)/gi, "")
      .trim()
  );
}
