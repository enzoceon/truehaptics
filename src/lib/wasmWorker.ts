import {
  pipeline,
  env,
  TextStreamer,
  InterruptableStoppingCriteria,
  StoppingCriteriaList,
} from "@huggingface/transformers";

const WASM_MODEL_ID = "onnx-community/SmolLM2-360M-Instruct-ONNX";

let generatorPromise: Promise<any> | null = null;
const activeStoppers = new Map<string, InterruptableStoppingCriteria>();

async function getGenerator(requestId?: string) {
  if (!generatorPromise) {
    env.allowLocalModels = false;
    env.useBrowserCache = true;
    // Run single-threaded SIMD WASM inside this Worker so COOP/COEP headers are never required
    if (env.backends?.onnx?.wasm) {
      env.backends.onnx.wasm.numThreads = 1;
      env.backends.onnx.wasm.proxy = false;
    }

    generatorPromise = pipeline("text-generation", WASM_MODEL_ID, {
      dtype: "q4",
      device: "wasm",
      progress_callback: (report: any) => {
        if (report?.status === "progress" && typeof report.progress === "number") {
          self.postMessage({
            type: "progress",
            requestId,
            progress: report.progress,
          });
        }
      },
    }).catch((err) => {
      generatorPromise = null;
      throw err;
    });
  }
  return generatorPromise;
}

self.onmessage = async (event: MessageEvent) => {
  const { type, requestId, messages, maxTokens } = event.data || {};

  if (type === "init") {
    try {
      await getGenerator(requestId);
      self.postMessage({ type: "ready", requestId });
    } catch (err: any) {
      self.postMessage({
        type: "error",
        requestId,
        error: err?.message || "Failed to initialize local neural model",
      });
    }
    return;
  }

  if (type === "abort") {
    const stopper = activeStoppers.get(requestId);
    if (stopper) {
      stopper.interrupt();
      activeStoppers.delete(requestId);
    }
    return;
  }

  if (type === "generate") {
    try {
      const generator = await getGenerator(requestId);
      const stoppingCriteria = new InterruptableStoppingCriteria();
      const criteriaList = new StoppingCriteriaList();
      criteriaList.push(stoppingCriteria);
      activeStoppers.set(requestId, stoppingCriteria);

      let accumulated = "";
      const streamer = new TextStreamer(generator.tokenizer, {
        skip_prompt: true,
        skip_special_tokens: true,
        callback_function: (delta: string) => {
          accumulated += delta;
          self.postMessage({ type: "chunk", requestId, delta });
        },
      });

      await generator(messages, {
        max_new_tokens: maxTokens || 420,
        do_sample: true,
        temperature: 0.72,
        top_p: 0.9,
        repetition_penalty: 1.15,
        streamer,
        stopping_criteria: criteriaList,
      });

      activeStoppers.delete(requestId);
      self.postMessage({ type: "done", requestId, text: accumulated.trim() });
    } catch (err: any) {
      activeStoppers.delete(requestId);
      self.postMessage({
        type: "error",
        requestId,
        error: err?.message || "Inference failed",
      });
    }
  }
};
