import type { HapticCategory, HapticPreset } from "./haptics";

type T = { category: HapticCategory; slug: string; label: string; desc: string };
type M = { slug: string; label: string; pattern: number[]; desc: string };
type G = { slug: string; label: string; vib: number; gap: number };

const themes: T[] = [
  { category: "specter", slug: "shade", label: "Shade", desc: "dark translucent presence" },
  { category: "specter", slug: "revenant", label: "Revenant", desc: "returned spirit seeking resolution" },
  { category: "apparition", slug: "vapor-form", label: "Vapor Form", desc: "ghostly mist taking shape" },
  { category: "apparition", slug: "after-image", label: "After Image", desc: "lingering visual echo of presence" },
  { category: "ectoplasm", slug: "residue", label: "Residue", desc: "supernatural material trace" },
  { category: "ectoplasm", slug: "manifestation", label: "Manifestation", desc: "ectoplasm forming solid shape" },
  { category: "poltergeist", slug: "thrown-object", label: "Thrown Object", desc: "object hurled by invisible force" },
  { category: "poltergeist", slug: "door-slam", label: "Door Slam", desc: "door violently closed by entity" },
  { category: "wraith_light", slug: "will-o-wisp", label: "Will O Wisp", desc: "mysterious floating light" },
  { category: "wraith_light", slug: "foxfire", label: "Foxfire", desc: "bioluminescent ghost light" },
];

const motifs: M[] = [
  { slug: "eth-fade", label: "Fade", desc: "presence fading from perception", pattern: [30, 15, 25, 20, 20, 25, 15, 30, 10, 40, 8, 50, 5, 60, 3, 80] },
  { slug: "eth-materialize", label: "Materialize", desc: "entity becoming visible", pattern: [3, 80, 5, 60, 8, 45, 12, 35, 18, 25, 25, 18, 35, 12, 45, 8] },
  { slug: "eth-pass-through", label: "Pass Through", desc: "moving through solid matter", pattern: [5, 15, 10, 12, 18, 8, 25, 5, 18, 8, 10, 12, 5, 15] },
  { slug: "eth-cold-spot", label: "Cold Spot", desc: "sudden temperature drop zone", pattern: [3, 40, 3, 45, 3, 50, 3, 55, 3, 60, 3, 65, 3, 70] },
  { slug: "eth-possession", label: "Possession", desc: "entity taking control", pattern: [5, 30, 8, 25, 12, 20, 18, 15, 25, 12, 35, 8, 50, 5, 70, 3, 50, 8] },
  { slug: "eth-banish", label: "Banish", desc: "force expelling entity", pattern: [80, 5, 60, 8, 45, 10, 30, 15, 20, 20, 10, 30, 5, 50] },
  { slug: "eth-haunt", label: "Haunt", desc: "persistent ghostly presence", pattern: [8, 40, 5, 50, 8, 40, 12, 35, 8, 40, 5, 50, 8, 40] },
  { slug: "eth-séance", label: "Séance", desc: "spiritual communication ritual", pattern: [15, 30, 10, 35, 15, 30, 20, 25, 15, 30, 10, 35, 25, 20, 15, 30] },
  { slug: "eth-rift", label: "Rift", desc: "tear between dimensions opening", pattern: [3, 20, 8, 15, 15, 12, 25, 8, 40, 5, 60, 3, 40, 5, 25, 8, 15, 12] },
  { slug: "eth-anchor", label: "Anchor", desc: "spirit bound to location", pattern: [20, 50, 15, 55, 20, 50, 25, 45, 20, 50, 15, 55, 20, 50] },
];

const grades: G[] = [
  { slug: "trace", label: "Trace", vib: 0.45, gap: 2.0 },
  { slug: "wisp", label: "Wisp", vib: 0.7, gap: 1.45 },
  { slug: "shade", label: "Shade", vib: 1.0, gap: 1.0 },
  { slug: "phantom", label: "Phantom", vib: 1.42, gap: 0.65 },
  { slug: "banshee", label: "Banshee", vib: 2.1, gap: 0.35 },
];

const clamp = (v: number) => Math.max(2, Math.min(10000, Math.round(v)));
const build = (base: number[], vib: number, gap: number, ti: number, mi: number): number[] =>
  base.map((ms, i) => {
    const drift = 1 + ti * 0.013 + mi * 0.017;
    return clamp(ms * (i % 2 === 0 ? vib : gap) * drift);
  });

export const etherealPresets: HapticPreset[] = themes.flatMap((theme, ti) =>
  motifs.flatMap((motif, mi) =>
    grades.map((grade) => ({
      type: `eth-${theme.slug}-${motif.slug}-${grade.slug}`,
      label: `${theme.label} ${motif.label} ${grade.label}`,
      category: theme.category,
      pattern: build(motif.pattern, grade.vib, grade.gap, ti, mi),
      description: `${motif.desc} — ${theme.desc} — ${grade.label.toLowerCase()} intensity`,
    }))
  )
);
