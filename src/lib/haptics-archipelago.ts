import type { HapticCategory, HapticPreset } from "./haptics";

type T = { category: HapticCategory; slug: string; label: string; desc: string };
type M = { slug: string; label: string; pattern: number[]; desc: string };
type G = { slug: string; label: string; vib: number; gap: number };

const themes: T[] = [
  { category: "atoll", slug: "lagoon", label: "Lagoon", desc: "sheltered turquoise basin" },
  { category: "atoll", slug: "reef-ring", label: "Reef Ring", desc: "circular coral formation" },
  { category: "islet", slug: "sandbar", label: "Sandbar", desc: "shifting sand formation" },
  { category: "islet", slug: "cay", label: "Cay", desc: "low sandy island" },
  { category: "tropic_shore", slug: "tideline", label: "Tideline", desc: "where waves meet sand" },
  { category: "tropic_shore", slug: "driftwood", label: "Driftwood", desc: "weathered wood on shore" },
  { category: "sea_cave", slug: "grotto", label: "Grotto", desc: "sea-carved rock chamber" },
  { category: "sea_cave", slug: "blowhole", label: "Blowhole", desc: "pressurized sea spray" },
  { category: "mangrove_coast", slug: "root-maze", label: "Root Maze", desc: "tangled mangrove roots" },
  { category: "mangrove_coast", slug: "brackish", label: "Brackish", desc: "salt-fresh water mixing" },
];

const motifs: M[] = [
  { slug: "arc-wave", label: "Wave Arc", desc: "arcing ocean wave", pattern: [12, 35, 18, 28, 25, 22, 18, 35] },
  { slug: "arc-shell", label: "Shell Spiral", desc: "nautilus spiral pattern", pattern: [5, 18, 8, 22, 12, 26, 16, 30, 20, 34] },
  { slug: "arc-anchor", label: "Anchor Drop", desc: "heavy anchor descent", pattern: [45, 8, 35, 12, 25, 18, 15, 25] },
  { slug: "arc-sail", label: "Sail Catch", desc: "wind catching canvas", pattern: [8, 40, 15, 35, 22, 30, 8, 45] },
  { slug: "arc-kelp", label: "Kelp Sway", desc: "underwater kelp motion", pattern: [10, 50, 8, 55, 10, 50, 8, 60, 10, 50] },
  { slug: "arc-coral", label: "Coral Pulse", desc: "coral polyp rhythm", pattern: [3, 25, 5, 20, 3, 25, 5, 20, 3, 30] },
  { slug: "arc-tide", label: "Tide Pull", desc: "gravitational tide force", pattern: [20, 60, 25, 55, 30, 50, 35, 45, 30, 50] },
  { slug: "arc-foam", label: "Sea Foam", desc: "dissolving wave foam", pattern: [3, 12, 4, 10, 3, 14, 5, 8, 3, 16, 4, 10] },
  { slug: "arc-hull", label: "Hull Creak", desc: "wooden hull flexing", pattern: [30, 80, 25, 90, 20, 100, 30, 80] },
  { slug: "arc-gull", label: "Gull Cry", desc: "seabird call pattern", pattern: [15, 40, 8, 60, 20, 35, 8, 70] },
  { slug: "arc-barnacle", label: "Barnacle Click", desc: "crustacean clicking", pattern: [2, 8, 3, 7, 2, 9, 3, 6, 2, 10, 3, 5] },
  { slug: "arc-jetty", label: "Jetty Walk", desc: "footsteps on wooden pier", pattern: [18, 22, 16, 24, 18, 22, 16, 24, 18, 22] },
];

const grades: G[] = [
  { slug: "shallow", label: "Shallow", vib: 0.55, gap: 1.8 },
  { slug: "coastal", label: "Coastal", vib: 0.78, gap: 1.35 },
  { slug: "pelagic", label: "Pelagic", vib: 1.0, gap: 1.0 },
  { slug: "abyssal-g", label: "Abyssal", vib: 1.4, gap: 0.65 },
  { slug: "hadal", label: "Hadal", vib: 2.0, gap: 0.38 },
];

const clamp = (v: number) => Math.max(2, Math.min(10000, Math.round(v)));
const build = (base: number[], vib: number, gap: number, ti: number, mi: number): number[] =>
  base.map((ms, i) => {
    const drift = 1 + ti * 0.013 + mi * 0.017;
    return clamp(ms * (i % 2 === 0 ? vib : gap) * drift);
  });

export const archipelagoPresets: HapticPreset[] = themes.flatMap((theme, ti) =>
  motifs.flatMap((motif, mi) =>
    grades.map((grade) => ({
      type: `arc-${theme.slug}-${motif.slug}-${grade.slug}`,
      label: `${theme.label} ${motif.label} ${grade.label}`,
      category: theme.category,
      pattern: build(motif.pattern, grade.vib, grade.gap, ti, mi),
      description: `${motif.desc} × ${theme.desc} × ${grade.label.toLowerCase()} depth`,
    }))
  )
);
