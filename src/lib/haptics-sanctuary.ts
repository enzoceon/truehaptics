import type { HapticCategory, HapticPreset } from "./haptics";

type T = { category: HapticCategory; slug: string; label: string; desc: string };
type M = { slug: string; label: string; pattern: number[]; desc: string };
type G = { slug: string; label: string; vib: number; gap: number };

const themes: T[] = [
  { category: "temple", slug: "pagoda", label: "Pagoda", desc: "tiered temple tower resonance" },
  { category: "temple", slug: "sanctum", label: "Sanctum", desc: "innermost sacred chamber" },
  { category: "shrine", slug: "torii", label: "Torii", desc: "gateway to sacred space" },
  { category: "shrine", slug: "offering", label: "Offering", desc: "devotional gift placement" },
  { category: "monastery", slug: "cloister", label: "Cloister", desc: "enclosed meditation walkway" },
  { category: "monastery", slug: "bell-tower", label: "Bell Tower", desc: "monastic bell ringing hours" },
  { category: "chapel", slug: "stained-glass", label: "Stained Glass", desc: "light filtering through colored glass" },
  { category: "chapel", slug: "pipe-organ", label: "Pipe Organ", desc: "massive pipe organ chord" },
  { category: "sanctuary_core", slug: "altar", label: "Altar", desc: "central altar vibration" },
  { category: "sanctuary_core", slug: "censer", label: "Censer", desc: "swinging incense censer arc" },
];

const motifs: M[] = [
  { slug: "snc-prayer", label: "Prayer", desc: "rhythmic devotional recitation", pattern: [15, 40, 12, 45, 15, 40, 18, 35, 15, 40, 12, 45] },
  { slug: "snc-chime", label: "Chime", desc: "crystal singing bowl tone", pattern: [5, 80, 3, 90, 5, 80, 3, 100, 5, 80] },
  { slug: "snc-procession", label: "Procession", desc: "solemn ceremonial march", pattern: [25, 30, 20, 35, 25, 30, 20, 35, 25, 30, 20, 35, 25, 30] },
  { slug: "snc-blessing", label: "Blessing", desc: "gentle benediction gesture", pattern: [8, 50, 12, 40, 18, 30, 25, 25, 18, 30, 12, 40, 8, 50] },
  { slug: "snc-vigil", label: "Vigil", desc: "watchful night meditation", pattern: [10, 100, 8, 110, 6, 120, 8, 110, 10, 100, 12, 90] },
  { slug: "snc-vespers", label: "Vespers", desc: "evening worship sequence", pattern: [20, 40, 25, 35, 30, 30, 35, 25, 30, 30, 25, 35, 20, 40] },
  { slug: "snc-litany", label: "Litany", desc: "call and response chant", pattern: [30, 20, 10, 40, 30, 20, 10, 40, 30, 20, 10, 40, 30, 20] },
  { slug: "snc-anoint", label: "Anoint", desc: "sacred oil application", pattern: [5, 30, 8, 25, 12, 20, 8, 25, 5, 30, 3, 40, 5, 30] },
  { slug: "snc-pilgrimage", label: "Pilgrimage", desc: "long sacred journey footsteps", pattern: [18, 25, 15, 28, 18, 25, 15, 28, 18, 25, 15, 28, 18, 25, 15, 28, 18, 25] },
  { slug: "snc-revelation", label: "Revelation", desc: "sudden divine insight", pattern: [3, 60, 5, 40, 10, 25, 20, 15, 40, 8, 70, 5, 100, 3, 70, 8, 40, 15] },
];

const grades: G[] = [
  { slug: "whisper", label: "Whisper", vib: 0.5, gap: 1.9 },
  { slug: "murmur", label: "Murmur", vib: 0.73, gap: 1.4 },
  { slug: "voice", label: "Voice", vib: 1.0, gap: 1.0 },
  { slug: "chorus", label: "Chorus", vib: 1.38, gap: 0.7 },
  { slug: "cathedral", label: "Cathedral", vib: 1.9, gap: 0.42 },
];

const clamp = (v: number) => Math.max(2, Math.min(10000, Math.round(v)));
const build = (base: number[], vib: number, gap: number, ti: number, mi: number): number[] =>
  base.map((ms, i) => {
    const drift = 1 + ti * 0.014 + mi * 0.016;
    return clamp(ms * (i % 2 === 0 ? vib : gap) * drift);
  });

export const sanctuaryPresets: HapticPreset[] = themes.flatMap((theme, ti) =>
  motifs.flatMap((motif, mi) =>
    grades.map((grade) => ({
      type: `snc-${theme.slug}-${motif.slug}-${grade.slug}`,
      label: `${theme.label} ${motif.label} ${grade.label}`,
      category: theme.category,
      pattern: build(motif.pattern, grade.vib, grade.gap, ti, mi),
      description: `${motif.desc} x ${theme.desc} x ${grade.label.toLowerCase()} intensity`,
    }))
  )
);
