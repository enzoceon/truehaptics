/**
 * TrueHaptics Real Neural AI Engine
 *
 * Executes 100% real, on-device neural transformer inference inside background Web Workers
 * so the UI thread stays smooth, lag-free, and responsive on mobile & desktop:
 *  - WebGPU Worker: @mlc-ai/web-llm (CreateWebWorkerMLCEngine) with Qwen3-0.6B quantized model
 *  - Universal WASM Worker: @huggingface/transformers with SmolLM2-135M-Instruct-ONNX (q4)
 *
 * Zero cloud APIs, zero API keys, zero hardcoded/copy-paste responses.
 */

export {
  type PatternResult,
  type ActionCommand,
  type ChoiceSlot,
  extractThinking,
  extractPatterns,
  extractActions,
  extractChoiceSlots,
  removeTechnicalBlocks,
  sanitizePattern,
} from "./hapticAI";

export const PRIMARY_MODEL_ID = "Qwen3-0.6B-q4f16_1-MLC";
export const FALLBACK_MODEL_ID = "Qwen3-0.6B-q4f32_1-MLC";
export const WASM_MODEL_ID = "onnx-community/SmolLM2-135M-Instruct-ONNX";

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

const SYSTEM_PROMPT = `You are TrueHaptics AI, an expert tactile engineer, sound-to-vibration choreographer, and software developer running locally on the user's device.

You are capable of handling any topic naturally: casual chat, engineering questions, music/song-to-haptic choreography, mechanical/vehicle physics, gaming/combat SFX, nature/weather dynamics, biometric rhythms, UI micro-interactions, and production code (React/TypeScript, Flutter/Dart, Swift/CoreHaptics, Kotlin/Android).

Strict Guidelines:
1. Conversation & Questions:
   - If the user greets you or asks a question (without asking to build or modify a vibration), respond naturally, thoughtfully, and directly in conversation. Do NOT generate unsolicited haptic JSON blocks.
2. Designing Haptic Patterns:
   - First explain the physical, rhythmic, or musical feel you are designing.
   - Calibrate the length and complexity to match the request:
     * Simple UI clicks/taps/alerts: concise 1 to 5 millisecond values (e.g. [15] or [18, 60, 22]).
     * Songs, melodies, music tracks (e.g. Billie Eilish, Phonk, EDM), cinematic scenes, storms, vehicles, or multi-stage experiences: compose a FULL, expressive multi-phrase sequence with 16 to 48+ millisecond intervals spanning 3 to 10+ seconds (alternating vibrate_ms, pause_ms, vibrate_ms, pause_ms...) capturing intro swells, tempo/BPM beats, pauses, dynamic drops, and crescendos. Never emit just 3 numbers for a song or expressive scene!
   - Emit the pattern inside a \`\`\`json code block:
\`\`\`json
{
  "name": "Descriptive Name",
  "description": "What this sensation feels like physically or musically",
  "pattern": [40, 120, 65, 110, 90, 80, ...]
}
\`\`\`
   - Emit an \`\`\`action block to trigger playback:
\`\`\`action
{"type":"play","pattern":[40, 120, 65, 110, 90, 80, ...]}
\`\`\`
   - Optionally emit 2 to 4 relevant follow-up refinement suggestions in a \`\`\`slots block (plain labels, zero emojis, never mention playground):
\`\`\`slots
[
  {"label": "Extend Longer", "actionPrompt": "Extend the sequence with a second verse and deeper bass drops", "icon": "sparkles"},
  {"label": "Stronger Punch", "actionPrompt": "Increase pulse durations for heavier impact", "icon": "flame"}
]
\`\`\`
3. All pattern numbers MUST be positive integers between 5 and 2500 ms. Never use emojis anywhere.`;

/**
 * Detects browser WebGPU support and shader-f16 capability.
 */
export async function checkWebGPUSupport(): Promise<WebGPUCompatibility> {
  if (typeof navigator === "undefined" || !("gpu" in navigator) || !navigator.gpu) {
    return {
      isSupported: false,
      hasF16: false,
      selectedModel: WASM_MODEL_ID,
      reason: "WebGPU is not supported on this browser; using local WASM neural runtime.",
    };
  }

  try {
    const adapter = await navigator.gpu.requestAdapter();
    if (!adapter) {
      return {
        isSupported: false,
        hasF16: false,
        selectedModel: WASM_MODEL_ID,
        reason: "No WebGPU adapter detected; using local WASM neural runtime.",
      };
    }

    const hasF16 = adapter.features.has("shader-f16");
    const selectedModel = hasF16 ? PRIMARY_MODEL_ID : FALLBACK_MODEL_ID;
    const info = (await adapter.requestAdapterInfo?.()) || {};
    const gpuName = info.description || info.vendor || "WebGPU Accelerator";

    return {
      isSupported: true,
      hasF16,
      selectedModel,
      gpuName,
    };
  } catch (err: any) {
    return {
      isSupported: false,
      hasF16: false,
      selectedModel: WASM_MODEL_ID,
      reason: err?.message || "Failed to query WebGPU adapter.",
    };
  }
}

/**
 * Checks if the WebLLM model weights are already cached in browser storage.
 */
export async function isLocalModelCached(modelId: string = PRIMARY_MODEL_ID): Promise<boolean> {
  try {
    const { hasModelInCache } = await import("@mlc-ai/web-llm");
    return await hasModelInCache(modelId);
  } catch {
    return false;
  }
}

let activeWebGPUEngine: any = null;
let webgpuInitPromise: Promise<any> | null = null;

let activeWasmWorker: Worker | null = null;
let wasmWorkerReadyPromise: Promise<Worker> | null = null;
let wasmReqCounter = 0;

export function getActiveEngine(): any {
  return activeWebGPUEngine || activeWasmWorker;
}

function getOrCreateWasmWorker(onProgress?: (progress: EngineProgress) => void): Promise<Worker> {
  if (activeWasmWorker && wasmWorkerReadyPromise) {
    return wasmWorkerReadyPromise;
  }

  if (typeof Worker === "undefined") {
    return Promise.reject(new Error("Web Workers are not supported in this environment."));
  }

  const worker = new Worker(new URL("./wasmWorker.ts", import.meta.url), { type: "module" });
  activeWasmWorker = worker;

  wasmWorkerReadyPromise = new Promise<Worker>((resolve, reject) => {
    const initId = `init-${++wasmReqCounter}`;

    const handleMsg = (event: MessageEvent) => {
      const data = event.data;
      if (!data) return;

      if (data.type === "progress" && typeof data.progress === "number") {
        const pct = Math.round(data.progress);
        onProgress?.({
          status: "downloading",
          progress: data.progress / 100,
          percentage: pct,
          text: `Preparing neural weights (${pct}%)...`,
        });
      } else if (data.type === "ready" && data.requestId === initId) {
        worker.removeEventListener("message", handleMsg);
        onProgress?.({
          status: "ready",
          progress: 1,
          percentage: 100,
          text: "AI ready",
        });
        resolve(worker);
      } else if (data.type === "error" && data.requestId === initId) {
        worker.removeEventListener("message", handleMsg);
        activeWasmWorker = null;
        wasmWorkerReadyPromise = null;
        reject(new Error(data.error || "Failed to initialize local neural worker."));
      }
    };

    worker.addEventListener("message", handleMsg);
    worker.postMessage({ type: "init", requestId: initId });
  });

  return wasmWorkerReadyPromise;
}

/**
 * Initializes the local neural AI engine inside a background Web Worker.
 * Runs WebGPU Qwen3-0.6B when supported, otherwise WASM SmolLM2-135M-Instruct-ONNX.
 */
export async function initializeLocalEngine(
  onProgress?: (progress: EngineProgress) => void
): Promise<any> {
  if (activeWebGPUEngine) return activeWebGPUEngine;

  onProgress?.({
    status: "checking_webgpu",
    progress: 0.05,
    percentage: 5,
    text: "Initializing local neural engine...",
  });

  const compat = await checkWebGPUSupport();

  if (compat.isSupported) {
    if (webgpuInitPromise) return webgpuInitPromise;

    webgpuInitPromise = (async () => {
      try {
        const { CreateWebWorkerMLCEngine, CreateMLCEngine } = await import("@mlc-ai/web-llm");

        const progressCb = (report: any) => {
          const text = report.text || "Loading neural model...";
          let status: EngineStatus = "downloading";
          if (text.includes("Loading model") || text.includes("params") || text.includes("VRAM")) {
            status = "loading_vram";
          } else if (text.includes("Finish")) {
            status = "ready";
          }

          onProgress?.({
            status,
            progress: report.progress,
            percentage: Math.round(report.progress * 100),
            text,
          });
        };

        if (typeof Worker !== "undefined") {
          const worker = new Worker(new URL("./aiWorker.ts", import.meta.url), { type: "module" });
          activeWebGPUEngine = await CreateWebWorkerMLCEngine(worker, compat.selectedModel, {
            initProgressCallback: progressCb,
          });
        } else {
          activeWebGPUEngine = await CreateMLCEngine(compat.selectedModel, {
            initProgressCallback: progressCb,
          });
        }

        onProgress?.({
          status: "ready",
          progress: 1,
          percentage: 100,
          text: "AI ready",
        });

        return activeWebGPUEngine;
      } catch (err) {
        webgpuInitPromise = null;
        console.warn("WebGPU Worker init failed, switching to local WASM neural worker:", err);
        return getOrCreateWasmWorker(onProgress);
      }
    })();

    return webgpuInitPromise;
  }

  return getOrCreateWasmWorker(onProgress);
}

/**
 * Streams chat responses directly from the background Web Worker neural transformer.
 */
export async function streamLocalChat(
  conversation: { role: string; content: string }[],
  options?: {
    onChunk?: (delta: string, fullText: string) => void;
    signal?: AbortSignal;
  }
): Promise<string> {
  if (options?.signal?.aborted) {
    throw new DOMException("Inference aborted by user", "AbortError");
  }

  const engine = await initializeLocalEngine();
  const messages = [
    { role: "system", content: SYSTEM_PROMPT },
    ...conversation.slice(-10),
  ];

  // Path 1: WebLLM WebGPU Worker (Qwen3-0.6B with live <think> reasoning)
  if (engine && typeof engine === "object" && engine.chat?.completions) {
    const chunks = await engine.chat.completions.create({
      messages,
      stream: true,
      temperature: 0.72,
      max_tokens: 1536,
    });

    let accumulated = "";
    for await (const chunk of chunks) {
      if (options?.signal?.aborted) {
        throw new DOMException("Inference aborted by user", "AbortError");
      }
      const delta = chunk.choices[0]?.delta?.content || "";
      if (delta) {
        accumulated += delta;
        options?.onChunk?.(delta, accumulated);
      }
    }

    return accumulated.trim();
  }

  // Path 2: Universal WASM Worker (SmolLM2-135M-Instruct-ONNX)
  if (engine && typeof (engine as Worker).postMessage === "function") {
    const worker = engine as Worker;
    const requestId = `gen-${++wasmReqCounter}`;

    return new Promise<string>((resolve, reject) => {
      let accumulated = "";

      const onAbort = () => {
        worker.postMessage({ type: "abort", requestId });
        cleanup();
        reject(new DOMException("Inference aborted by user", "AbortError"));
      };

      const onMessage = (event: MessageEvent) => {
        const data = event.data;
        if (!data || data.requestId !== requestId) return;

        if (data.type === "chunk" && typeof data.delta === "string") {
          accumulated += data.delta;
          options?.onChunk?.(data.delta, accumulated);
        } else if (data.type === "done") {
          cleanup();
          resolve((data.text || accumulated).trim());
        } else if (data.type === "error") {
          cleanup();
          reject(new Error(data.error || "Local neural inference error."));
        }
      };

      const cleanup = () => {
        worker.removeEventListener("message", onMessage);
        options?.signal?.removeEventListener("abort", onAbort);
      };

      options?.signal?.addEventListener("abort", onAbort, { once: true });
      worker.addEventListener("message", onMessage);
      worker.postMessage({ type: "generate", requestId, messages, maxTokens: 640 });
    });
  }

  throw new Error("Local neural AI engine could not be initialized on this device.");
}
