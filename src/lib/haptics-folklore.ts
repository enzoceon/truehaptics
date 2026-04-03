import type { HapticCategory, HapticPreset } from "./haptics";

type T = { category: HapticCategory; slug: string; label: string; desc: string };
type M = { slug: string; label: string; pattern: number[]; desc: string };
type G = { slug: string; label: string; vib: number; gap: number };

const themes: T[] = [
  { category: "fairy_tale", slug: "enchanted", label: "Enchanted", desc: "magical woodland spell" },
  { category: "fairy_tale", slug: "glass-slipper", label: "Glass Slipper", desc: "delicate crystal footwear" },
  { category: "legend", slug: "sword-stone", label: "Sword Stone", desc: "blade drawn from rock" },
  { category: "legend", slug: "round-table", label: "Round Table", desc: "knights assembled" },
  { category: "fable", slug: "tortoise", label: "Tortoise", desc: "slow steady progress" },
  { category: "fable", slug: "crow-pitcher", label: "Crow Pitcher", desc: "clever problem solving" },
  { category: "parable", slug: "mustard-seed", label: "Mustard Seed", desc: "small beginnings grow" },
  { category: "parable", slug: "prodigal", label: "Prodigal", desc: "return and redemption" },
  { category: "epic_tale", slug: "odyssey-sea", label: "Odyssey Sea", desc: "long voyage home" },
  { category: "epic_tale", slug: "hero-call", label: "Hero Call", desc: "answering destiny" },
  { category: "myth_origin", slug: "creation", label: "Creation", desc: "world forming from void" },
];

const motifs: M[] = [
  { slug: "flk-spell", label: "Spell Cast", desc: "magical incantation", pattern: [5, 30, 8, 25, 12, 20, 18, 15, 25, 10, 35, 8] },
  { slug: "flk-quest", label: "Quest March", desc: "journey beginning", pattern: [20, 25, 18, 28, 20, 25, 18, 28, 22, 23] },
  { slug: "flk-dragon", label: "Dragon Roar", desc: "beast awakening", pattern: [8, 40, 15, 30, 35, 20, 55, 10, 80, 5] },
  { slug: "flk-potion", label: "Potion Brew", desc: "bubbling cauldron", pattern: [5, 20, 8, 18, 5, 22, 10, 15, 5, 25, 12, 12] },
  { slug: "flk-crown", label: "Coronation", desc: "royal crowning", pattern: [10, 50, 15, 45, 20, 40, 30, 60, 40, 80] },
  { slug: "flk-riddle", label: "Riddle Solve", desc: "puzzle clicking", pattern: [8, 35, 6, 40, 8, 35, 6, 40, 15, 25, 25, 15] },
  { slug: "flk-feast", label: "Grand Feast", desc: "celebration banquet", pattern: [12, 20, 15, 18, 18, 15, 22, 12, 25, 10, 30, 8] },
  { slug: "flk-curse", label: "Dark Curse", desc: "malevolent enchantment", pattern: [40, 10, 35, 12, 30, 15, 25, 20, 20, 30, 15, 45] },
  { slug: "flk-wish", label: "Three Wishes", desc: "granted desires", pattern: [20, 80, 25, 80, 30, 80] },
  { slug: "flk-mirror", label: "Magic Mirror", desc: "enchanted reflection", pattern: [10, 30, 10, 30, 15, 25, 15, 25, 20, 20, 20, 20] },
];

const grades: G[] = [
  { slug: "whisper-f", label: "Whisper", vib: 0.52, gap: 1.88 },
  { slug: "tale", label: "Tale", vib: 0.8, gap: 1.3 },
  { slug: "saga", label: "Saga", vib: 1.0, gap: 1.0 },
  { slug: "epic-f", label: "Epic", vib: 1.45, gap: 0.62 },
];

const clamp = (v: number) => Math.max(2, Math.min(10000, Math.round(v)));
const build = (base: number[], vib: number, gap: number, ti: number, mi: number): number[] =>
  base.map((ms, i) => {
    const drift = 1 + ti * 0.011 + mi * 0.018;
    return clamp(ms * (i % 2 === 0 ? vib : gap) * drift);
  });

export const folklorePresets: HapticPreset[] = themes.flatMap((theme, ti) =>
  motifs.flatMap((motif, mi) =>
    grades.map((grade) => ({
      type: `flk-${theme.slug}-${motif.slug}-${grade.slug}`,
      label: `${theme.label} ${motif.label} ${grade.label}`,
      category: theme.category,
      pattern: build(motif.pattern, grade.vib, grade.gap, ti, mi),
      description: `${motif.desc} × ${theme.desc} × ${grade.label.toLowerCase()} tone`,
    }))
  )
);
