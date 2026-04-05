import type { HapticCategory, HapticPreset } from "./haptics";

/**
 * THUNDERVEIN COLLECTION - 1536 presets (192/category)
 * 8 themes × 12 motifs × 16 grades
 */

type T = { category: HapticCategory; slug: string; label: string; desc: string };
type M = { slug: string; label: string; pattern: number[]; desc: string };
type G = { slug: string; label: string; scale: number };

const themes: T[] = [
  { category: "thunder_nerve" as any, slug: "tnrv", label: "Thunder Nerve", desc: "electric nerve impulse" },
  { category: "thunder_artery" as any, slug: "tart", label: "Thunder Artery", desc: "major current flow" },
  { category: "thunder_capillary" as any, slug: "tcap", label: "Thunder Capillary", desc: "tiny branch spark" },
  { category: "thunder_node" as any, slug: "tnod", label: "Thunder Node", desc: "junction point burst" },
  { category: "thunder_pulse_vein" as any, slug: "tpul", label: "Thunder Pulse", desc: "rhythmic electric beat" },
  { category: "thunder_branch" as any, slug: "tbrn", label: "Thunder Branch", desc: "forking lightning path" },
  { category: "thunder_root" as any, slug: "trot", label: "Thunder Root", desc: "grounded current base" },
  { category: "thunder_crown_vein" as any, slug: "tcrn", label: "Thunder Crown", desc: "top discharge arc" },
];

const motifs: M[] = [
  { slug: "nervejolt", label: "Nerve Jolt", pattern: [23,26,45,5,12,19,34,33,56,12,23,26,45], desc: "sharp electrical jump along a live channel" },
  { slug: "arteryroll", label: "Artery Roll", pattern: [36,35,3,14,25,28,47,7,14,21,36,35,3,14,25,28], desc: "broad current traveling through a major line" },
  { slug: "capillaryfizz", label: "Capillary Fizz", pattern: [49,9,16,23,38,37,5,16,27,30,49,9,16], desc: "fine branching sparks scattering at the edge" },
  { slug: "nodearc", label: "Node Arc", pattern: [7,18,29,32,51,11,18,25,40,4,7,18,29,32,51,11], desc: "junction point firing a tight electric bridge" },
  { slug: "branchfork", label: "Branch Fork", pattern: [20,27,42,6,9,20,31,34,53,13,20,27,42], desc: "charge splitting cleanly into two veins" },
  { slug: "pulsebeat", label: "Pulse Beat", pattern: [33,36,55,15,22,29,44,8,11,22,33,36,55,15,22,29], desc: "steady living rhythm carried by thunder" },
  { slug: "rootground", label: "Root Ground", pattern: [46,10,13,24,35,38,57,17,24,31,46,10,13], desc: "current sinking into the deepest anchor point" },
  { slug: "crownsnap", label: "Crown Snap", pattern: [4,19,26,33,48,12,15,26,37,5,4,19,26,33,48,12], desc: "bright discharge jumping from the highest point" },
  { slug: "synapseflash", label: "Synapse Flash", pattern: [17,28,39,7,6,21,28,35,50,14,17,28,39], desc: "quick cognitive spark across a tiny gap" },
  { slug: "chargeflow", label: "Charge Flow", pattern: [30,37,52,16,19,30,41,9,8,23,30,37,52,16,19,30], desc: "continuous electric stream moving without break" },
  { slug: "staticcreep", label: "Static Creep", pattern: [43,11,10,25,32,4,54,18,21,32,43,11,10], desc: "surface charge crawling across the skin" },
  { slug: "boltreturn", label: "Bolt Return", pattern: [56,20,23,34,45,13,12,27,34,6,56,20,23,34,45,13], desc: "rebound path left after the main strike" },
];

const grades: G[] = [
  { slug: "g0", label: "Faint", scale: 0.5 },
  { slug: "g1", label: "Whisper", scale: 0.673 },
  { slug: "g2", label: "Feather", scale: 0.847 },
  { slug: "g3", label: "Light", scale: 1.02 },
  { slug: "g4", label: "Soft", scale: 1.193 },
  { slug: "g5", label: "Gentle", scale: 1.367 },
  { slug: "g6", label: "Mild", scale: 1.54 },
  { slug: "g7", label: "Moderate", scale: 1.713 },
  { slug: "g8", label: "Medium", scale: 1.887 },
  { slug: "g9", label: "Standard", scale: 2.06 },
  { slug: "g10", label: "Balanced", scale: 2.233 },
  { slug: "g11", label: "Firm", scale: 2.407 },
  { slug: "g12", label: "Strong", scale: 2.58 },
  { slug: "g13", label: "Heavy", scale: 2.753 },
  { slug: "g14", label: "Intense", scale: 2.927 },
  { slug: "g15", label: "Powerful", scale: 3.1 },
];

const clamp = (v: number) => Math.max(2, Math.min(10000, Math.round(v)));
const build = (base: number[], scale: number, ti: number, mi: number): number[] =>
  base.map((ms, i) => {
    const drift = 1 + ti * 0.016 + mi * 0.011;
    return clamp(ms * scale * drift * (i % 2 === 0 ? 1.02 : 0.98));
  });

export const thunderveinPresets: HapticPreset[] = themes.flatMap((theme, ti) =>
  motifs.flatMap((motif, mi) =>
    grades.map((grade) => ({
      type: `thv-${theme.slug}-${motif.slug}-${grade.slug}`,
      label: `${theme.label} ${motif.label} ${grade.label}`,
      category: theme.category,
      pattern: build(motif.pattern, grade.scale, ti, mi),
      description: `${motif.desc} x ${theme.desc}`,
    }))
  )
);