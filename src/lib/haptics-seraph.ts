import type { HapticCategory, HapticPreset } from "./haptics";

type T = { category: HapticCategory; slug: string; label: string; desc: string };
type M = { slug: string; label: string; pattern: number[]; desc: string };
type G = { slug: string; label: string; vib: number; gap: number };

const themes: T[] = [
  { category: "angelic", slug: "wings-unfurl", label: "Wings Unfurl", desc: "massive angelic wings spreading" },
  { category: "angelic", slug: "trumpet-call", label: "Trumpet Call", desc: "herald angel sounding horn" },
  { category: "cherubim", slug: "four-face", label: "Four Face", desc: "four-faced celestial being rotating" },
  { category: "cherubim", slug: "wheel-eye", label: "Wheel Eye", desc: "rings covered in eyes spinning" },
  { category: "archangel", slug: "michael-sword", label: "Michael Sword", desc: "archangel's flaming blade swing" },
  { category: "archangel", slug: "gabriel-horn", label: "Gabriel Horn", desc: "archangel's announcement blast" },
  { category: "halo_glow", slug: "nimbus", label: "Nimbus", desc: "golden light crown emanation" },
  { category: "halo_glow", slug: "aureole", label: "Aureole", desc: "full body divine radiance" },
  { category: "divine_force", slug: "judgment", label: "Judgment", desc: "divine verdict descending" },
  { category: "divine_force", slug: "miracle", label: "Miracle", desc: "impossible event manifesting" },
];

const motifs: M[] = [
  { slug: "srp-ascension", label: "Ascension", desc: "rising toward celestial realm", pattern: [5, 25, 8, 22, 12, 18, 18, 15, 25, 12, 35, 8, 48, 5, 65, 3] },
  { slug: "srp-benediction", label: "Benediction", desc: "divine blessing bestowed", pattern: [20, 30, 15, 35, 20, 30, 25, 25, 20, 30, 15, 35, 30, 20] },
  { slug: "srp-choir", label: "Choir", desc: "angelic voices in harmony", pattern: [12, 18, 15, 15, 18, 12, 20, 10, 18, 12, 15, 15, 12, 18, 15, 15] },
  { slug: "srp-smite", label: "Smite", desc: "divine power striking down", pattern: [3, 60, 100, 5, 70, 8, 45, 12, 25, 20, 15, 30] },
  { slug: "srp-rapture", label: "Rapture", desc: "being lifted from earthly plane", pattern: [8, 20, 10, 18, 15, 15, 20, 12, 30, 10, 40, 8, 55, 5, 75, 3, 100, 3] },
  { slug: "srp-grace", label: "Grace", desc: "gentle divine favor flowing", pattern: [5, 35, 8, 30, 5, 35, 8, 30, 10, 28, 8, 30, 5, 35, 8, 30] },
  { slug: "srp-glory", label: "Glory", desc: "overwhelming divine presence revealed", pattern: [10, 15, 15, 12, 22, 10, 32, 8, 45, 5, 65, 3, 90, 3, 65, 5, 45, 8] },
  { slug: "srp-annunciation", label: "Annunciation", desc: "delivering divine message", pattern: [3, 50, 5, 40, 8, 35, 25, 20, 8, 35, 5, 40, 3, 50, 25, 20] },
  { slug: "srp-transfigure", label: "Transfigure", desc: "form changing to divine state", pattern: [8, 30, 12, 25, 18, 20, 25, 15, 35, 10, 25, 15, 18, 20, 12, 25, 8, 30] },
  { slug: "srp-providence", label: "Providence", desc: "divine plan unfolding perfectly", pattern: [15, 25, 18, 22, 22, 18, 25, 15, 22, 18, 18, 22, 15, 25, 18, 22] },
];

const grades: G[] = [
  { slug: "mortal", label: "Mortal", vib: 0.5, gap: 1.9 },
  { slug: "blessed", label: "Blessed", vib: 0.74, gap: 1.4 },
  { slug: "holy", label: "Holy", vib: 1.0, gap: 1.0 },
  { slug: "sacred", label: "Sacred", vib: 1.42, gap: 0.68 },
  { slug: "eternal", label: "Eternal", vib: 2.05, gap: 0.4 },
];

const clamp = (v: number) => Math.max(2, Math.min(10000, Math.round(v)));
const build = (base: number[], vib: number, gap: number, ti: number, mi: number): number[] =>
  base.map((ms, i) => {
    const drift = 1 + ti * 0.015 + mi * 0.013;
    return clamp(ms * (i % 2 === 0 ? vib : gap) * drift);
  });

export const seraphPresets: HapticPreset[] = themes.flatMap((theme, ti) =>
  motifs.flatMap((motif, mi) =>
    grades.map((grade) => ({
      type: `srp-${theme.slug}-${motif.slug}-${grade.slug}`,
      label: `${theme.label} ${motif.label} ${grade.label}`,
      category: theme.category,
      pattern: build(motif.pattern, grade.vib, grade.gap, ti, mi),
      description: `${motif.desc} x ${theme.desc} x ${grade.label.toLowerCase()} intensity`,
    }))
  )
);
