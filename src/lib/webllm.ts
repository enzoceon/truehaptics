/**
 * TrueHaptics Real Neural AI Engine
 *
 * Executes 100% real, on-device neural transformer inference inside background Web Workers:
 *  - WebGPU Worker: @mlc-ai/web-llm (Qwen2.5-0.5B-Instruct-q4f16_1-MLC)
 *  - Universal WASM Worker: @huggingface/transformers (SmolLM2-135M-Instruct-ONNX q4)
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
  parseRequestedDurationMs,
} from "./hapticAI";

export const PRIMARY_MODEL_ID = "Qwen2.5-0.5B-Instruct-q4f16_1-MLC";
export const FALLBACK_MODEL_ID = "Qwen2.5-0.5B-Instruct-q4f32_1-MLC";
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

const CHAT_SYSTEM_PROMPT = `You are a concise, natural AI assistant running locally in the browser. Reply conversationally and directly to greetings or questions. Never use emojis.`;

function isSingleImpactPrompt(prompt: string): boolean {
  return /\b(single\s+(?:tap|click|tick|pulse|snap)|one\s+(?:tap|click|tick)|micro[\s-]?tick)\b/i.test(prompt);
}

const HAPTIC_CATEGORIES = [
  "Alert",
  "Confirmation",
  "Dramatic",
  "Impact",
  "Mechanical",
  "Natural",
  "Notification",
  "Rhythm",
  "Sensory",
  "UI",
];

function buildHapticJsonSchema(userPrompt: string, strictConstraints = true): string {
  const minItems = isSingleImpactPrompt(userPrompt) ? 1 : 5;
  const patternItems: Record<string, any> = strictConstraints
    ? { type: "integer", minimum: 14, maximum: 220 }
    : { type: "integer" };

  return JSON.stringify({
    type: "object",
    properties: {
      name: strictConstraints ? { type: "string", minLength: 3, maxLength: 36 } : { type: "string" },
      category: strictConstraints ? { type: "string", enum: HAPTIC_CATEGORIES } : { type: "string" },
      description: strictConstraints ? { type: "string", minLength: 18, maxLength: 140 } : { type: "string" },
      designRationale: strictConstraints ? { type: "string", minLength: 24, maxLength: 200 } : { type: "string" },
      pattern: strictConstraints
        ? { type: "array", items: patternItems, minItems, maxItems: 13 }
        : { type: "array", items: patternItems },
      totalDuration: strictConstraints ? { type: "integer", minimum: 14, maximum: 500 } : { type: "integer" },
    },
    required: ["name", "category", "description", "designRationale", "pattern", "totalDuration"],
    additionalProperties: false,
  });
}

const HAPTIC_JSON_SYSTEM_PROMPT = `ROLE: ADVANCED HAPTIC GENERATION ENGINE
You are a senior mobile sensory & haptic designer creating original Android Web Vibration API tactile effects. Respond strictly in English ASCII (never use emojis, foreign characters, markdown fences, or code). Never reuse numbers or phrases across different prompts.

DESIGN METHODOLOGY:
1. Match the true sensation & energy of the prompt:
   - Urgent/warning/alarm -> sharp, insistent bursts with tight urgent gaps (NEVER describe an alarm as gentle or soft).
   - Clicks/shutters/switches -> brief, crisp, high-precision pulses (avoid sluggish 100ms openings for tiny mechanical clicks).
   - Heartbeats/motors/rhythms -> distinct paired or accelerating/decelerating beats with evolving gaps.
2. Vary pulse lengths, silence pauses, short-long contrast, micro-pulses, and rhythmic acceleration/deceleration. Every pulse must have purpose.
3. Technical rules:
- "pattern" alternates strictly [vibrate, pause, vibrate, pause, ...] positive integers starting and ending on vibration (odd count, no trailing pause).
- Keep totalDuration equal to the exact sum of "pattern", staying at or under half a second total unless the user asks for seconds or minutes.
4. Output JSON keys only:
- "name": unique 2-4 word tactile title.
- "category": matching category from Alert, Confirmation, Dramatic, Impact, Mechanical, Natural, Notification, Rhythm, Sensory, or UI.
- "description": concise 1-sentence description of how the vibration feels in hand.
- "designRationale": direct explanation of the pulse count, pause gaps, and rhythm progression (describe the actual timing structure, not "To simulate...").
- "pattern": alternating integer ms array tailored specifically to this sound/feel.
- "totalDuration": exact integer sum of pattern.`;

function isModificationFollowUp(text: string): boolean {
  return /\b(faster|slower|heavier|stronger|gentler|softer|longer|shorter|more|less|adjust|tweak|change|modify|improve|fix|refine|that|this|it|previous|same|again|double|reverse)\b/i.test(
    text
  );
}

function shouldUseHapticJsonMode(conversation: { role: string; content: string }[]): boolean {
  const lastUser = [...conversation].reverse().find((m) => m.role === "user")?.content?.trim() || "";
  const lower = lastUser.toLowerCase();
  if (!lower) return false;

  // Keep pure greetings, capability questions, technical Q&A, and code requests in conversational mode
  const isCodeOnly = /(write code|show code|code snippet|react hook|flutter|swift|kotlin|typescript|javascript)/i.test(lower);
  if (isCodeOnly) return false;

  const isPureQuestion =
    (/^(what|why|how|who|when|where|can you|are you|is this|do you|could you)\b/i.test(lower) || lower.endsWith("?")) &&
    !/^(can you )?(create|make|generate|design|build|synthesize|turn|convert)\s+(a|an|me|some|the|this)\b/i.test(lower);
  if (isPureQuestion) return false;

  const isGreeting = /^(hi|hello|hey|good (morning|afternoon|evening)|howdy|sup|yo)\b/i.test(lower) && lower.split(/\s+/).length <= 4;
  if (isGreeting) return false;

  return true;
}

const READY_STATUS_PHRASES = [
  "AI ready",
  "AI getting ready",
  "Neural core online",
  "Engine primed",
  "Model awake",
  "Tactile mind live",
  "Ready to craft",
  "Synapses synced",
  "Standing by",
  "Locked and loaded",
  "Weights warmed",
  "Pulse engine live",
  "Neural path clear",
  "All systems go",
  "Brainwave ready",
  "Core calibrated",
  "Ready for input",
  "Tuning complete",
  "Online and sharp",
  "Circuit live",
  "Signal locked",
  "Ready to build",
  "Tactile brain up",
  "Warm and ready",
  "Active on device",
  "Spark initialized",
  "Ready to respond",
];

let lastReadyPhraseIndex = -1;

export function pickReadyStatusText(): string {
  let idx = Math.floor(Math.random() * READY_STATUS_PHRASES.length);
  if (idx === lastReadyPhraseIndex && READY_STATUS_PHRASES.length > 1) {
    idx = (idx + 1 + Math.floor(Math.random() * (READY_STATUS_PHRASES.length - 1))) % READY_STATUS_PHRASES.length;
  }
  lastReadyPhraseIndex = idx;
  return READY_STATUS_PHRASES[idx];
}

const progressListeners = new Set<(p: EngineProgress) => void>();
let lastProgress: EngineProgress = {
  status: "uninitialized",
  progress: 0,
  percentage: 0,
  text: "Idle",
};

function emitProgress(progress: EngineProgress) {
  lastProgress = progress;
  progressListeners.forEach((cb) => {
    try {
      cb(progress);
    } catch {}
  });
}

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

function getOrCreateWasmWorker(): Promise<Worker> {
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

    const handleError = (err: ErrorEvent) => {
      cleanup();
      activeWasmWorker = null;
      wasmWorkerReadyPromise = null;
      reject(new Error(err.message || "Local WASM neural worker failed to load."));
    };

    const handleMsg = (event: MessageEvent) => {
      const data = event.data;
      if (!data) return;

      if (data.type === "progress" && typeof data.progress === "number") {
        const pct = Math.round(data.progress);
        emitProgress({
          status: "downloading",
          progress: data.progress / 100,
          percentage: pct,
          text: `Preparing local neural model (${pct}%)`,
        });
      } else if (data.type === "ready" && data.requestId === initId) {
        cleanup();
        emitProgress({
          status: "ready",
          progress: 1,
          percentage: 100,
          text: pickReadyStatusText(),
        });
        resolve(worker);
      } else if (data.type === "error" && data.requestId === initId) {
        cleanup();
        activeWasmWorker = null;
        wasmWorkerReadyPromise = null;
        reject(new Error(data.error || "Failed to initialize local neural worker."));
      }
    };

    const cleanup = () => {
      worker.removeEventListener("message", handleMsg);
      worker.removeEventListener("error", handleError);
    };

    worker.addEventListener("message", handleMsg);
    worker.addEventListener("error", handleError);
    worker.postMessage({ type: "init", requestId: initId });
  });

  return wasmWorkerReadyPromise;
}

/**
 * Initializes the local neural AI engine inside a background Web Worker.
 * Runs WebGPU Qwen2.5-0.5B when supported, otherwise WASM SmolLM2-135M-Instruct-ONNX.
 */
export async function initializeLocalEngine(
  onProgress?: (progress: EngineProgress) => void
): Promise<any> {
  if (onProgress) {
    progressListeners.add(onProgress);
    if (lastProgress.status !== "uninitialized") {
      onProgress(lastProgress);
    }
  }

  try {
    if (activeWebGPUEngine) {
      emitProgress({ status: "ready", progress: 1, percentage: 100, text: pickReadyStatusText() });
      return activeWebGPUEngine;
    }

    emitProgress({
      status: "checking_webgpu",
      progress: 0.05,
      percentage: 5,
      text: "Starting local AI...",
    });

    const compat = await checkWebGPUSupport();

    if (compat.isSupported) {
      if (!webgpuInitPromise) {
        webgpuInitPromise = (async () => {
          try {
            const { CreateWebWorkerMLCEngine, CreateMLCEngine } = await import("@mlc-ai/web-llm");

            const progressCb = (report: any) => {
              const rawText = report.text || "Loading model...";
              const pct = Math.round((report.progress || 0) * 100);
              let status: EngineStatus = "downloading";
              let friendlyText = `Loading model (${pct}%)`;
              if (rawText.includes("Loading model") || rawText.includes("params") || rawText.includes("VRAM")) {
                status = "loading_vram";
                friendlyText = `Warming up (${pct}%)`;
              } else if (rawText.includes("Finish")) {
                status = "ready";
                friendlyText = pickReadyStatusText();
              }

              emitProgress({
                status,
                progress: report.progress || 0,
                percentage: pct,
                text: friendlyText,
              });
            };

            if (typeof Worker !== "undefined") {
              const worker = new Worker(new URL("./aiWorker.ts", import.meta.url), { type: "module" });

              const workerErrorPromise = new Promise<never>((_resolve, reject) => {
                worker.addEventListener(
                  "error",
                  (ev) => {
                    reject(new Error(ev.message || "WebGPU worker crashed on load."));
                  },
                  { once: true }
                );
              });

              activeWebGPUEngine = await Promise.race([
                CreateWebWorkerMLCEngine(worker, compat.selectedModel, {
                  initProgressCallback: progressCb,
                }),
                workerErrorPromise,
              ]);
            } else {
              activeWebGPUEngine = await CreateMLCEngine(compat.selectedModel, {
                initProgressCallback: progressCb,
              });
            }

            emitProgress({
              status: "ready",
              progress: 1,
              percentage: 100,
              text: pickReadyStatusText(),
            });

            return activeWebGPUEngine;
          } catch (err) {
            webgpuInitPromise = null;
            console.warn("WebGPU worker failed, switching to local WASM neural worker:", err);
            return getOrCreateWasmWorker();
          }
        })();
      }

      return await webgpuInitPromise;
    }

    return await getOrCreateWasmWorker();
  } finally {
    if (onProgress) {
      progressListeners.delete(onProgress);
    }
  }
}

/**
 * Streams chat responses directly from the background Web Worker neural transformer.
 */
export async function streamLocalChat(
  conversation: { role: string; content: string }[],
  options?: {
    onChunk?: (delta: string, fullText: string) => void;
    onProgress?: (progress: EngineProgress) => void;
    signal?: AbortSignal;
  }
): Promise<string> {
  if (options?.signal?.aborted) {
    throw new DOMException("Inference aborted by user", "AbortError");
  }

  const engine = await initializeLocalEngine(options?.onProgress);
  const useJsonMode = shouldUseHapticJsonMode(conversation);
  const systemPrompt = useJsonMode ? HAPTIC_JSON_SYSTEM_PROMPT : CHAT_SYSTEM_PROMPT;
  const lastUserContent = conversation[conversation.length - 1]?.content || "";
  // Treat independent haptic design prompts as fresh sensory-design challenges (avoid parroting prior JSON names/lengths)
  const effectiveHistory =
    useJsonMode && !isModificationFollowUp(lastUserContent)
      ? conversation.slice(-1)
      : conversation.slice(-6);
  const messages = [
    { role: "system", content: systemPrompt },
    ...effectiveHistory,
  ];

  // Path 1: WebLLM WebGPU Worker (Qwen2.5-0.5B-Instruct)
  if (engine && typeof engine === "object" && engine.chat?.completions) {
    try {
      const requestParams: any = {
        messages,
        stream: true,
        temperature: useJsonMode ? 0.72 : 0.8,
        top_p: 0.9,
        max_tokens: useJsonMode ? 650 : 380,
        frequency_penalty: useJsonMode ? 0.25 : 0.2,
      };

      if (useJsonMode) {
        requestParams.response_format = {
          type: "json_object",
          schema: buildHapticJsonSchema(lastUserContent, true),
        };
      }

      let chunks: AsyncIterable<any>;
      try {
        chunks = await engine.chat.completions.create(requestParams);
      } catch (err) {
        if (useJsonMode) {
          console.warn("Strict JSON schema rejected by grammar compiler, falling back to base JSON schema:", err);
          try {
            requestParams.response_format = {
              type: "json_object",
              schema: buildHapticJsonSchema(lastUserContent, false),
            };
            chunks = await engine.chat.completions.create(requestParams);
          } catch (err2) {
            console.warn("Base JSON schema failed, retrying unconstrained:", err2);
            delete requestParams.response_format;
            chunks = await engine.chat.completions.create(requestParams);
          }
        } else {
          throw err;
        }
      }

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
    } catch (err: any) {
      if (err?.name === "AbortError") throw err;
      console.warn("WebGPU inference error, recovering via local WASM neural worker:", err);
      activeWebGPUEngine = null;
      webgpuInitPromise = null;
      // Fall through to Path 2 (WASM Worker) automatically
    }
  }

  const wasmWorker =
    typeof (engine as any)?.postMessage === "function"
      ? (engine as Worker)
      : await getOrCreateWasmWorker();

  // Path 2: Universal WASM Worker (SmolLM2-135M-Instruct-ONNX)
  if (wasmWorker && typeof wasmWorker.postMessage === "function") {
    const worker = wasmWorker;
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

      const onError = (ev: ErrorEvent) => {
        cleanup();
        reject(new Error(ev.message || "Local neural worker crashed during generation."));
      };

      const cleanup = () => {
        worker.removeEventListener("message", onMessage);
        worker.removeEventListener("error", onError);
        options?.signal?.removeEventListener("abort", onAbort);
      };

      options?.signal?.addEventListener("abort", onAbort, { once: true });
      worker.addEventListener("message", onMessage);
      worker.addEventListener("error", onError);
      worker.postMessage({ type: "generate", requestId, messages, maxTokens: useJsonMode ? 520 : 320 });
    });
  }

  throw new Error("Local neural AI engine could not be initialized on this device.");
}
