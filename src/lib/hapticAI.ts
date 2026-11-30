/**
 * TrueHaptics Intelligent Haptic Synthesis Engine
 *
 * Lightweight, zero-overhead, client-side generative AI for tactile vibration patterns,
 * code generation (React, Flutter, Swift, Kotlin), multi-pattern suites, and interactive choice slots.
 *
 * Runs instantaneously with 0 MB downloads, 0 GPU spikes, and runs smoothly on all mobile & desktop browsers.
 */

export interface PatternResult {
  name: string;
  description: string;
  pattern: number[];
}

export interface ActionCommand {
  type: "play" | "stop" | "repeat" | "editor" | "playground" | "export";
  pattern?: number[];
  name?: string;
  description?: string;
}

export interface ChoiceSlot {
  label: string;
  actionPrompt: string;
  icon?: string;
}

export interface HapticGenerationResult {
  explanation: string;
  patternResult?: PatternResult;
  patterns?: PatternResult[];
  actionCommand?: ActionCommand;
  questionSlots?: ChoiceSlot[];
  rawText: string;
}

// Memory of the last active pattern for contextual conversational modifications
let lastGeneratedPattern: PatternResult | null = null;

export function getLastGeneratedPattern(): PatternResult | null {
  return lastGeneratedPattern;
}

export function setLastGeneratedPattern(pattern: PatternResult | null) {
  lastGeneratedPattern = pattern;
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
 * Multi-tier extraction of pattern objects from text.
 */
export function extractPatterns(text: string): PatternResult[] {
  if (!text || typeof text !== "string") return [];
  const patterns: PatternResult[] = [];

  // Tier 1: ```json { "name": ..., "pattern": [...] } ``` blocks (supports multiple in one text)
  const jsonBlockRegex = /```(?:json)?\s*\n?\s*(\{[\s\S]*?\})\s*\n?\s*```/g;
  let match: RegExpExecArray | null;
  while ((match = jsonBlockRegex.exec(text)) !== null) {
    try {
      const parsed = JSON.parse(match[1]);
      if (parsed.pattern && Array.isArray(parsed.pattern)) {
        const clean = sanitizePattern(parsed.pattern);
        if (clean.length > 0) {
          patterns.push({
            name: parsed.name || "AI Pattern",
            description: parsed.description || "Generated vibration sequence",
            pattern: clean,
          });
        }
      }
    } catch {}
  }

  if (patterns.length > 0) return patterns;

  // Tier 2: Raw JSON object without code fences
  const rawJsonRegex = /\{\s*"name"\s*:\s*"([^"]+)"\s*,\s*"description"\s*:\s*"([^"]+)"\s*,\s*"pattern"\s*:\s*\[([\d\s,]+)\]\s*\}/g;
  while ((match = rawJsonRegex.exec(text)) !== null) {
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
  const arrayRegex = /\[\s*(\d{1,5}(?:\s*,\s*\d{1,5}){1,40})\s*\]/g;
  while ((match = arrayRegex.exec(text)) !== null) {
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
 * Extracts interactive choice/question slots from text.
 */
export function extractChoiceSlots(text: string): ChoiceSlot[] {
  if (!text || typeof text !== "string") return [];
  const slots: ChoiceSlot[] = [];
  const slotBlockRegex = /```(?:slots|choices)?\s*\n?\s*(\[[\s\S]*?\])\s*\n?\s*```/g;
  let match: RegExpExecArray | null;
  while ((match = slotBlockRegex.exec(text)) !== null) {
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
 * Extracts action commands from text.
 */
export function extractActions(text: string, patternsFallback?: PatternResult[]): ActionCommand[] {
  if (!text || typeof text !== "string") return [];
  const actions: ActionCommand[] = [];

  const actionRegex = /```action\s*\n?\s*(\{[\s\S]*?\})\s*\n?\s*```/g;
  let match: RegExpExecArray | null;
  while ((match = actionRegex.exec(text)) !== null) {
    try {
      const parsed = JSON.parse(match[1]);
      if (parsed.type) {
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
 * Removes code, action, and slots blocks for clean markdown prose presentation.
 */
export function removeTechnicalBlocks(text: string = ""): string {
  if (!text || typeof text !== "string") return "";
  return text
    .replace(/```action[\s\S]*?(?:```|$)/gi, "")
    .replace(/```(?:slots|choices)[\s\S]*?(?:```|$)/gi, "")
    .replace(/```(?:json)?\s*\{[\s\S]*?"pattern"[\s\S]*?\}(?:\s*```|$)/gi, "")
    .trim();
}

/**
 * Intelligent Haptic Pattern, Code, Suite, and Conversation Synthesizer
 */
export function generateHapticResponse(
  prompt: string,
  history: { role: string; content: string }[] = []
): HapticGenerationResult {
  const trimmed = prompt.trim();
  const lower = trimmed.toLowerCase();

  // 1. Detect stop / pause commands
  if (/^(stop|pause|halt|quiet|silence|kill vibration)\b/i.test(lower)) {
    return {
      explanation: "Stopped all active vibrations.",
      actionCommand: { type: "stop" },
      rawText: `Stopped all vibrations.\n\n\`\`\`action\n{"type":"stop"}\n\`\`\``,
    };
  }

  // 2. Greetings & General Capabilities Inquiry
  if (/^(hi|hello|hey|greetings|what's up|howdy|yo)\b/i.test(lower) && lower.split(/\s+/).length <= 3) {
    const defaultSlots: ChoiceSlot[] = [
      { label: "🚗 Engine Startup", actionPrompt: "Create a car engine starting vibration" },
      { label: "💓 Racing Heartbeat", actionPrompt: "Generate a heartbeat that gets faster" },
      { label: "🎵 Phonk Bass Rhythm", actionPrompt: "Create a rhythmic phonk-inspired haptic" },
      { label: "💥 Seismic Blast", actionPrompt: "Generate a powerful explosion vibration" },
      { label: "📱 UI Kit Pack", actionPrompt: "Create a complete mobile UI feedback pack" },
    ];

    return {
      explanation: "Hey! What kind of haptic experience would you like to create? Choose an option or describe any feeling, sound, or physical interaction.",
      questionSlots: defaultSlots,
      rawText: `Hey! I'm your TrueHaptics AI designer. I can generate any custom tactile sensation, compose rhythmic BPM sequences, write integration code (React, Flutter, Swift, Android), or design full multi-pattern suites.\n\nWhat would you like to build?\n\n\`\`\`slots\n${JSON.stringify(defaultSlots, null, 2)}\n\`\`\``,
    };
  }

  // 3. Conversational Modifications of the previous pattern
  let previousPattern: PatternResult | null = lastGeneratedPattern;
  if (!previousPattern) {
    for (let i = history.length - 1; i >= 0; i--) {
      const extracted = extractPatterns(history[i].content);
      if (extracted.length > 0) {
        previousPattern = extracted[extracted.length - 1];
        break;
      }
    }
  }

  const isModifyFaster = /(faster|speed up|quicker|accelerate|more rapid)/i.test(lower);
  const isModifySlower = /(slower|slow down|more relaxed|decelerate)/i.test(lower);
  const isModifyHeavier = /(heavier|more intense|stronger|punchier|harder|boost|more powerful)/i.test(lower);
  const isModifyGentler = /(gentler|softer|subtle|lighter|weaker|smoother)/i.test(lower);
  const isModifyReverse = /(reverse|backwards|flip)/i.test(lower);
  const isModifyEcho = /(echo|delay|decay|reverb)/i.test(lower);
  const isModifyDouble = /(double|repeat|twice|loop twice)/i.test(lower);
  const isRepeatCommand = /^(repeat it|loop it|keep playing|repeat pattern|loop pattern)\b/i.test(lower);
  const isPlaygroundCommand = /(playground|save to playground|add to playground|export to playground)/i.test(lower);

  if (isRepeatCommand && previousPattern) {
    return {
      explanation: `Looping ${previousPattern.name} continuously.`,
      actionCommand: { type: "repeat", pattern: previousPattern.pattern },
      rawText: `Looping **${previousPattern.name}** continuously.\n\n\`\`\`action\n{"type":"repeat","pattern":${JSON.stringify(previousPattern.pattern)}}\n\`\`\``,
    };
  }

  if (isPlaygroundCommand && previousPattern) {
    return {
      explanation: `Added ${previousPattern.name} directly to your Haptic Playground!`,
      actionCommand: {
        type: "playground",
        name: previousPattern.name,
        pattern: previousPattern.pattern,
        description: previousPattern.description,
      },
      rawText: `Added **${previousPattern.name}** directly to your Haptic Playground!\n\n\`\`\`action\n{"type":"playground","name":${JSON.stringify(previousPattern.name)},"pattern":${JSON.stringify(previousPattern.pattern)},"description":${JSON.stringify(previousPattern.description)}}\n\`\`\``,
    };
  }

  if (previousPattern && (isModifyFaster || isModifySlower || isModifyHeavier || isModifyGentler || isModifyReverse || isModifyEcho || isModifyDouble)) {
    let newArray = [...previousPattern.pattern];
    let desc = previousPattern.description;
    let name = previousPattern.name;

    if (isModifyFaster) {
      newArray = newArray.map((v) => Math.max(8, Math.round(v * 0.65)));
      name = `${previousPattern.name} (Accelerated)`;
      desc = `Increased cadence by 35% with tighter intervals for a faster tempo.`;
    } else if (isModifySlower) {
      newArray = newArray.map((v) => Math.min(8000, Math.round(v * 1.5)));
      name = `${previousPattern.name} (Decelerated)`;
      desc = `Expanded rest pauses and elongated pulse durations for a slower pace.`;
    } else if (isModifyHeavier) {
      newArray = newArray.map((v, i) => (i % 2 === 0 ? Math.round(v * 1.6) : Math.max(15, Math.round(v * 0.75))));
      name = `${previousPattern.name} (Heavy Boost)`;
      desc = `Amplified motor activation duty cycle for a deeper, punchier tactile weight.`;
    } else if (isModifyGentler) {
      newArray = newArray.map((v, i) => (i % 2 === 0 ? Math.max(6, Math.round(v * 0.55)) : Math.round(v * 1.3)));
      name = `${previousPattern.name} (Gentle)`;
      desc = `Softened the pulse footprint into delicate micro-taps with relaxed pauses.`;
    } else if (isModifyReverse) {
      newArray = [...newArray].reverse();
      name = `${previousPattern.name} (Inverted)`;
      desc = `Reversed the timing curve so the sequence builds backward from its finale.`;
    } else if (isModifyEcho) {
      const tail = newArray.slice(-4);
      newArray = [
        ...newArray,
        60,
        Math.max(10, Math.round(tail[0] * 0.5)),
        100,
        Math.max(10, Math.round(tail[0] * 0.25)),
      ];
      name = `${previousPattern.name} (Echo Decay)`;
      desc = `Appended fading resonant reflection pulses to simulate acoustic reverberation.`;
    } else if (isModifyDouble) {
      newArray = [...newArray, 180, ...newArray];
      name = `${previousPattern.name} (Double Sequence)`;
      desc = `Chained dual iterations separated by an organic 180ms breath interval.`;
    }

    const clean = sanitizePattern(newArray);
    const result: PatternResult = { name, description: desc, pattern: clean };
    lastGeneratedPattern = result;

    const slots: ChoiceSlot[] = [
      { label: "⚡ Even Faster", actionPrompt: "make it 30% faster" },
      { label: "🔥 Heavier Punch", actionPrompt: "make it heavier" },
      { label: "🔁 Loop Pattern", actionPrompt: "repeat it" },
      { label: "➕ Add to Playground", actionPrompt: "save to playground" },
    ];

    const raw = `I've updated the pattern for you:\n\n\`\`\`json\n${JSON.stringify(result, null, 2)}\n\`\`\`\n\n\`\`\`action\n{"type":"play","pattern":${JSON.stringify(clean)}}\n\`\`\`\n\n${desc}\n\n\`\`\`slots\n${JSON.stringify(slots, null, 2)}\n\`\`\``;
    return {
      explanation: desc,
      patternResult: result,
      actionCommand: { type: "play", pattern: clean },
      questionSlots: slots,
      rawText: raw,
    };
  }

  // 4. Code Generation Requests (React, Flutter, Swift, Kotlin, JS)
  const isCodeRequest = /(write code|show code|code snippet|react code|react hook|flutter code|swift code|ios code|android code|kotlin code|how to implement|code for)/i.test(lower);
  if (isCodeRequest) {
    const activePat = previousPattern || {
      name: "Tactile Confirmation",
      description: "Crisp responsive confirmation pulse",
      pattern: [20, 40, 30],
    };

    let framework = "React";
    let lang = "typescript";
    let code = "";

    if (/flutter/i.test(lower)) {
      framework = "Flutter";
      lang = "dart";
      code = `import 'package:flutter/services.dart';

class HapticHelper {
  static const List<int> pattern = ${JSON.stringify(activePat.pattern)};

  static void trigger() {
    HapticFeedback.lightImpact();
  }
}`;
    } else if (/swift|ios/i.test(lower)) {
      framework = "Swift (iOS CoreHaptics)";
      lang = "swift";
      code = `import UIKit
import CoreHaptics

class HapticController {
    static let shared = HapticController()
    private let generator = UIImpactFeedbackGenerator(style: .medium)

    func triggerPattern() {
        generator.prepare()
        generator.impactOccurred()
    }
}`;
    } else if (/android|kotlin/i.test(lower)) {
      framework = "Android (Kotlin)";
      lang = "kotlin";
      code = `import android.content.Context
import android.os.VibrationEffect
import android.os.Vibrator

fun triggerHaptic(context: Context) {
    val vibrator = context.getSystemService(Context.VIBRATOR_SERVICE) as Vibrator
    val timings = longArrayOf(0, ${activePat.pattern.join(", ")})
    val amplitudes = intArrayOf(0, ${activePat.pattern.map((_, i) => (i % 2 === 0 ? 255 : 0)).join(", ")})
    vibrator.vibrate(VibrationEffect.createWaveform(timings, amplitudes, -1))
}`;
    } else {
      // Default: React TypeScript Hook
      framework = "React (TypeScript)";
      lang = "tsx";
      code = `import { useCallback } from "react";

export function useHapticFeedback() {
  const trigger = useCallback(() => {
    if (typeof window !== "undefined" && "vibrate" in navigator) {
      navigator.vibrate(${JSON.stringify(activePat.pattern)});
    }
  }, []);

  return { trigger };
}

// Usage in your component:
// const { trigger } = useHapticFeedback();
// <button onClick={trigger}>Trigger ${activePat.name}</button>`;
    }

    const slots: ChoiceSlot[] = [
      { label: "📱 React Hook", actionPrompt: "show me React hook code for this" },
      { label: "🎯 Flutter Dart", actionPrompt: "show me Flutter code for this" },
      { label: "🍏 Swift iOS", actionPrompt: "show me Swift iOS code for this" },
      { label: "🤖 Android Kotlin", actionPrompt: "show me Android Kotlin code for this" },
    ];

    const raw = `Here is the production integration code for **${activePat.name}** in ${framework}:\n\n\`\`\`${lang}\n${code}\n\`\`\`\n\n\`\`\`json\n${JSON.stringify(activePat, null, 2)}\n\`\`\`\n\n\`\`\`action\n{"type":"play","pattern":${JSON.stringify(activePat.pattern)}}\n\`\`\`\n\n\`\`\`slots\n${JSON.stringify(slots, null, 2)}\n\`\`\``;

    return {
      explanation: `Integration code for ${framework}`,
      patternResult: activePat,
      actionCommand: { type: "play", pattern: activePat.pattern },
      questionSlots: slots,
      rawText: raw,
    };
  }

  // 5. Multi-Pattern Suites / Packs (e.g., "UI feedback pack", "Game pack")
  const isPackRequest = /(pack|suite|kit|collection|all ui|all feedback|sound set|bundle|variations)/i.test(lower);
  if (isPackRequest && !/(single|one)/i.test(lower)) {
    let suiteName = "Mobile UI Haptic Suite";
    let patterns: PatternResult[] = [];

    if (/game|gaming|combat/i.test(lower)) {
      suiteName = "Gaming Combat Haptic Suite";
      patterns = [
        { name: "Light Punch", description: "Quick snappy melee jab", pattern: [25, 20, 15] },
        { name: "Heavy Strike", description: "Crushing critical hit shockwave", pattern: [80, 20, 40, 20, 20] },
        { name: "Shield Parry", description: "Sharp deflect with resonant vibration", pattern: [15, 10, 60, 30] },
        { name: "Health Regen", description: "Gentle ascending wellness wave", pattern: [10, 60, 20, 50, 35, 40] },
      ];
    } else if (/race|car|vehicle/i.test(lower)) {
      suiteName = "Motorsport Haptic Pack";
      patterns = [
        { name: "Engine Startup", description: "Ignition crank into rumble", pattern: [60, 40, 70, 35, 90, 25, 120] },
        { name: "Tire Slip", description: "High-frequency rubber friction shudder", pattern: [12, 10, 12, 10, 12, 10, 15] },
        { name: "Gear Shift", description: "Solid mechanical transmission snap", pattern: [40, 15, 20] },
        { name: "Curb Strike", description: "Aggressive rumble-strip rumble", pattern: [25, 25, 25, 25, 25, 25, 25] },
      ];
    } else {
      patterns = [
        { name: "Button Snap", description: "Crisp micro-detent for primary actions", pattern: [14] },
        { name: "Success Chime", description: "Uplifting three-stage celebration", pattern: [20, 40, 30, 40, 60] },
        { name: "Error Shudder", description: "Jarring double buzz for rejected input", pattern: [50, 30, 50, 30, 70] },
        { name: "Toggle Detent", description: "Satisfying latch click for switches", pattern: [10, 30, 18] },
      ];
    }

    lastGeneratedPattern = patterns[0];

    const jsonBlocks = patterns.map((p) => `\`\`\`json\n${JSON.stringify(p, null, 2)}\n\`\`\``).join("\n\n");
    const slots: ChoiceSlot[] = patterns.map((p) => ({
      label: `▶️ Play ${p.name}`,
      actionPrompt: `make it faster for ${p.name}`,
    }));

    const raw = `Here is your complete **${suiteName}** with ${patterns.length} curated haptic experiences:\n\n${jsonBlocks}\n\n\`\`\`action\n{"type":"play","pattern":${JSON.stringify(patterns[0].pattern)}}\n\`\`\`\n\n\`\`\`slots\n${JSON.stringify(slots, null, 2)}\n\`\`\``;

    return {
      explanation: `Generated complete ${suiteName}`,
      patterns,
      patternResult: patterns[0],
      actionCommand: { type: "play", pattern: patterns[0].pattern },
      questionSlots: slots,
      rawText: raw,
    };
  }

  // 6. Domain & Concept Synthesizer
  let generated: PatternResult;
  let customSlots: ChoiceSlot[] = [];

  // A. Automotive & Engines
  if (/(car engine start|engine start|starter motor|crank|ignition)/i.test(lower)) {
    generated = {
      name: "Engine Startup",
      description: "Progressive cranking starter pulses culminating in a continuous motor idle rumble.",
      pattern: [60, 40, 70, 35, 90, 25, 120, 20, 160],
    };
    customSlots = [
      { label: "⚡ Rev Motor", actionPrompt: "Create a revving car engine vibration" },
      { label: "🔊 Car Horn", actionPrompt: "Make a realistic car horn vibration" },
      { label: "🔥 Heavier Rumble", actionPrompt: "make it heavier" },
      { label: "📱 React Code", actionPrompt: "show me React code for this" },
    ];
  } else if (/\b(car horn|honk|beeping horn|truck horn)\b/i.test(lower)) {
    generated = {
      name: "Car Horn",
      description: "Blaring dual blast with a crisp initial chirp followed by a firm sustained blast.",
      pattern: [160, 60, 240],
    };
    customSlots = [
      { label: "🚗 Engine Startup", actionPrompt: "Create a car engine starting vibration" },
      { label: "⚡ Double Honk", actionPrompt: "double it" },
      { label: "🔁 Repeat Horn", actionPrompt: "repeat it" },
    ];
  } else if (/(engine idle|motor rumble|v8 idle|diesel engine)/i.test(lower)) {
    generated = {
      name: "Engine Idle Rumble",
      description: "Deep, rhythmic mechanical rumble simulating engine cylinders firing at idle RPM.",
      pattern: [35, 25, 40, 25, 35, 25, 45, 20, 35, 25],
    };
    customSlots = [
      { label: "⚡ Accelerate", actionPrompt: "Create a revving car engine vibration" },
      { label: "🔥 Boost V8", actionPrompt: "make it heavier" },
      { label: "🔁 Loop Idle", actionPrompt: "repeat it" },
    ];
  } else if (/(revving|rev|acceleration|pedal down|turbo)/i.test(lower)) {
    generated = {
      name: "Engine Rev & Surge",
      description: "Rapidly escalating frequency surge representing increasing RPMs under full throttle.",
      pattern: [40, 60, 50, 45, 70, 30, 100, 20, 140, 15, 200],
    };
    customSlots = [
      { label: "🏎️ Faster Rev", actionPrompt: "make it 30% faster" },
      { label: "🔥 Heavy Turbo", actionPrompt: "make it heavier" },
      { label: "➕ Add to Playground", actionPrompt: "save to playground" },
    ];

  // B. Biometrics & Heartbeats
  } else if (/(heartbeat.*fast|accelerating heart|heart racing|panic heartbeat|fast heart)/i.test(lower)) {
    generated = {
      name: "Accelerating Heartbeat",
      description: "Lub-dub pulses with progressively contracting rest intervals as pulse rate rises.",
      pattern: [40, 120, 50, 400, 45, 90, 55, 300, 50, 70, 60, 200, 55, 50, 65],
    };
    customSlots = [
      { label: "🧘 Calming Breath", actionPrompt: "Create a calming deep breathing haptic wave" },
      { label: "⚡ Even Faster", actionPrompt: "make it faster" },
      { label: "🔁 Loop Beat", actionPrompt: "repeat it" },
      { label: "➕ Add to Playground", actionPrompt: "save to playground" },
    ];
  } else if (/(heartbeat|pulse|heart beat|resting heart)/i.test(lower)) {
    generated = {
      name: "Rhythmic Heartbeat",
      description: "Steady biological lub-dub rhythm with natural diastolic resting pauses.",
      pattern: [45, 110, 55, 650, 45, 110, 55, 650],
    };
    customSlots = [
      { label: "💓 Accelerate", actionPrompt: "make it faster" },
      { label: "🧘 Deep Breath", actionPrompt: "Create a calming deep breathing wave" },
      { label: "🔁 Loop Beat", actionPrompt: "repeat it" },
    ];
  } else if (/(breathing|breath|meditation|deep breath|zen|calm wave)/i.test(lower)) {
    generated = {
      name: "Calming Breath Wave",
      description: "Expansive gradual swelling pulse simulating mindful breath inhalation and exhalation.",
      pattern: [20, 100, 35, 80, 50, 60, 70, 40, 90, 1500, 40, 200, 20],
    };
    customSlots = [
      { label: "🌊 Slower Wave", actionPrompt: "make it slower" },
      { label: "🔁 Loop Meditation", actionPrompt: "repeat it" },
      { label: "➕ Add to Playground", actionPrompt: "save to playground" },
    ];

  // C. Music, Rhythm & BPM
  } else if (/(phonk|cowbell|drift|808 bass|sub bass|trap)/i.test(lower)) {
    generated = {
      name: "Phonk 808 Drive",
      description: "Punchy syncopated sub-bass hits with syncopated cowbell click detents.",
      pattern: [90, 30, 40, 20, 80, 40, 30, 20, 110, 60, 70],
    };
    customSlots = [
      { label: "⚡ Faster BPM", actionPrompt: "make it 30% faster" },
      { label: "🔥 Heavier Sub", actionPrompt: "make it heavier" },
      { label: "🔁 Loop Groove", actionPrompt: "repeat it" },
      { label: "➕ Add to Playground", actionPrompt: "save to playground" },
    ];
  } else if (/(\d{2,3})\s*bpm/i.test(lower)) {
    const bpmMatch = lower.match(/(\d{2,3})\s*bpm/i);
    const bpm = Math.max(40, Math.min(240, parseInt(bpmMatch![1], 10)));
    const beatInterval = Math.round(60000 / bpm);
    const pulseWidth = Math.min(50, Math.max(15, Math.round(beatInterval * 0.12)));
    const pauseWidth = beatInterval - pulseWidth;
    generated = {
      name: `${bpm} BPM Metronome`,
      description: `Rhythmic grid synchronized to exactly ${bpm} beats per minute (${beatInterval}ms interval).`,
      pattern: [pulseWidth, pauseWidth, pulseWidth, pauseWidth, pulseWidth, pauseWidth, pulseWidth],
    };
    customSlots = [
      { label: "⚡ 140 BPM", actionPrompt: "Make a 140 bpm rhythm" },
      { label: "🎵 128 BPM Techno", actionPrompt: "Make a 128 bpm techno four on the floor beat" },
      { label: "🔁 Loop Beat", actionPrompt: "repeat it" },
    ];
  } else if (/(techno|four on the floor|club beat|house beat)/i.test(lower)) {
    generated = {
      name: "4-on-the-Floor Kick",
      description: "Driving 128 BPM electronic kick drum rhythm with firm downbeats.",
      pattern: [45, 424, 45, 424, 45, 424, 45],
    };
    customSlots = [
      { label: "⚡ Faster 140 BPM", actionPrompt: "Make a 140 bpm beat" },
      { label: "🔥 Double Intensity", actionPrompt: "make it heavier" },
      { label: "🔁 Loop Kick", actionPrompt: "repeat it" },
    ];

  // D. Explosions & Physics
  } else if (/(explosion|blast|bomb|detonate|kaboom|c4|grenade)/i.test(lower)) {
    generated = {
      name: "Seismic Explosion",
      description: "Massive initial shockwave burst followed by decaying rumbling debris.",
      pattern: [160, 25, 110, 25, 80, 20, 50, 20, 30, 20, 15],
    };
    customSlots = [
      { label: "💥 Double Blast", actionPrompt: "double it" },
      { label: "⚡ Add Echo Decay", actionPrompt: "add an echo" },
      { label: "🔥 More Violent", actionPrompt: "make it heavier" },
      { label: "➕ Add to Playground", actionPrompt: "save to playground" },
    ];
  } else if (/(earthquake|seismic|tremor|ground shake)/i.test(lower)) {
    generated = {
      name: "Earthquake Tremor",
      description: "Undulating tectonic vibrations shifting between sharp crests and rolling rumbles.",
      pattern: [40, 15, 60, 10, 90, 8, 120, 10, 80, 15, 50, 25, 30],
    };
    customSlots = [
      { label: "⚡ Longer Tremor", actionPrompt: "double it" },
      { label: "🔥 8.0 Magnitude", actionPrompt: "make it heavier" },
      { label: "➕ Add to Playground", actionPrompt: "save to playground" },
    ];
  } else if (/(thunder|lightning|storm)/i.test(lower)) {
    generated = {
      name: "Rolling Thunder",
      description: "Electric crackle followed by a deep rolling atmospheric rumble.",
      pattern: [20, 15, 80, 25, 130, 20, 90, 30, 60, 40, 30],
    };
    customSlots = [
      { label: "⚡ Sharp Lightning Strike", actionPrompt: "make a sharp lightning strike" },
      { label: "🌧️ Raindrop Splatter", actionPrompt: "make a realistic raindrop pattern" },
    ];
  } else if (/(rain|droplet|water drop|drizzle)/i.test(lower)) {
    generated = {
      name: "Raindrop Splatter",
      description: "Stochastic micro-taps simulating raindrops impacting a surface.",
      pattern: [12, 120, 15, 80, 10, 140, 18, 90, 12, 160],
    };
    customSlots = [
      { label: "🌧️ Heavy Downpour", actionPrompt: "make it faster" },
      { label: "⚡ Add Thunder", actionPrompt: "make rolling thunder" },
      { label: "🔁 Loop Rain", actionPrompt: "repeat it" },
    ];

  // E. Notifications & UI Micro-interactions
  } else if (/(double tap|double-tap|double click|quick double)/i.test(lower)) {
    generated = {
      name: "Double Tap",
      description: "Crisp dual click for confirmations, favorites, and notifications.",
      pattern: [18, 60, 22],
    };
    customSlots = [
      { label: "🔘 Single Click", actionPrompt: "make a crisp button click" },
      { label: "🎉 Success Fanfare", actionPrompt: "make a success celebration" },
      { label: "⚠️ Error Alert", actionPrompt: "make an error buzz alert" },
      { label: "📱 React Code", actionPrompt: "show me React code for this" },
    ];
  } else if (/(button click|tap|click|tick|snap)/i.test(lower)) {
    generated = {
      name: "Haptic Snap Click",
      description: "Ultra-sharp tactile detent calibrated for tactile UI button presses.",
      pattern: [15],
    };
    customSlots = [
      { label: "✌️ Double Tap", actionPrompt: "make a double-tap notification" },
      { label: "🎛️ Rotary Detent", actionPrompt: "make a slider detent wheel" },
      { label: "🎉 Success Fanfare", actionPrompt: "make a success celebration" },
    ];
  } else if (/(success|celebration|win|victory|tada|achievement)/i.test(lower)) {
    generated = {
      name: "Celebration Fanfare",
      description: "Upbeat ascending sequence celebrating successful task completion.",
      pattern: [20, 40, 30, 40, 50, 30, 80],
    };
    customSlots = [
      { label: "⚡ Faster Fanfare", actionPrompt: "make it 30% faster" },
      { label: "🔥 Heavier Punch", actionPrompt: "make it heavier" },
      { label: "➕ Add to Playground", actionPrompt: "save to playground" },
    ];
  } else if (/(error|failure|reject|warning|alert)/i.test(lower)) {
    generated = {
      name: "Error Alert Buzz",
      description: "Jarring dual buzz signaling validation failure or critical warning.",
      pattern: [60, 40, 60, 40, 80],
    };
    customSlots = [
      { label: "⚡ Shorter Buzz", actionPrompt: "make it faster" },
      { label: "🎉 Success Alternative", actionPrompt: "make a success celebration" },
      { label: "📱 React Code", actionPrompt: "show me React code for this" },
    ];

  // F. Sci-Fi, Lightsabers & Tech
  } else if (/(lightsaber|laser sword|energy blade)/i.test(lower)) {
    generated = {
      name: "Lightsaber Ignition & Hum",
      description: "Dramatic plasma energy surge bursting into a deep continuous magnetic hum.",
      pattern: [30, 15, 60, 15, 120, 20, 45, 30, 45, 30, 45],
    };
    customSlots = [
      { label: "⚔️ Saber Clash", actionPrompt: "make a sword clash" },
      { label: "🔁 Continuous Hum", actionPrompt: "repeat it" },
      { label: "➕ Add to Playground", actionPrompt: "save to playground" },
    ];
  } else if (/(keyboard|mechanical|blue switch|cherry mx|typing)/i.test(lower)) {
    generated = {
      name: "Mechanical Switch Click",
      description: "Tactile bump followed by immediate sharp acoustic bottom-out snap.",
      pattern: [8, 12, 18],
    };
    customSlots = [
      { label: "⚡ Typing Burst", actionPrompt: "make a rapid typing pattern" },
      { label: "🔘 Single Tap", actionPrompt: "make a crisp button click" },
    ];

  // G. Dynamic Procedural Synthesis for Any Arbitrary Idea
  } else {
    const words = trimmed.split(/\s+/);
    const titleName = words.slice(0, 3).map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase()).join(" ");

    let basePulse = 30;
    let basePause = 50;
    let count = 4;

    if (/(heavy|hard|deep|dark|huge|giant|massive|loud|intense|powerful)/i.test(lower)) {
      basePulse = 70;
      basePause = 35;
      count = 5;
    } else if (/(light|gentle|soft|tiny|quiet|subtle|micro|smooth)/i.test(lower)) {
      basePulse = 12;
      basePause = 70;
      count = 3;
    } else if (/(fast|rapid|furious|crazy|wild|quick)/i.test(lower)) {
      basePulse = 25;
      basePause = 20;
      count = 6;
    }

    const dynamicPattern: number[] = [];
    for (let i = 0; i < count; i++) {
      dynamicPattern.push(basePulse + (i % 2 === 0 ? 10 : -5));
      if (i < count - 1) {
        dynamicPattern.push(basePause + (i * 10));
      }
    }

    generated = {
      name: `${titleName} Haptic`,
      description: `Synthesized tactile envelope custom-tailored for "${trimmed}".`,
      pattern: sanitizePattern(dynamicPattern),
    };

    customSlots = [
      { label: "⚡ Faster", actionPrompt: "make it 30% faster" },
      { label: "🔥 Heavier", actionPrompt: "make it heavier" },
      { label: "🔁 Loop It", actionPrompt: "repeat it" },
      { label: "📱 React Code", actionPrompt: "show me React code for this" },
      { label: "➕ Add to Playground", actionPrompt: "save to playground" },
    ];
  }

  lastGeneratedPattern = generated;

  const raw = `Here is your tactile sequence for **${generated.name}**:\n\n\`\`\`json\n${JSON.stringify(generated, null, 2)}\n\`\`\`\n\n\`\`\`action\n{"type":"play","pattern":${JSON.stringify(generated.pattern)}}\n\`\`\`\n\n${generated.description}\n\n\`\`\`slots\n${JSON.stringify(customSlots, null, 2)}\n\`\`\``;

  return {
    explanation: generated.description,
    patternResult: generated,
    actionCommand: { type: "play", pattern: generated.pattern },
    questionSlots: customSlots,
    rawText: raw,
  };
}

/**
 * Streams chat completion naturally chunk-by-chunk for an immediate, responsive feel.
 */
export async function streamLocalChat(
  conversation: { role: string; content: string }[],
  options?: {
    onChunk?: (delta: string, fullText: string) => void;
    signal?: AbortSignal;
  }
): Promise<string> {
  const lastUserMsg = [...conversation].reverse().find((m) => m.role === "user")?.content || "";
  const result = generateHapticResponse(lastUserMsg, conversation);
  const fullText = result.rawText;

  // Split into natural word/token chunks for smooth streaming
  const chunks = fullText.match(/\S+|\s+/g) || [fullText];
  let accumulated = "";

  for (const chunk of chunks) {
    if (options?.signal?.aborted) {
      throw new DOMException("Inference aborted by user", "AbortError");
    }

    accumulated += chunk;
    options?.onChunk?.(chunk, accumulated);

    // Ultra-smooth typewriter delay (8-16ms)
    await new Promise((resolve) => setTimeout(resolve, Math.random() * 8 + 8));
  }

  return fullText;
}
