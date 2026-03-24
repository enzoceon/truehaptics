import type { HapticCategory, HapticPreset } from "./haptics";

type T = { category: HapticCategory; slug: string; label: string; desc: string };
type M = { slug: string; label: string; pattern: number[]; desc: string };
type G = { slug: string; label: string; vib: number; gap: number };

const themes: T[] = [
  { category: "gladiator_pit", slug: "retiarius", label: "Retiarius", desc: "net-and-trident fighter tactics" },
  { category: "gladiator_pit", slug: "murmillo", label: "Murmillo", desc: "heavy sword-and-shield warrior" },
  { category: "chariot_arena", slug: "quadriga", label: "Quadriga", desc: "four-horse chariot at full speed" },
  { category: "chariot_arena", slug: "crash-turn", label: "Crash Turn", desc: "chariot collision at turning post" },
  { category: "legion_march", slug: "testudo", label: "Testudo", desc: "tortoise shield formation advance" },
  { category: "legion_march", slug: "pilum-volley", label: "Pilum Volley", desc: "javelin mass throw before charge" },
  { category: "arena_beast", slug: "lion-pit", label: "Lion Pit", desc: "big cat arena combat" },
  { category: "arena_beast", slug: "elephant-war", label: "Elephant War", desc: "war elephant rampage in arena" },
  { category: "coliseum_crowd", slug: "thumbs-down", label: "Thumbs Down", desc: "crowd baying for blood verdict" },
  { category: "coliseum_crowd", slug: "champion-chant", label: "Champion Chant", desc: "arena-shaking crowd adulation" },
];

const motifs: M[] = [
  {
    slug: "col-net-throw", label: "Net & Trident", desc: "retiarius casting net then striking with trident",
    pattern: [
      // Circling x light footwork
      8, 18, 10, 15, 8, 20, 12, 14, 10, 16, 8, 20,
      // Net spinning x building momentum
      5, 10, 8, 8, 10, 6, 12, 5, 15, 4, 18, 3, 20, 3,
      // NET CAST x spreading through air
      25, 2, 20, 3, 22, 2, 18, 4, 15, 5, 12, 6,
      // Entanglement x prey caught
      30, 3, 25, 4, 35, 2, 28, 3, 32, 3,
      // Trident strikes x triple point
      50, 5, 40, 8, 55, 4, 45, 6, 60, 3, 50, 5,
      // Victim struggling
      20, 5, 25, 4, 18, 6, 28, 3, 22, 5, 30, 3,
      // Final thrust
      70, 2, 55, 4, 65, 3, 50, 5,
      // Crowd reaction
      35, 3, 30, 4, 40, 2, 35, 3, 45, 2, 40, 3, 35, 4, 30, 5, 25, 8, 18, 12,
    ],
  },
  {
    slug: "col-chariot-race", label: "Chariot Race", desc: "seven-lap death race around the spina",
    pattern: [
      // Gates opening x spring-loaded
      40, 3, 30, 5, 35, 4,
      // Explosive start x four horses lunging
      25, 4, 28, 3, 30, 3, 33, 3, 35, 2, 38, 2, 40, 2,
      // First turn x wheels screaming
      45, 3, 35, 4, 50, 2, 40, 3,
      // Straightaway x full gallop rhythm
      20, 5, 20, 5, 22, 4, 22, 4, 24, 4, 24, 4, 26, 3, 26, 3,
      // Rival ramming x wheel to wheel
      40, 2, 50, 2, 35, 3, 45, 2, 55, 2,
      // Crash x chariot disintegrating
      80, 2, 60, 3, 70, 2, 50, 4, 40, 5,
      // Dodging wreckage
      30, 3, 20, 4, 35, 2, 25, 3, 30, 3,
      // Final lap x sprint finish
      28, 3, 30, 2, 32, 2, 35, 2, 38, 2, 40, 2, 42, 2, 45, 2,
      // Crossing finish line x victory
      55, 3, 50, 4, 45, 5, 40, 6, 35, 8,
      // Crowd eruption
      30, 4, 35, 3, 40, 2, 45, 2, 40, 3, 35, 4, 30, 5, 25, 8, 15, 15,
    ],
  },
  {
    slug: "col-shield-wall", label: "Shield Wall", desc: "legionary testudo formation under missile barrage",
    pattern: [
      // Formation command x centurion shouting
      30, 15, 35, 12,
      // Shields locking x interlocking wall
      20, 8, 22, 8, 20, 8, 25, 6, 22, 8, 25, 6, 28, 5,
      // Overhead shields raising
      15, 10, 18, 8, 20, 6, 22, 5, 25, 4,
      // Arrow volley hitting shields x rain of steel
      10, 3, 12, 3, 8, 4, 15, 2, 10, 3, 12, 3, 8, 4, 15, 2, 10, 3,
      // Second volley x heavier
      15, 2, 18, 2, 12, 3, 20, 2, 15, 2, 18, 2, 12, 3, 20, 2,
      // Rock bombardment x catapult stones
      50, 5, 40, 8, 55, 4, 45, 6,
      // Advancing under fire x step by step
      20, 15, 20, 15, 22, 14, 22, 14, 25, 12, 25, 12,
      // Reaching enemy x formation breaking into charge
      30, 8, 35, 6, 40, 4, 45, 3, 50, 2, 55, 2, 60, 2,
      // Melee x shield punching, gladius thrusting
      35, 3, 40, 2, 30, 4, 45, 2, 35, 3, 50, 2, 30, 4,
      // Victory x formation reforms
      25, 10, 20, 12, 25, 10, 20, 15, 15, 20,
    ],
  },
  {
    slug: "col-beast-hunt", label: "Beast Hunt", desc: "wild animal hunt spectacle in packed arena",
    pattern: [
      // Trap doors opening x animals released
      20, 10, 25, 8, 20, 12, 28, 6,
      // Lion roar x deep vibration
      40, 5, 50, 4, 60, 3, 50, 5, 40, 8,
      // Beast charging x raw power
      25, 5, 28, 4, 30, 3, 32, 3, 35, 2, 38, 2, 40, 2,
      // Hunter dodging x acrobatic escape
      15, 3, 20, 4, 10, 5, 25, 3, 12, 4,
      // Spear throw x javelin flying
      10, 8, 18, 5, 30, 3, 45, 2,
      // Hit x beast wounded
      60, 3, 45, 5, 50, 4, 40, 6,
      // Beast frenzy x wounded rage
      35, 2, 40, 2, 30, 3, 45, 2, 35, 2, 50, 2, 30, 3,
      // Final confrontation
      55, 2, 50, 3, 60, 2, 48, 3, 65, 2, 45, 4,
      // Kill x crowd cheers
      80, 2, 60, 4, 70, 3, 50, 5,
      // Dragging body from arena
      25, 15, 20, 18, 15, 22, 10, 30, 8, 40,
    ],
  },
  {
    slug: "col-naval-battle", label: "Naumachia", desc: "flooded arena naval battle with real warships",
    pattern: [
      // Arena flooding x water rushing in
      10, 10, 12, 8, 15, 6, 18, 5, 22, 4, 25, 3, 28, 3,
      // Ships entering x oars splashing
      15, 12, 15, 12, 18, 10, 18, 10, 20, 8, 20, 8,
      // Ram approach x building speed
      22, 8, 25, 6, 28, 5, 30, 4, 32, 3, 35, 3,
      // RAM IMPACT x hull splintering
      80, 2, 60, 3, 75, 2, 55, 4, 70, 3,
      // Boarding action x grappling hooks
      20, 5, 30, 4, 25, 5, 35, 3, 28, 4,
      // Deck combat x sword clashing
      35, 3, 30, 4, 40, 2, 35, 3, 45, 2, 30, 4,
      // Ship sinking x timbers cracking
      50, 4, 40, 6, 45, 5, 35, 8, 30, 10,
      // Swimmers drowning x armor dragging down
      15, 10, 12, 12, 10, 15, 8, 18, 5, 25,
      // Victory ship x triumphant
      30, 8, 35, 6, 40, 5, 45, 4, 50, 3,
      // Water draining x spectacle ends
      20, 12, 15, 15, 12, 20, 8, 28, 5, 40,
    ],
  },
  {
    slug: "col-execution", label: "Damnatio", desc: "condemned prisoners facing elaborate execution",
    pattern: [
      // Prisoner march x chains clanking
      10, 15, 8, 18, 10, 15, 12, 12, 10, 15, 8, 18,
      // Crowd jeering x hostile energy
      15, 5, 18, 4, 20, 3, 22, 3, 18, 5, 15, 6,
      // Mechanism activating x elaborate trap
      8, 10, 10, 8, 12, 6, 15, 5, 18, 4, 22, 3,
      // Dramatic pause x emperor's signal
      5, 50, 3, 60,
      // Execution device x swift and brutal
      60, 2, 50, 3, 70, 2, 45, 4,
      // Aftermath vibration
      30, 8, 25, 10, 20, 12, 15, 18, 10, 25,
      // Next condemned x cycle repeating
      10, 15, 8, 18, 10, 15, 12, 12,
      // Crowd reaction x mixed emotions
      20, 8, 15, 10, 25, 6, 18, 8, 22, 7,
      // Final ceremony
      30, 15, 25, 18, 20, 22, 15, 30, 10, 40,
    ],
  },
  {
    slug: "col-triumph", label: "Triumph Parade", desc: "victorious general's parade through Rome",
    pattern: [
      // Trumpets announcing x brass fanfare
      25, 20, 30, 18, 35, 15, 40, 12, 45, 10,
      // Legions marching x synchronized steps
      18, 12, 18, 12, 20, 10, 20, 10, 22, 8, 22, 8, 25, 6,
      // War spoils on wagons x treasure rattling
      10, 8, 12, 6, 15, 5, 10, 8, 14, 6, 18, 4,
      // Prisoners in chains x shuffling
      8, 15, 8, 15, 8, 15, 10, 12, 10, 12, 10, 12,
      // General's chariot x gold wheels on stone
      22, 10, 25, 8, 22, 12, 28, 6, 25, 8, 30, 5,
      // Crowd throwing flowers x joyous celebration
      5, 5, 8, 4, 5, 6, 10, 3, 8, 4, 12, 3, 10, 4,
      // Temple of Jupiter x ascending steps
      15, 20, 15, 18, 15, 16, 15, 14, 15, 12, 15, 10,
      // Sacrifice at altar x bull
      40, 5, 35, 8, 45, 4, 38, 6, 50, 3,
      // Gods appeased x thunder sign
      60, 3, 50, 5, 55, 4, 45, 6, 40, 8,
      // Feast begins x entire city celebrating
      20, 8, 25, 6, 30, 5, 28, 6, 22, 8, 18, 10, 12, 15,
    ],
  },
  {
    slug: "col-volcano-pompeii", label: "Vesuvius", desc: "eruption of Vesuvius burying Pompeii",
    pattern: [
      // Normal day x city sounds
      8, 15, 10, 12, 8, 18, 12, 10, 10, 14,
      // First tremors x something wrong
      15, 8, 12, 10, 18, 6, 14, 8, 20, 5,
      // Column of smoke x eruption begins
      25, 5, 30, 4, 35, 3, 40, 3, 45, 2, 50, 2, 55, 2,
      // Pumice rain x stones falling from sky
      15, 3, 18, 3, 20, 2, 15, 4, 22, 2, 18, 3, 25, 2,
      // Pyroclastic surge x wall of death
      60, 2, 70, 2, 80, 2, 90, 2, 100, 2, 110, 2,
      // Everything buried x instant preservation
      120, 2, 100, 3, 110, 2, 90, 3, 80, 4,
      // Falling roofs x buildings collapsing
      50, 3, 40, 5, 55, 3, 38, 5, 45, 4,
      // Silence x entire city gone
      20, 20, 15, 30, 10, 40, 5, 60, 3, 100,
      // Ash settling x centuries of sleep
      2, 150, 2, 200, 2, 300,
    ],
  },
  {
    slug: "col-spartacus", label: "Spartacus Revolt", desc: "gladiator uprising breaking free from bondage",
    pattern: [
      // Chains breaking x freedom
      40, 3, 30, 5, 45, 2, 35, 4, 50, 2,
      // Guards overwhelmed x surprise attack
      35, 3, 40, 2, 30, 4, 45, 2, 38, 3,
      // Arming with gladiator weapons
      20, 8, 25, 6, 22, 8, 28, 5, 25, 6,
      // Breaking out of ludus x gate smashing
      60, 2, 50, 3, 55, 3, 45, 4, 50, 3,
      // Running through streets x bare feet on stone
      15, 5, 15, 5, 18, 4, 18, 4, 20, 3, 20, 3,
      // Slave army growing x thousands joining
      10, 10, 12, 8, 15, 6, 18, 5, 22, 4, 25, 3, 30, 2,
      // Battle with legions x outnumbered but fierce
      35, 3, 40, 2, 30, 4, 45, 2, 35, 3, 50, 2, 38, 3,
      // Victory after victory
      50, 3, 45, 4, 55, 2, 48, 3, 60, 2, 52, 3,
      // Final battle x Crassus's legions
      40, 2, 50, 2, 35, 3, 55, 2, 40, 2, 60, 2, 35, 3,
      // Defeat x crucifixion road
      30, 10, 25, 15, 20, 20, 15, 30, 10, 40, 5, 60, 3, 100,
    ],
  },
  {
    slug: "col-arena-flood", label: "Arena Flood", desc: "coliseum flooding mechanism for sea battles",
    pattern: [
      // Sluice gates opening x underground channels
      12, 15, 15, 12, 18, 10, 22, 8, 25, 6,
      // Water rushing through hypogeum
      20, 5, 25, 4, 30, 3, 28, 4, 32, 3, 35, 2,
      // Arena floor flooding x rising water level
      15, 10, 18, 8, 20, 6, 22, 5, 25, 4, 28, 3,
      // Ships lowered in x crane mechanisms
      30, 8, 25, 10, 32, 6, 28, 8, 35, 5,
      // Water reaching battle depth
      18, 8, 20, 6, 18, 8, 22, 5, 20, 6, 18, 8,
      // Battle commencing x oars and rams
      25, 4, 30, 3, 28, 4, 32, 3, 35, 2, 30, 3,
      // Ship collision x dramatic impact
      60, 2, 50, 3, 55, 3, 45, 4,
      // Swimmers and fighters in water
      18, 5, 22, 4, 15, 6, 25, 3, 20, 5,
      // Draining x spectacle complete
      20, 10, 15, 12, 12, 15, 10, 18, 8, 22, 5, 30, 3, 40,
    ],
  },
];

const grades: G[] = [
  { slug: "pleb", label: "Plebeian", vib: 0.5, gap: 1.85 },
  { slug: "citizen", label: "Citizen", vib: 0.75, gap: 1.35 },
  { slug: "equite", label: "Equestrian", vib: 1.0, gap: 1.0 },
  { slug: "senator", label: "Senatorial", vib: 1.45, gap: 0.62 },
  { slug: "emperor", label: "Imperial", vib: 2.15, gap: 0.35 },
];

const clamp = (v: number) => Math.max(2, Math.min(10000, Math.round(v)));
const build = (base: number[], vib: number, gap: number, ti: number, mi: number): number[] =>
  base.map((ms, i) => {
    const drift = 1 + ti * 0.013 + mi * 0.015;
    return clamp(ms * (i % 2 === 0 ? vib : gap) * drift);
  });

export const coliseumPresets: HapticPreset[] = themes.flatMap((theme, ti) =>
  motifs.flatMap((motif, mi) =>
    grades.map((grade) => ({
      type: `col-${theme.slug}-${motif.slug}-${grade.slug}`,
      label: `${theme.label} ${motif.label} ${grade.label}`,
      category: theme.category,
      pattern: build(motif.pattern, grade.vib, grade.gap, ti, mi),
      description: `${motif.desc} x ${theme.desc} x ${grade.label.toLowerCase()} intensity`,
    }))
  )
);
