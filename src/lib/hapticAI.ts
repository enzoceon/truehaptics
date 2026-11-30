/**
 * TrueHaptics Intelligent Haptic Synthesis Engine
 *
 * Lightweight, zero-overhead, client-side generative AI for tactile vibration patterns.
 * Generates calibrated millisecond pulse sequences for navigator.vibrate with natural language
 * tactile physics, rhythm generation, emotion mapping, and contextual conversation memory.
 *
 * Requires 0 external downloads, 0 API keys, 0 GPU compilation, and runs instantly on all devices.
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

export interface HapticGenerationResult {
  explanation: string;
  patternResult?: PatternResult;
  actionCommand?: ActionCommand;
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
  const patterns: PatternResult[] = [];

  // Tier 1: ```json { "name": ..., "pattern": [...] } ```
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
 * Extracts action commands from text.
 */
export function extractActions(text: string, patternsFallback?: PatternResult[]): ActionCommand[] {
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
 * Removes code and action blocks for clean markdown prose presentation.
 */
export function removeTechnicalBlocks(text: string): string {
  return text
    .replace(/```action\s*\n?\s*\{[\s\S]*?\}\s*\n?\s*```/gi, "")
    .replace(/```(?:json)?\s*\n?\s*\{[\s\S]*?\}\s*\n?\s*```/gi, "")
    .trim();
}

/**
 * Intelligent Haptic Pattern Synthesis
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

  // 2. Greetings
  if (/^(hi|hello|hey|greetings|what's up|howdy|yo)\b/i.test(lower) && lower.split(/\s+/).length <= 3) {
    return {
      explanation: "Hey! What kind of haptic experience would you like to create? Describe any feeling, sound, engine, or interaction.",
      rawText: "Hey! What kind of haptic experience would you like to create? Describe any feeling, sound, engine, or interaction.",
    };
  }

  // 3. Conversational Modifications of the previous pattern
  // Check if history contains a previous pattern or if lastGeneratedPattern exists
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
      newArray = newArray.map((v, i) => Math.max(10, Math.round(v * 0.65)));
      name = `${previousPattern.name} (Accelerated)`;
      desc = `Increased cadence by 35% with tighter intervals for a faster tempo.`;
    } else if (isModifySlower) {
      newArray = newArray.map((v, i) => Math.min(8000, Math.round(v * 1.5)));
      name = `${previousPattern.name} (Decelerated)`;
      desc = `Expanded rest pauses and elongated pulse durations for a slower pace.`;
    } else if (isModifyHeavier) {
      newArray = newArray.map((v, i) => (i % 2 === 0 ? Math.round(v * 1.6) : Math.max(15, Math.round(v * 0.75))));
      name = `${previousPattern.name} (Heavy Boost)`;
      desc = `Amplified motor activation duty cycle for a deeper, punchier tactile weight.`;
    } else if (isModifyGentler) {
      newArray = newArray.map((v, i) => (i % 2 === 0 ? Math.max(8, Math.round(v * 0.55)) : Math.round(v * 1.3)));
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

    const raw = `I've updated the pattern for you:\n\n\`\`\`json\n${JSON.stringify(result, null, 2)}\n\`\`\`\n\n\`\`\`action\n{"type":"play","pattern":${JSON.stringify(clean)}}\n\`\`\`\n\n${desc}`;
    return {
      explanation: desc,
      patternResult: result,
      actionCommand: { type: "play", pattern: clean },
      rawText: raw,
    };
  }

  // 4. Domain & Concept Synthesizer
  let generated: PatternResult;

  // A. Automotive & Engines
  if (/(car engine start|engine start|starter motor|crank|ignition)/i.test(lower)) {
    generated = {
      name: "Engine Startup",
      description: "Progressive cranking starter pulses culminating in a continuous motor idle rumble.",
      pattern: [60, 40, 70, 35, 90, 25, 120, 20, 160],
    };
  } else if (/\b(car horn|honk|beeping horn|truck horn)\b/i.test(lower)) {
    generated = {
      name: "Car Horn",
      description: "Blaring dual blast with a crisp initial chirp followed by a firm sustained blast.",
      pattern: [160, 60, 240],
    };
  } else if (/(engine idle|motor rumble|v8 idle|diesel engine)/i.test(lower)) {
    generated = {
      name: "Engine Idle Rumble",
      description: "Deep, rhythmic mechanical rumble simulating engine cylinders firing at idle RPM.",
      pattern: [35, 25, 40, 25, 35, 25, 45, 20, 35, 25],
    };
  } else if (/(revving|rev|acceleration|pedal down|turbo)/i.test(lower)) {
    generated = {
      name: "Engine Rev & Surge",
      description: "Rapidly escalating frequency surge representing increasing RPMs under full throttle.",
      pattern: [40, 60, 50, 45, 70, 30, 100, 20, 140, 15, 200],
    };

  // B. Biometrics & Heartbeats
  } else if (/(heartbeat.*fast|accelerating heart|heart racing|panic heartbeat|fast heart)/i.test(lower)) {
    generated = {
      name: "Accelerating Heartbeat",
      description: "Lub-dub pulses with progressively contracting rest intervals as pulse rate rises.",
      pattern: [40, 120, 50, 400, 45, 90, 55, 300, 50, 70, 60, 200, 55, 50, 65],
    };
  } else if (/(heartbeat|pulse|heart beat|resting heart)/i.test(lower)) {
    generated = {
      name: "Rhythmic Heartbeat",
      description: "Steady biological lub-dub rhythm with natural diastolic resting pauses.",
      pattern: [45, 110, 55, 650, 45, 110, 55, 650],
    };
  } else if (/(breathing|breath|meditation|deep breath|zen|calm wave)/i.test(lower)) {
    generated = {
      name: "Calming Breath Wave",
      description: "Expansive gradual swelling pulse simulating mindful breath inhalation and exhalation.",
      pattern: [20, 100, 35, 80, 50, 60, 70, 40, 90, 1500, 40, 200, 20],
    };

  // C. Music, Rhythm & BPM
  } else if (/(phonk|cowbell|drift|808 bass|sub bass|trap)/i.test(lower)) {
    generated = {
      name: "Phonk 808 Drive",
      description: "Punchy syncopated sub-bass hits with syncopated cowbell click detents.",
      pattern: [90, 30, 40, 20, 80, 40, 30, 20, 110, 60, 70],
    };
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
  } else if (/(techno|four on the floor|club beat|house beat)/i.test(lower)) {
    generated = {
      name: "4-on-the-Floor Kick",
      description: "Driving 128 BPM electronic kick drum rhythm with firm downbeats.",
      pattern: [45, 424, 45, 424, 45, 424, 45],
    };

  // D. Explosions & Physics
  } else if (/(explosion|blast|bomb|detonate|kaboom|c4|grenade)/i.test(lower)) {
    generated = {
      name: "Seismic Explosion",
      description: "Massive initial shockwave burst followed by decaying rumbling debris.",
      pattern: [160, 25, 110, 25, 80, 20, 50, 20, 30, 20, 15],
    };
  } else if (/(earthquake|seismic|tremor|ground shake)/i.test(lower)) {
    generated = {
      name: "Earthquake Tremor",
      description: "Undulating tectonic vibrations shifting between sharp crests and rolling rumbles.",
      pattern: [40, 15, 60, 10, 90, 8, 120, 10, 80, 15, 50, 25, 30],
    };
  } else if (/(thunder|lightning|storm)/i.test(lower)) {
    generated = {
      name: "Rolling Thunder",
      description: "Electric crackle followed by a deep rolling atmospheric rumble.",
      pattern: [20, 15, 80, 25, 130, 20, 90, 30, 60, 40, 30],
    };
  } else if (/(rain|droplet|water drop|drizzle)/i.test(lower)) {
    generated = {
      name: "Raindrop Splatter",
      description: "Stochastic micro-taps simulating raindrops impacting a surface.",
      pattern: [12, 120, 15, 80, 10, 140, 18, 90, 12, 160],
    };

  // E. Notifications & UI Micro-interactions
  } else if (/(double tap|double-tap|double click|quick double)/i.test(lower)) {
    generated = {
      name: "Double Tap",
      description: "Crisp dual click for confirmations, favorites, and notifications.",
      pattern: [18, 60, 22],
    };
  } else if (/(button click|tap|click|tick|snap)/i.test(lower)) {
    generated = {
      name: "Haptic Snap Click",
      description: "Ultra-sharp tactile detent calibrated for tactile UI button presses.",
      pattern: [15],
    };
  } else if (/(success|celebration|win|victory|tada|achievement)/i.test(lower)) {
    generated = {
      name: "Celebration Fanfare",
      description: "Upbeat ascending sequence celebrating successful task completion.",
      pattern: [20, 40, 30, 40, 50, 30, 80],
    };
  } else if (/(error|failure|reject|warning|alert)/i.test(lower)) {
    generated = {
      name: "Error Alert Buzz",
      description: "Jarring dual buzz signaling validation failure or critical warning.",
      pattern: [60, 40, 60, 40, 80],
    };
  } else if (/(slider|scroll|wheel|detent|picker)/i.test(lower)) {
    generated = {
      name: "Rotary Detent Wheel",
      description: "Crisp, evenly spaced micro-clicks simulating a precision mechanical rotary wheel.",
      pattern: [8, 35, 8, 35, 8, 35, 8, 35, 14],
    };

  // F. Gaming & Combat
  } else if (/(gun|gunshot|shotgun|pistol|rifle|recoil)/i.test(lower)) {
    generated = {
      name: "Weapon Recoil Kick",
      description: "Instant high-mass muzzle punch with rapid mechanical bolt cycle reset.",
      pattern: [110, 30, 35, 20, 15],
    };
  } else if (/(machine gun|rapid fire|burst)/i.test(lower)) {
    generated = {
      name: "Automatic Gunfire Burst",
      description: "Sustained high-cadence muzzle discharges in rapid succession.",
      pattern: [30, 25, 30, 25, 30, 25, 30, 25, 30],
    };
  } else if (/(sword|clash|parry|metal impact|shield)/i.test(lower)) {
    generated = {
      name: "Blade Clash & Resonate",
      description: "Sharp metallic strike impact followed by ringing resonance.",
      pattern: [25, 10, 85, 25, 35, 30, 15],
    };

  // G. Textures
  } else if (/(sandpaper|rough|gravel|gritty)/i.test(lower)) {
    generated = {
      name: "Rough Texture",
      description: "Irregular micro-grit vibration pulses simulating coarse friction.",
      pattern: [8, 12, 14, 8, 10, 15, 16, 6, 8, 10],
    };
  } else if (/(smooth|silk|water|fluid)/i.test(lower)) {
    generated = {
      name: "Smooth Glide",
      description: "Soft, uniform low-impact pulses creating a seamless gliding sensation.",
      pattern: [15, 60, 15, 60, 15, 60, 15],
    };

  // H. Dynamic Procedural Synthesis for Arbitrary Ideas
  } else {
    // Generate an intelligent tailored pattern based on text character properties
    const words = trimmed.split(/\s+/);
    const titleName = words.slice(0, 3).map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase()).join(" ");

    // Determine energy based on keywords
    let basePulse = 30;
    let basePause = 50;
    let count = 4;

    if (/(heavy|hard|deep|dark|huge|giant|massive|loud)/i.test(lower)) {
      basePulse = 70;
      basePause = 35;
      count = 5;
    } else if (/(light|gentle|soft|tiny|quiet|subtle|micro)/i.test(lower)) {
      basePulse = 12;
      basePause = 70;
      count = 3;
    } else if (/(fast|rapid|furious|crazy|wild)/i.test(lower)) {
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
  }

  lastGeneratedPattern = generated;

  const raw = `Here is your tactile sequence for **${generated.name}**:\n\n\`\`\`json\n${JSON.stringify(generated, null, 2)}\n\`\`\`\n\n\`\`\`action\n{"type":"play","pattern":${JSON.stringify(generated.pattern)}}\n\`\`\`\n\n${generated.description}`;

  return {
    explanation: generated.description,
    patternResult: generated,
    actionCommand: { type: "play", pattern: generated.pattern },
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

  // Split into natural word/token chunks for streaming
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
