import type { HapticCategory, HapticPreset } from "./haptics";

type T = { category: HapticCategory; slug: string; label: string; desc: string };
type M = { slug: string; label: string; pattern: number[]; desc: string };
type G = { slug: string; label: string; vib: number; gap: number };

const themes: T[] = [
  { category: "medieval_siege", slug: "trebuchet", label: "Trebuchet", desc: "massive siege engine launching" },
  { category: "medieval_siege", slug: "battering-ram", label: "Battering Ram", desc: "iron-capped ram splintering gate" },
  { category: "roman_arena", slug: "gladiator", label: "Gladiator", desc: "arena combat to the death" },
  { category: "roman_arena", slug: "chariot-race", label: "Chariot Race", desc: "thundering chariot wheels in coliseum" },
  { category: "pyramid_build", slug: "stone-drag", label: "Stone Drag", desc: "million-ton limestone block hauling" },
  { category: "pyramid_build", slug: "ramp-ascent", label: "Ramp Ascent", desc: "inclined ramp construction skyward" },
  { category: "silk_road", slug: "caravan", label: "Caravan", desc: "thousand-camel trade caravan crossing desert" },
  { category: "silk_road", slug: "bazaar", label: "Bazaar", desc: "ancient marketplace haggling cacophony" },
  { category: "viking_saga", slug: "longship", label: "Longship", desc: "dragon-prowed warship cutting North Sea" },
  { category: "viking_saga", slug: "berserker", label: "Berserker", desc: "frenzied warrior battle trance" },
];

const motifs: M[] = [
  {
    slug: "chr-siege-assault", label: "Siege Assault", desc: "full castle siege from dawn preparations to wall breach",
    pattern: [
      // Dawn drums x war drums awakening army
      30, 50, 30, 50, 30, 50, 35, 45, 35, 45, 40, 40, 40, 40, 45, 35,
      // Army marching into position
      15, 20, 15, 20, 15, 20, 15, 20, 18, 18, 18, 18, 20, 16, 20, 16,
      // Siege engines rolling forward x heavy creaking
      25, 30, 30, 25, 35, 22, 25, 28, 32, 24, 28, 26, 35, 20,
      // Arrow volleys x whistling rain
      8, 5, 8, 5, 8, 5, 10, 4, 10, 4, 12, 3, 12, 3, 10, 4, 8, 5,
      // Trebuchet LAUNCH x massive counterweight
      5, 15, 10, 12, 20, 8, 35, 5, 55, 3, 80, 2,
      // Boulder IMPACT on wall
      120, 3, 90, 5, 70, 8, 50, 12, 30, 20,
      // Battering ram x rhythmic hammering
      60, 20, 60, 20, 65, 18, 65, 18, 70, 15, 70, 15, 75, 12,
      // Wall CRUMBLING x cascading stone
      80, 3, 60, 5, 70, 4, 50, 6, 80, 3, 55, 5, 65, 4, 45, 8,
      // Charge through breach x war cries
      40, 5, 45, 4, 50, 3, 55, 3, 60, 2, 65, 2, 70, 2, 75, 2,
      // Melee combat x chaotic clashing
      35, 4, 40, 3, 30, 5, 45, 3, 35, 4, 50, 2, 30, 5, 40, 3,
      // Victory x triumphant drums
      50, 30, 50, 30, 60, 25, 60, 25, 70, 20,
    ],
  },
  {
    slug: "chr-coliseum-fight", label: "Coliseum Fight", desc: "gladiatorial combat from entrance to final blow",
    pattern: [
      // Gate rising x chain mechanism
      10, 15, 12, 14, 10, 15, 14, 12, 12, 14, 15, 10, 14, 12,
      // Crowd roar building
      5, 8, 8, 6, 12, 5, 18, 4, 25, 3, 35, 3, 45, 2, 55, 2,
      // Combatants circling x cautious footwork
      15, 30, 12, 35, 15, 28, 18, 25, 15, 30, 12, 35,
      // First clash x sword on shield
      50, 5, 30, 15, 45, 6, 35, 12,
      // Exchange of blows x back and forth
      40, 8, 35, 10, 45, 6, 30, 12, 50, 5, 35, 10, 42, 7, 38, 8,
      // Dodge and roll x ground impact
      25, 4, 35, 8, 20, 5, 40, 6, 22, 4, 38, 7,
      // Crowd chanting x rhythmic stomping
      20, 12, 20, 12, 25, 10, 25, 10, 30, 8, 30, 8,
      // Final duel x furious speed
      35, 3, 40, 3, 45, 2, 50, 2, 55, 2, 60, 2, 65, 2,
      // KILLING BLOW
      100, 2, 80, 3, 100, 2, 70, 5,
      // Crowd ERUPTION
      60, 2, 50, 3, 55, 2, 45, 3, 50, 3, 40, 4, 35, 5, 25, 8, 15, 15,
    ],
  },
  {
    slug: "chr-pyramid-rise", label: "Pyramid Rising", desc: "decades of construction compressed into epic sequence",
    pattern: [
      // Foundation stones x massive blocks placed
      60, 40, 55, 45, 60, 38, 58, 42, 62, 36,
      // Quarry hammering x stone cutting
      25, 8, 28, 8, 25, 8, 30, 6, 28, 8, 32, 6, 30, 6,
      // Sledge hauling x chorus of workers
      18, 15, 20, 14, 22, 12, 18, 16, 20, 14, 24, 10, 20, 14,
      // Ramp construction x ascending tiers
      30, 20, 28, 22, 32, 18, 30, 20, 35, 16, 32, 18, 38, 14,
      // Higher and higher x diminishing blocks
      45, 12, 40, 14, 42, 12, 38, 16, 40, 14, 35, 18, 38, 15,
      // Capstone journey x precious cargo
      15, 25, 18, 22, 20, 20, 22, 18, 25, 15, 28, 12, 30, 10,
      // Capstone placement x perfect alignment
      50, 5, 40, 8, 45, 6, 35, 10, 40, 8,
      // Gold sheathing x gleaming in sun
      12, 18, 15, 15, 12, 20, 18, 12, 15, 16, 12, 20,
      // Completion ceremony x thousands cheering
      35, 5, 30, 6, 40, 4, 35, 5, 45, 3, 40, 4, 50, 3, 45, 4,
      // Eternal silence x monument standing through ages
      20, 40, 15, 50, 10, 60, 8, 80, 5, 100, 3, 150,
    ],
  },
  {
    slug: "chr-caravan-journey", label: "Caravan Journey", desc: "silk road trade caravan crossing mountains and deserts",
    pattern: [
      // Loading x camels groaning, goods stacking
      10, 20, 15, 18, 12, 22, 18, 15, 10, 25, 15, 18,
      // Setting off x bells jingling, hooves on stone
      8, 12, 8, 12, 10, 10, 10, 10, 12, 8, 12, 8, 10, 10,
      // Desert crossing x wind and sand
      5, 25, 8, 22, 5, 28, 10, 20, 8, 24, 5, 28,
      // Sandstorm x violent buffeting
      25, 4, 20, 5, 30, 3, 22, 5, 28, 4, 35, 3, 25, 4, 32, 3,
      // Mountain pass x echoing hooves
      15, 35, 18, 30, 15, 38, 20, 28, 18, 32, 15, 38,
      // Bandit ambush x sudden attack
      50, 3, 40, 5, 55, 2, 45, 4, 60, 2, 50, 3, 55, 3,
      // Defense and escape x galloping
      30, 5, 30, 5, 35, 4, 35, 4, 40, 3, 40, 3, 35, 4,
      // Oasis arrival x relief
      20, 20, 15, 25, 12, 30, 10, 35, 8, 40, 5, 50,
      // Final approach to destination city
      15, 15, 18, 12, 20, 10, 22, 8, 25, 6, 28, 5, 30, 4,
      // Bazaar x explosion of sound and activity
      12, 5, 15, 4, 20, 3, 12, 6, 18, 4, 25, 3, 15, 5, 22, 3,
    ],
  },
  {
    slug: "chr-longship-voyage", label: "Longship Voyage", desc: "viking voyage from fjord launch to foreign shore raid",
    pattern: [
      // Launching x hull scraping beach, entering water
      30, 15, 25, 18, 35, 12, 28, 16, 40, 10,
      // Oars striking water x synchronized rowing
      20, 25, 20, 25, 22, 23, 22, 23, 25, 20, 25, 20, 28, 18,
      // Open sea x waves hitting hull
      30, 20, 25, 25, 35, 18, 28, 22, 32, 20, 25, 25,
      // Storm encounter x violent seas
      40, 8, 35, 10, 50, 6, 38, 8, 55, 5, 42, 7, 60, 4, 45, 6,
      // Lightning strike near ship
      3, 5, 80, 3, 5, 200, 3, 5, 90, 3,
      // Storm passing x calming waves
      35, 12, 30, 15, 25, 18, 22, 22, 18, 28, 15, 35,
      // Land sighted x excitement building
      10, 20, 15, 15, 20, 12, 25, 8, 30, 6, 35, 5,
      // Beach landing x keel grinding sand
      45, 5, 40, 6, 50, 4, 42, 5, 48, 4,
      // War horns x signaling attack
      60, 15, 55, 18, 65, 12, 60, 15, 70, 10,
      // Charge x berserker fury
      40, 3, 45, 3, 50, 2, 55, 2, 60, 2, 65, 2, 70, 2, 75, 2, 80, 2,
    ],
  },
  {
    slug: "chr-forge-sword", label: "Forge Legendary Sword", desc: "master blacksmith creating mythical blade over weeks",
    pattern: [
      // Smelting ore x bellows pumping
      15, 20, 18, 18, 15, 22, 20, 16, 18, 20, 22, 14,
      // Molten metal flowing
      10, 12, 12, 10, 15, 8, 18, 6, 20, 5, 18, 6, 15, 8,
      // Hammering on anvil x folding steel
      40, 8, 35, 10, 42, 7, 38, 9, 45, 6, 40, 8, 42, 7,
      // Repeated folding x thousands of layers
      30, 5, 32, 5, 30, 5, 35, 4, 32, 5, 38, 4, 35, 4, 38, 4,
      // Quenching x hissing in oil
      50, 3, 25, 8, 15, 15, 8, 25, 5, 35,
      // Grinding x edge sharpening
      12, 3, 12, 3, 14, 3, 14, 3, 16, 2, 16, 2, 18, 2, 18, 2,
      // Polishing x smooth strokes
      8, 15, 10, 12, 8, 18, 12, 10, 10, 14, 8, 18,
      // Jewel setting x handle wrapping
      5, 20, 8, 18, 5, 22, 10, 15, 8, 18,
      // Final test x blade singing through air
      3, 5, 8, 4, 15, 3, 25, 2, 40, 2, 60, 2, 40, 3, 25, 5, 15, 8,
      // Presenting to king x crowd gasps
      5, 40, 10, 30, 20, 20, 35, 15, 50, 10, 35, 15, 20, 25, 10, 40,
    ],
  },
  {
    slug: "chr-cavalry-charge", label: "Cavalry Charge", desc: "thousand-horse cavalry thundering across battlefield",
    pattern: [
      // Horses assembling x nervous energy
      8, 15, 10, 12, 8, 18, 12, 10, 10, 14, 8, 18, 12, 12,
      // Trumpet call x charge signal
      30, 5, 35, 4, 40, 3, 45, 3, 50, 2,
      // Walk to trot x hooves building
      12, 18, 12, 18, 14, 16, 14, 16, 16, 14, 16, 14, 18, 12,
      // Trot to canter
      20, 10, 20, 10, 22, 8, 22, 8, 25, 6, 25, 6, 28, 5,
      // Full gallop x thunder
      30, 4, 30, 4, 32, 3, 32, 3, 35, 3, 35, 3, 38, 2, 38, 2,
      // Lance lowering x impact imminent
      40, 2, 42, 2, 45, 2, 48, 2, 50, 2,
      // COLLISION x lance impacts
      80, 2, 60, 3, 90, 2, 55, 4, 85, 2, 50, 4,
      // Melee chaos x swords, horses, screams
      35, 3, 40, 2, 30, 4, 45, 2, 35, 3, 50, 2, 30, 4, 40, 3,
      // Enemy routing x fleeing
      25, 5, 22, 6, 20, 8, 18, 10, 15, 12, 12, 15,
      // Victory trumpets
      40, 20, 45, 18, 50, 15, 55, 12, 60, 10, 50, 20, 40, 30,
    ],
  },
  {
    slug: "chr-temple-ritual", label: "Temple Ritual", desc: "ancient ceremonial rite invoking the gods",
    pattern: [
      // Incense burning x smoke rising
      3, 40, 5, 35, 3, 45, 5, 32, 8, 28, 5, 35, 3, 42,
      // Priests chanting x low drone
      15, 25, 12, 28, 15, 25, 18, 22, 15, 28, 12, 30, 15, 25,
      // Drums beginning x slow ritual beat
      25, 40, 20, 45, 25, 38, 22, 42, 28, 35,
      // Sacred dance x footwork patterns
      12, 12, 15, 10, 12, 12, 18, 8, 15, 10, 20, 6, 18, 8,
      // Offering burning x flames crackling
      8, 8, 10, 6, 12, 5, 8, 8, 10, 6, 15, 4, 12, 5, 8, 8,
      // Invocation peak x building intensity
      30, 8, 35, 6, 40, 5, 45, 4, 50, 3, 55, 3, 60, 2,
      // Divine response x thunder from sky
      80, 3, 70, 4, 90, 2, 75, 4, 85, 3, 65, 5,
      // Ground shaking x supernatural force
      50, 4, 60, 3, 45, 5, 55, 3, 40, 6, 50, 4,
      // Aftermath x awe and silence
      25, 15, 18, 20, 12, 30, 8, 40, 5, 60, 3, 100,
    ],
  },
  {
    slug: "chr-coronation", label: "Coronation", desc: "crowning ceremony of a new emperor",
    pattern: [
      // Procession entering x trumpets and drums
      20, 20, 25, 18, 20, 22, 28, 15, 25, 18, 30, 14,
      // Crowd murmuring x anticipation
      5, 10, 8, 8, 5, 12, 10, 6, 8, 8, 5, 12,
      // Steps ascending throne
      15, 30, 15, 28, 15, 26, 15, 24, 15, 22, 15, 20,
      // Oath spoken x solemn words
      10, 40, 12, 35, 10, 42, 15, 30, 12, 38,
      // Crown descending x moment of power
      5, 20, 8, 18, 12, 15, 18, 10, 25, 8, 35, 5, 50, 3,
      // Crown placed x divine right transferred
      70, 5, 60, 8, 50, 10, 40, 15,
      // Crowd ERUPTION x long live the king
      40, 3, 45, 2, 50, 2, 55, 2, 50, 3, 45, 3, 40, 4, 35, 5,
      // Bell towers ringing across the city
      30, 25, 30, 25, 35, 22, 35, 22, 40, 20, 40, 20, 35, 22,
      // Feast beginning x celebration
      20, 10, 25, 8, 30, 6, 20, 12, 28, 8, 22, 10,
      // Fireworks x night celebration
      45, 8, 35, 10, 50, 6, 40, 8, 55, 5, 45, 8, 60, 5,
    ],
  },
  {
    slug: "chr-last-stand", label: "Last Stand", desc: "outnumbered defenders making heroic final battle",
    pattern: [
      // Dawn x knowing this is the end
      5, 60, 8, 50, 5, 65, 10, 45, 8, 55,
      // Sharpening weapons x grim preparation
      8, 10, 10, 8, 12, 6, 8, 10, 10, 8, 14, 5, 10, 8,
      // Enemy army appearing x endless ranks
      3, 30, 5, 25, 8, 20, 12, 16, 18, 12, 25, 8, 35, 5,
      // Battle speech x leader rallying troops
      20, 15, 25, 12, 30, 10, 35, 8, 40, 6, 45, 5,
      // Shield wall forming x locks grinding
      25, 10, 22, 12, 28, 8, 25, 10, 30, 8, 25, 10,
      // Enemy charge x approaching thunder
      15, 8, 18, 7, 22, 5, 25, 4, 30, 3, 35, 3, 40, 2, 45, 2,
      // IMPACT x lines colliding
      90, 2, 70, 3, 85, 2, 65, 4, 80, 2, 60, 4,
      // Desperate fighting x never giving ground
      40, 3, 45, 3, 35, 4, 50, 2, 40, 3, 55, 2, 35, 4, 45, 3,
      // Heroes falling x one by one
      50, 10, 40, 15, 45, 12, 35, 18, 40, 15, 30, 20,
      // Final warrior x last breath
      60, 5, 50, 8, 40, 12, 30, 18, 20, 25, 10, 40, 5, 80, 3, 150,
    ],
  },
];

const grades: G[] = [
  { slug: "scroll", label: "Scroll", vib: 0.5, gap: 1.8 },
  { slug: "parchment", label: "Parchment", vib: 0.75, gap: 1.35 },
  { slug: "stone", label: "Stone", vib: 1.0, gap: 1.0 },
  { slug: "bronze", label: "Bronze", vib: 1.45, gap: 0.65 },
  { slug: "iron", label: "Iron", vib: 2.1, gap: 0.38 },
];

const clamp = (v: number) => Math.max(2, Math.min(10000, Math.round(v)));
const build = (base: number[], vib: number, gap: number, ti: number, mi: number): number[] =>
  base.map((ms, i) => {
    const drift = 1 + ti * 0.016 + mi * 0.012;
    return clamp(ms * (i % 2 === 0 ? vib : gap) * drift);
  });

export const chroniclePresets: HapticPreset[] = themes.flatMap((theme, ti) =>
  motifs.flatMap((motif, mi) =>
    grades.map((grade) => ({
      type: `chr-${theme.slug}-${motif.slug}-${grade.slug}`,
      label: `${theme.label} ${motif.label} ${grade.label}`,
      category: theme.category,
      pattern: build(motif.pattern, grade.vib, grade.gap, ti, mi),
      description: `${motif.desc} x ${theme.desc} x ${grade.label.toLowerCase()} intensity`,
    }))
  )
);
