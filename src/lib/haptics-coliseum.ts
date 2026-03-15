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
      // Circling — light footwork
      8, 18, 10, 15, 8, 20, 12, 14, 10, 16, 8, 20,
      // Net spinning — building momentum
      5, 10, 8, 8, 10, 6, 12, 5, 15, 4, 18, 3, 20, 3,
      // NET CAST — spreading through air
      25, 2, 20, 3, 22, 2, 18, 4, 15, 5, 12, 6,
      // Entanglement — prey caught
      30, 3, 25, 4, 35, 2, 28, 3, 32, 3,
      // Trident strikes — triple point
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
      // Gates opening — spring-loaded
      40, 3, 30, 5, 35, 4,
      // Explosive start — four horses lunging
      25, 4, 28, 3, 30, 3, 33, 3, 35, 2, 38, 2, 40, 2,
      // First turn — wheels screaming
      45, 3, 35, 4, 50, 2, 40, 3,
      // Straightaway — full gallop rhythm
      20, 5, 20, 5, 22, 4, 22, 4, 24, 4, 24, 4, 26, 3, 26, 3,
      // Rival ramming — wheel to wheel
      40, 2, 50, 2, 35, 3, 45, 2, 55, 2,
      // Crash — chariot disintegrating
      80, 2, 60, 3, 70, 2, 50, 4, 40, 5,
      // Dodging wreckage
      30, 3, 20, 4, 35, 2, 25, 3, 30, 3,
      // Final lap — sprint finish
      28, 3, 30, 2, 32, 2, 35, 2, 38, 2, 40, 2, 42, 2, 45, 2,
      // Crossing finish line — victory
      55, 3, 50, 4, 45, 5, 40, 6, 35, 8,
      // Crowd eruption
      30, 4, 35, 3, 40, 2, 45, 2, 40, 3, 35, 4, 30, 5, 25, 8, 15, 15,
    ],
  },
  {
    slug: "col-shield-wall", label: "Shield Wall", desc: "legionary testudo formation under missile barrage",
    pattern: [
      // Formation command — centurion shouting
      30, 15, 35, 12,
      // Shields locking — interlocking wall
      20, 8, 22, 8, 20, 8, 25, 6, 22, 8, 25, 6, 28, 5,
      // Overhead shields raising
      15, 10, 18, 8, 20, 6, 22, 5, 25, 4,
      // Arrow volley hitting shields — rain of steel
      10, 3, 12, 3, 8, 4, 15, 2, 10, 3, 12, 3, 8, 4, 15, 2, 10, 3,
      // Second volley — heavier
      15, 2, 18, 2, 12, 3, 20, 2, 15, 2, 18, 2, 12, 3, 20, 2,
      // Rock bombardment — catapult stones
      50, 5, 40, 8, 55, 4, 45, 6,
      // Advancing under fire — step by step
      20, 15, 20, 15, 22, 14, 22, 14, 25, 12, 25, 12,
      // Reaching enemy — formation breaking into charge
      30, 8, 35, 6, 40, 4, 45, 3, 50, 2, 55, 2, 60, 2,
      // Melee — shield punching, gladius thrusting
      35, 3, 40, 2, 30, 4, 45, 2, 35, 3, 50, 2, 30, 4,
      // Victory — formation reforms
      25, 10, 20, 12, 25, 10, 20, 15, 15, 20,
    ],
  },
  {
    slug: "col-beast-hunt", label: "Beast Hunt", desc: "wild animal hunt spectacle in packed arena",
    pattern: [
      // Trap doors opening — animals released
      20, 10, 25, 8, 20, 12, 28, 6,
      // Lion roar — deep vibration
      40, 5, 50, 4, 60, 3, 50, 5, 40, 8,
      // Beast charging — raw power
      25, 5, 28, 4, 30, 3, 32, 3, 35, 2, 38, 2, 40, 2,
      // Hunter dodging — acrobatic escape
      15, 3, 20, 4, 10, 5, 25, 3, 12, 4,
      // Spear throw — javelin flying
      10, 8, 18, 5, 30, 3, 45, 2,
      // Hit — beast wounded
      60, 3, 45, 5, 50, 4, 40, 6,
      // Beast frenzy — wounded rage
      35, 2, 40, 2, 30, 3, 45, 2, 35, 2, 50, 2, 30, 3,
      // Final confrontation
      55, 2, 50, 3, 60, 2, 48, 3, 65, 2, 45, 4,
      // Kill — crowd cheers
      80, 2, 60, 4, 70, 3, 50, 5,
      // Dragging body from arena
      25, 15, 20, 18, 15, 22, 10, 30, 8, 40,
    ],
  },
  {
    slug: "col-naval-battle", label: "Naumachia", desc: "flooded arena naval battle with real warships",
    pattern: [
      // Arena flooding — water rushing in
      10, 10, 12, 8, 15, 6, 18, 5, 22, 4, 25, 3, 28, 3,
      // Ships entering — oars splashing
      15, 12, 15, 12, 18, 10, 18, 10, 20, 8, 20, 8,
      // Ram approach — building speed
      22, 8, 25, 6, 28, 5, 30, 4, 32, 3, 35, 3,
      // RAM IMPACT — hull splintering
      80, 2, 60, 3, 75, 2, 55, 4, 70, 3,
      // Boarding action — grappling hooks
      20, 5, 30, 4, 25, 5, 35, 3, 28, 4,
      // Deck combat — sword clashing
      35, 3, 30, 4, 40, 2, 35, 3, 45, 2, 30, 4,
      // Ship sinking — timbers cracking
      50, 4, 40, 6, 45, 5, 35, 8, 30, 10,
      // Swimmers drowning — armor dragging down
      15, 10, 12, 12, 10, 15, 8, 18, 5, 25,
      // Victory ship — triumphant
      30, 8, 35, 6, 40, 5, 45, 4, 50, 3,
      // Water draining — spectacle ends
      20, 12, 15, 15, 12, 20, 8, 28, 5, 40,
    ],
  },
  {
    slug: "col-execution", label: "Damnatio", desc: "condemned prisoners facing elaborate execution",
    pattern: [
      // Prisoner march — chains clanking
      10, 15, 8, 18, 10, 15, 12, 12, 10, 15, 8, 18,
      // Crowd jeering — hostile energy
      15, 5, 18, 4, 20, 3, 22, 3, 18, 5, 15, 6,
      // Mechanism activating — elaborate trap
      8, 10, 10, 8, 12, 6, 15, 5, 18, 4, 22, 3,
      // Dramatic pause — emperor's signal
      5, 50, 3, 60,
      // Execution device — swift and brutal
      60, 2, 50, 3, 70, 2, 45, 4,
      // Aftermath vibration
      30, 8, 25, 10, 20, 12, 15, 18, 10, 25,
      // Next condemned — cycle repeating
      10, 15, 8, 18, 10, 15, 12, 12,
      // Crowd reaction — mixed emotions
      20, 8, 15, 10, 25, 6, 18, 8, 22, 7,
      // Final ceremony
      30, 15, 25, 18, 20, 22, 15, 30, 10, 40,
    ],
  },
  {
    slug: "col-triumph", label: "Triumph Parade", desc: "victorious general's parade through Rome",
    pattern: [
      // Trumpets announcing — brass fanfare
      25, 20, 30, 18, 35, 15, 40, 12, 45, 10,
      // Legions marching — synchronized steps
      18, 12, 18, 12, 20, 10, 20, 10, 22, 8, 22, 8, 25, 6,
      // War spoils on wagons — treasure rattling
      10, 8, 12, 6, 15, 5, 10, 8, 14, 6, 18, 4,
      // Prisoners in chains — shuffling
      8, 15, 8, 15, 8, 15, 10, 12, 10, 12, 10, 12,
      // General's chariot — gold wheels on stone
      22, 10, 25, 8, 22, 12, 28, 6, 25, 8, 30, 5,
      // Crowd throwing flowers — joyous celebration
      5, 5, 8, 4, 5, 6, 10, 3, 8, 4, 12, 3, 10, 4,
      // Temple of Jupiter — ascending steps
      15, 20, 15, 18, 15, 16, 15, 14, 15, 12, 15, 10,
      // Sacrifice at altar — bull
      40, 5, 35, 8, 45, 4, 38, 6, 50, 3,
      // Gods appeased — thunder sign
      60, 3, 50, 5, 55, 4, 45, 6, 40, 8,
      // Feast begins — entire city celebrating
      20, 8, 25, 6, 30, 5, 28, 6, 22, 8, 18, 10, 12, 15,
    ],
  },
  {
    slug: "col-volcano-pompeii", label: "Vesuvius", desc: "eruption of Vesuvius burying Pompeii",
    pattern: [
      // Normal day — city sounds
      8, 15, 10, 12, 8, 18, 12, 10, 10, 14,
      // First tremors — something wrong
      15, 8, 12, 10, 18, 6, 14, 8, 20, 5,
      // Column of smoke — eruption begins
      25, 5, 30, 4, 35, 3, 40, 3, 45, 2, 50, 2, 55, 2,
      // Pumice rain — stones falling from sky
      15, 3, 18, 3, 20, 2, 15, 4, 22, 2, 18, 3, 25, 2,
      // Pyroclastic surge — wall of death
      60, 2, 70, 2, 80, 2, 90, 2, 100, 2, 110, 2,
      // Everything buried — instant preservation
      120, 2, 100, 3, 110, 2, 90, 3, 80, 4,
      // Falling roofs — buildings collapsing
      50, 3, 40, 5, 55, 3, 38, 5, 45, 4,
      // Silence — entire city gone
      20, 20, 15, 30, 10, 40, 5, 60, 3, 100,
      // Ash settling — centuries of sleep
      2, 150, 2, 200, 2, 300,
    ],
  },
  {
    slug: "col-spartacus", label: "Spartacus Revolt", desc: "gladiator uprising breaking free from bondage",
    pattern: [
      // Chains breaking — freedom
      40, 3, 30, 5, 45, 2, 35, 4, 50, 2,
      // Guards overwhelmed — surprise attack
      35, 3, 40, 2, 30, 4, 45, 2, 38, 3,
      // Arming with gladiator weapons
      20, 8, 25, 6, 22, 8, 28, 5, 25, 6,
      // Breaking out of ludus — gate smashing
      60, 2, 50, 3, 55, 3, 45, 4, 50, 3,
      // Running through streets — bare feet on stone
      15, 5, 15, 5, 18, 4, 18, 4, 20, 3, 20, 3,
      // Slave army growing — thousands joining
      10, 10, 12, 8, 15, 6, 18, 5, 22, 4, 25, 3, 30, 2,
      // Battle with legions — outnumbered but fierce
      35, 3, 40, 2, 30, 4, 45, 2, 35, 3, 50, 2, 38, 3,
      // Victory after victory
      50, 3, 45, 4, 55, 2, 48, 3, 60, 2, 52, 3,
      // Final battle — Crassus's legions
      40, 2, 50, 2, 35, 3, 55, 2, 40, 2, 60, 2, 35, 3,
      // Defeat — crucifixion road
      30, 10, 25, 15, 20, 20, 15, 30, 10, 40, 5, 60, 3, 100,
    ],
  },
  {
    slug: "col-arena-flood", label: "Arena Flood", desc: "coliseum flooding mechanism for sea battles",
    pattern: [
      // Sluice gates opening — underground channels
      12, 15, 15, 12, 18, 10, 22, 8, 25, 6,
      // Water rushing through hypogeum
      20, 5, 25, 4, 30, 3, 28, 4, 32, 3, 35, 2,
      // Arena floor flooding — rising water level
      15, 10, 18, 8, 20, 6, 22, 5, 25, 4, 28, 3,
      // Ships lowered in — crane mechanisms
      30, 8, 25, 10, 32, 6, 28, 8, 35, 5,
      // Water reaching battle depth
      18, 8, 20, 6, 18, 8, 22, 5, 20, 6, 18, 8,
      // Battle commencing — oars and rams
      25, 4, 30, 3, 28, 4, 32, 3, 35, 2, 30, 3,
      // Ship collision — dramatic impact
      60, 2, 50, 3, 55, 3, 45, 4,
      // Swimmers and fighters in water
      18, 5, 22, 4, 15, 6, 25, 3, 20, 5,
      // Draining — spectacle complete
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
      description: `${motif.desc} — ${theme.desc} — ${grade.label.toLowerCase()} intensity`,
    }))
  )
);
