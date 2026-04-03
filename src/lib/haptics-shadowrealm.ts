import type { HapticCategory, HapticPreset } from "./haptics";

/**
 * SHADOWREALM COLLECTION - 168 unique haptic presets
 * 7 themes x 6 motifs x 4 grades = 168 (24/category)
 */

type T = { category: HapticCategory; slug: string; label: string; desc: string };
type M = { slug: string; label: string; pattern: number[]; desc: string };
type G = { slug: string; label: string; vib: number; gap: number };

const themes: T[] = [
  { category: "shadow_void_realm" as any, slug: "void_dark", label: "Void Dark", desc: "absolute darkness" },
  { category: "shadow_penumbra" as any, slug: "pen_edge", label: "Penumbra Edge", desc: "partial shadow border" },
  { category: "shadow_umbra" as any, slug: "umbra_core", label: "Umbra Core", desc: "deepest shadow center" },
  { category: "shadow_silhouette" as any, slug: "sil_form", label: "Silhouette Form", desc: "dark outline shape" },
  { category: "shadow_eclipse_realm" as any, slug: "ecl_dark", label: "Eclipse Dark", desc: "celestial shadow" },
  { category: "shadow_twilight" as any, slug: "twi_fade", label: "Twilight Fade", desc: "day-night transition" },
  { category: "shadow_gloom" as any, slug: "gloom_deep", label: "Gloom Deep", desc: "heavy oppressive dark" },
];

const motifs: M[] = [
  { slug: "creep", label: "Shadow Creep", desc: "darkness spreading", pattern: [3,30,5,28,8,25,12,22,18,18,25,15] },
  { slug: "flicker", label: "Flicker", desc: "light struggling", pattern: [5,8,3,12,5,8,3,15,5,8,3,18] },
  { slug: "engulf", label: "Engulf", desc: "consuming darkness", pattern: [8,20,15,18,25,15,38,12,50,8] },
  { slug: "whisper-sh", label: "Whisper", desc: "dark murmur", pattern: [2,25,3,22,2,28,3,20,2,30] },
  { slug: "pulse-sh", label: "Dark Pulse", desc: "shadow heartbeat", pattern: [20,40,25,35,20,40,25,35] },
  { slug: "vanish", label: "Vanish", desc: "disappearing", pattern: [30,10,25,12,18,15,12,18,8,22,5,28,3,35] },
];

const grades: G[] = [
  { slug: "dim-sh", label: "Dim", vib: 0.5, gap: 1.88 },
  { slug: "dusk", label: "Dusk", vib: 0.8, gap: 1.4 },
  { slug: "night", label: "Night", vib: 1.15, gap: 1 },
  { slug: "abyss-sh", label: "Abyss", vib: 1.6, gap: 0.6 },
];

const clamp = (v: number) => Math.max(2, Math.min(10000, Math.round(v)));
const build = (base: number[], vib: number, gap: number, ti: number, mi: number): number[] =>
  base.map((ms, i) => {
    const drift = 1 + ti * 0.018 + mi * 0.013;
    return clamp(ms * (i % 2 === 0 ? vib : gap) * drift);
  });

export const shadowRealmPresets: HapticPreset[] = themes.flatMap((theme, ti) =>
  motifs.flatMap((motif, mi) =>
    grades.map((grade) => ({
      type: `shr-${theme.slug}-${motif.slug}-${grade.slug}`,
      label: `${theme.label} ${motif.label} ${grade.label}`,
      category: theme.category,
      pattern: build(motif.pattern, grade.vib, grade.gap, ti, mi),
      description: `${motif.desc} x ${theme.desc} x ${grade.label.toLowerCase()} intensity`,
    }))
  )
);
