import type { HapticCategory, HapticPreset } from "./haptics";

/**
 * CIPHER CODE COLLECTION - 504 unique haptic presets
 * 12 themes x 7 motifs x 6 intensity grades = 504 presets
 */

type Theme = { category: HapticCategory; slug: string; label: string; desc: string };
type Motif = { slug: string; label: string; pattern: number[]; desc: string };
type Grade = { slug: string; label: string; vib: number; gap: number };

const themes: Theme[] = [
  { category: "cipher_code_cat" as any, slug: "encrypt", label: "Encryption", desc: "data scrambling" },
  { category: "cipher_code_cat" as any, slug: "decrypt", label: "Decryption", desc: "code breaking" },
  { category: "cipher_code_cat" as any, slug: "hash", label: "Hash", desc: "one-way transform" },
  { category: "cipher_code_cat" as any, slug: "firewall", label: "Firewall", desc: "barrier defense" },
  { category: "cipher_code_cat" as any, slug: "injection", label: "Injection", desc: "payload delivery" },
  { category: "cipher_code_cat" as any, slug: "brute_force", label: "Brute Force", desc: "exhaustive attempt" },
  { category: "cipher_code_cat" as any, slug: "zero_day", label: "Zero Day", desc: "unknown exploit" },
  { category: "cipher_code_cat" as any, slug: "patch", label: "Patch", desc: "vulnerability fix" },
  { category: "cipher_code_cat" as any, slug: "rootkit", label: "Rootkit", desc: "deep system infiltration" },
  { category: "cipher_code_cat" as any, slug: "trojan", label: "Trojan", desc: "disguised payload" },
  { category: "cipher_code_cat" as any, slug: "phishing", label: "Phishing", desc: "social engineering" },
  { category: "cipher_code_cat" as any, slug: "sandbox", label: "Sandbox", desc: "isolated execution" },
];

const motifs: Motif[] = [
  {
    slug: "cascade",
    label: "Cascade",
    desc: "flowing energy descent through layers",
    pattern: [20, 40, 39, 38, 53, 32, 59, 24, 56, 15, 43, 25, 25, 33, 34, 38, 50, 39, 59, 37],
  },
  {
    slug: "pulse",
    label: "Pulse",
    desc: "rhythmic heartbeat of power",
    pattern: [3, 86, 94, 8, 118, 8, 80, 3, 77, 6, 57, 5, 72, 8, 112, 3, 32, 16, 11, 17, 38, 21, 22, 21, 17, 24, 30, 29, 14, 25],
  },
  {
    slug: "shatter",
    label: "Shatter",
    desc: "explosive fragmentation burst",
    pattern: [5, 33, 6, 51, 19, 36, 22, 21, 21, 35, 44, 37, 38, 38, 37, 46, 60, 23, 40, 3],
  },
  {
    slug: "bloom",
    label: "Bloom",
    desc: "organic growth and expansion",
    pattern: [20, 40, 39, 38, 53, 32, 59, 24, 56, 15, 43, 25, 25, 33, 34, 38, 50, 39, 59, 37, 58, 31],
  },
  {
    slug: "tremor",
    label: "Tremor",
    desc: "deep underground vibration building",
    pattern: [4, 67, 53, 4, 108, 6, 106, 8, 49, 7, 46, 4, 95, 3, 47, 5, 14, 17, 21, 26, 29, 20, 26, 21, 10, 28, 14, 11, 39, 20, 34, 26],
  },
  {
    slug: "spiral",
    label: "Spiral",
    desc: "matter rotating inward with velocity",
    pattern: [20, 40, 39, 38, 53, 32, 59, 24, 56, 15, 43, 25, 25, 33, 34, 38, 50, 39, 59, 37, 58, 31, 48, 22, 31, 17, 28, 26],
  },
  {
    slug: "impact",
    label: "Impact",
    desc: "sudden collision and aftermath",
    pattern: [3, 82, 110, 5, 68, 7, 109, 7, 118, 3, 46, 8, 50, 6, 55, 4, 38, 25, 16, 18, 15, 14, 18, 29, 20, 26, 11, 20],
  },
];

const grades: Grade[] = [
  { slug: "whisper", label: "Whisper", vib: 0.56, gap: 1.79 },
  { slug: "murmur", label: "Murmur", vib: 0.95, gap: 1.46 },
  { slug: "steady", label: "Steady", vib: 1.3, gap: 1.24 },
  { slug: "surge", label: "Surge", vib: 1.83, gap: 0.97 },
  { slug: "fury", label: "Fury", vib: 2.06, gap: 0.76 },
  { slug: "apex", label: "Apex", vib: 2.74, gap: 0.42 },
];

const clamp = (v: number) => Math.max(2, Math.min(10000, Math.round(v)));

const build = (base: number[], vib: number, gap: number, ti: number, mi: number): number[] =>
  base.map((ms, i) => {
    const drift = 1 + ti * 0.018 + mi * 0.012;
    return clamp(ms * (i % 2 === 0 ? vib : gap) * drift);
  });

export const cipher_codePresets: HapticPreset[] = themes.flatMap((theme, ti) =>
  motifs.flatMap((motif, mi) =>
    grades.map((grade) => ({
      type: `cip-${theme.slug}-${motif.slug}-${grade.slug}`,
      label: `${theme.label} ${motif.label} ${grade.label}`,
      category: theme.category,
      pattern: build(motif.pattern, grade.vib, grade.gap, ti, mi),
      description: `${motif.desc} - ${theme.desc} - ${grade.label.toLowerCase()} intensity`,
    })))
  )
);