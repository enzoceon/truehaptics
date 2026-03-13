import type { HapticCategory, HapticPreset } from "./haptics";

type T = { category: HapticCategory; slug: string; label: string; desc: string };
type M = { slug: string; label: string; pattern: number[]; desc: string };
type G = { slug: string; label: string; vib: number; gap: number };

const themes: T[] = [
  { category: "lucid_dream", slug: "awareness", label: "Awareness", desc: "becoming conscious within dream" },
  { category: "lucid_dream", slug: "dream-flight", label: "Dream Flight", desc: "flying through dreamscape" },
  { category: "nightmare_realm", slug: "sleep-paralysis", label: "Sleep Paralysis", desc: "frozen between sleep and wake" },
  { category: "nightmare_realm", slug: "chase-dream", label: "Chase Dream", desc: "being pursued through darkness" },
  { category: "sleepwalk", slug: "somnambulist", label: "Somnambulist", desc: "walking while asleep" },
  { category: "sleepwalk", slug: "night-wander", label: "Night Wander", desc: "unconscious nocturnal movement" },
  { category: "hypnosis", slug: "induction", label: "Induction", desc: "entering hypnotic trance state" },
  { category: "hypnosis", slug: "suggestion", label: "Suggestion", desc: "hypnotic command implantation" },
  { category: "trance_state", slug: "deep-theta", label: "Deep Theta", desc: "theta brainwave meditation" },
  { category: "trance_state", slug: "astral-exit", label: "Astral Exit", desc: "consciousness leaving body" },
];

const motifs: M[] = [
  { slug: "rev-drift", label: "Drift", desc: "floating between consciousness states", pattern: [5, 50, 3, 55, 5, 50, 8, 45, 5, 50, 3, 60, 5, 50] },
  { slug: "rev-spiral-down", label: "Spiral Down", desc: "descending deeper into trance", pattern: [18, 20, 16, 22, 14, 24, 12, 26, 10, 28, 8, 30, 6, 35, 5, 40] },
  { slug: "rev-emerge", label: "Emerge", desc: "rising from deep sleep state", pattern: [3, 60, 5, 50, 8, 40, 12, 30, 18, 22, 25, 15, 35, 10, 45, 8] },
  { slug: "rev-rem-burst", label: "REM Burst", desc: "rapid eye movement storm", pattern: [5, 8, 8, 6, 5, 8, 10, 5, 5, 8, 8, 6, 12, 4, 5, 8, 8, 6] },
  { slug: "rev-nightmare", label: "Night Terror", desc: "sudden terrifying awakening", pattern: [3, 100, 80, 5, 60, 8, 40, 12, 25, 18, 80, 5, 50, 10] },
  { slug: "rev-morpheus", label: "Morpheus", desc: "god of dreams sending visions", pattern: [15, 35, 20, 30, 25, 25, 20, 30, 15, 35, 10, 40, 15, 35, 20, 30] },
  { slug: "rev-liminal", label: "Liminal", desc: "threshold between states", pattern: [8, 25, 10, 23, 12, 21, 10, 23, 8, 25, 10, 23, 12, 21, 10, 23] },
  { slug: "rev-deja-vu", label: "Déjà Vu", desc: "sensation of having lived this before", pattern: [20, 15, 20, 15, 8, 40, 20, 15, 20, 15, 8, 40, 20, 15] },
  { slug: "rev-somnolent", label: "Somnolent", desc: "heavy drowsiness onset", pattern: [12, 30, 10, 35, 8, 40, 6, 50, 5, 60, 4, 70, 3, 80] },
  { slug: "rev-wake", label: "Wake Signal", desc: "alarm pulling from deep sleep", pattern: [5, 40, 10, 30, 20, 20, 30, 15, 40, 10, 30, 15, 20, 20, 10, 30] },
];

const grades: G[] = [
  { slug: "drowsy", label: "Drowsy", vib: 0.48, gap: 2.0 },
  { slug: "dozing", label: "Dozing", vib: 0.72, gap: 1.45 },
  { slug: "asleep", label: "Asleep", vib: 1.0, gap: 1.0 },
  { slug: "deep", label: "Deep Sleep", vib: 1.4, gap: 0.68 },
  { slug: "coma", label: "Coma", vib: 2.0, gap: 0.4 },
];

const clamp = (v: number) => Math.max(2, Math.min(10000, Math.round(v)));
const build = (base: number[], vib: number, gap: number, ti: number, mi: number): number[] =>
  base.map((ms, i) => {
    const drift = 1 + ti * 0.016 + mi * 0.014;
    return clamp(ms * (i % 2 === 0 ? vib : gap) * drift);
  });

export const reveriePresets: HapticPreset[] = themes.flatMap((theme, ti) =>
  motifs.flatMap((motif, mi) =>
    grades.map((grade) => ({
      type: `rev-${theme.slug}-${motif.slug}-${grade.slug}`,
      label: `${theme.label} ${motif.label} ${grade.label}`,
      category: theme.category,
      pattern: build(motif.pattern, grade.vib, grade.gap, ti, mi),
      description: `${motif.desc} — ${theme.desc} — ${grade.label.toLowerCase()} intensity`,
    }))
  )
);
