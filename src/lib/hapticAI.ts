/**
 * TrueHaptics Output Parser & Validator
 *
 * Extracts, validates, and sanitizes structured haptic patterns, action commands,
 * live model reasoning (<think> blocks), and interactive follow-up slots.
 */

export interface PatternResult {
  name: string;
  description: string;
  category?: string;
  totalDuration?: number;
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
const CJK_ARTIFACT_REGEX = /[\u3000-\u303F\u3400-\u4DBF\u4E00-\u9FFF\uF900-\uFAFF]+/g;

function stripEmojis(str: string): string {
  return str
    .replace(EMOJI_STRIP_REGEX, "")
    .replace(CJK_ARTIFACT_REGEX, "")
    .replace(/[,\s]+$/g, (m) => (m.includes(",") ? "" : m))
    .trim();
}

/**
 * Normalizes pattern values into valid positive millisecond integers [1..10000].
 */
export function sanitizePattern(pattern: number[]): number[] {
  return pattern
    .map((n) => Math.max(1, Math.min(10000, Math.round(Number(n)))))
    .filter((n) => !isNaN(n));
}

const MAX_EXPANDED_DURATION_MS = 300000; // 5 minutes safety cap
const MAX_EXPANDED_ELEMENTS = 1800;

/**
 * Parses an explicit duration request (e.g. "1 minute", "2 mins", "45 seconds", "1.5 min") into ms.
 */
export function parseRequestedDurationMs(prompt: string = ""): number | undefined {
  const lower = prompt.toLowerCase();
  if (!lower) return undefined;

  if (/\bhalf\s+(a\s+)?minute\b/.test(lower)) return 30000;
  if (/\ba\s+minute\b/.test(lower)) return 60000;

  const minMatch = /(\d+(?:\.\d+)?)\s*(?:minutes?|mins?|m\b)/.exec(lower);
  if (minMatch) {
    const ms = Math.round(parseFloat(minMatch[1]) * 60000);
    if (ms >= 5000) return Math.min(ms, MAX_EXPANDED_DURATION_MS);
  }

  const secMatch = /(\d+(?:\.\d+)?)\s*(?:seconds?|secs?|s\b)/.exec(lower);
  if (secMatch) {
    const ms = Math.round(parseFloat(secMatch[1]) * 1000);
    if (ms >= 3000) return Math.min(ms, MAX_EXPANDED_DURATION_MS);
  }

  return undefined;
}

/**
 * Expands a neural-generated haptic motif to reach a target duration while
 * preserving vibrate/pause alternation and adding subtle organic phrase dynamics.
 */
export function expandPatternToDuration(motif: number[], targetDurationMs?: number): number[] {
  if (!targetDurationMs || targetDurationMs <= 0 || motif.length === 0) {
    return motif;
  }

  const clampedTarget = Math.min(targetDurationMs, MAX_EXPANDED_DURATION_MS);
  const baseTotal = motif.reduce((sum, v) => sum + v, 0);
  if (baseTotal >= clampedTarget || baseTotal <= 0) {
    return motif;
  }

  // Ensure an even number of elements [vibrate, pause, ...] before looping
  const cycle = [...motif];
  if (cycle.length % 2 === 1) {
    const lastPulse = cycle[cycle.length - 1];
    cycle.push(Math.max(40, Math.min(400, Math.round(lastPulse * 0.75))));
  }

  const expanded: number[] = [];
  let totalMs = 0;
  let phraseIdx = 0;

  while (totalMs < clampedTarget && expanded.length < MAX_EXPANDED_ELEMENTS) {
    // Gentle dynamic swell across phrases (0.88 -> 1.12 -> 0.88) so long patterns evolve organically
    const wave = 1 + 0.12 * Math.sin(phraseIdx * 0.85);
    for (let i = 0; i < cycle.length; i++) {
      if (totalMs >= clampedTarget || expanded.length >= MAX_EXPANDED_ELEMENTS) break;
      const scaled = Math.max(15, Math.min(2000, Math.round(cycle[i] * wave)));
      expanded.push(scaled);
      totalMs += scaled;
    }
    phraseIdx++;
  }

  // Trim trailing pause so vibration ends cleanly on a pulse if possible
  if (expanded.length > 2 && expanded.length % 2 === 0) {
    expanded.pop();
  }

  return expanded;
}

export interface HapticPhase {
  stage?: string;
  vibrateMs: number;
  pauseMs: number;
  repeats?: number;
}

/**
 * Compiles structured neural acoustic phases into a flat [vibrate, pause, ...] ms array.
 */
export function compilePhasesToPattern(phases: unknown): number[] {
  if (!Array.isArray(phases) || phases.length === 0) return [];
  const result: number[] = [];

  for (const raw of phases) {
    if (!raw || typeof raw !== "object") continue;
    const p = raw as Partial<HapticPhase>;
    const vib = Math.max(10, Math.min(2500, Math.round(Number(p.vibrateMs))));
    const pause = Math.max(10, Math.min(2500, Math.round(Number(p.pauseMs))));
    const repeats = Math.max(1, Math.min(24, Math.round(Number(p.repeats ?? 1))));
    if (isNaN(vib) || isNaN(pause) || isNaN(repeats)) continue;

    for (let r = 0; r < repeats; r++) {
      result.push(vib, pause);
    }
  }

  // Trim trailing OFF pause so the sequence ends cleanly on an active pulse
  if (result.length > 2 && result.length % 2 === 0) {
    result.pop();
  }

  return sanitizePattern(result);
}

/**
 * Extracts live <think>...</think> reasoning emitted by thinking models,
 * or structured JSON "acousticAnalysis" when in JSON-mode.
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
    const trimmed = text.trimStart();
    if (trimmed.startsWith("{")) {
      const parsed = tryParseJsonObject(trimmed);
      const profile =
        typeof parsed?.rhythmProfile === "string" && parsed.rhythmProfile.trim()
          ? stripEmojis(parsed.rhythmProfile)
          : "";
      const rationale =
        (typeof parsed?.designRationale === "string" && parsed.designRationale.trim()) ||
        (typeof parsed?.acousticAnalysis === "string" && parsed.acousticAnalysis.trim()) ||
        "";
      if (rationale) {
        const cleanRationale = stripEmojis(rationale);
        return {
          thinking: profile ? `${profile}: ${cleanRationale}` : cleanRationale,
          isThinking: false,
        };
      }
      const partialRationale = /"(?:designRationale|acousticAnalysis)"\s*:\s*"((?:\\.|[^"\\])*)/.exec(trimmed);
      if (partialRationale) {
        const isClosed = /"(?:designRationale|acousticAnalysis)"\s*:\s*"(?:\\.|[^"\\])*"/.test(trimmed);
        return {
          thinking: stripEmojis(
            partialRationale[1]
              .replace(/\\n/g, "\n")
              .replace(/\\"/g, '"')
              .replace(/\\\\/g, "\\")
          ),
          isThinking: !isClosed,
        };
      }
    }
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
 * Enforces mobile Android Web Vibration constraints (odd length ending on active pulse,
 * positive integers, total duration <= maxMs when bounded).
 */
export function enforceMaxDuration(pattern: number[], maxMs = 500): number[] {
  const clean = [...pattern];
  if (clean.length >= 2 && clean.length % 2 === 0) {
    clean.pop();
  }
  const sum = clean.reduce((a, b) => a + b, 0);
  if (sum <= maxMs || sum === 0) return clean;

  const scale = maxMs / sum;
  const scaled = clean.map((v) => Math.max(8, Math.round(v * scale)));

  let overflow = scaled.reduce((a, b) => a + b, 0) - maxMs;
  if (overflow > 0 && scaled.length > 0) {
    // Shave tiny rounding overshoot from the longest pulses/pauses before dropping any segment
    for (let pass = 0; pass < scaled.length * 2 && overflow > 0; pass++) {
      let maxIdx = 0;
      for (let i = 1; i < scaled.length; i++) {
        if (scaled[i] > scaled[maxIdx]) maxIdx = i;
      }
      const reducible = Math.max(0, scaled[maxIdx] - 8);
      if (reducible === 0) break;
      const take = Math.min(overflow, reducible);
      scaled[maxIdx] -= take;
      overflow -= take;
    }
  }

  // Fallback: if too many segments to fit at >= 8ms each, trim trailing pairs
  while (scaled.length > 2 && scaled.reduce((a, b) => a + b, 0) > maxMs) {
    scaled.pop();
    if (scaled.length % 2 === 0 && scaled.length > 1) scaled.pop();
  }
  return scaled;
}

/**
 * Detects generic/robotic model drafts: monotonic +-1..3ms countdowns (like 50,49,48,47,46),
 * completely flat pulse+pause repetition, or near-duplicate reuse of prior session patterns.
 */
export function isGenericOrMonotonicPattern(
  pattern: number[],
  priorPatterns: number[][] = []
): string | null {
  if (!Array.isArray(pattern) || pattern.length === 0) return "empty pattern";

  if (pattern.length >= 4) {
    const diffs = pattern.slice(1).map((v, i) => v - pattern[i]);
    const isArithmeticRamp =
      diffs[0] !== 0 && diffs.every((d) => d === diffs[0]) && Math.abs(diffs[0]) <= 5;
    if (isArithmeticRamp) {
      return `monotonic sequence step (${diffs[0]}ms)`;
    }
  }

  if (pattern.length >= 5) {
    const pulses = pattern.filter((_, i) => i % 2 === 0);
    const pauses = pattern.filter((_, i) => i % 2 === 1);
    const pulseSpread = Math.max(...pulses) - Math.min(...pulses);
    const pauseSpread = pauses.length > 0 ? Math.max(...pauses) - Math.min(...pauses) : 0;
    if (pulseSpread <= 3 && pauseSpread <= 3) {
      return "uniform flat pulse and pause repetition";
    }
  }

  for (const prev of priorPatterns) {
    if (prev.length === pattern.length && prev.length >= 3) {
      const maxDiff = pattern.reduce((m, v, i) => Math.max(m, Math.abs(v - prev[i])), 0);
      if (maxDiff <= 6) {
        return "too similar to an earlier session pattern";
      }
    }
  }

  return null;
}

/**
 * Multi-tier extraction of pattern objects from model output.
 */
export function extractPatterns(text: string, requestedDurationMs?: number): PatternResult[] {
  if (!text || typeof text !== "string") return [];
  const cleanedText = text.replace(/<think>[\s\S]*?(?:<\/think>|$)/gi, "").trim();
  const patterns: PatternResult[] = [];

  // Tier 0: Direct JSON-mode top-level object { name, description, category, pattern, totalDuration, designRationale, ... }
  if (cleanedText.startsWith("{")) {
    const parsed = tryParseJsonObject(cleanedText);
    if (parsed) {
      const fromPhases = compilePhasesToPattern(parsed.phases);
      const fromArray = Array.isArray(parsed.pattern) ? sanitizePattern(parsed.pattern) : [];
      const phasesDuration = fromPhases.reduce((s, v) => s + v, 0);
      const arrayDuration = fromArray.reduce((s, v) => s + v, 0);
      const basePattern =
        fromPhases.length > 0 && (fromArray.length === 0 || phasesDuration >= arrayDuration)
          ? fromPhases
          : fromArray;

      // Trim unnecessary trailing OFF pause so pattern ends on an active vibration pulse
      if (basePattern.length >= 2 && basePattern.length % 2 === 0) {
        basePattern.pop();
      }

      if (basePattern.length > 0) {
        const modelTarget =
          typeof parsed.targetDurationMs === "number" && parsed.targetDurationMs > 0
            ? parsed.targetDurationMs
            : undefined;
        const targetMs = requestedDurationMs ?? modelTarget;
        const finalPattern = targetMs
          ? expandPatternToDuration(basePattern, targetMs)
          : enforceMaxDuration(basePattern, 500);
        const category =
          typeof parsed.category === "string" && parsed.category.trim()
            ? stripEmojis(parsed.category)
            : undefined;
        patterns.push({
          name: stripEmojis(String(parsed.name || "AI Pattern")) || "AI Pattern",
          description: stripEmojis(String(parsed.description || parsed.message || "Generated vibration sequence")),
          ...(category ? { category } : {}),
          totalDuration: finalPattern.reduce((s, v) => s + v, 0),
          pattern: finalPattern,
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
        const catMatch = /"category"\s*:\s*"((?:\\.|[^"\\])*)"/.exec(cleanedText);
        const finalPattern = requestedDurationMs
          ? expandPatternToDuration(nums, requestedDurationMs)
          : enforceMaxDuration(nums, 500);
        patterns.push({
          name: stripEmojis(nameMatch?.[1] || "AI Pattern") || "AI Pattern",
          description: stripEmojis(descMatch?.[1] || "Generated vibration sequence"),
          ...(catMatch?.[1] ? { category: stripEmojis(catMatch[1]) } : {}),
          totalDuration: finalPattern.reduce((s, v) => s + v, 0),
          pattern: finalPattern,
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

  // If JSON-mode output is streaming or complete, extract only its human message/description field
  if (withoutThink.startsWith("{")) {
    const parsed = tryParseJsonObject(withoutThink);
    if (parsed) {
      const prose =
        (typeof parsed.message === "string" && parsed.message) ||
        (typeof parsed.description === "string" && parsed.description) ||
        "";
      if (prose) return stripEmojis(prose);
    }
    const streamingMsgMatch = /"(?:message|description)"\s*:\s*"((?:\\.|[^"\\])*)/.exec(withoutThink);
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
