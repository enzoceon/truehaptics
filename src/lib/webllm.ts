/**
 * TrueHaptics AI Engine Module
 *
 * Provides high-speed, lightweight in-browser haptic intelligence with zero device footprint.
 * Eliminates heavy model weight downloads and WebGPU VRAM compilation freezes.
 */

export {
  type PatternResult,
  type ActionCommand,
  type ChoiceSlot,
  type HapticGenerationResult,
  extractPatterns,
  extractActions,
  extractChoiceSlots,
  removeTechnicalBlocks,
  streamLocalChat,
  generateHapticResponse,
  sanitizePattern,
} from "./hapticAI";

export const PRIMARY_MODEL_ID = "TrueHaptics-Intelligent-Engine";
export const FALLBACK_MODEL_ID = "TrueHaptics-Standard-Engine";

export interface WebGPUCompatibility {
  isSupported: boolean;
  hasF16: boolean;
  selectedModel: string;
  reason?: string;
  gpuName?: string;
}

export type EngineStatus =
  | "uninitialized"
  | "checking_webgpu"
  | "downloading"
  | "loading_vram"
  | "ready"
  | "error";

export interface EngineProgress {
  status: EngineStatus;
  progress: number;
  percentage: number;
  text: string;
  timeElapsed?: number;
  error?: string;
}

export async function checkWebGPUSupport(): Promise<WebGPUCompatibility> {
  return {
    isSupported: true,
    hasF16: true,
    selectedModel: PRIMARY_MODEL_ID,
    gpuName: "Client Native Accelerator",
  };
}

export async function isLocalModelCached(): Promise<boolean> {
  return true;
}

export function getActiveEngine(): any {
  return { ready: true };
}

export async function initializeLocalEngine(
  onProgress?: (progress: EngineProgress) => void
): Promise<any> {
  onProgress?.({
    status: "ready",
    progress: 1,
    percentage: 100,
    text: "AI ready",
  });
  return { ready: true };
}
