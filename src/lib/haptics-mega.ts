import type { HapticCategory, HapticPreset } from "./haptics";

type Theme = { category: HapticCategory; slug: string; label: string; description: string };

type Motif = { slug: string; label: string; pattern: number[]; description: string };

type Profile = { slug: string; label: string; scale: number };

const themes: Theme[] = [
  { category: "biometric", slug: "bio", label: "Biometric", description: "identity and security feedback" },
  { category: "productivity", slug: "work", label: "Productivity", description: "focus and task momentum" },
  { category: "transport", slug: "move", label: "Transport", description: "motion and route cues" },
  { category: "space", slug: "cosmic", label: "Space", description: "orbital and deep-space sensations" },
  { category: "festival", slug: "fest", label: "Festival", description: "celebration and stage energy" },
  { category: "mythic", slug: "myth", label: "Mythic", description: "legendary and fantasy motifs" },
  { category: "cinematic", slug: "cine", label: "Cinematic", description: "narrative sequence pacing" },
  { category: "effects", slug: "fx", label: "Effects", description: "stylized dramatic effects" },
  { category: "navigation", slug: "nav", label: "Navigation", description: "directional guidance and wayfinding" },
  { category: "music", slug: "groove", label: "Music", description: "rhythmic pulse expression" },
];

const motifs: Motif[] = [
  { slug: "pulse", label: "Pulse Arc", pattern: [12, 24, 24, 36, 36], description: "rising pulse ladder" },
  { slug: "surge", label: "Surge Line", pattern: [8, 12, 16, 12, 24, 12, 40], description: "surge with controlled tail" },
  { slug: "echo", label: "Echo Trail", pattern: [26, 20, 18, 28, 12, 36, 8], description: "echoing impact sequence" },
  { slug: "drift", label: "Drift Wave", pattern: [18, 36, 26, 40, 34, 44, 24], description: "gliding wave profile" },
  { slug: "hammer", label: "Hammer Beat", pattern: [40, 24, 32, 24, 48], description: "stacked impact accents" },
  { slug: "spark", label: "Spark Chain", pattern: [6, 10, 8, 10, 10, 10, 14, 10, 20], description: "quick spark chain" },
  { slug: "spiral", label: "Spiral Drift", pattern: [10, 16, 14, 20, 18, 24, 22, 28], description: "spiral widening cadence" },
  { slug: "beacon", label: "Beacon Sweep", pattern: [16, 70, 12, 60, 18, 80], description: "beacon ping rhythm" },
  { slug: "nova", label: "Nova Burst", pattern: [5, 14, 10, 14, 20, 14, 36, 18, 52], description: "burst then bloom" },
  { slug: "anthem", label: "Anthem Run", pattern: [22, 20, 26, 22, 30, 24, 42, 40, 36], description: "anthemic progression" },
];

const profiles: Profile[] = [
  { slug: "micro", label: "Micro", scale: 0.8 },
  { slug: "short", label: "Short", scale: 1 },
  { slug: "balanced", label: "Balanced", scale: 1.3 },
  { slug: "long", label: "Long", scale: 1.8 },
  { slug: "epic", label: "Epic", scale: 2.6 },
  { slug: "cinematic", label: "Cinematic", scale: 3.8 },
];

const clampMs = (value: number) => Math.max(2, Math.min(1400, Math.round(value)));

const scalePattern = (pattern: number[], factor: number) => pattern.map((ms, idx) => {
  const laneFactor = idx % 2 === 0 ? factor : factor * 0.95;
  return clampMs(ms * laneFactor);
});

export const megaPresets: HapticPreset[] = themes.flatMap((theme, themeIndex) =>
  motifs.flatMap((motif, motifIndex) =>
    profiles.map((profile, profileIndex) => {
      const pattern = scalePattern(motif.pattern, profile.scale + themeIndex * 0.03 + motifIndex * 0.01);
      return {
        type: `mega-${theme.slug}-${motif.slug}-${profile.slug}`,
        label: `${theme.label} ${motif.label} ${profile.label}`,
        category: theme.category,
        pattern,
        description: `${motif.description} tuned for ${theme.description}`,
      };
    }),
  ),
);
