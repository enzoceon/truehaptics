export type HapticType =
  | "success"
  | "error"
  | "warning"
  | "light"
  | "medium"
  | "heavy"
  | "selection"
  | "impact"
  | "notification"
  | "double-tap"
  | "triple-tap"
  | "heartbeat"
  | "ramp-up"
  | "ramp-down"
  | "sos"
  | "morse-dot"
  | "morse-dash"
  | "drum-roll"
  | "click";

const patterns: Record<HapticType, number | number[]> = {
  success: [20, 30, 20],
  error: [60, 40, 60],
  warning: [40, 20, 40],
  light: 10,
  medium: 25,
  heavy: 60,
  selection: 8,
  impact: [10, 20, 40],
  notification: [20, 50, 20, 50, 20],
  "double-tap": [15, 80, 15],
  "triple-tap": [10, 60, 10, 60, 10],
  heartbeat: [40, 100, 60, 300, 40, 100, 60],
  "ramp-up": [5, 30, 10, 30, 20, 30, 40, 30, 60],
  "ramp-down": [60, 30, 40, 30, 20, 30, 10, 30, 5],
  sos: [20, 60, 20, 60, 20, 140, 50, 60, 50, 60, 50, 140, 20, 60, 20, 60, 20],
  "morse-dot": 10,
  "morse-dash": 40,
  "drum-roll": [5, 15, 5, 15, 5, 15, 5, 15, 5, 15, 5, 15, 5, 15, 5],
  click: 5,
};

export function isHapticsSupported(): boolean {
  return typeof navigator !== "undefined" && "vibrate" in navigator;
}

export function isMobileDevice(): boolean {
  if (typeof window === "undefined") return false;
  return /Android|iPhone|iPad|iPod|webOS|BlackBerry|IEMobile|Opera Mini/i.test(
    navigator.userAgent
  ) || ("ontouchstart" in window && navigator.maxTouchPoints > 0);
}

export function trigger(type: HapticType = "light"): boolean {
  if (!isHapticsSupported()) return false;
  const pattern = patterns[type];
  if (!pattern) return false;
  try {
    return navigator.vibrate(pattern);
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

export function getPatternDuration(type: HapticType): number {
  const pattern = patterns[type];
  if (typeof pattern === "number") return pattern;
  return pattern.reduce((sum, v) => sum + v, 0);
}

export function getPattern(type: HapticType): number | number[] {
  return patterns[type];
}

export function getAllPatternTypes(): HapticType[] {
  return Object.keys(patterns) as HapticType[];
}

const webHaptics = { trigger, triggerCustom, stopVibration, isHapticsSupported, isMobileDevice, getPattern, getAllPatternTypes, getPatternDuration };
export default webHaptics;
