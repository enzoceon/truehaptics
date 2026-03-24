import type { HapticCategory, HapticPreset } from "./haptics";

type T = { category: HapticCategory; slug: string; label: string; desc: string };
type M = { slug: string; label: string; pattern: number[]; desc: string };
type G = { slug: string; label: string; vib: number; gap: number };

const themes: T[] = [
  { category: "contagion", slug: "patient-zero", label: "Patient Zero", desc: "first infection spreading unseen" },
  { category: "contagion", slug: "viral-load", label: "Viral Load", desc: "pathogen multiplying exponentially" },
  { category: "quarantine_zone", slug: "lockdown", label: "Lockdown", desc: "steel doors sealing contaminated zone" },
  { category: "quarantine_zone", slug: "hazmat", label: "Hazmat", desc: "decontamination shower and airlock" },
  { category: "mutation", slug: "genome-shift", label: "Genome Shift", desc: "virus mutating into new strain" },
  { category: "mutation", slug: "resistance", label: "Resistance", desc: "pathogen defeating all treatments" },
  { category: "outbreak", slug: "exponential", label: "Exponential", desc: "infection curve going vertical" },
  { category: "outbreak", slug: "super-spread", label: "Super Spread", desc: "single event infecting thousands" },
  { category: "antidote", slug: "synthesis", label: "Synthesis", desc: "vaccine breakthrough moment" },
  { category: "antidote", slug: "mass-deploy", label: "Mass Deploy", desc: "global vaccination campaign rolling out" },
];

const motifs: M[] = [
  {
    slug: "pan-incubation", label: "Incubation", desc: "silent period before symptoms x virus replicating in darkness",
    pattern: [
      // Infection moment x barely perceptible
      2, 120, 2, 130, 3, 100, 2, 140,
      // Virus attaching to cell x molecular scale
      3, 80, 5, 70, 3, 85, 5, 65, 8, 55,
      // Penetrating cell membrane x invasion
      10, 40, 8, 45, 12, 35, 10, 42, 15, 30,
      // Hijacking cellular machinery x taking control
      18, 22, 15, 25, 20, 18, 18, 22, 22, 15, 20, 18,
      // Replication x exponential multiplication
      12, 12, 14, 10, 16, 8, 18, 6, 20, 5, 22, 4, 25, 3,
      // Cell bursting x releasing thousands of copies
      40, 2, 30, 4, 35, 3, 25, 5, 38, 2, 28, 4,
      // Spreading to neighboring cells x chain reaction
      20, 8, 25, 6, 22, 8, 28, 5, 25, 6, 30, 4,
      // Immune system detecting x alarm
      15, 5, 18, 4, 20, 3, 25, 2, 30, 2, 35, 2,
      // First symptom x fever spike
      40, 3, 35, 4, 45, 2, 38, 3, 50, 2, 42, 3,
      // Full infection x battle begins
      55, 3, 50, 4, 60, 2, 52, 3, 58, 2, 48, 4,
    ],
  },
  {
    slug: "pan-quarantine-breach", label: "Quarantine Breach", desc: "containment failure and pathogen escaping into population",
    pattern: [
      // Containment steady x everything under control
      10, 20, 10, 20, 12, 18, 12, 18, 10, 20,
      // First anomaly x unexpected reading
      15, 15, 12, 18, 18, 12, 15, 15,
      // Alarm triggered x something wrong
      20, 5, 22, 4, 25, 3, 28, 2, 30, 2,
      // Seal failing x air pressure dropping
      35, 3, 30, 4, 38, 2, 32, 3, 40, 2,
      // BREACH x containment lost
      55, 2, 50, 3, 60, 2, 48, 3, 65, 2,
      // Emergency protocols x doors slamming
      45, 5, 40, 6, 50, 4, 42, 5, 48, 4,
      // Too late x pathogen in ventilation
      25, 6, 30, 5, 22, 8, 28, 5, 35, 4,
      // Evacuation x running footsteps
      18, 4, 18, 4, 20, 3, 20, 3, 22, 3, 22, 3,
      // Outside world x unknowing population
      10, 30, 8, 35, 5, 40, 3, 50, 2, 60,
    ],
  },
  {
    slug: "pan-mutation-event", label: "Mutation Event", desc: "virus evolving in real-time into something deadlier",
    pattern: [
      // Original strain x known pattern
      15, 15, 15, 15, 18, 12, 18, 12, 15, 15,
      // Replication errors accumulating
      15, 16, 18, 11, 16, 14, 19, 10, 17, 13,
      // Critical mutation x protein spike change
      20, 8, 25, 6, 22, 8, 28, 5, 25, 6,
      // New strain emerging x different behavior
      30, 5, 22, 8, 35, 3, 18, 10, 40, 2,
      // Testing old treatments x they fail
      25, 10, 20, 12, 25, 10, 18, 15, 22, 12,
      // New strain spreading faster
      28, 4, 30, 3, 32, 3, 35, 2, 38, 2, 40, 2,
      // Overwhelming hospitals x cascade failure
      45, 2, 40, 3, 48, 2, 42, 3, 50, 2, 45, 2,
      // Panic x societal breakdown
      35, 3, 40, 2, 30, 4, 45, 2, 35, 3, 50, 2,
      // Desperate measures
      55, 2, 50, 3, 60, 2, 48, 3, 55, 2,
      // New equilibrium x adaptation
      30, 8, 25, 10, 20, 15, 15, 20, 10, 30,
    ],
  },
  {
    slug: "pan-hospital-surge", label: "Hospital Surge", desc: "emergency room overwhelmed with patients",
    pattern: [
      // Normal operations x steady beeping
      8, 20, 8, 20, 10, 18, 10, 18, 8, 20,
      // First wave arriving x ambulance
      15, 10, 20, 8, 25, 5, 30, 4, 25, 6,
      // Triage x rapid assessments
      12, 5, 15, 4, 12, 6, 18, 3, 15, 4, 20, 3,
      // ICU filling x ventilator rhythms
      10, 15, 10, 15, 12, 12, 12, 12, 10, 15,
      // Code blue x cardiac arrest
      25, 3, 25, 3, 30, 2, 30, 2, 35, 2, 35, 2,
      // Defibrillator x SHOCK
      60, 3, 50, 5, 55, 4,
      // More patients x hallway beds
      18, 8, 20, 6, 22, 5, 25, 4, 28, 3,
      // Staff exhaustion x slower responses
      15, 18, 12, 22, 10, 25, 8, 30, 10, 22,
      // Relief team arriving x fresh energy
      20, 8, 22, 6, 25, 5, 28, 4, 30, 3,
      // Stabilization x long night ahead
      15, 15, 12, 18, 10, 22, 8, 28, 5, 35,
    ],
  },
  {
    slug: "pan-vaccine-race", label: "Vaccine Race", desc: "scientists racing against time to create cure",
    pattern: [
      // Gene sequencing x rapid data
      5, 5, 8, 4, 5, 6, 10, 3, 8, 4, 12, 3, 10, 4,
      // Protein modeling x computational crunch
      15, 8, 12, 10, 18, 6, 15, 8, 20, 5,
      // Candidate identification x eureka
      25, 5, 22, 6, 28, 4, 25, 5, 30, 3,
      // Lab testing x pipettes and centrifuges
      10, 10, 12, 8, 10, 12, 15, 6, 12, 8, 10, 10,
      // Animal trials x waiting periods
      8, 30, 10, 25, 8, 32, 12, 20,
      // Human trials x Phase 1 tension
      18, 15, 15, 18, 20, 12, 18, 15,
      // Results coming in x it works
      25, 8, 30, 6, 35, 4, 40, 3, 45, 2,
      // BREAKTHROUGH x celebration
      50, 2, 45, 3, 55, 2, 48, 3, 60, 2,
      // Manufacturing x factory production
      20, 8, 20, 8, 22, 6, 22, 6, 25, 5, 25, 5,
      // Distribution x hope spreading
      15, 10, 12, 12, 10, 15, 8, 18, 5, 25, 3, 35,
    ],
  },
  {
    slug: "pan-city-lockdown", label: "City Lockdown", desc: "entire metropolis shutting down sector by sector",
    pattern: [
      // Announcement x emergency broadcast
      30, 5, 25, 8, 30, 5, 25, 8, 30, 5,
      // Traffic surge x everyone leaving
      15, 4, 18, 3, 22, 3, 25, 2, 30, 2, 35, 2,
      // Highway gridlock x horns blaring
      20, 5, 22, 4, 18, 6, 25, 3, 20, 5, 28, 3,
      // Military checkpoints x barriers dropping
      40, 5, 35, 8, 42, 4, 38, 6,
      // Bridges closing x massive gates
      50, 3, 45, 5, 48, 4, 42, 5,
      // Power grid shifting x sectors darkening
      25, 10, 20, 12, 28, 8, 22, 10, 18, 14,
      // Empty streets x eerie silence
      5, 40, 8, 35, 5, 45, 3, 50,
      // Surveillance drones x buzzing patrol
      10, 8, 12, 6, 10, 8, 15, 5, 12, 6, 10, 8,
      // Curfew siren x long wail
      35, 10, 30, 12, 35, 10, 28, 14, 25, 18,
      // Night x isolated heartbeats
      15, 40, 12, 45, 10, 50, 8, 60, 5, 80,
    ],
  },
  {
    slug: "pan-decontam", label: "Decontamination", desc: "full hazmat decontamination procedure",
    pattern: [
      // Airlock entry x pressure equalization
      15, 10, 12, 12, 18, 8, 15, 10,
      // Chemical spray x high pressure jets
      25, 3, 22, 4, 28, 2, 25, 3, 30, 2, 28, 3,
      // UV sterilization x buzzing lights
      10, 6, 10, 6, 12, 5, 12, 5, 10, 6, 10, 6,
      // Suit removal x layer by layer
      15, 12, 12, 14, 15, 12, 10, 16, 12, 14,
      // Second chemical wash x skin level
      20, 4, 18, 5, 22, 3, 20, 4, 25, 3,
      // Air shower x particle removal
      8, 4, 10, 3, 8, 4, 12, 3, 10, 3, 8, 4,
      // Temperature scan x brief pause
      5, 20, 3, 25, 5, 18,
      // Blood sample x quick prick
      30, 2, 15, 10,
      // All clear signal x relief
      12, 15, 10, 18, 8, 22, 5, 30, 3, 40,
      // Exit into clean zone x doors opening
      20, 8, 18, 10, 15, 12, 12, 15, 10, 20, 8, 25,
    ],
  },
  {
    slug: "pan-super-spread", label: "Super Spreader", desc: "single event causing massive infection cascade",
    pattern: [
      // Crowded event x thousands packed together
      10, 5, 12, 4, 10, 6, 15, 3, 12, 4, 10, 5, 14, 3,
      // Infected person coughing x droplet cloud
      20, 3, 15, 5, 22, 2, 18, 4,
      // Aerosol spreading x invisible cloud
      5, 8, 8, 6, 5, 10, 10, 5, 8, 6, 5, 8,
      // Contact infections x handshakes, surfaces
      12, 8, 10, 10, 15, 6, 12, 8, 18, 5,
      // Event ends x people dispersing to cities
      15, 12, 12, 15, 10, 18, 8, 22, 5, 28,
      // Day 1 x no one knows yet
      3, 60, 2, 70,
      // Day 3 x first symptoms appearing
      8, 25, 10, 22, 12, 18, 15, 15,
      // Day 5 x hospitals noticing pattern
      18, 10, 22, 8, 25, 6, 28, 5, 30, 4,
      // Day 7 x contact tracing reveals source
      35, 3, 30, 5, 38, 3, 32, 4, 40, 2,
      // Day 14 x thousands infected, traced to one event
      45, 2, 40, 3, 48, 2, 42, 3, 50, 2, 45, 3, 40, 4, 35, 5,
    ],
  },
  {
    slug: "pan-immune-response", label: "Immune Response", desc: "body's immune system fighting infection at cellular level",
    pattern: [
      // Pathogen detected x dendritic cell alert
      5, 30, 8, 25, 5, 32, 10, 20,
      // Cytokine signals x chemical alarm spreading
      12, 12, 10, 14, 15, 10, 12, 12, 18, 8,
      // Neutrophils arriving x first responders
      20, 6, 18, 8, 22, 5, 20, 6, 25, 4,
      // Macrophages engulfing x cellular eating
      30, 5, 25, 6, 32, 4, 28, 5, 35, 3,
      // T-cell activation x adaptive immunity
      15, 10, 20, 8, 25, 6, 30, 4, 35, 3,
      // Killer T-cells attacking x targeted destruction
      40, 2, 35, 3, 42, 2, 38, 3, 45, 2, 40, 3,
      // Antibody production x B-cells mass producing
      20, 5, 22, 4, 25, 3, 22, 5, 20, 5, 25, 4,
      // Antibodies neutralizing x coating pathogen
      30, 4, 28, 5, 32, 3, 30, 4, 35, 3, 30, 4,
      // Fever breaking x temperature dropping
      25, 8, 20, 10, 15, 14, 12, 18, 10, 22,
      // Recovery x memory cells forming for future
      8, 25, 5, 30, 3, 40, 2, 50, 3, 35, 2, 45,
    ],
  },
  {
    slug: "pan-cure-moment", label: "Cure Moment", desc: "the exact moment the cure works in a dying patient",
    pattern: [
      // Patient declining x weakening vital signs
      20, 30, 18, 35, 15, 40, 12, 45, 10, 50,
      // Flatlining warning x monitors alarming
      25, 3, 25, 3, 28, 2, 28, 2, 30, 2, 30, 2,
      // Cure administered x injection
      15, 5, 20, 3, 35, 2,
      // Waiting x agonizing seconds
      5, 50, 3, 60, 5, 45, 3, 55,
      // First positive sign x heartbeat strengthening
      10, 35, 12, 30, 15, 28, 18, 25,
      // Improvement accelerating x it's working
      20, 22, 22, 18, 25, 15, 28, 12, 30, 10,
      // Vitals normalizing x beeps becoming regular
      20, 15, 20, 15, 20, 15, 22, 14, 22, 14,
      // Eyes opening x patient conscious
      15, 10, 18, 8, 20, 6, 22, 5, 25, 4,
      // Doctor's relief x hand on shoulder
      10, 20, 8, 25, 5, 30,
      // Hope x this works, it really works
      30, 8, 25, 10, 20, 15, 15, 20, 10, 30, 5, 50, 3, 80,
    ],
  },
];

const grades: G[] = [
  { slug: "trace-amt", label: "Trace", vib: 0.48, gap: 1.95 },
  { slug: "exposure", label: "Exposure", vib: 0.74, gap: 1.38 },
  { slug: "symptomatic", label: "Symptomatic", vib: 1.0, gap: 1.0 },
  { slug: "critical", label: "Critical", vib: 1.48, gap: 0.58 },
  { slug: "terminal", label: "Terminal", vib: 2.15, gap: 0.33 },
];

const clamp = (v: number) => Math.max(2, Math.min(10000, Math.round(v)));
const build = (base: number[], vib: number, gap: number, ti: number, mi: number): number[] =>
  base.map((ms, i) => {
    const drift = 1 + ti * 0.015 + mi * 0.013;
    return clamp(ms * (i % 2 === 0 ? vib : gap) * drift);
  });

export const pandemicPresets: HapticPreset[] = themes.flatMap((theme, ti) =>
  motifs.flatMap((motif, mi) =>
    grades.map((grade) => ({
      type: `pan-${theme.slug}-${motif.slug}-${grade.slug}`,
      label: `${theme.label} ${motif.label} ${grade.label}`,
      category: theme.category,
      pattern: build(motif.pattern, grade.vib, grade.gap, ti, mi),
      description: `${motif.desc} x ${theme.desc} x ${grade.label.toLowerCase()} severity`,
    }))
  )
);
