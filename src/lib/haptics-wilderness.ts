import type { HapticCategory, HapticPreset } from "./haptics";

type T = { category: HapticCategory; slug: string; label: string; desc: string };
type M = { slug: string; label: string; pattern: number[]; desc: string };
type G = { slug: string; label: string; vib: number; gap: number };

const themes: T[] = [
  { category: "tundra_wild", slug: "permafrost", label: "Permafrost", desc: "frozen ground vibration" },
  { category: "tundra_wild", slug: "caribou", label: "Caribou", desc: "herd migration rumble" },
  { category: "savanna_wild", slug: "grassland", label: "Grassland", desc: "tall grass swaying" },
  { category: "savanna_wild", slug: "watering-hole", label: "Watering Hole", desc: "gathering place energy" },
  { category: "rainforest", slug: "canopy-layer", label: "Canopy Layer", desc: "dense treetop coverage" },
  { category: "rainforest", slug: "forest-floor", label: "Forest Floor", desc: "decomposing leaf carpet" },
  { category: "alpine_meadow", slug: "wildflower", label: "Wildflower", desc: "mountain bloom field" },
  { category: "alpine_meadow", slug: "snowmelt", label: "Snowmelt", desc: "spring thaw stream" },
  { category: "wetland", slug: "marsh-reed", label: "Marsh Reed", desc: "reed bed rustling" },
  { category: "wetland", slug: "peat-bog", label: "Peat Bog", desc: "spongy ground pulse" },
  { category: "steppe", slug: "wind-plain", label: "Wind Plain", desc: "vast open wind sweep" },
  { category: "steppe", slug: "eagle-hunt", label: "Eagle Hunt", desc: "raptor dive strike" },
];

const motifs: M[] = [
  { slug: "wld-howl", label: "Wolf Howl", desc: "distant wolf call", pattern: [8, 30, 15, 60, 25, 80, 35, 60, 20, 40] },
  { slug: "wld-rustle", label: "Undergrowth", desc: "animal in brush", pattern: [3, 15, 5, 12, 3, 18, 4, 10, 3, 20, 5, 8] },
  { slug: "wld-thunder", label: "Distant Storm", desc: "far off thunder roll", pattern: [50, 200, 35, 150, 60, 180, 40, 160] },
  { slug: "wld-creek", label: "Creek Babble", desc: "water over pebbles", pattern: [4, 18, 3, 20, 5, 16, 3, 22, 4, 18, 3, 20] },
  { slug: "wld-stampede", label: "Stampede", desc: "running herd", pattern: [15, 10, 18, 8, 20, 6, 22, 5, 25, 4, 22, 5, 18, 8] },
  { slug: "wld-firepit", label: "Campfire", desc: "crackling fire", pattern: [5, 25, 8, 20, 3, 30, 10, 15, 5, 28, 7, 18] },
  { slug: "wld-owl", label: "Owl Call", desc: "nocturnal hoot", pattern: [20, 100, 15, 110, 25, 90, 20, 300] },
  { slug: "wld-quake", label: "Ground Shake", desc: "earth tremor", pattern: [40, 15, 35, 18, 45, 12, 38, 16, 42, 14] },
  { slug: "wld-frost", label: "Frost Crack", desc: "ice cracking apart", pattern: [3, 50, 35, 5, 40, 60, 3, 45] },
  { slug: "wld-cicada", label: "Cicada Song", desc: "insect chorus", pattern: [2, 5, 2, 5, 2, 5, 3, 4, 3, 4, 3, 4, 4, 3, 4, 3] },
];

const grades: G[] = [
  { slug: "whisper-w", label: "Trace", vib: 0.48, gap: 1.95 },
  { slug: "rustle-w", label: "Rustle", vib: 0.72, gap: 1.42 },
  { slug: "roar-w", label: "Roar", vib: 1.0, gap: 1.0 },
  { slug: "thunder-w", label: "Thunder", vib: 1.5, gap: 0.6 },
  { slug: "cataclysm", label: "Cataclysm", vib: 2.2, gap: 0.35 },
];

const clamp = (v: number) => Math.max(2, Math.min(10000, Math.round(v)));
const build = (base: number[], vib: number, gap: number, ti: number, mi: number): number[] =>
  base.map((ms, i) => {
    const drift = 1 + ti * 0.012 + mi * 0.019;
    return clamp(ms * (i % 2 === 0 ? vib : gap) * drift);
  });

export const wildernessPresets: HapticPreset[] = themes.flatMap((theme, ti) =>
  motifs.flatMap((motif, mi) =>
    grades.map((grade) => ({
      type: `wld-${theme.slug}-${motif.slug}-${grade.slug}`,
      label: `${theme.label} ${motif.label} ${grade.label}`,
      category: theme.category,
      pattern: build(motif.pattern, grade.vib, grade.gap, ti, mi),
      description: `${motif.desc} × ${theme.desc} × ${grade.label.toLowerCase()} intensity`,
    }))
  )
);
