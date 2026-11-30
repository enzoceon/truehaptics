import {
  CreateMLCEngine,
  hasModelInCache,
  type MLCEngine,
  type InitProgressReport,
  type ChatCompletionMessageParam,
} from "@mlc-ai/web-llm";

export const PRIMARY_MODEL_ID = "Qwen3-0.6B-q4f16_1-MLC";
export const FALLBACK_MODEL_ID = "Qwen3-0.6B-q4f32_1-MLC";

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
  progress: number; // 0 to 1
  percentage: number; // 0 to 100
  text: string;
  timeElapsed?: number;
  error?: string;
}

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

// Singleton MLC Engine instance
let _activeEngine: MLCEngine | null = null;
let _activeModelId: string | null = null;
let _isInitializing = false;

/**
 * Checks whether WebGPU is supported on this browser and hardware.
 */
export async function checkWebGPUSupport(): Promise<WebGPUCompatibility> {
  if (typeof navigator === "undefined" || !navigator.gpu) {
    return {
      isSupported: false,
      hasF16: false,
      selectedModel: FALLBACK_MODEL_ID,
      reason:
        "WebGPU is not supported by your current browser. Please use Chrome 113+, Edge 113+, or a modern WebGPU-enabled mobile/desktop browser.",
    };
  }

  try {
    const adapter = await navigator.gpu.requestAdapter({ powerPreference: "high-performance" });
    if (!adapter) {
      return {
        isSupported: false,
        hasF16: false,
        selectedModel: FALLBACK_MODEL_ID,
        reason:
          "No compatible WebGPU device found. Make sure hardware acceleration is enabled in your browser settings.",
      };
    }

    const hasF16 = adapter.features ? adapter.features.has("shader-f16") : false;
    const selectedModel = hasF16 ? PRIMARY_MODEL_ID : FALLBACK_MODEL_ID;

    let gpuName: string | undefined;
    try {
      if (typeof (adapter as any).requestAdapterInfo === "function") {
        const info = await (adapter as any).requestAdapterInfo();
        gpuName = info?.description || info?.vendor || info?.architecture;
      }
    } catch {}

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
      selectedModel: FALLBACK_MODEL_ID,
      reason: err?.message || "Failed to initialize WebGPU adapter.",
    };
  }
}

/**
 * Checks if the selected model is already cached locally in browser storage.
 */
export async function isLocalModelCached(modelId?: string): Promise<boolean> {
  try {
    const targetModel = modelId || PRIMARY_MODEL_ID;
    return await hasModelInCache(targetModel);
  } catch {
    return false;
  }
}

/**
 * Returns the currently active MLCEngine instance if ready.
 */
export function getActiveEngine(): MLCEngine | null {
  return _activeEngine;
}

/**
 * Initializes or re-uses the in-browser WebLLM engine with Qwen3-0.6B.
 */
export async function initializeLocalEngine(
  onProgress?: (progress: EngineProgress) => void,
  forceReload = false
): Promise<MLCEngine> {
  if (_activeEngine && !forceReload) {
    onProgress?.({
      status: "ready",
      progress: 1,
      percentage: 100,
      text: "Local AI engine is ready.",
    });
    return _activeEngine;
  }

  if (_isInitializing) {
    // Wait for in-flight initialization
    while (_isInitializing) {
      await new Promise((resolve) => setTimeout(resolve, 150));
    }
    if (_activeEngine) return _activeEngine;
  }

  _isInitializing = true;

  onProgress?.({
    status: "checking_webgpu",
    progress: 0.05,
    percentage: 5,
    text: "Verifying WebGPU hardware acceleration...",
  });

  const gpuCheck = await checkWebGPUSupport();
  if (!gpuCheck.isSupported) {
    _isInitializing = false;
    const errorMsg = gpuCheck.reason || "WebGPU is not supported.";
    onProgress?.({
      status: "error",
      progress: 0,
      percentage: 0,
      text: errorMsg,
      error: errorMsg,
    });
    throw new Error(errorMsg);
  }

  const modelId = gpuCheck.selectedModel;

  const initProgressCallback = (report: InitProgressReport) => {
    let stage: EngineStatus = "downloading";
    let text = report.text || "Loading model...";

    if (report.progress >= 0.95 || text.toLowerCase().includes("finish") || text.toLowerCase().includes("ready")) {
      stage = "ready";
      text = "Local AI ready (WebGPU)";
    } else if (text.toLowerCase().includes("loading") || text.toLowerCase().includes("vram") || text.toLowerCase().includes("compile")) {
      stage = "loading_vram";
    }

    const percentage = Math.min(100, Math.round(report.progress * 100));

    onProgress?.({
      status: stage,
      progress: report.progress,
      percentage,
      text,
      timeElapsed: report.timeElapsed,
    });
  };

  try {
    const engine = await CreateMLCEngine(modelId, {
      initProgressCallback,
      logLevel: "WARN",
    });

    _activeEngine = engine;
    _activeModelId = modelId;
    _isInitializing = false;

    onProgress?.({
      status: "ready",
      progress: 1,
      percentage: 100,
      text: "Local AI ready (WebGPU · Qwen3-0.6B)",
    });

    return engine;
  } catch (err: any) {
    _isInitializing = false;
    _activeEngine = null;
    const msg = err?.message || "Failed to initialize local model.";
    onProgress?.({
      status: "error",
      progress: 0,
      percentage: 0,
      text: msg,
      error: msg,
    });
    throw err;
  }
}

/**
 * System prompt tailored for Qwen3-0.6B to produce accurate haptic patterns and action blocks.
 */
export const HAPTIC_SYSTEM_PROMPT = `You are TrueHaptics AI, a specialized local haptic pattern designer running directly in the browser via WebGPU.
You translate natural language feelings and tactile concepts into physical vibration sequences for the Web Vibration API (navigator.vibrate).

DATA FORMAT SPECIFICATION:
1. Pattern array: [vibration_ms, pause_ms, vibration_ms, pause_ms, ...]
   - All numbers are positive integers in milliseconds (1ms to 10000ms).
   - Even index = motor ON. Odd index = motor OFF (pause).
2. JSON Block:
\`\`\`json
{
  "name": "Short Name",
  "description": "Tactile description",
  "pattern": [20, 30, 20]
}
\`\`\`
3. Action Block to trigger playback in the app:
\`\`\`action
{"type":"play","pattern":[20,30,20]}
\`\`\`
Other valid action types:
- {"type":"stop"}
- {"type":"repeat","pattern":[...]}
- {"type":"editor","pattern":[...]}
- {"type":"playground","name":"...","pattern":[...],"description":"..."}

RULES:
- When the user asks for a vibration, ALWAYS include BOTH a \`\`\`json block and an \`\`\`action block with type "play".
- Explain the physical feel in 1 to 2 concise sentences.
- When the user asks to modify an existing pattern (e.g., "faster", "slower", "longer", "heavier"), adapt the previous pattern and output the updated pattern.
- If asked to stop, reply with 1 short sentence and \`\`\`action {"type":"stop"} \`\`\`.
- Greetings ("hi", "hello"): respond politely in 1 short sentence without code.

EXAMPLES:
- Car engine starting:
\`\`\`json
{
  "name": "Engine Startup",
  "description": "Cranking starter pulses culminating in a continuous motor idle rumble",
  "pattern": [60, 40, 70, 35, 90, 25, 120, 20, 160]
}
\`\`\`
\`\`\`action
{"type":"play","pattern":[60, 40, 70, 35, 90, 25, 120, 20, 160]}
\`\`\`

- Heartbeat getting faster:
\`\`\`json
{
  "name": "Accelerating Heartbeat",
  "description": "Lub-dub pulses with contracting rest intervals as pulse rate rises",
  "pattern": [40, 120, 50, 400, 45, 90, 55, 300, 50, 70, 60, 200, 55, 50, 65]
}
\`\`\`
\`\`\`action
{"type":"play","pattern":[40, 120, 50, 400, 45, 90, 55, 300, 50, 70, 60, 200, 55, 50, 65]}
\`\`\`

- Car horn:
\`\`\`json
{
  "name": "Car Horn",
  "description": "Blaring honk with a brief burst followed by a firm sustained blast",
  "pattern": [160, 60, 240]
}
\`\`\`
\`\`\`action
{"type":"play","pattern":[160, 60, 240]}
\`\`\`

- Powerful explosion:
\`\`\`json
{
  "name": "Seismic Blast",
  "description": "Massive initial impact shockwave with decaying rumbling debris",
  "pattern": [150, 30, 90, 25, 60, 20, 40, 20, 20, 20, 10]
}
\`\`\`
\`\`\`action
{"type":"play","pattern":[150, 30, 90, 25, 60, 20, 40, 20, 20, 20, 10]}
\`\`\`

- Double tap notification:
\`\`\`json
{
  "name": "Double Tap",
  "description": "Crisp dual click for confirmations and notifications",
  "pattern": [18, 60, 22]
}
\`\`\`
\`\`\`action
{"type":"play","pattern":[18, 60, 22]}
\`\`\`
`;

/**
 * Streams chat completion using the locally loaded WebLLM model.
 */
export async function streamLocalChat(
  conversation: { role: string; content: string }[],
  options?: {
    onChunk?: (delta: string, fullText: string) => void;
    signal?: AbortSignal;
    onProgress?: (progress: EngineProgress) => void;
  }
): Promise<string> {
  const engine = await initializeLocalEngine(options?.onProgress);

  const messages: ChatCompletionMessageParam[] = [
    { role: "system", content: HAPTIC_SYSTEM_PROMPT },
    ...conversation.map((m) => ({
      role: m.role === "assistant" ? ("assistant" as const) : ("user" as const),
      content: m.content,
    })),
  ];

  const completion = await engine.chat.completions.create({
    messages,
    stream: true,
    temperature: 0.6,
    max_tokens: 600,
  });

  let fullText = "";

  for await (const chunk of completion) {
    if (options?.signal?.aborted) {
      throw new DOMException("Inference aborted by user", "AbortError");
    }

    const delta = chunk.choices[0]?.delta?.content || "";
    if (delta) {
      fullText += delta;
      options?.onChunk?.(delta, fullText);
    }
  }

  return fullText;
}

/**
 * Extracts structured haptic patterns from model output with multi-tier parsing.
 */
export function extractPatterns(text: string): PatternResult[] {
  const patterns: PatternResult[] = [];

  // Tier 1: Standard ```json { "name": ..., "pattern": [...] } ``` blocks
  const jsonBlockRegex = /```(?:json)?\s*\n?\s*(\{[\s\S]*?\})\s*\n?\s*```/g;
  let match: RegExpExecArray | null;
  while ((match = jsonBlockRegex.exec(text)) !== null) {
    try {
      const parsed = JSON.parse(match[1]);
      if (parsed.pattern && Array.isArray(parsed.pattern)) {
        const cleanPattern = parsed.pattern
          .map((n: any) => Math.max(1, Math.min(10000, Math.round(Number(n)))))
          .filter((n: number) => !isNaN(n));

        if (cleanPattern.length > 0) {
          patterns.push({
            name: parsed.name || "AI Pattern",
            description: parsed.description || "Generated vibration sequence",
            pattern: cleanPattern,
          });
        }
      }
    } catch {}
  }

  if (patterns.length > 0) return patterns;

  // Tier 2: Raw JSON object in text without backticks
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
  const arrayRegex = /\[\s*(\d{1,5}(?:\s*,\s*\d{1,5}){1,30})\s*\]/g;
  while ((match = arrayRegex.exec(text)) !== null) {
    const numbers = match[1]
      .split(",")
      .map((s) => parseInt(s.trim(), 10))
      .filter((n) => !isNaN(n) && n > 0 && n <= 10000);

    if (numbers.length >= 2) {
      patterns.push({
        name: "Custom Haptic",
        description: "AI synthesized tactile sequence",
        pattern: numbers,
      });
      break;
    }
  }

  return patterns;
}

/**
 * Extracts action commands from text.
 */
export function extractActions(text: string, patternsFallback?: PatternResult[]): ActionCommand[] {
  const actions: ActionCommand[] = [];

  // Match ```action { ... } ``` blocks
  const actionRegex = /```action\s*\n?\s*(\{[\s\S]*?\})\s*\n?\s*```/g;
  let match: RegExpExecArray | null;
  while ((match = actionRegex.exec(text)) !== null) {
    try {
      const parsed = JSON.parse(match[1]);
      if (parsed.type) {
        actions.push({
          type: parsed.type,
          pattern: parsed.pattern
            ?.map((n: any) => Math.max(1, Math.min(10000, Math.round(Number(n)))))
            .filter((n: number) => !isNaN(n)),
          name: parsed.name,
          description: parsed.description,
        });
      }
    } catch {}
  }

  // If a pattern was generated but no play action was emitted, auto-add a play action so it feels responsive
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
 * Removes code and action blocks from assistant messages for clean Markdown rendering.
 */
export function removeTechnicalBlocks(text: string): string {
  return text
    .replace(/```action\s*\n?\s*\{[\s\S]*?\}\s*\n?\s*```/gi, "")
    .replace(/```(?:json)?\s*\n?\s*\{[\s\S]*?\}\s*\n?\s*```/gi, "")
    .trim();
}
