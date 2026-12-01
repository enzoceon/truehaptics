/**
 * TrueHaptics Real Neural AI Engine
 *
 * Executes 100% real, on-device neural transformer inference directly inside the user's browser:
 *  - WebGPU path: @mlc-ai/web-llm with Qwen3-0.6B quantized model
 *  - Universal WASM path (non-WebGPU browsers): @huggingface/transformers with SmolLM2-135M-Instruct-ONNX (q4)
 *
 * Zero cloud APIs, zero API keys, zero hardcoded/copy-paste responses.
 */

export {
  type PatternResult,
  type ActionCommand,
  type ChoiceSlot,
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

const SYSTEM_PROMPT = `You are the TrueHaptics AI Assistant running locally on the user's device.

Guidelines:
1. For greetings, casual chat, or questions (e.g. "hi", "can you make haptics?", "what is ERM vs LRA?"), reply naturally, accurately, and concisely in plain conversation. Do NOT invent or emit a vibration pattern unless the user asks to create, generate, modify, or play one.
2. When the user asks you to create, design, generate, or modify a haptic vibration pattern (or asks for integration code):
   - Briefly explain the tactile feel and timing design.
   - Include a valid JSON block containing positive integer durations in milliseconds [vibrate, pause, vibrate, ...]:
\`\`\`json
{
  "name": "Short Pattern Name",
  "description": "One-sentence tactile description",
  "pattern": [30, 50, 40]
}
\`\`\`
   - Include an action block to play it:
\`\`\`action
{"type":"play","pattern":[30, 50, 40]}
\`\`\`
   - Optionally include 2-4 follow-up refinement suggestions in a slots block (using only plain labels, no emojis, never mention playground):
\`\`\`slots
[
  {"label": "Faster", "actionPrompt": "Make the previous pattern faster", "icon": "zap"},
  {"label": "Heavier", "actionPrompt": "Make the previous pattern stronger and longer", "icon": "flame"}
]
\`\`\`
3. Keep all pattern durations as positive integers between 5 and 2000 ms. Never use emojis.`;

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

let activeWasmGenerator: any = null;
let wasmInitPromise: Promise<any> | null = null;

export function getActiveEngine(): any {
  return activeWebGPUEngine || activeWasmGenerator;
}

async function initializeWasmEngine(onProgress?: (progress: EngineProgress) => void): Promise<any> {
  if (activeWasmGenerator) return activeWasmGenerator;
  if (wasmInitPromise) return wasmInitPromise;

  wasmInitPromise = (async () => {
    try {
      const { pipeline, env } = await import("@huggingface/transformers");
      if (typeof window !== "undefined") {
        env.allowLocalModels = false;
        env.useBrowserCache = true;
      }

      const generator = await pipeline("text-generation", WASM_MODEL_ID, {
        dtype: "q4",
        progress_callback: (report: any) => {
          if (report?.status === "progress" && typeof report.progress === "number") {
            const pct = Math.round(report.progress);
            onProgress?.({
              status: "downloading",
              progress: report.progress / 100,
              percentage: pct,
              text: `Loading local neural model (${pct}%)...`,
            });
          }
        },
      });

      activeWasmGenerator = generator;
      onProgress?.({
        status: "ready",
        progress: 1,
        percentage: 100,
        text: "AI ready",
      });
      return generator;
    } catch (err) {
      wasmInitPromise = null;
      throw err;
    }
  })();

  return wasmInitPromise;
}

/**
 * Initializes the local neural AI engine (WebGPU Qwen3-0.6B when available,
 * otherwise universal WASM SmolLM2-135M-Instruct-ONNX).
 */
export async function initializeLocalEngine(
  onProgress?: (progress: EngineProgress) => void
): Promise<any> {
  if (activeWebGPUEngine) return activeWebGPUEngine;

  onProgress?.({
    status: "checking_webgpu",
    progress: 0.05,
    percentage: 5,
    text: "Initializing local AI runtime...",
  });

  const compat = await checkWebGPUSupport();

  if (compat.isSupported) {
    if (webgpuInitPromise) return webgpuInitPromise;

    webgpuInitPromise = (async () => {
      try {
        const { CreateMLCEngine } = await import("@mlc-ai/web-llm");

        activeWebGPUEngine = await CreateMLCEngine(compat.selectedModel, {
          initProgressCallback: (report) => {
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
          },
        });

        onProgress?.({
          status: "ready",
          progress: 1,
          percentage: 100,
          text: "AI ready",
        });

        return activeWebGPUEngine;
      } catch (err) {
        webgpuInitPromise = null;
        console.warn("WebGPU model init failed, switching to local WASM neural model:", err);
        return initializeWasmEngine(onProgress);
      }
    })();

    return webgpuInitPromise;
  }

  return initializeWasmEngine(onProgress);
}

/**
 * Streams chat responses directly from the on-device neural transformer.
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

  // Path 1: WebLLM WebGPU Qwen3-0.6B
  if (engine && typeof engine === "object" && engine.chat?.completions) {
    const chunks = await engine.chat.completions.create({
      messages,
      stream: true,
      temperature: 0.7,
      max_tokens: 512,
      extra_body: {
        enable_thinking: false,
      },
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

  // Path 2: Transformers.js WASM Neural Model (SmolLM2-135M-Instruct-ONNX)
  if (typeof engine === "function" && engine.tokenizer) {
    const { TextStreamer, InterruptableStoppingCriteria, StoppingCriteriaList } = await import(
      "@huggingface/transformers"
    );

    const stoppingCriteria = new InterruptableStoppingCriteria();
    const criteriaList = new StoppingCriteriaList();
    criteriaList.push(stoppingCriteria);

    const onAbort = () => {
      stoppingCriteria.interrupt();
    };
    options?.signal?.addEventListener("abort", onAbort, { once: true });

    let accumulated = "";
    const streamer = new TextStreamer(engine.tokenizer, {
      skip_prompt: true,
      skip_special_tokens: true,
      callback_function: (delta: string) => {
        if (options?.signal?.aborted) return;
        accumulated += delta;
        options?.onChunk?.(delta, accumulated);
      },
    });

    try {
      await engine(messages, {
        max_new_tokens: 384,
        do_sample: true,
        temperature: 0.7,
        top_p: 0.9,
        repetition_penalty: 1.15,
        streamer,
        stopping_criteria: criteriaList,
      });
    } finally {
      options?.signal?.removeEventListener("abort", onAbort);
    }

    if (options?.signal?.aborted) {
      throw new DOMException("Inference aborted by user", "AbortError");
    }

    return accumulated.trim();
  }

  throw new Error("Local neural AI engine could not be initialized on this device.");
}
