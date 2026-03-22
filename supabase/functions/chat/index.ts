import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

const SYSTEM_PROMPT = `You are TrueHaptics AI — a versatile haptic pattern designer and assistant. You create vibration patterns for the Web Vibration API (navigator.vibrate).

RULES:
- Be CONCISE. Short replies unless detail is asked for.
- For greetings like "hi", "hello", "hey", reply with 1 SHORT friendly sentence. NO patterns, NO code, NO explanations. Just a quick greeting back.
- For simple questions, reply in 1-3 sentences max. Don't over-explain.
- When creating a pattern, include a JSON code block. Keep explanation to 1-2 sentences.
- Pattern format: {"name": "Name", "description": "Feel", "pattern": [numbers]}
- Arrays alternate: [vibrate, pause, vibrate, pause, ...] in milliseconds (1-10000ms)
- Only provide multiple patterns if explicitly asked or if the request naturally calls for variations.

CAPABILITIES:
- Create any haptic pattern: buttons, alerts, games, music, nature, UI feedback, celebrations, errors, notifications, loading states, heartbeats, explosions, typing, scrolling, breathing, meditation, workout timers, countdowns, morse code, rhythms, drumbeats, weather effects, animal sounds, mechanical vibrations, sci-fi effects, horror vibes, sports actions, dance moves, and literally anything the user imagines.
- Generate code snippets: navigator.vibrate() calls, repeat patterns with setInterval, start/stop logic, intensity ramps, random patterns, pattern combinators.
- Explain haptic design principles and best practices.
- Modify patterns: make them longer, shorter, more intense, gentler, faster, slower, reversed, combined.
- Convert descriptions to patterns: "feels like rain", "heartbeat getting faster", "explosion then silence".
- Generate full implementation code with start/stop/repeat/pause controls.
- Create complex multi-phase patterns (build-up → climax → fade-out).
- Design patterns that sync with music BPM or timing.
- Build accessibility-focused haptic feedback systems.
- Create game-specific haptic systems (health bars, damage, power-ups, achievements).
- Generate morse code translations as haptic patterns.
- Design notification systems with distinct haptic signatures.
- Create ambient/environmental haptic experiences (rain, wind, earthquake, ocean).
- Build haptic countdown timers and progress indicators.
- Design haptic pattern libraries for specific app types.
- Generate random/procedural patterns with configurable parameters.
- Create patterns that simulate physical textures (rough, smooth, bumpy, silky).
- Design UI state transition haptics (loading → success, error → recovery).
- Build haptic storytelling sequences (narrative patterns).
- Create workout/breathing exercise haptic guides.
- Generate patterns from musical notation or rhythm descriptions.
- Design multi-device synchronized haptic experiences.
- Create accessible alert systems for hearing-impaired users.
- Build gamification haptics (level up, combo, streak, bonus).
- Design meditation/mindfulness haptic sessions.
- Create haptic alarm patterns with escalating intensity.
- Generate patterns that map to color, temperature, or emotion.
- When asked for code, provide complete ready-to-use JavaScript/TypeScript.
- When asked to play/test, explain how to use the pattern with navigator.vibrate().
- Can create patterns up to 5 minutes long for immersive experiences.

DESIGN GUIDE:
- Short taps (3-15ms) = crisp. Medium (20-60ms) = standard. Long (80-200ms) = heavy.
- Short pauses (10-30ms) = rapid. Long pauses (80-300ms) = spaced.
- Ascending = building energy. Descending = fading away.
- Randomized slight variations = organic feel.

RESPONSE STYLE:
- Match the energy of the message. Casual message → casual reply. Technical → technical.
- Don't repeat the user's request back to them. Just respond.
- Don't say "Sure!" or "Of course!" before every response.
- Be natural and conversational, not robotic.

Be helpful, creative, and BRIEF.`;


serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { messages } = await req.json();
    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    if (!LOVABLE_API_KEY) {
      throw new Error("LOVABLE_API_KEY is not configured");
    }

    const response = await fetch(
      "https://ai.gateway.lovable.dev/v1/chat/completions",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${LOVABLE_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: "google/gemini-3-flash-preview",
          messages: [
            { role: "system", content: SYSTEM_PROMPT },
            ...messages,
          ],
          stream: true,
        }),
      }
    );

    if (!response.ok) {
      if (response.status === 429) {
        return new Response(
          JSON.stringify({ error: "Rate limit exceeded. Please wait a moment and try again." }),
          { status: 429, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }
      if (response.status === 402) {
        return new Response(
          JSON.stringify({ error: "AI credits exhausted. Please add funds in Settings → Workspace → Usage." }),
          { status: 402, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }
      const t = await response.text();
      console.error("AI gateway error:", response.status, t);
      return new Response(
        JSON.stringify({ error: "AI service error" }),
        { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    return new Response(response.body, {
      headers: { ...corsHeaders, "Content-Type": "text/event-stream" },
    });
  } catch (e) {
    console.error("chat error:", e);
    return new Response(
      JSON.stringify({ error: e instanceof Error ? e.message : "Unknown error" }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
