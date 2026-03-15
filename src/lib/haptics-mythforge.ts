import type { HapticCategory, HapticPreset } from "./haptics";

type T = { category: HapticCategory; slug: string; label: string; desc: string };
type M = { slug: string; label: string; pattern: number[]; desc: string };
type G = { slug: string; label: string; vib: number; gap: number };

const themes: T[] = [
  { category: "enchantment", slug: "spell-weave", label: "Spell Weave", desc: "arcane threads binding reality" },
  { category: "enchantment", slug: "rune-carve", label: "Rune Carve", desc: "ancient runes burning into stone" },
  { category: "golem", slug: "clay-form", label: "Clay Form", desc: "animated earth taking humanoid shape" },
  { category: "golem", slug: "stone-walk", label: "Stone Walk", desc: "massive stone creature's footsteps" },
  { category: "phoenix_rise", slug: "immolation", label: "Immolation", desc: "self-igniting in sacred fire" },
  { category: "phoenix_rise", slug: "rebirth-ash", label: "Rebirth", desc: "rising renewed from ashes" },
  { category: "shadow_realm", slug: "void-walk", label: "Void Walk", desc: "traversing plane of shadows" },
  { category: "shadow_realm", slug: "dark-summon", label: "Dark Summon", desc: "calling entity from shadow plane" },
  { category: "arcane_rift", slug: "reality-tear", label: "Reality Tear", desc: "ripping hole between dimensions" },
  { category: "arcane_rift", slug: "mana-storm", label: "Mana Storm", desc: "wild magic storm distorting reality" },
];

const motifs: M[] = [
  {
    slug: "mf-incantation", label: "Incantation", desc: "five-minute spell casting building to reality-altering climax",
    pattern: [
      // Gathering mana — drawing from ley lines
      3, 50, 5, 45, 3, 55, 8, 38, 5, 48, 3, 55,
      // First words of power — ancient language
      10, 30, 8, 35, 12, 25, 10, 32, 15, 22, 12, 28,
      // Magical energy coalescing — visible sparks
      18, 18, 15, 22, 20, 15, 18, 18, 22, 12, 20, 15, 25, 10,
      // Spell matrix forming — geometric patterns in air
      28, 8, 25, 10, 30, 6, 28, 8, 32, 5, 30, 6, 35, 5,
      // Power surge — losing control briefly
      45, 3, 35, 5, 50, 2, 38, 4, 55, 2, 40, 4,
      // Regaining control — mastery over chaos
      30, 8, 25, 10, 28, 8, 22, 12, 25, 10, 20, 14,
      // Final verse — ultimate power word
      35, 5, 40, 4, 45, 3, 50, 3, 55, 2, 60, 2, 65, 2,
      // SPELL RELEASE — reality bending
      80, 2, 70, 3, 90, 2, 75, 3, 95, 2, 80, 2,
      // Effect propagating — transformation wave
      60, 4, 50, 5, 45, 6, 38, 8, 30, 10, 22, 15,
      // Mana settling — new reality established
      15, 20, 10, 30, 8, 40, 5, 55, 3, 80, 2, 120,
    ],
  },
  {
    slug: "mf-golem-awaken", label: "Golem Awakening", desc: "clay giant given life through forbidden ritual",
    pattern: [
      // Sculpting — forming the body
      10, 15, 12, 12, 10, 18, 15, 10, 12, 14, 10, 18,
      // Inscribing the word of power — emet
      5, 25, 8, 20, 12, 15, 8, 22, 5, 28,
      // Ritual chanting — seven circles walked
      18, 15, 15, 18, 18, 15, 20, 12, 18, 15, 22, 10, 20, 12,
      // Life force transferring — creator weakening
      25, 10, 22, 12, 28, 8, 25, 10, 30, 6, 28, 8,
      // FIRST HEARTBEAT — clay begins to pulse
      40, 30, 35, 35, 40, 28, 42, 25, 40, 30,
      // Eyes opening — glowing with inner fire
      15, 8, 20, 6, 25, 5, 30, 4, 35, 3, 40, 3,
      // Standing — earth trembling
      50, 5, 45, 6, 55, 4, 48, 5, 60, 3, 52, 4,
      // First step — ground cracking
      70, 3, 60, 15, 75, 3, 55, 18,
      // Walking — massive rhythmic footfalls
      65, 20, 60, 22, 65, 18, 62, 20, 68, 16,
      // Obedient halt — awaiting command
      50, 10, 40, 15, 30, 20, 20, 30, 10, 50,
    ],
  },
  {
    slug: "mf-phoenix-cycle", label: "Phoenix Cycle", desc: "death by fire and miraculous rebirth from ashes",
    pattern: [
      // Old phoenix weakening — flame dimming
      30, 20, 25, 25, 22, 28, 18, 32, 15, 38, 12, 42,
      // Final flight — one last soar
      20, 10, 25, 8, 30, 6, 35, 5, 40, 4, 35, 5, 30, 6,
      // Self-immolation — choosing the flame
      8, 8, 12, 6, 18, 4, 25, 3, 35, 2, 45, 2, 55, 2,
      // INFERNO — consumed completely
      70, 2, 80, 2, 90, 2, 100, 2, 110, 2, 120, 2,
      // Burning to ash — disintegration
      100, 3, 80, 4, 60, 5, 40, 8, 20, 12, 10, 20,
      // Ash pile — complete stillness
      3, 100, 2, 120, 3, 80,
      // First spark — rebirth beginning
      5, 60, 8, 50, 5, 65,
      // Ember growing — new life kindling
      10, 35, 15, 28, 20, 22, 25, 18, 30, 14,
      // REBIRTH — explosion of new fire
      45, 3, 55, 2, 65, 2, 75, 2, 85, 2, 95, 2,
      // New phoenix — magnificent first cry
      80, 4, 70, 5, 60, 6, 50, 8, 40, 10, 30, 15, 20, 20,
    ],
  },
  {
    slug: "mf-portal-open", label: "Portal Opening", desc: "tearing a doorway between worlds",
    pattern: [
      // Drawing the circle — marking boundaries
      8, 20, 10, 18, 8, 22, 12, 15, 10, 18, 8, 22,
      // Activating anchor points — four corners
      25, 10, 20, 15, 25, 10, 20, 15,
      // Energy flowing along lines — connecting points
      15, 8, 18, 6, 22, 5, 25, 4, 28, 3, 30, 3,
      // Circle completing — seal forming
      35, 3, 30, 4, 38, 2, 32, 3, 40, 2,
      // Reality weakening at center — membrane thinning
      20, 5, 25, 4, 22, 5, 28, 3, 25, 4, 30, 3,
      // TEAR — barrier breaking
      55, 2, 65, 2, 75, 2, 85, 2, 95, 2,
      // Portal stabilizing — swirling vortex
      40, 4, 35, 5, 42, 3, 38, 4, 45, 3, 40, 4,
      // Other world visible — alien vibrations bleeding through
      30, 6, 25, 8, 35, 5, 28, 6, 32, 5, 22, 8,
      // Stable gateway — humming with power
      25, 8, 25, 8, 28, 6, 28, 6, 25, 8, 25, 8,
      // Entity approaching from other side
      10, 15, 15, 12, 20, 10, 25, 8, 30, 6, 35, 5, 40, 4, 45, 3,
    ],
  },
  {
    slug: "mf-dragon-forge", label: "Dragon Forge", desc: "dragon breathing fire to forge legendary weapon",
    pattern: [
      // Dragon approaching forge — massive footsteps
      50, 25, 45, 28, 50, 22, 48, 25, 52, 20,
      // Deep inhale — chest expanding
      8, 15, 10, 12, 15, 10, 20, 8, 25, 6, 30, 5, 35, 4,
      // DRAGON FIRE — sustained blast
      60, 2, 65, 2, 70, 2, 75, 2, 80, 2, 85, 2, 80, 2, 75, 2, 70, 2,
      // Metal melting — ore becoming liquid
      40, 5, 35, 6, 45, 4, 38, 5, 42, 4,
      // Dwarf master hammering — shaping in fire
      50, 8, 45, 10, 52, 6, 48, 8, 55, 5, 50, 6,
      // Quenching in dragon blood — explosive hiss
      70, 2, 40, 5, 20, 10, 10, 20, 5, 30,
      // Enchantment binding — runes glowing
      15, 12, 20, 10, 25, 8, 20, 10, 15, 14,
      // Weapon completed — vibrating with power
      30, 5, 28, 6, 32, 4, 30, 5, 35, 4, 32, 5,
      // Test swing — air splitting
      5, 5, 12, 3, 25, 2, 40, 2, 60, 2, 40, 3, 25, 5,
      // Weapon singing — permanent magical hum
      18, 10, 15, 12, 18, 10, 20, 8, 18, 10, 15, 12, 10, 18,
    ],
  },
  {
    slug: "mf-necromancy", label: "Necromancy", desc: "raising an army of the dead from ancient battlefield",
    pattern: [
      // Midnight approach — graveyard silence
      3, 60, 5, 50, 3, 65, 5, 48,
      // Dark ritual beginning — blood offerings
      10, 25, 8, 30, 12, 22, 10, 28, 15, 18,
      // Death energy gathering — cold spreading
      18, 15, 15, 18, 20, 12, 18, 15, 22, 10,
      // Ground stirring — something beneath
      8, 10, 10, 8, 12, 6, 8, 10, 15, 5, 10, 8,
      // Hands breaking through earth — one by one
      25, 8, 20, 10, 28, 6, 22, 8, 30, 5, 25, 6,
      // Skeletons rising — armor rattling
      15, 5, 18, 4, 15, 6, 20, 3, 18, 4, 22, 3, 20, 4,
      // Army forming — hundreds standing
      25, 4, 28, 3, 30, 3, 32, 2, 35, 2, 38, 2, 40, 2,
      // Eyes igniting — green fire
      10, 5, 12, 4, 15, 3, 18, 3, 20, 2, 22, 2,
      // March command — undead army moving
      20, 10, 20, 10, 22, 8, 22, 8, 25, 6, 25, 6,
      // Relentless advance — never stopping
      28, 5, 28, 5, 28, 5, 30, 4, 30, 4, 30, 4, 32, 3, 32, 3,
    ],
  },
  {
    slug: "mf-time-spell", label: "Chronomancy", desc: "time manipulation spell freezing and rewinding reality",
    pattern: [
      // Normal flow — regular time
      15, 15, 15, 15, 15, 15, 15, 15, 15, 15,
      // Spell beginning — time wobbling
      15, 18, 15, 12, 15, 20, 15, 10, 15, 22,
      // Time SLOWING — stretching moments
      15, 25, 15, 30, 15, 40, 15, 50, 15, 65,
      // FROZEN — time stopped
      3, 150, 2, 200,
      // Rewinding — events playing backward
      20, 8, 18, 10, 22, 6, 20, 8, 25, 5, 22, 6, 28, 4,
      // Faster rewind — history scrolling
      30, 3, 28, 4, 32, 2, 30, 3, 35, 2, 32, 3, 38, 2,
      // Arriving at target moment — lock
      40, 2, 35, 3, 45, 2, 38, 3,
      // TIME RESUME — reality snapping forward
      60, 2, 50, 3, 55, 2, 45, 4, 50, 3,
      // New timeline establishing
      25, 10, 20, 12, 18, 15, 15, 18, 12, 22,
      // Normal flow restored — but different
      15, 15, 15, 15, 15, 15, 15, 15,
    ],
  },
  {
    slug: "mf-elemental-summon", label: "Elemental Summon", desc: "conjuring all four elementals simultaneously",
    pattern: [
      // Earth element — trembling ground
      30, 10, 25, 12, 35, 8, 28, 10, 32, 8,
      // Water element — crashing waves
      15, 8, 20, 6, 25, 5, 20, 6, 15, 8, 22, 5,
      // Fire element — explosive bursts
      40, 3, 35, 4, 45, 2, 38, 3, 50, 2,
      // Air element — howling wind gusts
      8, 6, 12, 4, 18, 3, 25, 2, 18, 3, 12, 4, 8, 6,
      // Elements COMBINING — chaos of power
      35, 3, 20, 4, 45, 2, 15, 5, 50, 2, 22, 3, 40, 2,
      // Elemental titan forming — all four merged
      55, 3, 50, 4, 60, 2, 52, 3, 65, 2, 58, 3,
      // Titan standing — colossal presence
      70, 4, 65, 5, 75, 3, 68, 4, 72, 3,
      // Power demonstration — landscape reshaping
      80, 2, 60, 3, 70, 2, 50, 4, 75, 2, 55, 3,
      // Binding complete — elemental under control
      40, 8, 35, 10, 30, 12, 25, 15, 20, 18,
      // Elemental patrol — rhythmic earth-shaking steps
      45, 15, 42, 18, 45, 14, 48, 12, 45, 15,
    ],
  },
  {
    slug: "mf-world-tree", label: "World Tree", desc: "Yggdrasil connecting nine realms pulsing with cosmic energy",
    pattern: [
      // Roots in underworld — deep slow pulse
      20, 50, 15, 60, 20, 45, 18, 55, 22, 42,
      // Trunk — life force ascending
      25, 30, 22, 35, 28, 25, 25, 30, 30, 22, 28, 25,
      // Branches reaching — spreading across sky
      15, 15, 18, 12, 22, 10, 25, 8, 18, 12, 15, 15,
      // Leaves — countless rustling
      5, 5, 8, 4, 5, 6, 10, 3, 8, 4, 5, 5, 8, 4, 5, 6,
      // Realm connections pulsing — Asgard
      35, 8, 30, 10, 38, 6, 32, 8,
      // Midgard — mortal realm
      20, 12, 18, 15, 22, 10, 20, 12,
      // Niflheim — ice realm
      10, 30, 8, 35, 12, 25, 10, 30,
      // Muspelheim — fire realm
      40, 5, 35, 6, 45, 4, 38, 5, 42, 4,
      // All nine realms synchronized — cosmic heartbeat
      30, 15, 30, 15, 35, 12, 35, 12, 40, 10, 40, 10,
      // Eternal cycle — never ending
      25, 18, 20, 22, 25, 18, 22, 20, 25, 18, 20, 22, 15, 30,
    ],
  },
  {
    slug: "mf-wish-spell", label: "Wish", desc: "casting the most powerful spell — reshaping reality itself",
    pattern: [
      // Years of preparation — gathering components
      5, 40, 8, 35, 5, 45, 10, 30, 8, 38,
      // Perfect alignment — stars, moon, ley lines
      12, 25, 15, 20, 12, 28, 18, 18, 15, 22,
      // Speaking the Wish — every syllable costs life force
      20, 15, 18, 18, 25, 12, 22, 15, 28, 10, 25, 12,
      // Reality LISTENING — universe paying attention
      30, 8, 28, 10, 35, 6, 30, 8, 38, 5, 32, 6,
      // Cosmic weight — carrying the wish
      40, 5, 38, 6, 42, 4, 40, 5, 45, 3, 42, 4,
      // GRANTED — reality restructuring
      55, 2, 65, 2, 75, 2, 85, 2, 95, 2, 105, 2, 115, 2,
      // Shockwave — changes propagating through existence
      100, 3, 80, 4, 90, 3, 70, 5, 80, 4, 60, 6,
      // New reality settling — everything different
      45, 8, 35, 10, 30, 12, 25, 15, 20, 18,
      // Cost — caster's life force draining
      15, 22, 12, 28, 10, 35, 8, 42, 5, 55, 3, 75,
      // Silence — was it worth it?
      2, 200, 2, 300,
    ],
  },
];

const grades: G[] = [
  { slug: "cantrip", label: "Cantrip", vib: 0.45, gap: 2.0 },
  { slug: "spell", label: "Spell", vib: 0.72, gap: 1.42 },
  { slug: "ritual", label: "Ritual", vib: 1.0, gap: 1.0 },
  { slug: "epic-magic", label: "Epic", vib: 1.48, gap: 0.6 },
  { slug: "wish-tier", label: "Wish", vib: 2.2, gap: 0.32 },
];

const clamp = (v: number) => Math.max(2, Math.min(10000, Math.round(v)));
const build = (base: number[], vib: number, gap: number, ti: number, mi: number): number[] =>
  base.map((ms, i) => {
    const drift = 1 + ti * 0.012 + mi * 0.016;
    return clamp(ms * (i % 2 === 0 ? vib : gap) * drift);
  });

export const mythforgePresets: HapticPreset[] = themes.flatMap((theme, ti) =>
  motifs.flatMap((motif, mi) =>
    grades.map((grade) => ({
      type: `mf-${theme.slug}-${motif.slug}-${grade.slug}`,
      label: `${theme.label} ${motif.label} ${grade.label}`,
      category: theme.category,
      pattern: build(motif.pattern, grade.vib, grade.gap, ti, mi),
      description: `${motif.desc} — ${theme.desc} — ${grade.label.toLowerCase()} power`,
    }))
  )
);
