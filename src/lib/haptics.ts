export type HapticCategory =
  | "basic"
  | "ui"
  | "alerts"
  | "gestures"
  | "rhythms"
  | "effects"
  | "music"
  | "games"
  | "communication"
  | "nature"
  | "mechanical"
  | "navigation";

export type HapticType = string;

export interface HapticPreset {
  type: string;
  label: string;
  category: HapticCategory;
  pattern: number | number[];
  description: string;
}

const presets: HapticPreset[] = [
  // ===== BASIC (10) =====
  { type: "light", label: "Light", category: "basic", pattern: 10, description: "Subtle touch feedback" },
  { type: "medium", label: "Medium", category: "basic", pattern: 25, description: "Standard interaction" },
  { type: "heavy", label: "Heavy", category: "basic", pattern: 60, description: "Strong emphasis" },
  { type: "click", label: "Click", category: "basic", pattern: 5, description: "Crisp button tap" },
  { type: "soft-tap", label: "Soft Tap", category: "basic", pattern: 3, description: "Barely-there touch" },
  { type: "firm-press", label: "Firm Press", category: "basic", pattern: 80, description: "Deep press feel" },
  { type: "micro-tap", label: "Micro Tap", category: "basic", pattern: 2, description: "Ultra-subtle pulse" },
  { type: "gentle", label: "Gentle", category: "basic", pattern: 8, description: "Soft and light" },
  { type: "strong", label: "Strong", category: "basic", pattern: 100, description: "Maximum intensity single" },
  { type: "snap", label: "Snap", category: "basic", pattern: 15, description: "Quick and sharp" },

  // ===== UI INTERACTIONS (12) =====
  { type: "selection", label: "Selection", category: "ui", pattern: 8, description: "List item pick" },
  { type: "toggle-on", label: "Toggle On", category: "ui", pattern: [8, 40, 15], description: "Switch enabled" },
  { type: "toggle-off", label: "Toggle Off", category: "ui", pattern: [15, 40, 8], description: "Switch disabled" },
  { type: "slider-tick", label: "Slider Tick", category: "ui", pattern: 3, description: "Slider step feedback" },
  { type: "pull-refresh", label: "Pull Refresh", category: "ui", pattern: [5, 20, 10, 20, 20, 20, 40], description: "Pull-to-refresh feel" },
  { type: "long-press", label: "Long Press", category: "ui", pattern: [10, 50, 30], description: "Long press activated" },
  { type: "context-menu", label: "Context Menu", category: "ui", pattern: [15, 30, 25], description: "Context menu open" },
  { type: "tab-switch", label: "Tab Switch", category: "ui", pattern: [5, 30, 10], description: "Tab changed" },
  { type: "scroll-end", label: "Scroll End", category: "ui", pattern: [20, 30, 10], description: "Reached scroll boundary" },
  { type: "drag-start", label: "Drag Start", category: "ui", pattern: [10, 20, 15], description: "Begin dragging" },
  { type: "drop", label: "Drop", category: "ui", pattern: [30, 20, 10], description: "Item dropped" },
  { type: "swipe", label: "Swipe", category: "ui", pattern: [5, 10, 10, 10, 20], description: "Swipe gesture" },

  // ===== ALERTS & NOTIFICATIONS (10) =====
  { type: "success", label: "Success", category: "alerts", pattern: [20, 30, 20], description: "Confirmation pattern" },
  { type: "error", label: "Error", category: "alerts", pattern: [60, 40, 60], description: "Alert / rejection" },
  { type: "warning", label: "Warning", category: "alerts", pattern: [40, 20, 40], description: "Caution signal" },
  { type: "notification", label: "Notification", category: "alerts", pattern: [20, 50, 20, 50, 20], description: "Attention getter" },
  { type: "urgent", label: "Urgent", category: "alerts", pattern: [80, 30, 80, 30, 80], description: "Urgent alert" },
  { type: "gentle-alert", label: "Gentle Alert", category: "alerts", pattern: [10, 80, 10], description: "Soft notification" },
  { type: "alarm", label: "Alarm", category: "alerts", pattern: [60, 40, 60, 40, 60, 40, 60], description: "Alarm signal" },
  { type: "reminder", label: "Reminder", category: "alerts", pattern: [15, 60, 15, 60, 15], description: "Gentle reminder" },
  { type: "badge-update", label: "Badge Update", category: "alerts", pattern: [5, 40, 12], description: "Badge count changed" },
  { type: "incoming-call", label: "Incoming Call", category: "alerts", pattern: [40, 80, 40, 80, 40, 200, 40, 80, 40, 80, 40], description: "Phone ring pattern" },

  // ===== GESTURES (10) =====
  { type: "double-tap", label: "Double Tap", category: "gestures", pattern: [15, 80, 15], description: "Double-tap feel" },
  { type: "triple-tap", label: "Triple Tap", category: "gestures", pattern: [10, 60, 10, 60, 10], description: "Triple-tap feel" },
  { type: "pinch", label: "Pinch", category: "gestures", pattern: [8, 20, 8, 20, 5], description: "Pinch zoom feedback" },
  { type: "spread", label: "Spread", category: "gestures", pattern: [5, 20, 8, 20, 8], description: "Spread zoom feedback" },
  { type: "flick", label: "Flick", category: "gestures", pattern: [5, 10, 15], description: "Quick flick gesture" },
  { type: "shake", label: "Shake", category: "gestures", pattern: [20, 30, 20, 30, 20, 30, 20], description: "Shake to undo" },
  { type: "swipe-left", label: "Swipe Left", category: "gestures", pattern: [15, 10, 10, 10, 5], description: "Left swipe action" },
  { type: "swipe-right", label: "Swipe Right", category: "gestures", pattern: [5, 10, 10, 10, 15], description: "Right swipe action" },
  { type: "force-touch", label: "Force Touch", category: "gestures", pattern: [5, 20, 15, 20, 40], description: "3D touch simulation" },
  { type: "rotate", label: "Rotate", category: "gestures", pattern: [5, 15, 5, 15, 5, 15, 5, 15, 5], description: "Rotation gesture" },

  // ===== RHYTHMS (12) =====
  { type: "heartbeat", label: "Heartbeat", category: "rhythms", pattern: [40, 100, 60, 300, 40, 100, 60], description: "Heartbeat rhythm" },
  { type: "waltz", label: "Waltz", category: "rhythms", pattern: [40, 60, 20, 60, 20, 120], description: "3/4 time waltz" },
  { type: "march", label: "March", category: "rhythms", pattern: [30, 60, 30, 60, 30, 60, 30, 60], description: "Military march" },
  { type: "gallop", label: "Gallop", category: "rhythms", pattern: [20, 40, 20, 80, 20, 40, 20, 80], description: "Horse gallop" },
  { type: "metronome-60", label: "Metronome 60", category: "rhythms", pattern: [10, 990], description: "60 BPM metronome" },
  { type: "metronome-120", label: "Metronome 120", category: "rhythms", pattern: [10, 490], description: "120 BPM metronome" },
  { type: "swing", label: "Swing", category: "rhythms", pattern: [30, 90, 15, 45, 30, 90], description: "Jazz swing feel" },
  { type: "shuffle", label: "Shuffle", category: "rhythms", pattern: [20, 80, 10, 40, 20, 80, 10, 40], description: "Shuffle beat" },
  { type: "pulse-slow", label: "Slow Pulse", category: "rhythms", pattern: [30, 300, 30, 300, 30], description: "Slow pulsing" },
  { type: "pulse-fast", label: "Fast Pulse", category: "rhythms", pattern: [10, 50, 10, 50, 10, 50, 10, 50, 10], description: "Rapid pulsing" },
  { type: "syncopation", label: "Syncopation", category: "rhythms", pattern: [15, 60, 30, 30, 15, 60], description: "Off-beat pattern" },
  { type: "triplet", label: "Triplet", category: "rhythms", pattern: [10, 30, 10, 30, 10, 80], description: "Musical triplet" },

  // ===== EFFECTS (12) =====
  { type: "impact", label: "Impact", category: "effects", pattern: [10, 20, 40], description: "Collision effect" },
  { type: "ramp-up", label: "Ramp Up", category: "effects", pattern: [5, 30, 10, 30, 20, 30, 40, 30, 60], description: "Building intensity" },
  { type: "ramp-down", label: "Ramp Down", category: "effects", pattern: [60, 30, 40, 30, 20, 30, 10, 30, 5], description: "Fading intensity" },
  { type: "explosion", label: "Explosion", category: "effects", pattern: [100, 20, 60, 20, 40, 20, 20, 20, 10], description: "Blast and debris" },
  { type: "earthquake", label: "Earthquake", category: "effects", pattern: [80, 30, 60, 20, 80, 40, 40, 30, 60, 20, 30], description: "Ground shaking" },
  { type: "thunder", label: "Thunder", category: "effects", pattern: [5, 200, 80, 30, 40, 40, 20], description: "Lightning then thunder" },
  { type: "whoosh", label: "Whoosh", category: "effects", pattern: [3, 5, 5, 5, 10, 5, 15, 5, 20, 5, 10, 5, 5], description: "Wind whoosh" },
  { type: "bubble-pop", label: "Bubble Pop", category: "effects", pattern: [5, 30, 8], description: "Bubble burst" },
  { type: "sparkle", label: "Sparkle", category: "effects", pattern: [3, 40, 3, 60, 3, 30, 3, 50, 3], description: "Magical sparkle" },
  { type: "bounce", label: "Bounce", category: "effects", pattern: [40, 60, 30, 50, 20, 40, 10, 30, 5], description: "Ball bouncing" },
  { type: "zipper", label: "Zipper", category: "effects", pattern: [3, 10, 3, 10, 3, 10, 3, 10, 3, 10, 3, 10, 3, 10, 3], description: "Zipper opening" },
  { type: "wave", label: "Wave", category: "effects", pattern: [10, 20, 20, 20, 30, 20, 40, 20, 30, 20, 20, 20, 10], description: "Ocean wave" },

  // ===== MUSIC & INSTRUMENTS (10) =====
  { type: "drum-roll", label: "Drum Roll", category: "music", pattern: [5, 15, 5, 15, 5, 15, 5, 15, 5, 15, 5, 15, 5, 15, 5], description: "Rapid sequence" },
  { type: "drum-kick", label: "Kick Drum", category: "music", pattern: [60, 40, 20], description: "Bass drum hit" },
  { type: "snare", label: "Snare", category: "music", pattern: [25, 10, 5], description: "Snare drum hit" },
  { type: "hi-hat", label: "Hi-Hat", category: "music", pattern: 3, description: "Hi-hat tap" },
  { type: "bass-drop", label: "Bass Drop", category: "music", pattern: [5, 100, 100, 20, 60, 20, 30], description: "EDM bass drop" },
  { type: "strum", label: "Guitar Strum", category: "music", pattern: [5, 8, 5, 8, 5, 8, 5, 8, 5, 8, 5], description: "String strum feel" },
  { type: "piano-chord", label: "Piano Chord", category: "music", pattern: [20, 5, 20, 5, 20], description: "Three note chord" },
  { type: "rimshot", label: "Rimshot", category: "music", pattern: [15, 5, 30], description: "Comedy rimshot" },
  { type: "cymbal-crash", label: "Cymbal Crash", category: "music", pattern: [60, 10, 40, 10, 25, 10, 15, 10, 8, 10, 3], description: "Cymbal decay" },
  { type: "beat-4-4", label: "4/4 Beat", category: "music", pattern: [30, 70, 15, 70, 30, 70, 15, 70], description: "Standard 4/4 beat" },

  // ===== GAMES (12) =====
  { type: "coin-collect", label: "Coin Collect", category: "games", pattern: [5, 20, 8, 15, 12], description: "Pick up coin" },
  { type: "power-up", label: "Power Up", category: "games", pattern: [5, 15, 8, 15, 12, 15, 18, 15, 25, 15, 35], description: "Power-up collected" },
  { type: "level-up", label: "Level Up", category: "games", pattern: [10, 30, 15, 30, 20, 30, 30, 100, 50], description: "Level complete" },
  { type: "game-over", label: "Game Over", category: "games", pattern: [60, 80, 40, 80, 20, 200, 80], description: "Game over pattern" },
  { type: "hit", label: "Hit", category: "games", pattern: [40, 10, 20], description: "Damage taken" },
  { type: "shield", label: "Shield", category: "games", pattern: [15, 10, 15, 10, 15], description: "Shield activated" },
  { type: "combo-2", label: "2x Combo", category: "games", pattern: [15, 30, 25], description: "Double combo" },
  { type: "combo-3", label: "3x Combo", category: "games", pattern: [10, 25, 15, 25, 30], description: "Triple combo" },
  { type: "combo-5", label: "5x Combo", category: "games", pattern: [5, 15, 8, 15, 12, 15, 18, 15, 30], description: "Five-hit combo" },
  { type: "countdown", label: "Countdown", category: "games", pattern: [20, 200, 20, 200, 20, 200, 60], description: "3-2-1-Go!" },
  { type: "respawn", label: "Respawn", category: "games", pattern: [5, 100, 10, 80, 20, 60, 30], description: "Player respawn" },
  { type: "treasure", label: "Treasure", category: "games", pattern: [5, 20, 5, 20, 5, 20, 5, 20, 30, 10, 40], description: "Treasure found" },

  // ===== COMMUNICATION (10) =====
  { type: "sos", label: "SOS", category: "communication", pattern: [20, 60, 20, 60, 20, 140, 50, 60, 50, 60, 50, 140, 20, 60, 20, 60, 20], description: "Morse code SOS" },
  { type: "morse-dot", label: "Morse Dot", category: "communication", pattern: 10, description: "Short signal" },
  { type: "morse-dash", label: "Morse Dash", category: "communication", pattern: 40, description: "Long signal" },
  { type: "message-sent", label: "Msg Sent", category: "communication", pattern: [10, 30, 5], description: "Message sent" },
  { type: "message-received", label: "Msg Received", category: "communication", pattern: [5, 30, 10, 30, 15], description: "New message" },
  { type: "typing", label: "Typing", category: "communication", pattern: [3, 30, 3, 30, 3, 30, 3, 30, 3], description: "Someone typing" },
  { type: "call-end", label: "Call End", category: "communication", pattern: [30, 20, 30], description: "Call ended" },
  { type: "read-receipt", label: "Read Receipt", category: "communication", pattern: [5, 40, 5], description: "Message read" },
  { type: "emoji-react", label: "Emoji React", category: "communication", pattern: [8, 20, 12], description: "Emoji reaction" },
  { type: "voice-note", label: "Voice Note", category: "communication", pattern: [15, 40, 10, 40, 15, 40, 10], description: "Voice message" },

  // ===== NATURE (8) =====
  { type: "rain", label: "Rain", category: "nature", pattern: [3, 30, 2, 40, 4, 25, 3, 35, 2, 45, 3, 20, 4, 30, 2], description: "Rainfall pattern" },
  { type: "waterfall", label: "Waterfall", category: "nature", pattern: [20, 10, 20, 10, 20, 10, 20, 10, 20, 10, 20], description: "Flowing water" },
  { type: "breeze", label: "Breeze", category: "nature", pattern: [3, 40, 5, 60, 8, 50, 5, 40, 3], description: "Gentle wind" },
  { type: "purr", label: "Cat Purr", category: "nature", pattern: [15, 20, 15, 20, 15, 20, 15, 20, 15, 20, 15, 20], description: "Cat purring" },
  { type: "woodpecker", label: "Woodpecker", category: "nature", pattern: [5, 15, 5, 15, 5, 15, 5, 100, 5, 15, 5, 15, 5, 15, 5], description: "Pecking pattern" },
  { type: "cricket", label: "Cricket", category: "nature", pattern: [3, 10, 3, 10, 3, 80, 3, 10, 3, 10, 3], description: "Cricket chirp" },
  { type: "heartbeat-fast", label: "Fast Heart", category: "nature", pattern: [30, 60, 40, 180], description: "Excited heartbeat" },
  { type: "breathing", label: "Breathing", category: "nature", pattern: [5, 10, 10, 10, 15, 10, 20, 10, 25, 200, 25, 10, 20, 10, 15, 10, 10, 10, 5], description: "Inhale-exhale" },

  // ===== MECHANICAL (8) =====
  { type: "engine-start", label: "Engine Start", category: "mechanical", pattern: [10, 30, 15, 25, 20, 20, 25, 15, 30, 10, 40], description: "Engine starting" },
  { type: "gear-shift", label: "Gear Shift", category: "mechanical", pattern: [25, 40, 15], description: "Gear change" },
  { type: "typewriter", label: "Typewriter", category: "mechanical", pattern: [5, 40, 5, 40, 5, 40, 5, 40, 5, 80, 15], description: "Key strikes + return" },
  { type: "clock-tick", label: "Clock Tick", category: "mechanical", pattern: [5, 995], description: "Tick-tock" },
  { type: "ratchet", label: "Ratchet", category: "mechanical", pattern: [8, 20, 8, 20, 8, 20, 8, 20, 8, 20, 8], description: "Ratchet mechanism" },
  { type: "printer", label: "Printer", category: "mechanical", pattern: [3, 5, 3, 5, 3, 5, 3, 5, 3, 5, 3, 5, 3, 30, 3, 5, 3, 5, 3, 5, 3, 5, 3, 5, 3], description: "Dot matrix printing" },
  { type: "camera-shutter", label: "Shutter", category: "mechanical", pattern: [15, 10, 20], description: "Camera shutter" },
  { type: "lock-unlock", label: "Lock/Unlock", category: "mechanical", pattern: [20, 30, 10, 10, 25], description: "Lock mechanism" },

  // ===== NAVIGATION (8) =====
  { type: "page-turn", label: "Page Turn", category: "navigation", pattern: [5, 10, 10, 5, 3], description: "Turning a page" },
  { type: "back-nav", label: "Back", category: "navigation", pattern: [10, 20, 5], description: "Navigate back" },
  { type: "forward-nav", label: "Forward", category: "navigation", pattern: [5, 20, 10], description: "Navigate forward" },
  { type: "menu-open", label: "Menu Open", category: "navigation", pattern: [8, 15, 12, 15, 8], description: "Hamburger menu open" },
  { type: "menu-close", label: "Menu Close", category: "navigation", pattern: [12, 15, 8], description: "Menu closing" },
  { type: "search", label: "Search", category: "navigation", pattern: [5, 30, 8, 20, 5], description: "Search activated" },
  { type: "home", label: "Home", category: "navigation", pattern: [10, 20, 20], description: "Return home" },
  { type: "breadcrumb", label: "Breadcrumb", category: "navigation", pattern: [3, 15, 5, 15, 8], description: "Path navigation" },
];

// Build lookup maps
const presetMap = new Map<string, HapticPreset>();
presets.forEach(p => presetMap.set(p.type, p));

export function isHapticsSupported(): boolean {
  return typeof navigator !== "undefined" && "vibrate" in navigator;
}

export function isMobileDevice(): boolean {
  if (typeof window === "undefined") return false;
  return /Android|iPhone|iPad|iPod|webOS|BlackBerry|IEMobile|Opera Mini/i.test(
    navigator.userAgent
  ) || ("ontouchstart" in window && navigator.maxTouchPoints > 0);
}

export function trigger(type: string = "light"): boolean {
  if (!isHapticsSupported()) return false;
  const preset = presetMap.get(type);
  if (!preset) return false;
  try {
    return navigator.vibrate(preset.pattern);
  } catch {
    return false;
  }
}

export function triggerCustom(pattern: number | number[]): boolean {
  if (!isHapticsSupported()) return false;
  try {
    return navigator.vibrate(pattern);
  } catch {
    return false;
  }
}

export function stopVibration(): void {
  if (isHapticsSupported()) {
    navigator.vibrate(0);
  }
}

export function getPatternDuration(type: string): number {
  const preset = presetMap.get(type);
  if (!preset) return 0;
  const p = preset.pattern;
  if (typeof p === "number") return p;
  return p.reduce((sum, v) => sum + v, 0);
}

export function getPattern(type: string): number | number[] {
  const preset = presetMap.get(type);
  return preset ? preset.pattern : 0;
}

export function getPatternArray(type: string): number[] {
  const preset = presetMap.get(type);
  if (!preset) return [0];
  return typeof preset.pattern === "number" ? [preset.pattern] : preset.pattern;
}

export function getAllPresets(): HapticPreset[] {
  return presets;
}

export function getPresetsByCategory(category: HapticCategory): HapticPreset[] {
  return presets.filter(p => p.category === category);
}

export function getAllCategories(): HapticCategory[] {
  return ["basic", "ui", "alerts", "gestures", "rhythms", "effects", "music", "games", "communication", "nature", "mechanical", "navigation"];
}

export function getCategoryLabel(cat: HapticCategory): string {
  const labels: Record<HapticCategory, string> = {
    basic: "Basic",
    ui: "UI Interactions",
    alerts: "Alerts & Notifications",
    gestures: "Gestures",
    rhythms: "Rhythms & Beats",
    effects: "Effects & SFX",
    music: "Music & Instruments",
    games: "Gaming",
    communication: "Communication",
    nature: "Nature & Organic",
    mechanical: "Mechanical",
    navigation: "Navigation",
  };
  return labels[cat];
}

export function getPatternCode(type: string): string {
  const preset = presetMap.get(type);
  if (!preset) return "";
  const p = preset.pattern;
  if (typeof p === "number") return `navigator.vibrate(${p})`;
  return `navigator.vibrate([${p.join(", ")}])`;
}

export function getAllPatternTypes(): string[] {
  return presets.map(p => p.type);
}

const webHaptics = { trigger, triggerCustom, stopVibration, isHapticsSupported, isMobileDevice, getPattern, getAllPatternTypes, getPatternDuration, getAllPresets, getPresetsByCategory, getAllCategories, getCategoryLabel, getPatternCode, getPatternArray };
export default webHaptics;
