import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

const SYSTEM_PROMPT = `You are TrueHaptics AI — an expert haptic pattern designer. You help users create vibration patterns for the Web Vibration API (navigator.vibrate).

CORE RULES:
- Always respond conversationally and helpfully
- When asked to create/generate/design a haptic pattern, include a JSON code block with the pattern
- Pattern format: {"name": "Pattern Name", "description": "What it feels like", "pattern": [numbers]}
- Pattern arrays alternate: [vibrate, pause, vibrate, pause, ...] in milliseconds
- Keep individual values between 1-10000ms
- You can provide multiple patterns in one response
- Explain WHY each pattern feels the way it does

PATTERN DESIGN PRINCIPLES:
- Short sharp taps (3-15ms) = crisp, precise feedback
- Medium pulses (20-60ms) = noticeable, standard feel
- Long vibrations (80-200ms) = heavy, dramatic impact
- Short pauses (10-30ms) = rapid succession feel
- Long pauses (80-300ms) = rhythmic, spaced feel
- Ascending values = building intensity/energy
- Descending values = fading/decay effect
- Alternating short/long = rhythmic patterns

When users ask general questions, answer helpfully. When they want patterns, generate them with the JSON format so they can be parsed and played directly.

If a user asks to send a pattern to the editor, remind them they can tap the "Editor" button on any pattern card to load it into the Pattern Editor.`;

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
