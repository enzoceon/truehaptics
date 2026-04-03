import type { HapticCategory, HapticPreset } from "./haptics";

/**
 * ABYSSALVAULT COLLECTION - 240 unique haptic presets
 * 6 themes x 8 motifs x 5 grades = 240 (40/category)
 */

type T = { category: HapticCategory; slug: string; label: string; desc: string };
type M = { slug: string; label: string; pattern: number[]; desc: string };
type G = { slug: string; label: string; vib: number; gap: number };

const themes: T[] = [
  { category: "abyss_vault" as any, slug: "vault_echo", label: "Vault Echo", desc: "cavernous void sound" },
  { category: "abyss_chamber" as any, slug: "cham_dark", label: "Chamber Dark", desc: "lightless room" },
  { category: "abyss_well" as any, slug: "well_drop", label: "Well Drop", desc: "endless falling" },
  { category: "abyss_crypt" as any, slug: "crypt_seal", label: "Crypt Seal", desc: "ancient tomb locked" },
  { category: "abyss_tunnel" as any, slug: "tun_bore", label: "Tunnel Bore", desc: "underground passage" },
  { category: "abyss_hollow" as any, slug: "hol_void", label: "Hollow Void", desc: "empty space within" },
];

const motifs: M[] = [
  { slug: "descent", label: "Descent", desc: "going deeper", pattern: [15,20,12,22,10,25,8,28,6,32,5,35] },
  { slug: "echo-a", label: "Echo", desc: "sound bouncing", pattern: [20,30,15,35,12,40,8,45,5,50] },
  { slug: "drip-a", label: "Drip", desc: "water falling", pattern: [3,60,3,55,3,50,3,45,3,40] },
  { slug: "groan", label: "Groan", desc: "earth shifting", pattern: [25,8,30,6,35,5,40,4,45,3,50,2] },
  { slug: "seal", label: "Seal", desc: "door closing", pattern: [10,15,20,10,35,8,50,5,35,10] },
  { slug: "whisper-a", label: "Whisper", desc: "distant voices", pattern: [2,30,3,28,2,32,3,25,2,35,3,22] },
  { slug: "collapse-a", label: "Collapse", desc: "cave-in", pattern: [40,5,32,8,25,12,18,15,12,20] },
  { slug: "glow-a", label: "Biolum Glow", desc: "faint light", pattern: [5,25,8,22,5,28,8,20,5,30] },
];

const grades: G[] = [
  { slug: "faint", label: "Faint", vib: 0.48, gap: 1.95 },
  { slug: "dim-a", label: "Dim", vib: 0.78, gap: 1.48 },
  { slug: "steady-a", label: "Steady", vib: 1.12, gap: 1.05 },
  { slug: "deep-a", label: "Deep", vib: 1.55, gap: 0.68 },
  { slug: "crushing", label: "Crushing", vib: 2.1, gap: 0.35 },
];

const clamp = (v: number) => Math.max(2, Math.min(10000, Math.round(v)));
const build = (base: number[], vib: number, gap: number, ti: number, mi: number): number[] =>
  base.map((ms, i) => {
    const drift = 1 + ti * 0.018 + mi * 0.013;
    return clamp(ms * (i % 2 === 0 ? vib : gap) * drift);
  });

export const abyssalVaultPresets: HapticPreset[] = themes.flatMap((theme, ti) =>
  motifs.flatMap((motif, mi) =>
    grades.map((grade) => ({
      type: `abv-${theme.slug}-${motif.slug}-${grade.slug}`,
      label: `${theme.label} ${motif.label} ${grade.label}`,
      category: theme.category,
      pattern: build(motif.pattern, grade.vib, grade.gap, ti, mi),
      description: `${motif.desc} x ${theme.desc} x ${grade.label.toLowerCase()} intensity`,
    }))
  )
);
