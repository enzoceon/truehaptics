import { useState, useCallback, useRef, useEffect, useMemo, useDeferredValue, useTransition } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import { useHaptics } from "@/hooks/useHaptics";
import {
  getAllPresets, getAllCategories, getCategoryLabel, getPatternCode, getPatternDuration,
  stopVibration,
  type HapticCategory, type HapticPreset } from
"@/lib/haptics";
import { useCustomPresets } from "@/hooks/useCustomPresets";
import {
  Zap, AlertTriangle, XCircle, CheckCircle, Hand, CircleDot,
  Waves, Heart, ArrowUp, ArrowDown, HelpCircle, Drum,
  MousePointerClick, Bell, Smartphone, Gamepad2, Music, MessageCircle,
  TreePine, Cog, Compass, Sparkles, Copy, Check, Code2, ChevronDown, Search, X,
  ToggleLeft, GripVertical, Layers, Timer, Volume2,
  Droplets, Wind, Bird, Clock, Camera, Lock, BookOpen, ArrowLeft, ArrowRight, Menu, Home,
  Repeat, Repeat1, Play, Square, Grid2X2, Grid3X3, LayoutList,
  Film, Joystick, HeartPulse, Trophy, PartyPopper, Cloud, Smile, Rocket, Skull,
   SlidersHorizontal, PanelRightOpen, Sun, Moon } from
"lucide-react";
import { useTheme } from "@/hooks/useTheme";

const categoryIcons: Record<HapticCategory, typeof Zap> = {
  basic: CircleDot,
  ui: ToggleLeft,
  alerts: Bell,
  gestures: Hand,
  rhythms: Timer,
  effects: Sparkles,
  music: Music,
  games: Gamepad2,
  communication: MessageCircle,
  nature: TreePine,
  mechanical: Cog,
  navigation: Compass,
  songs: Volume2,
  cinematic: Film,
  retro: Joystick,
  wellness: HeartPulse,
  sports: Trophy,
  dance: PartyPopper,
  weather: Cloud,
  emoji: Smile,
  sci_fi: Rocket,
  horror: Skull,
  biometric: Lock,
  productivity: BookOpen,
  transport: ArrowRight,
  space: Rocket,
  festival: PartyPopper,
  mythic: Sparkles,
  odyssey: Compass,
  apocalypse: Skull,
  symphony: Music,
  warfare: Gamepad2,
  dimension: Rocket,
  aurora: Sparkles,
  crystal: Grid3X3,
  ocean_deep: Waves,
  volcanic: Zap,
  quantum: CircleDot,
  tribal: Drum,
  arctic: Cloud,
  jungle: TreePine,
  steampunk: Cog,
  underwater: Droplets,
  cyberpunk: Rocket,
  desert: Sun,
  gravity: ArrowDown,
  elemental: Wind,
  clockwork: Clock,
  primal: Skull,
  samurai: Zap,
  alchemy: Sparkles,
  noir: Moon,
  carnival: PartyPopper,
  ancient: Compass,
  dream: Cloud,
  forge: Cog,
  tempest: Wind,
  neon: Zap,
  tectonic: Layers,
  orchestral: Music,
  martial: Hand,
  ritual: Sparkles,
  solar: Sun,
  lunar: Moon,
  zen: HeartPulse,
  gothic: Skull,
  viking: Compass,
  pixel: Grid2X2,
  synthwave: Music,
  monsoon: Droplets,
  avalanche: Cloud,
  nebula_core: Rocket,
  cosmos: Rocket,
  hologram: Layers,
  meridian: HeartPulse,
  chrome: Cog,
  ember: Zap,
  silk: Wind,
  dragon: Zap,
  pirate: Compass,
  typhoon: Wind,
  cipher: Lock,
  wraith: Skull,
  origami: Layers,
  magnet: ArrowDown,
  safari_wild: TreePine,
  spectrum_vis: Sparkles,
  matrix_dig: Grid3X3,
  blueprint: BookOpen,
  voltage: Zap,
  velocity: ArrowRight,
  aurora_wave: Sparkles,
  mercury: Droplets,
  glacier: Cloud,
  labyrinth: Compass,
  kinetic: Cog,
  fractal: Grid3X3,
  textile: Layers,
  sonar: Waves,
  calligraphy: BookOpen,
  mosaic: Grid2X2,
  pendulum: Clock,
  storm_surge: Waves,
  hurricane: Wind,
  tornado_fury: Wind,
  blizzard_core: Cloud,
  hailstorm: Cloud,
  temple: Sparkles,
  shrine: Sparkles,
  monastery: BookOpen,
  chapel: Music,
  sanctuary_core: HeartPulse,
  waterfall: Droplets,
  rapids: Waves,
  stream_flow: Droplets,
  delta_water: Waves,
  fjord: Compass,
  illusion: Sparkles,
  shimmer_vis: Sun,
  haze_atmo: Cloud,
  phantom_heat: Sun,
  fata_morgana: Layers,
  basalt: Layers,
  pumice: Grid3X3,
  geothermal: Zap,
  lava_rock: Zap,
  obsidian_glass: Moon,
  specter: Skull,
  apparition: Skull,
  ectoplasm: Droplets,
  poltergeist: Wind,
  wraith_light: Sparkles,
  tesla_coil: Zap,
  alternator: Cog,
  turbine: Cog,
  piston_mech: Cog,
  flywheel: CircleDot,
  lucid_dream: Cloud,
  nightmare_realm: Skull,
  sleepwalk: Moon,
  hypnosis: CircleDot,
  trance_state: HeartPulse,
  angelic: Sparkles,
  cherubim: Sparkles,
  archangel: Zap,
  halo_glow: Sun,
  divine_force: Zap,
  cartography: Compass,
  topology: Grid3X3,
  meridian_map: Compass,
  latitude_zone: Compass,
  longitude_zone: Compass,
  abyssal: Waves,
  kraken: Waves,
  deep_trench: ArrowDown,
  coral_reef: Droplets,
  bioluminescent: Sparkles,
  medieval_siege: Gamepad2,
  roman_arena: Trophy,
  pyramid_build: Layers,
  silk_road: Compass,
  viking_saga: Compass,
  black_hole: CircleDot,
  pulsar: Zap,
  solar_flare: Sun,
  asteroid_belt: Rocket,
  warp_drive: Rocket,
  gladiator_pit: Trophy,
  chariot_arena: ArrowRight,
  legion_march: GripVertical,
  arena_beast: Skull,
  coliseum_crowd: Volume2,
  enchantment: Sparkles,
  golem: Layers,
  phoenix_rise: Zap,
  shadow_realm: Moon,
  arcane_rift: Wind,
  contagion: HeartPulse,
  quarantine_zone: Lock,
  mutation: CircleDot,
  outbreak: AlertTriangle,
  antidote: HeartPulse,
  vapor_trail: Wind,
  quicksilver: Droplets,
  antimatter: Zap,
  singularity: CircleDot,
  wormhole: Rocket,
  dark_matter: Moon,
  thundergod: Zap,
  earthshaker: Layers,
  skyforge: Sparkles,
  ironclad: Lock,
  stormcaller: Cloud,
  frostbite: Cloud,
  starweaver: Sparkles,
  moonrise: Moon,
  sunburst: Sun,
  dawnbreak: Sun,
  twilight_zone: Moon,
  cosmic_dust: Rocket,
  ragnarok: Skull,
  olympus: Zap,
  shogun: Hand,
  atlantis: Waves,
  pharaoh: Sun,
  banshee: Skull,
  chimera: Sparkles,
  oracle_vis: CircleDot,
  valkyrie: Wind,
  minotaur: Drum,
  sphinx_riddle: Lock,
  poseidon: Waves,
  hydra: Layers,
  griffin: Wind,
  cerberus: Skull,
  medusa: CircleDot,
  titan_fall: ArrowDown,
  wyrm: Zap,
  djinn: Cloud,
  fenrir: Skull,
  serpent: Waves,
  kraken_depths: Waves,
  blood_moon: Moon,
  shadow_dance: Moon,
  thunder_forge: Zap,
  obsidian_edge: Moon,
  phantom_steps: Skull,
  magnetar: Zap,
  tidal_lock: Waves,
  plasma_arc: Zap,
  venom_fang: Skull,
  iron_pulse: Cog,
  frost_weave: Cloud,
  ember_drift: Zap,
  stone_echo: Layers,
  wind_shard: Wind,
  soul_flare: Sparkles,
  void_step: Moon,
  flame_crest: Zap,
  ice_vein: Cloud,
  dust_storm: Wind,
  coral_bloom: Droplets,
  hawk_dive: ArrowDown,
  steel_wave: Cog,
  ghost_wire: Skull,
  ruby_pulse: CircleDot,
  storm_anvil: Cloud,
  ash_fall: Layers,
  tide_crush: Waves,
  spark_bloom: Sparkles,
  lunar_tide: Moon,
  cave_drip: Droplets,
  sun_forge: Sun,
  mist_veil: Cloud,
  bone_rattle: Skull,
  echo_chamber: Volume2,
  crystal_hum: Grid3X3,
  dark_pulse: Moon,
  cybernetic: Cog,
  volcanic_fury: Zap,
  deep_ocean: Waves,
  astro_voyage: Rocket,
  thunder_realm: Cloud,
  frost_kingdom: Cloud,
  shadow_ops: Lock,
  neon_rush: ArrowRight,
  terra_form: Layers,
  spirit_walk: Sparkles,
  mech_warfare: Gamepad2,
  aurora_sky: Sun,
  bone_forge: Skull,
  silk_thread: Wind,
  plasma_field: Zap,
  wild_safari: TreePine,
  crystal_cave: Grid3X3,
  void_walker: Moon,
  ember_storm: Zap,
  pulse_nexus: HeartPulse,
  arctic_storm_cat: Zap,
  aurora_borealis_cat: Sparkles,
  avalanche_peak: Compass,
  blueprint_arch_cat: Cog,
  calligraphy_ink_cat: Waves,
  celestial_choir_cat: Cloud,
  chrome_engine_cat: Sun,
  cipher_code_cat: Moon,
  cosmos_drift_cat: Skull,
  crystal_matrix_cat: Layers,
  cyberpunk_wire_cat: Wind,
  deep_reef: Droplets,
  desert_mirage_cat: Lock,
  dragon_scale_cat: Music,
  dream_logic_cat: TreePine,
  ember_glow_cat: Hand,
  fractal_geo_cat: Grid3X3,
  geography_map_cat: HeartPulse,
  glacier_core_cat: Rocket,
  gothic_cathedral_cat: CircleDot,
  hologram_grid_cat: Volume2,
  iron_forge_cat: ArrowDown,
  jungle_canopy_cat: Drum,
  kinetic_art_cat: Gamepad2,
  labyrinth_maze_cat: BookOpen,
  magnet_field_cat: Grid2X2,
  matrix_code_cat: Trophy,
  mercury_flow_cat: Zap,
  meridian_flow_cat: Sparkles,
  mirage_heat_cat: Compass,
  monsoon_season_cat: Cog,
  mosaic_tile_cat: Waves,
  nebula_birth_cat: Cloud,
  ocean_current_cat: Sun,
  origami_fold_cat: Moon,
  pendulum_clock_cat: Skull,
  phantom_realm_cat: Layers,
  pirate_sea_cat: Wind,
  pixel_arcade_cat: Droplets,
  quantum_field_cat: Lock,
  river_delta_cat: Music,
  sacred_space_cat: TreePine,
  safari_plains_cat: Hand,
  samurai_steel_cat: Grid3X3,
  silk_wave_cat: HeartPulse,
  solar_wind: Rocket,
  sonar_depth_cat: CircleDot,
  spectral_haunt_cat: Volume2,
  spectrum_light_cat: ArrowDown,
  steampunk_engine_cat: Drum,
  storm_chase_cat: Gamepad2,
  synthwave_drive_cat: BookOpen,
  tesla_lab_cat: Grid2X2,
  textile_weave_cat: Trophy,
  thunder_valley: Zap,
  tribal_drum_cat: Sparkles,
  typhoon_eye_cat: Compass,
  velocity_rush_cat: Cog,
  viking_raid_cat: Waves,
  volcanic_ash: Cloud,
  volcanic_glass_cat: Sun,
  voltage_surge_cat: Moon,
  wraith_shadow_cat: Skull,
  galactic_tide: Waves,
  rune_magic: Sparkles,
  seismic_core: Layers,
  neon_circuit: Zap,
  shadow_flame: Skull,
  frost_bloom: Cloud,
  titan_forge: Cog,
  spirit_echo: HeartPulse,
  plasma_tide: Zap,
  lunar_dust: Moon,
  thunder_hawk: Wind,
  coral_pulse: Droplets,
  iron_storm: Cog,
  mystic_grove: TreePine,
  solar_crest: Sun,
  venom_tide: Skull,
  crystal_forge: Grid3X3,
  phantom_wave: Waves,
  ember_claw: Zap,
  arctic_howl: Cloud,
  void_pulse: Moon,
  storm_blade: Zap,
  atoll: Waves,
  islet: Sun,
  tropic_shore: Waves,
  sea_cave: Moon,
  mangrove_coast: TreePine,
  horology: Clock,
  sundial: Sun,
  carillon: Bell,
  chronograph: Timer,
  tundra_wild: Cloud,
  savanna_wild: Sun,
  rainforest: TreePine,
  alpine_meadow: Sparkles,
  wetland: Droplets,
  steppe: Wind,
  fairy_tale: Sparkles,
  legend: BookOpen,
  fable: BookOpen,
  parable: BookOpen,
  epic_tale: Rocket,
  myth_origin: Sparkles,
  orchid: Sparkles,
  bamboo: TreePine,
  fern: TreePine,
  cactus: Sun,
  vine_climb: TreePine,
  raptor_bird: Bird,
  big_cat: Zap,
  apex_shark: Waves,
  wolf_pack: Moon,
  viper_strike: Zap,
  raptor_dino: Skull,
  warp_time: Clock,
  paradox: Repeat,
  epoch: Clock,
  moment: Timer,
  subway: Cog,
  skyscraper: ArrowUp,
  neon_city: Sparkles,
  harbor: Waves,
  bazaar: Layers,
  rooftop: Wind,
  gemstone: Sparkles,
  alloy: Cog,
  ite_mineral: Layers,
  ore_vein: Cog,
  symbiont: TreePine,
  parasite: Skull,
  mycorrhiza: TreePine,
  pollinator: Bird,
  ecosystem: Layers,
  abyss_vault: Zap,
  abyss_chamber: Sparkles,
  abyss_well: Waves,
  abyss_crypt: Cloud,
  abyss_tunnel: Cog,
  abyss_hollow: Layers,
  dawn_aurora: CircleDot,
  dawn_horizon: Wind,
  dawn_starfade: Droplets,
  dawn_dew: TreePine,
  dawn_mist: Sun,
  dawn_chorus: Moon,
  dawn_warmth: Skull,
  dawn_frost_melt: Compass,
  dawn_cloud: Clock,
  coral_lagoon: Bell,
  coral_atoll: Music,
  coral_trench: Rocket,
  coral_polyp: Bird,
  coral_shoal: Grid3X3,
  coral_kelp: Zap,
  coral_anemone: Sparkles,
  coral_barnacle: Waves,
  coral_urchin: Cloud,
  glacial_crevasse_rift: Cog,
  glacial_serac: Layers,
  glacial_moraine: CircleDot,
  glacial_erratic: Wind,
  glacial_cirque: Droplets,
  glacial_drumlin: TreePine,
  glacial_esker: Sun,
  glacial_kettle: Moon,
  mech_piston: Skull,
  mech_turbine: Compass,
  mech_hydraulic: Clock,
  mech_gear_train: Bell,
  mech_crankshaft: Music,
  mech_flywheel_core: Rocket,
  mech_cam: Bird,
  mech_spring: Grid3X3,
  obsidian_rift: Zap,
  obsidian_chasm: Sparkles,
  obsidian_shard: Waves,
  obsidian_mirror: Cloud,
  obsidian_pillar: Cog,
  obsidian_vein: Layers,
  obsidian_throne: CircleDot,
  prism_red: Wind,
  prism_orange: Droplets,
  prism_yellow: TreePine,
  prism_green_beam: Sun,
  prism_blue_beam: Moon,
  prism_indigo: Skull,
  prism_violet: Compass,
  prism_uv: Clock,
  quantum_entangle: Bell,
  quantum_superpos: Music,
  quantum_tunnel_fx: Rocket,
  quantum_decohere: Bird,
  quantum_spin: Grid3X3,
  quantum_foam: Zap,
  quantum_leap_fx: Sparkles,
  shadow_void_realm: Waves,
  shadow_penumbra: Cloud,
  shadow_umbra: Cog,
  shadow_silhouette: Layers,
  shadow_eclipse_realm: CircleDot,
  shadow_twilight: Wind,
  shadow_gloom: Droplets,
  solar_corona_fx: TreePine,
  solar_prominence: Sun,
  solar_spot: Moon,
  solar_granule: Skull,
  solar_filament: Compass,
  solar_spicule: Clock,
  thunder_summit: Bell,
  thunder_ridge: Music,
  thunder_gorge: Rocket,
  thunder_spire: Bird,
  thunder_cliff: Grid3X3,
  thunder_basin: Zap,
  thunder_crag: Sparkles,
  thunder_mesa: Waves,
  volcanic_magma_core: Cloud,
  volcanic_caldera: Cog,
  volcanic_vent: Layers,
  volcanic_tephra: CircleDot,
  volcanic_lahar: Wind,
  volcanic_fumarole: Droplets,
  volcanic_obsidian_flow: TreePine,
  iron_anvil: Cog,
  iron_chain: Cog,
  iron_helm: Cog,
  iron_shield: Cog,
  iron_gate: Cog,
  iron_crown: Cog,
  iron_bell: Bell,
  iron_cage: Cog,
  iron_rail: Cog,
  iron_bolt: Zap,
  storm_gale: Wind,
  storm_squall: Wind,
  storm_cyclone: Wind,
  storm_downdraft: Wind,
  storm_updraft: Wind,
  storm_front: Wind,
  storm_cell: Wind,
  storm_eye: Wind,
  storm_tail: Wind,
  dark_crucible: Cog,
  dark_bellows: Cog,
  dark_quench: Cog,
  dark_slag: Cog,
  dark_tongs: Cog,
  dark_mold: Cog,
  dark_temper: Cog,
  dark_weld: Cog,
  ff_blaze: Zap,
  ff_glacier_burn: Cloud,
  ff_permafrost: Cloud,
  ff_magma_ice: Zap,
  ff_cinder_snow: Cloud,
  ff_boreal_flame: Sun,
  ff_ice_ember: Cloud,
  ff_thaw_spark: Zap,
  ff_frozen_torch: Cloud,
  ff_steam_crystal: Cloud,
  ff_aurora_flame: Sun,
  moon_crescent: Moon,
  moon_gibbous: Moon,
  moon_eclipse_dark: Moon,
  moon_halo: Moon,
  moon_phase: Moon,
  moon_crater: Moon,
  moon_mare: Moon,
  moon_regolith: Moon,
  moon_earthshine: Moon,
  moon_perigee: Moon,
  star_loom: Sparkles,
  star_thread: Sparkles,
  star_tapestry: Sparkles,
  star_knot: Sparkles,
  star_shuttle: Sparkles,
  star_warp_beam: Sparkles,
  star_bobbin: Sparkles,
  star_heddle: Sparkles,
  star_selvage: Sparkles,
  blood_surge: Skull,
  blood_moon_rise: Moon,
  blood_current: Waves,
  blood_vessel: HeartPulse,
  blood_iron_hemo: Cog,
  blood_plasma: Droplets,
  blood_oath: Skull,
  blood_ruby: Sparkles,
  ash_drift_wind: Wind,
  ash_plume: Wind,
  ash_settle: Wind,
  ash_swirl: Wind,
  ash_cloud: Cloud,
  ash_rain: Droplets,
  ash_blanket: Wind,
  ash_ember_wind: Zap,
  ash_grit: Wind,
  ash_haze: Cloud,
  ash_fallout: Wind,
  venom_fissure: Skull,
  venom_pool: Skull,
  venom_drip: Droplets,
  venom_mist: Cloud,
  venom_sting: Zap,
  venom_coil: Skull,
  venom_spit: Skull,
  venom_gland: Skull,
  venom_barb: Skull,
  venom_antidote: Sparkles,
  spiral_helix: CircleDot,
  spiral_fibonacci: CircleDot,
  spiral_galaxy_arm: Rocket,
  spiral_whirlpool: Waves,
  spiral_nautilus: CircleDot,
  spiral_tornado: Wind,
  spiral_spring: CircleDot,
  spiral_vine: TreePine,
  spiral_dna: CircleDot,
  rune_fire_glyph: Sparkles,
  rune_ember_mark: Sparkles,
  rune_blaze_seal: Sparkles,
  rune_ash_script: Sparkles,
  rune_spark_word: Sparkles,
  rune_cinder_line: Sparkles,
  rune_flame_bind: Sparkles,
  rune_heat_ward: Sparkles,
  crys_geode: Grid3X3,
  crys_vug: Grid3X3,
  crys_druse: Grid3X3,
  crys_phantom: Grid3X3,
  crys_scepter: Grid3X3,
  crys_twin: Grid3X3,
  crys_cluster: Grid3X3,
  crys_needle: Grid3X3,
  crys_plate: Grid3X3,
  crys_window: Grid3X3,
  phan_blade: Moon,
  phan_mirror: Moon,
  phan_echo_edge: Moon,
  phan_fade: Moon,
  phan_flicker: Moon,
  phan_trace: Moon,
  phan_wisp: Moon,
  phan_veil: Moon,
  phan_shard: Moon,
  titan_dusk_set: Layers,
  titan_shadow_walk: Layers,
  titan_roar: Zap,
  titan_grip: Layers,
  titan_step: Layers,
  titan_slumber: Layers,
  titan_wake: Layers,
  titan_crown_peak: Layers,
  titan_bone: Layers,
  titan_blood_flow: Layers,
  titan_armor: Layers,
  ocean_sword: Waves,
  ocean_trident_deep: Waves,
  ocean_whip: Waves,
  ocean_spear: Waves,
  ocean_shield_deep: Waves,
  ocean_hammer: Waves,
  ocean_axe: Waves,
  ocean_dagger: Waves,
  void_thunder: Moon,
  void_lightning: Zap,
  void_rain: Droplets,
  void_hail: Cloud,
  void_wind: Wind,
  void_frost: Cloud,
  void_mist: Cloud,
  void_surge: Zap,
  void_crack: Moon,
  void_bloom: Sparkles,
  ember_heart: Zap,
  ember_spark_core: Sparkles,
  ember_ash_core: Cog,
  ember_coal: Cog,
  ember_flame_core: Zap,
  ember_smoke_core: Cloud,
  ember_cinder_core: Cog,
  ember_warmth: Sun,
  ember_glow_core: Zap,
  sky_anvil: Wind,
  sky_hammer_forge: Cog,
  sky_bellows: Wind,
  sky_crucible: Cog,
  sky_quench_forge: Cog,
  sky_spark: Zap,
  sky_mold: Cog,
  sky_polish: Wind,
  sky_edge: Cog,
  sky_temper_forge: Cog,
  sky_weld: Zap,
  night_jasmine: TreePine,
  night_cereus: TreePine,
  night_lily: TreePine,
  night_orchid: TreePine,
  night_primrose: TreePine,
  night_dahlia: TreePine,
  night_lotus: TreePine,
  night_magnolia: TreePine,
  night_wisteria: TreePine,
  night_peony: TreePine,
  thunder_nerve: Zap,
  thunder_artery: Zap,
  thunder_capillary: Zap,
  thunder_node: Zap,
  thunder_pulse_vein: Zap,
  thunder_branch: Zap,
  thunder_root: Zap,
  thunder_crown_vein: Zap,
};

const customIconMap = {
  Zap,
  AlertTriangle,
  XCircle,
  CheckCircle,
  Hand,
  CircleDot,
  Waves,
  Heart,
  ArrowUp,
  ArrowDown,
  HelpCircle,
  Drum,
  MousePointerClick,
  Bell,
  Smartphone,
  Gamepad2,
  Music,
  MessageCircle,
  TreePine,
  Cog,
  Compass,
  Sparkles,
  Droplets,
  Wind,
  Film,
  Joystick,
  HeartPulse,
  Trophy,
  PartyPopper,
  Cloud,
  Smile,
  Rocket,
  Skull,
  Sun,
  Moon,
  Grid2X2,
  Grid3X3,
  Layers,
  BookOpen,
  Camera,
  Lock,
} as const;

const categoryColors: Record<HapticCategory, string> = {
  basic: "gradient-info",
  ui: "gradient-primary",
  alerts: "gradient-warning",
  gestures: "gradient-accent",
  rhythms: "gradient-success",
  effects: "gradient-primary",
  music: "gradient-accent",
  games: "gradient-info",
  communication: "gradient-success",
  nature: "gradient-success",
  mechanical: "gradient-warning",
  navigation: "gradient-info",
  songs: "gradient-accent",
  cinematic: "gradient-primary",
  retro: "gradient-warning",
  wellness: "gradient-success",
  sports: "gradient-info",
  dance: "gradient-accent",
  weather: "gradient-info",
  emoji: "gradient-warning",
  sci_fi: "gradient-primary",
  horror: "gradient-warning",
  biometric: "gradient-info",
  productivity: "gradient-primary",
  transport: "gradient-accent",
  space: "gradient-primary",
  festival: "gradient-warning",
  mythic: "gradient-accent",
  odyssey: "gradient-primary",
  apocalypse: "gradient-warning",
  symphony: "gradient-accent",
  warfare: "gradient-info",
  dimension: "gradient-success",
  aurora: "gradient-accent",
  crystal: "gradient-info",
  ocean_deep: "gradient-primary",
  volcanic: "gradient-warning",
  quantum: "gradient-primary",
  tribal: "gradient-accent",
  arctic: "gradient-info",
  jungle: "gradient-success",
  steampunk: "gradient-warning",
  underwater: "gradient-primary",
  cyberpunk: "gradient-accent",
  desert: "gradient-warning",
  gravity: "gradient-primary",
  elemental: "gradient-accent",
  clockwork: "gradient-warning",
  primal: "gradient-info",
  samurai: "gradient-primary",
  alchemy: "gradient-accent",
  noir: "gradient-info",
  carnival: "gradient-warning",
  ancient: "gradient-primary",
  dream: "gradient-accent",
  forge: "gradient-warning",
  tempest: "gradient-info",
  neon: "gradient-accent",
  tectonic: "gradient-primary",
  orchestral: "gradient-accent",
  martial: "gradient-warning",
  ritual: "gradient-accent",
  solar: "gradient-warning",
  lunar: "gradient-info",
  zen: "gradient-success",
  gothic: "gradient-primary",
  viking: "gradient-warning",
  pixel: "gradient-info",
  synthwave: "gradient-accent",
  monsoon: "gradient-primary",
  avalanche: "gradient-info",
  nebula_core: "gradient-accent",
  cosmos: "gradient-primary",
  hologram: "gradient-info",
  meridian: "gradient-success",
  chrome: "gradient-primary",
  ember: "gradient-warning",
  silk: "gradient-accent",
  dragon: "gradient-warning",
  pirate: "gradient-info",
  typhoon: "gradient-primary",
  cipher: "gradient-accent",
  wraith: "gradient-primary",
  origami: "gradient-success",
  magnet: "gradient-info",
  safari_wild: "gradient-success",
  spectrum_vis: "gradient-accent",
  matrix_dig: "gradient-primary",
  blueprint: "gradient-info",
  voltage: "gradient-warning",
  velocity: "gradient-accent",
  aurora_wave: "gradient-success",
  mercury: "gradient-primary",
  glacier: "gradient-info",
  labyrinth: "gradient-accent",
  kinetic: "gradient-warning",
  fractal: "gradient-primary",
  textile: "gradient-success",
  sonar: "gradient-info",
  calligraphy: "gradient-accent",
  mosaic: "gradient-warning",
  pendulum: "gradient-primary",
  storm_surge: "gradient-primary",
  hurricane: "gradient-accent",
  tornado_fury: "gradient-warning",
  blizzard_core: "gradient-info",
  hailstorm: "gradient-primary",
  temple: "gradient-accent",
  shrine: "gradient-success",
  monastery: "gradient-primary",
  chapel: "gradient-info",
  sanctuary_core: "gradient-accent",
  waterfall: "gradient-primary",
  rapids: "gradient-warning",
  stream_flow: "gradient-success",
  delta_water: "gradient-info",
  fjord: "gradient-primary",
  illusion: "gradient-accent",
  shimmer_vis: "gradient-warning",
  haze_atmo: "gradient-info",
  phantom_heat: "gradient-primary",
  fata_morgana: "gradient-accent",
  basalt: "gradient-primary",
  pumice: "gradient-info",
  geothermal: "gradient-warning",
  lava_rock: "gradient-accent",
  obsidian_glass: "gradient-primary",
  specter: "gradient-info",
  apparition: "gradient-accent",
  ectoplasm: "gradient-success",
  poltergeist: "gradient-warning",
  wraith_light: "gradient-primary",
  tesla_coil: "gradient-warning",
  alternator: "gradient-info",
  turbine: "gradient-primary",
  piston_mech: "gradient-accent",
  flywheel: "gradient-success",
  lucid_dream: "gradient-accent",
  nightmare_realm: "gradient-warning",
  sleepwalk: "gradient-info",
  hypnosis: "gradient-primary",
  trance_state: "gradient-accent",
  angelic: "gradient-success",
  cherubim: "gradient-accent",
  archangel: "gradient-primary",
  halo_glow: "gradient-warning",
  divine_force: "gradient-primary",
  cartography: "gradient-info",
  topology: "gradient-accent",
  meridian_map: "gradient-primary",
  latitude_zone: "gradient-success",
  longitude_zone: "gradient-info",
  abyssal: "gradient-primary",
  kraken: "gradient-accent",
  deep_trench: "gradient-info",
  coral_reef: "gradient-success",
  bioluminescent: "gradient-accent",
  medieval_siege: "gradient-warning",
  roman_arena: "gradient-primary",
  pyramid_build: "gradient-warning",
  silk_road: "gradient-accent",
  viking_saga: "gradient-info",
  black_hole: "gradient-primary",
  pulsar: "gradient-accent",
  solar_flare: "gradient-warning",
  asteroid_belt: "gradient-info",
  warp_drive: "gradient-primary",
  gladiator_pit: "gradient-warning",
  chariot_arena: "gradient-accent",
  legion_march: "gradient-primary",
  arena_beast: "gradient-warning",
  coliseum_crowd: "gradient-info",
  enchantment: "gradient-accent",
  golem: "gradient-primary",
  phoenix_rise: "gradient-warning",
  shadow_realm: "gradient-primary",
  arcane_rift: "gradient-accent",
  contagion: "gradient-warning",
  quarantine_zone: "gradient-primary",
  mutation: "gradient-accent",
  outbreak: "gradient-warning",
  antidote: "gradient-success",
  vapor_trail: "gradient-info",
  quicksilver: "gradient-accent",
  antimatter: "gradient-warning",
  singularity: "gradient-primary",
  wormhole: "gradient-accent",
  dark_matter: "gradient-info",
  thundergod: "gradient-warning",
  earthshaker: "gradient-primary",
  skyforge: "gradient-accent",
  ironclad: "gradient-info",
  stormcaller: "gradient-primary",
  frostbite: "gradient-info",
  starweaver: "gradient-accent",
  moonrise: "gradient-primary",
  sunburst: "gradient-warning",
  dawnbreak: "gradient-success",
  twilight_zone: "gradient-accent",
  cosmic_dust: "gradient-primary",
  ragnarok: "gradient-warning",
  olympus: "gradient-primary",
  shogun: "gradient-accent",
  atlantis: "gradient-info",
  pharaoh: "gradient-warning",
  banshee: "gradient-accent",
  chimera: "gradient-primary",
  oracle_vis: "gradient-info",
  valkyrie: "gradient-accent",
  minotaur: "gradient-warning",
  sphinx_riddle: "gradient-primary",
  poseidon: "gradient-info",
  hydra: "gradient-accent",
  griffin: "gradient-success",
  cerberus: "gradient-warning",
  medusa: "gradient-accent",
  titan_fall: "gradient-primary",
  wyrm: "gradient-warning",
  djinn: "gradient-accent",
  fenrir: "gradient-primary",
  serpent: "gradient-success",
  kraken_depths: "gradient-primary",
  blood_moon: "gradient-warning",
  shadow_dance: "gradient-accent",
  thunder_forge: "gradient-warning",
  obsidian_edge: "gradient-primary",
  phantom_steps: "gradient-accent",
  magnetar: "gradient-primary",
  tidal_lock: "gradient-accent",
  plasma_arc: "gradient-warning",
  venom_fang: "gradient-info",
  iron_pulse: "gradient-success",
  frost_weave: "gradient-primary",
  ember_drift: "gradient-accent",
  stone_echo: "gradient-warning",
  wind_shard: "gradient-info",
  soul_flare: "gradient-success",
  void_step: "gradient-primary",
  flame_crest: "gradient-accent",
  ice_vein: "gradient-warning",
  dust_storm: "gradient-info",
  coral_bloom: "gradient-success",
  hawk_dive: "gradient-primary",
  steel_wave: "gradient-accent",
  ghost_wire: "gradient-warning",
  ruby_pulse: "gradient-info",
  storm_anvil: "gradient-success",
  ash_fall: "gradient-primary",
  tide_crush: "gradient-accent",
  spark_bloom: "gradient-warning",
  lunar_tide: "gradient-info",
  cave_drip: "gradient-success",
  sun_forge: "gradient-primary",
  mist_veil: "gradient-accent",
  bone_rattle: "gradient-warning",
  echo_chamber: "gradient-info",
  crystal_hum: "gradient-success",
  dark_pulse: "gradient-primary",
  cybernetic: "gradient-accent",
  volcanic_fury: "gradient-warning",
  deep_ocean: "gradient-info",
  astro_voyage: "gradient-primary",
  thunder_realm: "gradient-warning",
  frost_kingdom: "gradient-info",
  shadow_ops: "gradient-accent",
  neon_rush: "gradient-primary",
  terra_form: "gradient-success",
  spirit_walk: "gradient-accent",
  mech_warfare: "gradient-warning",
  aurora_sky: "gradient-success",
  bone_forge: "gradient-primary",
  silk_thread: "gradient-accent",
  plasma_field: "gradient-warning",
  wild_safari: "gradient-success",
  crystal_cave: "gradient-info",
  void_walker: "gradient-accent",
  ember_storm: "gradient-warning",
  pulse_nexus: "gradient-success",
  arctic_storm_cat: "gradient-primary",
  aurora_borealis_cat: "gradient-accent",
  avalanche_peak: "gradient-success",
  blueprint_arch_cat: "gradient-warning",
  calligraphy_ink_cat: "gradient-info",
  celestial_choir_cat: "gradient-primary",
  chrome_engine_cat: "gradient-accent",
  cipher_code_cat: "gradient-success",
  cosmos_drift_cat: "gradient-warning",
  crystal_matrix_cat: "gradient-info",
  cyberpunk_wire_cat: "gradient-primary",
  deep_reef: "gradient-accent",
  desert_mirage_cat: "gradient-success",
  dragon_scale_cat: "gradient-warning",
  dream_logic_cat: "gradient-info",
  ember_glow_cat: "gradient-primary",
  fractal_geo_cat: "gradient-accent",
  geography_map_cat: "gradient-success",
  glacier_core_cat: "gradient-warning",
  gothic_cathedral_cat: "gradient-info",
  hologram_grid_cat: "gradient-primary",
  iron_forge_cat: "gradient-accent",
  jungle_canopy_cat: "gradient-success",
  kinetic_art_cat: "gradient-warning",
  labyrinth_maze_cat: "gradient-info",
  magnet_field_cat: "gradient-primary",
  matrix_code_cat: "gradient-accent",
  mercury_flow_cat: "gradient-success",
  meridian_flow_cat: "gradient-warning",
  mirage_heat_cat: "gradient-info",
  monsoon_season_cat: "gradient-primary",
  mosaic_tile_cat: "gradient-accent",
  nebula_birth_cat: "gradient-success",
  ocean_current_cat: "gradient-warning",
  origami_fold_cat: "gradient-info",
  pendulum_clock_cat: "gradient-primary",
  phantom_realm_cat: "gradient-accent",
  pirate_sea_cat: "gradient-success",
  pixel_arcade_cat: "gradient-warning",
  quantum_field_cat: "gradient-info",
  river_delta_cat: "gradient-primary",
  sacred_space_cat: "gradient-accent",
  safari_plains_cat: "gradient-success",
  samurai_steel_cat: "gradient-warning",
  silk_wave_cat: "gradient-info",
  solar_wind: "gradient-primary",
  sonar_depth_cat: "gradient-accent",
  spectral_haunt_cat: "gradient-success",
  spectrum_light_cat: "gradient-warning",
  steampunk_engine_cat: "gradient-info",
  storm_chase_cat: "gradient-primary",
  synthwave_drive_cat: "gradient-accent",
  tesla_lab_cat: "gradient-success",
  textile_weave_cat: "gradient-warning",
  thunder_valley: "gradient-info",
  tribal_drum_cat: "gradient-primary",
  typhoon_eye_cat: "gradient-accent",
  velocity_rush_cat: "gradient-success",
  viking_raid_cat: "gradient-warning",
  volcanic_ash: "gradient-info",
  volcanic_glass_cat: "gradient-primary",
  voltage_surge_cat: "gradient-accent",
  wraith_shadow_cat: "gradient-success",
  galactic_tide: "gradient-primary",
  rune_magic: "gradient-accent",
  seismic_core: "gradient-warning",
  neon_circuit: "gradient-info",
  shadow_flame: "gradient-primary",
  frost_bloom: "gradient-info",
  titan_forge: "gradient-warning",
  spirit_echo: "gradient-accent",
  plasma_tide: "gradient-primary",
  lunar_dust: "gradient-info",
  thunder_hawk: "gradient-warning",
  coral_pulse: "gradient-success",
  iron_storm: "gradient-primary",
  mystic_grove: "gradient-success",
  solar_crest: "gradient-warning",
  venom_tide: "gradient-accent",
  crystal_forge: "gradient-info",
  phantom_wave: "gradient-primary",
  ember_claw: "gradient-warning",
  arctic_howl: "gradient-info",
  void_pulse: "gradient-accent",
  storm_blade: "gradient-primary",
  atoll: "gradient-info",
  islet: "gradient-warning",
  tropic_shore: "gradient-info",
  sea_cave: "gradient-accent",
  mangrove_coast: "gradient-success",
  horology: "gradient-warning",
  sundial: "gradient-warning",
  carillon: "gradient-info",
  chronograph: "gradient-accent",
  tundra_wild: "gradient-info",
  savanna_wild: "gradient-warning",
  rainforest: "gradient-success",
  alpine_meadow: "gradient-info",
  wetland: "gradient-success",
  steppe: "gradient-warning",
  fairy_tale: "gradient-accent",
  legend: "gradient-primary",
  fable: "gradient-warning",
  parable: "gradient-info",
  epic_tale: "gradient-primary",
  myth_origin: "gradient-accent",
  orchid: "gradient-accent",
  bamboo: "gradient-success",
  fern: "gradient-success",
  cactus: "gradient-warning",
  vine_climb: "gradient-success",
  raptor_bird: "gradient-warning",
  big_cat: "gradient-primary",
  apex_shark: "gradient-info",
  wolf_pack: "gradient-accent",
  viper_strike: "gradient-destructive",
  raptor_dino: "gradient-destructive",
  warp_time: "gradient-accent",
  paradox: "gradient-primary",
  epoch: "gradient-info",
  moment: "gradient-warning",
  subway: "gradient-primary",
  skyscraper: "gradient-info",
  neon_city: "gradient-accent",
  harbor: "gradient-info",
  bazaar: "gradient-warning",
  rooftop: "gradient-primary",
  gemstone: "gradient-accent",
  alloy: "gradient-primary",
  ite_mineral: "gradient-info",
  ore_vein: "gradient-warning",
  symbiont: "gradient-success",
  parasite: "gradient-destructive",
  mycorrhiza: "gradient-success",
  pollinator: "gradient-warning",
  ecosystem: "gradient-success",
  abyss_vault: "gradient-primary",
  abyss_chamber: "gradient-accent",
  abyss_well: "gradient-info",
  abyss_crypt: "gradient-warning",
  abyss_tunnel: "gradient-success",
  abyss_hollow: "gradient-destructive",
  dawn_aurora: "gradient-primary",
  dawn_horizon: "gradient-accent",
  dawn_starfade: "gradient-info",
  dawn_dew: "gradient-warning",
  dawn_mist: "gradient-success",
  dawn_chorus: "gradient-destructive",
  dawn_warmth: "gradient-primary",
  dawn_frost_melt: "gradient-accent",
  dawn_cloud: "gradient-info",
  coral_lagoon: "gradient-warning",
  coral_atoll: "gradient-success",
  coral_trench: "gradient-destructive",
  coral_polyp: "gradient-primary",
  coral_shoal: "gradient-accent",
  coral_kelp: "gradient-info",
  coral_anemone: "gradient-warning",
  coral_barnacle: "gradient-success",
  coral_urchin: "gradient-destructive",
  glacial_crevasse_rift: "gradient-primary",
  glacial_serac: "gradient-accent",
  glacial_moraine: "gradient-info",
  glacial_erratic: "gradient-warning",
  glacial_cirque: "gradient-success",
  glacial_drumlin: "gradient-destructive",
  glacial_esker: "gradient-primary",
  glacial_kettle: "gradient-accent",
  mech_piston: "gradient-info",
  mech_turbine: "gradient-warning",
  mech_hydraulic: "gradient-success",
  mech_gear_train: "gradient-destructive",
  mech_crankshaft: "gradient-primary",
  mech_flywheel_core: "gradient-accent",
  mech_cam: "gradient-info",
  mech_spring: "gradient-warning",
  obsidian_rift: "gradient-success",
  obsidian_chasm: "gradient-destructive",
  obsidian_shard: "gradient-primary",
  obsidian_mirror: "gradient-accent",
  obsidian_pillar: "gradient-info",
  obsidian_vein: "gradient-warning",
  obsidian_throne: "gradient-success",
  prism_red: "gradient-destructive",
  prism_orange: "gradient-primary",
  prism_yellow: "gradient-accent",
  prism_green_beam: "gradient-info",
  prism_blue_beam: "gradient-warning",
  prism_indigo: "gradient-success",
  prism_violet: "gradient-destructive",
  prism_uv: "gradient-primary",
  quantum_entangle: "gradient-accent",
  quantum_superpos: "gradient-info",
  quantum_tunnel_fx: "gradient-warning",
  quantum_decohere: "gradient-success",
  quantum_spin: "gradient-destructive",
  quantum_foam: "gradient-primary",
  quantum_leap_fx: "gradient-accent",
  shadow_void_realm: "gradient-info",
  shadow_penumbra: "gradient-warning",
  shadow_umbra: "gradient-success",
  shadow_silhouette: "gradient-destructive",
  shadow_eclipse_realm: "gradient-primary",
  shadow_twilight: "gradient-accent",
  shadow_gloom: "gradient-info",
  solar_corona_fx: "gradient-warning",
  solar_prominence: "gradient-success",
  solar_spot: "gradient-destructive",
  solar_granule: "gradient-primary",
  solar_filament: "gradient-accent",
  solar_spicule: "gradient-info",
  thunder_summit: "gradient-warning",
  thunder_ridge: "gradient-success",
  thunder_gorge: "gradient-destructive",
  thunder_spire: "gradient-primary",
  thunder_cliff: "gradient-accent",
  thunder_basin: "gradient-info",
  thunder_crag: "gradient-warning",
  thunder_mesa: "gradient-success",
  volcanic_magma_core: "gradient-destructive",
  volcanic_caldera: "gradient-primary",
  volcanic_vent: "gradient-accent",
  volcanic_tephra: "gradient-info",
  volcanic_lahar: "gradient-warning",
  volcanic_fumarole: "gradient-success",
  volcanic_obsidian_flow: "gradient-destructive",
  iron_anvil: "gradient-primary",
  iron_chain: "gradient-accent",
  iron_helm: "gradient-warning",
  iron_shield: "gradient-info",
  iron_gate: "gradient-success",
  iron_crown: "gradient-primary",
  iron_bell: "gradient-accent",
  iron_cage: "gradient-warning",
  iron_rail: "gradient-info",
  iron_bolt: "gradient-success",
  storm_gale: "gradient-primary",
  storm_squall: "gradient-accent",
  storm_cyclone: "gradient-warning",
  storm_downdraft: "gradient-info",
  storm_updraft: "gradient-success",
  storm_front: "gradient-primary",
  storm_cell: "gradient-accent",
  storm_eye: "gradient-warning",
  storm_tail: "gradient-info",
  dark_crucible: "gradient-success",
  dark_bellows: "gradient-primary",
  dark_quench: "gradient-accent",
  dark_slag: "gradient-warning",
  dark_tongs: "gradient-info",
  dark_mold: "gradient-success",
  dark_temper: "gradient-primary",
  dark_weld: "gradient-accent",
  ff_blaze: "gradient-warning",
  ff_glacier_burn: "gradient-info",
  ff_permafrost: "gradient-success",
  ff_magma_ice: "gradient-primary",
  ff_cinder_snow: "gradient-accent",
  ff_boreal_flame: "gradient-warning",
  ff_ice_ember: "gradient-info",
  ff_thaw_spark: "gradient-success",
  ff_frozen_torch: "gradient-primary",
  ff_steam_crystal: "gradient-accent",
  ff_aurora_flame: "gradient-warning",
  moon_crescent: "gradient-info",
  moon_gibbous: "gradient-success",
  moon_eclipse_dark: "gradient-primary",
  moon_halo: "gradient-accent",
  moon_phase: "gradient-warning",
  moon_crater: "gradient-info",
  moon_mare: "gradient-success",
  moon_regolith: "gradient-primary",
  moon_earthshine: "gradient-accent",
  moon_perigee: "gradient-warning",
  star_loom: "gradient-info",
  star_thread: "gradient-success",
  star_tapestry: "gradient-primary",
  star_knot: "gradient-accent",
  star_shuttle: "gradient-warning",
  star_warp_beam: "gradient-info",
  star_bobbin: "gradient-success",
  star_heddle: "gradient-primary",
  star_selvage: "gradient-accent",
  blood_surge: "gradient-warning",
  blood_moon_rise: "gradient-info",
  blood_current: "gradient-success",
  blood_vessel: "gradient-primary",
  blood_iron_hemo: "gradient-accent",
  blood_plasma: "gradient-warning",
  blood_oath: "gradient-info",
  blood_ruby: "gradient-success",
  ash_drift_wind: "gradient-primary",
  ash_plume: "gradient-accent",
  ash_settle: "gradient-warning",
  ash_swirl: "gradient-info",
  ash_cloud: "gradient-success",
  ash_rain: "gradient-primary",
  ash_blanket: "gradient-accent",
  ash_ember_wind: "gradient-warning",
  ash_grit: "gradient-info",
  ash_haze: "gradient-success",
  ash_fallout: "gradient-primary",
  venom_fissure: "gradient-accent",
  venom_pool: "gradient-warning",
  venom_drip: "gradient-info",
  venom_mist: "gradient-success",
  venom_sting: "gradient-primary",
  venom_coil: "gradient-accent",
  venom_spit: "gradient-warning",
  venom_gland: "gradient-info",
  venom_barb: "gradient-success",
  venom_antidote: "gradient-primary",
  spiral_helix: "gradient-accent",
  spiral_fibonacci: "gradient-warning",
  spiral_galaxy_arm: "gradient-info",
  spiral_whirlpool: "gradient-success",
  spiral_nautilus: "gradient-primary",
  spiral_tornado: "gradient-accent",
  spiral_spring: "gradient-warning",
  spiral_vine: "gradient-info",
  spiral_dna: "gradient-success",
  rune_fire_glyph: "gradient-primary",
  rune_ember_mark: "gradient-accent",
  rune_blaze_seal: "gradient-warning",
  rune_ash_script: "gradient-info",
  rune_spark_word: "gradient-success",
  rune_cinder_line: "gradient-primary",
  rune_flame_bind: "gradient-accent",
  rune_heat_ward: "gradient-warning",
  crys_geode: "gradient-info",
  crys_vug: "gradient-success",
  crys_druse: "gradient-primary",
  crys_phantom: "gradient-accent",
  crys_scepter: "gradient-warning",
  crys_twin: "gradient-info",
  crys_cluster: "gradient-success",
  crys_needle: "gradient-primary",
  crys_plate: "gradient-accent",
  crys_window: "gradient-warning",
  phan_blade: "gradient-info",
  phan_mirror: "gradient-success",
  phan_echo_edge: "gradient-primary",
  phan_fade: "gradient-accent",
  phan_flicker: "gradient-warning",
  phan_trace: "gradient-info",
  phan_wisp: "gradient-success",
  phan_veil: "gradient-primary",
  phan_shard: "gradient-accent",
  titan_dusk_set: "gradient-warning",
  titan_shadow_walk: "gradient-info",
  titan_roar: "gradient-success",
  titan_grip: "gradient-primary",
  titan_step: "gradient-accent",
  titan_slumber: "gradient-warning",
  titan_wake: "gradient-info",
  titan_crown_peak: "gradient-success",
  titan_bone: "gradient-primary",
  titan_blood_flow: "gradient-accent",
  titan_armor: "gradient-warning",
  ocean_sword: "gradient-info",
  ocean_trident_deep: "gradient-success",
  ocean_whip: "gradient-primary",
  ocean_spear: "gradient-accent",
  ocean_shield_deep: "gradient-warning",
  ocean_hammer: "gradient-info",
  ocean_axe: "gradient-success",
  ocean_dagger: "gradient-primary",
  void_thunder: "gradient-accent",
  void_lightning: "gradient-warning",
  void_rain: "gradient-info",
  void_hail: "gradient-success",
  void_wind: "gradient-primary",
  void_frost: "gradient-accent",
  void_mist: "gradient-warning",
  void_surge: "gradient-info",
  void_crack: "gradient-success",
  void_bloom: "gradient-primary",
  ember_heart: "gradient-accent",
  ember_spark_core: "gradient-warning",
  ember_ash_core: "gradient-info",
  ember_coal: "gradient-success",
  ember_flame_core: "gradient-primary",
  ember_smoke_core: "gradient-accent",
  ember_cinder_core: "gradient-warning",
  ember_warmth: "gradient-info",
  ember_glow_core: "gradient-success",
  sky_anvil: "gradient-primary",
  sky_hammer_forge: "gradient-accent",
  sky_bellows: "gradient-warning",
  sky_crucible: "gradient-info",
  sky_quench_forge: "gradient-success",
  sky_spark: "gradient-primary",
  sky_mold: "gradient-accent",
  sky_polish: "gradient-warning",
  sky_edge: "gradient-info",
  sky_temper_forge: "gradient-success",
  sky_weld: "gradient-primary",
  night_jasmine: "gradient-accent",
  night_cereus: "gradient-warning",
  night_lily: "gradient-info",
  night_orchid: "gradient-success",
  night_primrose: "gradient-primary",
  night_dahlia: "gradient-accent",
  night_lotus: "gradient-warning",
  night_magnolia: "gradient-info",
  night_wisteria: "gradient-success",
  night_peony: "gradient-primary",
  thunder_nerve: "gradient-accent",
  thunder_artery: "gradient-warning",
  thunder_capillary: "gradient-info",
  thunder_node: "gradient-success",
  thunder_pulse_vein: "gradient-primary",
  thunder_branch: "gradient-accent",
  thunder_root: "gradient-warning",
  thunder_crown_vein: "gradient-info",
};

type DurationFilter = "all" | "micro" | "short" | "medium" | "long" | "epic" | "cinematic";
type ComplexityFilter = "all" | "simple" | "moderate" | "complex" | "ultra" | "extreme";
type SortOption = "default" | "name" | "duration-asc" | "duration-desc" | "segments";
type GridMode = 2 | 3 | 1;

function seededRandom(seed: number) {
  let value = seed % 2147483647;
  if (value <= 0) value += 2147483646;

  return () => {
    value = value * 16807 % 2147483647;
    return (value - 1) / 2147483646;
  };
}

function buildPresetWindow<T extends { type: string }>(items: T[], count: number, seed: number, lockedType?: string | null) {
  if (items.length <= count) return items;

  const selected: T[] = [];
  const used = new Set<number>();

  if (lockedType) {
    const lockedIndex = items.findIndex((item) => item.type === lockedType);
    if (lockedIndex >= 0) {
      selected.push(items[lockedIndex]);
      used.add(lockedIndex);
    }
  }

  const random = seededRandom(seed);
  while (selected.length < count && used.size < items.length) {
    const index = Math.floor(random() * items.length);
    if (used.has(index)) continue;
    used.add(index);
    selected.push(items[index]);
  }

  return selected;
}

/* ─── Improved Waveform ─── */
function Waveform({ pattern, isActive, height = 40 }: {pattern: number[];isActive: boolean;height?: number;}) {
  const maxVal = Math.max(...pattern, 1);
  const totalDuration = pattern.reduce((s, v) => s + v, 0);

  return (
    <svg width="100%" height={height} viewBox={`0 0 ${totalDuration} ${height}`} preserveAspectRatio="none" className="rounded-md overflow-hidden">
      <rect width={totalDuration} height={height} fill="hsl(var(--secondary))" opacity="0.3" rx="2" />
      {Array.from({ length: 3 }).map((_, i) =>
      <line key={`g${i}`} x1={0} y1={height / 4 * (i + 1)} x2={totalDuration} y2={height / 4 * (i + 1)} stroke="hsl(var(--border))" strokeWidth={0.3} opacity={0.3} />
      )}
      {(() => {
        let x = 0;
        return pattern.map((val, i) => {
          const isVib = i % 2 === 0;
          const barH = isVib ? Math.max(3, val / maxVal * (height - 6)) : 0;
          const rect = isVib ?
          <rect
            key={i}
            x={x}
            y={height - barH - 2}
            width={Math.max(val, 1)}
            height={barH}
            rx={2}
            fill="hsl(var(--primary))"
            opacity={isActive ? 0.9 : 0.5} /> :

          null;
          x += val;
          return rect;
        });
      })()}
      <line x1={0} y1={height - 1} x2={totalDuration} y2={height - 1} stroke="hsl(var(--border))" strokeWidth={0.5} opacity={0.4} />
    </svg>);

}

export default function HapticPlayground() {
  const { trigger, isSupported } = useHaptics();
  const { theme, toggle: toggleTheme } = useTheme();
  const [activePattern, setActivePattern] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<HapticCategory | "all">("all");
  const [expandedPreset, setExpandedPreset] = useState<string | null>(null);
  const [copiedType, setCopiedType] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [repeatMode, setRepeatMode] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const [durationFilter, setDurationFilter] = useState<DurationFilter>("all");
  const [complexityFilter, setComplexityFilter] = useState<ComplexityFilter>("all");
  const [sortOption, setSortOption] = useState<SortOption>("default");
  const [gridMode, setGridMode] = useState<GridMode>(2);
  const [visibleCount, setVisibleCount] = useState(120);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [allRotationSeed, setAllRotationSeed] = useState(() => Date.now());
  const [allRotationPauseUntil, setAllRotationPauseUntil] = useState(0);
  const [, startTransition] = useTransition();
  const timeoutRef = useRef<ReturnType<typeof setTimeout>>();
  const repeatRef = useRef<ReturnType<typeof setInterval>>();
  const sidebarScrollRef = useRef<HTMLDivElement>(null);
  const sidebarScrollTopRef = useRef(0);
  const categoryTabsRef = useRef<HTMLDivElement>(null);
  const [sidebarScrollState, setSidebarScrollState] = useState<{atTop: boolean;atBottom: boolean;}>({ atTop: true, atBottom: false });

  const { categories: customCategories, hapticPresets: customPresets } = useCustomPresets();

  const basePresets = useMemo(() => getAllPresets(), []);
  const baseCategories = useMemo(() => getAllCategories(), []);

  const allPresets = useMemo(() => {
    const overrideMap = new Map(customPresets.map((preset) => [preset.type, preset]));
    const mergedBase = basePresets.map((preset) => overrideMap.get(preset.type) ?? preset);
    const extraCustom = customPresets.filter((preset) => !basePresets.some((basePreset) => basePreset.type === preset.type));
    return [...mergedBase, ...extraCustom];
  }, [basePresets, customPresets]);

  const categories = useMemo(() => {
    return Array.from(new Set([
      ...baseCategories,
      ...customCategories.map((category) => category.slug as HapticCategory),
    ]));
  }, [baseCategories, customCategories]);

  const getCustomCategory = useCallback((cat: HapticCategory) => {
    return customCategories.find((category) => category.slug === cat || category.source_slug === cat);
  }, [customCategories]);

  // Resolve labels/icons/colors for custom categories
  const getLabel = useCallback((cat: HapticCategory): string => {
    const custom = getCustomCategory(cat);
    if (custom) return custom.label;
    return getCategoryLabel(cat);
  }, [getCustomCategory]);

  const getIcon = useCallback((cat: HapticCategory) => {
    const custom = getCustomCategory(cat);
    if (custom?.icon && custom.icon in customIconMap) {
      return customIconMap[custom.icon as keyof typeof customIconMap];
    }
    return categoryIcons[cat] || Zap;
  }, [getCustomCategory]);

  const getColor = useCallback((cat: HapticCategory) => {
    const custom = getCustomCategory(cat);
    if (custom) return custom.gradient || "gradient-primary";
    return categoryColors[cat] || "gradient-primary";
  }, [getCustomCategory]);

  const presetsWithMeta = useMemo(() => {
    return allPresets.map((preset) => {
      const patternArray = typeof preset.pattern === "number" ? [preset.pattern] : preset.pattern;
      const duration = patternArray.reduce((sum, value) => sum + value, 0);
      return {
        ...preset,
        patternArray,
        duration,
        segments: patternArray.length,
        code: typeof preset.pattern === "number" ? `navigator.vibrate(${preset.pattern})` : `navigator.vibrate([${preset.pattern.join(", ")}])`,
        searchableText: `${preset.label} ${preset.description} ${preset.type}`.toLowerCase()
      };
    });
  }, [allPresets]);

  const categoryCounts = useMemo(() => {
    return allPresets.reduce<Record<string, number>>((acc, preset) => {
      acc[preset.category] = (acc[preset.category] ?? 0) + 1;
      return acc;
    }, {});
  }, [allPresets]);

  const presetsByCategory = useMemo(() => {
    const grouped: Record<string, typeof presetsWithMeta> = { all: presetsWithMeta };
    presetsWithMeta.forEach((preset) => {
      if (!grouped[preset.category]) grouped[preset.category] = [];
      grouped[preset.category].push(preset);
    });
    return grouped;
  }, [presetsWithMeta]);

  const deferredSearchQuery = useDeferredValue(searchQuery);
  const deferredSelectedCategory = useDeferredValue(selectedCategory);
  const deferredDurationFilter = useDeferredValue(durationFilter);
  const deferredComplexityFilter = useDeferredValue(complexityFilter);
  const deferredSortOption = useDeferredValue(sortOption);

  const activeFilterCount = (durationFilter !== "all" ? 1 : 0) + (complexityFilter !== "all" ? 1 : 0) + (sortOption !== "default" ? 1 : 0);
  const isDynamicAllMode = deferredSelectedCategory === "all"
    && deferredSearchQuery.trim().length === 0
    && deferredDurationFilter === "all"
    && deferredComplexityFilter === "all"
    && deferredSortOption === "default";

  const filteredPresets = useMemo(() => {
    const query = deferredSearchQuery.trim().toLowerCase();

    const sourcePresets = deferredSelectedCategory === "all" ? presetsByCategory.all : presetsByCategory[deferredSelectedCategory] || [];
    const hasActiveFilters = deferredDurationFilter !== "all" || deferredComplexityFilter !== "all" || deferredSortOption !== "default";
    let result = sourcePresets.filter((preset) => {
      const matchesCategory = hasActiveFilters || deferredSelectedCategory === "all" || preset.category === deferredSelectedCategory;
      const matchesSearch = !query || preset.searchableText.includes(query);
      if (!matchesCategory || !matchesSearch) return false;

      if (deferredDurationFilter !== "all") {
        if (deferredDurationFilter === "micro" && preset.duration >= 120) return false;
        if (deferredDurationFilter === "short" && (preset.duration < 120 || preset.duration >= 300)) return false;
        if (deferredDurationFilter === "medium" && (preset.duration < 300 || preset.duration >= 700)) return false;
        if (deferredDurationFilter === "long" && (preset.duration < 700 || preset.duration >= 1500)) return false;
        if (deferredDurationFilter === "epic" && (preset.duration < 1500 || preset.duration >= 4000)) return false;
        if (deferredDurationFilter === "cinematic" && preset.duration < 4000) return false;
      }

      if (deferredComplexityFilter !== "all") {
        if (deferredComplexityFilter === "simple" && preset.segments > 3) return false;
        if (deferredComplexityFilter === "moderate" && (preset.segments < 4 || preset.segments > 8)) return false;
        if (deferredComplexityFilter === "complex" && (preset.segments < 9 || preset.segments > 15)) return false;
        if (deferredComplexityFilter === "ultra" && (preset.segments < 16 || preset.segments > 28)) return false;
        if (deferredComplexityFilter === "extreme" && preset.segments < 29) return false;
      }

      return true;
    });

    if (deferredSortOption === "name") {
      result = [...result].sort((a, b) => a.label.localeCompare(b.label));
    } else if (deferredSortOption === "duration-asc") {
      result = [...result].sort((a, b) => a.duration - b.duration);
    } else if (deferredSortOption === "duration-desc") {
      result = [...result].sort((a, b) => b.duration - a.duration);
    } else if (deferredSortOption === "segments") {
      result = [...result].sort((a, b) => b.segments - a.segments);
    }

    return result;
  }, [presetsByCategory, deferredSelectedCategory, deferredSearchQuery, deferredDurationFilter, deferredComplexityFilter, deferredSortOption]);

  const clearPlayback = useCallback(() => {
    if (repeatRef.current) {
      clearInterval(repeatRef.current);
      repeatRef.current = undefined;
    }
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = undefined;
    }
    stopVibration();
  }, []);

  useEffect(() => {
    return () => {
      clearPlayback();
    };
  }, [clearPlayback]);

  useEffect(() => {
    setVisibleCount(120);
  }, [deferredSelectedCategory, deferredSearchQuery, deferredDurationFilter, deferredComplexityFilter, deferredSortOption]);

  const pauseAllRotation = useCallback((durationMs = 6000) => {
    setAllRotationPauseUntil(Date.now() + durationMs);
  }, []);

  useEffect(() => {
    if (!isDynamicAllMode) return;

    const rotationInterval = window.setInterval(() => {
      if (activePattern || repeatMode || expandedPreset) return;
      if (Date.now() < allRotationPauseUntil) return;
      setAllRotationSeed((seed) => seed + 7919);
    }, 4800);

    return () => window.clearInterval(rotationInterval);
  }, [isDynamicAllMode, activePattern, repeatMode, expandedPreset, allRotationPauseUntil]);

  const handleSidebarScroll = useCallback(() => {
    const el = sidebarScrollRef.current;
    if (!el) return;

    sidebarScrollTopRef.current = el.scrollTop;
    const atTop = el.scrollTop < 8;
    const atBottom = el.scrollTop + el.clientHeight >= el.scrollHeight - 8;
    setSidebarScrollState({ atTop, atBottom });
  }, []);

  // Lock background scroll when sidebar is open (Safari-safe, no body positioning)
  useEffect(() => {
    if (!sidebarOpen) return;

    const prevHtmlOverflow = document.documentElement.style.overflow;
    const prevHtmlOverscroll = document.documentElement.style.overscrollBehavior;
    const prevBodyOverflow = document.body.style.overflow;
    const prevBodyOverscroll = document.body.style.overscrollBehavior;

    document.documentElement.style.overflow = "hidden";
    document.documentElement.style.overscrollBehavior = "none";
    document.body.style.overflow = "hidden";
    document.body.style.overscrollBehavior = "none";

    return () => {
      document.documentElement.style.overflow = prevHtmlOverflow;
      document.documentElement.style.overscrollBehavior = prevHtmlOverscroll;
      document.body.style.overflow = prevBodyOverflow;
      document.body.style.overscrollBehavior = prevBodyOverscroll;
    };
  }, [sidebarOpen]);

  useEffect(() => {
    if (!sidebarOpen) return;

    const el = sidebarScrollRef.current;
    if (!el) return;

    const maxScrollTop = Math.max(el.scrollHeight - el.clientHeight, 0);
    const restoredScrollTop = Math.min(sidebarScrollTopRef.current, maxScrollTop);
    el.scrollTop = restoredScrollTop;

    const atTop = restoredScrollTop < 8;
    const atBottom = restoredScrollTop + el.clientHeight >= el.scrollHeight - 8;
    setSidebarScrollState({ atTop, atBottom });
  }, [sidebarOpen]);

  const visiblePresets = useMemo(() => {
    if (!isDynamicAllMode) return filteredPresets.slice(0, visibleCount);
    return buildPresetWindow(filteredPresets, visibleCount, allRotationSeed, activePattern);
  }, [filteredPresets, visibleCount, isDynamicAllMode, allRotationSeed, activePattern]);
  const columnsPerRow = gridMode;

  const handleTrigger = useCallback((type: string) => {
    if (activePattern === type) {
      clearPlayback();
      setActivePattern(null);
      if (isDynamicAllMode) pauseAllRotation(6000);
      trigger("click" as any);
      return;
    }

    clearPlayback();
    trigger(type as any);
    setActivePattern(type);

    const duration = getPatternDuration(type);
    if (isDynamicAllMode) pauseAllRotation(duration + 6000);
    if (repeatMode) {
      const interval = Math.max(duration + 180, 320);
      repeatRef.current = setInterval(() => {
        trigger(type as any);
      }, interval);
      return;
    }

    timeoutRef.current = setTimeout(() => setActivePattern(null), Math.max(duration + 80, 240));
  }, [trigger, repeatMode, activePattern, clearPlayback, isDynamicAllMode, pauseAllRotation]);

  const stopRepeat = useCallback(() => {
    clearPlayback();
    setActivePattern(null);
    if (isDynamicAllMode) pauseAllRotation(6000);
  }, [clearPlayback, isDynamicAllMode, pauseAllRotation]);

  const handleCopy = useCallback((type: string) => {
    const code = getPatternCode(type);
    navigator.clipboard.writeText(code);
    trigger("success" as any);
    setCopiedType(type);
    setTimeout(() => setCopiedType(null), 2000);
  }, [trigger]);

  const toggleExpand = useCallback((type: string) => {
    setExpandedPreset((prev) => prev === type ? null : type);
    trigger("click" as any);
  }, [trigger]);

  const clearFilters = () => {
    setDurationFilter("all");
    setComplexityFilter("all");
    setSortOption("default");
    trigger("click" as any);
  };

  const handleSidebarSelect = useCallback((cat: HapticCategory | "all") => {
    startTransition(() => setSelectedCategory(cat));
    setSidebarOpen(false);
    trigger("selection" as any);

    // Scroll the category tabs to show the selected one
    requestAnimationFrame(() => {
      const container = categoryTabsRef.current;
      if (!container) return;
      const index = cat === "all" ? 0 : categories.indexOf(cat as HapticCategory) + 1;
      const btn = container.children[index] as HTMLElement | undefined;
      if (btn) {
        btn.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
      }
    });
  }, [trigger, categories, startTransition]);

  const presetCount = filteredPresets.length;

  const renderedPresetRows = useMemo(() => {
    const rows: typeof visiblePresets[] = [];
    for (let i = 0; i < visiblePresets.length; i += columnsPerRow) {
      rows.push(visiblePresets.slice(i, i + columnsPerRow));
    }

    return rows.map((row, rowIdx) => {
      const expandedInRow = row.find((p) => expandedPreset === p.type);

      return (
        <div key={rowIdx}>
          <AnimatePresence mode="popLayout">
          <div className={`grid gap-3 ${columnsPerRow === 3 ? "grid-cols-3" : columnsPerRow === 1 ? "grid-cols-1" : "grid-cols-2"}`}>
            {row.map((preset) => {
              const patArr = preset.patternArray;
              const isActive = activePattern === preset.type;
              const isExpanded = expandedPreset === preset.type;
              const gradientClass = getColor(preset.category as HapticCategory);
              const CatIcon = getIcon(preset.category as HapticCategory);

              const cardIdx = rowIdx * columnsPerRow + row.indexOf(preset);
              return (
                <motion.div
                  key={preset.type}
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.92 }}
                  transition={{ duration: 0.25, delay: Math.min(cardIdx * 0.02, 0.2), ease: "easeOut" }}
                  layout
                  className={`relative rounded-xl border overflow-hidden transition-colors duration-200 ${
                  isActive ?
                  "border-primary/50 shadow-lg shadow-primary/10" :
                  "border-border/50 hover:border-primary/20"} bg-card`
                  }>
                  
                  <button
                    onClick={() => handleTrigger(preset.type)}
                    className="w-full p-3 pb-2 flex flex-col items-center gap-2 text-center active:scale-[0.98] transition-transform">
                    
                    {isActive &&
                    <div className={`absolute inset-0 m-auto w-8 h-8 rounded-full ${gradientClass} animate-ping`} />
                    }
                    <div className={`relative w-10 h-10 rounded-xl ${gradientClass} flex items-center justify-center ${isActive ? "vibrate-visual" : ""}`}>
                      <CatIcon className="w-5 h-5 text-primary-foreground" />
                    </div>
                    <span className="font-heading font-semibold text-xs text-foreground leading-tight">{preset.label}</span>
                    <span className="text-[9px] text-muted-foreground leading-tight">{preset.description}</span>
                  </button>

                  <div className="px-3 pb-1">
                    <Waveform pattern={patArr} isActive={isActive} height={28} />
                  </div>

                  <div className="flex items-center border-t border-border/30">
                    <button
                      onClick={() => toggleExpand(preset.type)}
                      className="flex-1 flex items-center justify-center gap-1 py-2 text-[10px] text-muted-foreground hover:text-foreground transition-colors font-heading">
                      
                      <Code2 className="w-3 h-3" />
                      Code
                      <ChevronDown className={`w-3 h-3 transition-transform duration-200 ${isExpanded ? "rotate-180" : ""}`} />
                    </button>
                    {columnsPerRow !== 3 &&
                    <>
                        <div className="w-px h-4 bg-border/30" />
                        <button
                        onClick={() => handleCopy(preset.type)}
                        className="flex-1 flex items-center justify-center gap-1 py-2 text-[10px] text-muted-foreground hover:text-foreground transition-colors font-heading">
                        
                          {copiedType === preset.type ? <Check className="w-3 h-3 text-success" /> : <Copy className="w-3 h-3" />}
                          {copiedType === preset.type ? "Copied" : "Copy"}
                        </button>
                      </>
                    }
                  </div>

                  {isActive &&
                  <div
                    className="absolute bottom-0 left-0 h-0.5 gradient-primary rounded-full"
                    style={{
                      width: repeatMode ? "100%" : "0%",
                      transition: repeatMode ? "none" : "width 1.5s linear"
                    }} />

                  }
                </motion.div>);

            })}
          </div>
          </AnimatePresence>

          <AnimatePresence>
            {expandedInRow &&
            <motion.div
              key={expandedInRow.type}
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="overflow-hidden mt-2 mb-1 rounded-xl border border-border bg-card">
              
                <div className="p-3 bg-foreground/[0.02]">
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <div className="flex items-center gap-2">
                      <Code2 className="w-3.5 h-3.5 text-primary" />
                      <span className="font-heading font-semibold text-xs text-foreground">{expandedInRow.label}</span>
                    </div>
                    <button
                    onClick={() => handleCopy(expandedInRow.type)}
                    className="flex items-center gap-1 h-6 px-2.5 rounded-md bg-secondary text-[10px] font-heading text-muted-foreground hover:text-foreground transition-colors">
                    
                      {copiedType === expandedInRow.type ? <Check className="w-3 h-3 text-success" /> : <Copy className="w-3 h-3" />}
                      {copiedType === expandedInRow.type ? "Copied" : "Copy"}
                    </button>
                  </div>
                  <code className="allow-text-select text-[10px] font-mono text-foreground/80 break-all leading-relaxed block">{expandedInRow.code}</code>
                  <div className="mt-2 flex items-center gap-2 text-[9px] text-muted-foreground font-heading">
                    <span>{expandedInRow.patternArray.length} segment{expandedInRow.patternArray.length !== 1 ? "s" : ""}</span>
                    <span className="w-1 h-1 rounded-full bg-muted-foreground/30" />
                    <span>{expandedInRow.duration}ms total</span>
                  </div>
                </div>
              </motion.div>
            }
          </AnimatePresence>
        </div>);

    });
  }, [visiblePresets, columnsPerRow, activePattern, expandedPreset, copiedType, repeatMode, handleTrigger, toggleExpand, handleCopy]);

  return (
    <div className="w-full space-y-4">
      {!isSupported &&
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="rounded-xl border border-warning/30 bg-warning/5 p-4 flex items-start gap-3">
        
          <AlertTriangle className="w-5 h-5 text-warning shrink-0 mt-0.5" />
          <div>
            <p className="font-heading font-semibold text-foreground text-sm">Haptics not supported on this device</p>
            <p className="text-muted-foreground text-xs mt-1">Open on mobile to feel vibrations. Visual feedback is shown here.</p>
          </div>
        </motion.div>
      }

      {/* Search + Filter + Sidebar */}
      <div className="flex gap-2">
        <div className="relative flex-1 min-w-0">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search patterns..."
            className="w-full h-10 pl-10 pr-10 rounded-xl border border-border bg-card text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 font-body truncate" />
          
          {searchQuery &&
          <button onClick={() => setSearchQuery("")} className="absolute right-3 top-1/2 -translate-y-1/2">
              <X className="w-4 h-4 text-muted-foreground" />
            </button>
          }
        </div>
        <motion.button
          whileTap={{ scale: 0.92 }}
          onClick={(e) => { toggleTheme(e); trigger("click" as any); }}
          className="h-10 w-10 shrink-0 rounded-xl border border-border bg-card text-muted-foreground hover:text-foreground flex items-center justify-center transition-all"
        >
          {theme === "light" ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
        </motion.button>
        <motion.button
          whileTap={{ scale: 0.92 }}
          onClick={() => {setShowFilters(!showFilters);trigger("click" as any);}}
          className={`relative h-10 w-10 shrink-0 rounded-xl border flex items-center justify-center transition-all ${
          showFilters || activeFilterCount > 0 ?
          "gradient-primary text-primary-foreground border-transparent shadow-md shadow-primary/20" :
          "border-border bg-card text-muted-foreground hover:text-foreground"}`
          }>
          
          <SlidersHorizontal className="w-4 h-4" />
          {activeFilterCount > 0 &&
          <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-info text-info-foreground text-[9px] font-bold flex items-center justify-center">
              {activeFilterCount}
            </span>
          }
        </motion.button>
        <motion.button
          whileTap={{ scale: 0.92 }}
          onClick={() => {setSidebarOpen(true);trigger("click" as any);}}
          className="h-10 w-10 shrink-0 rounded-xl border border-border bg-card text-muted-foreground hover:text-foreground flex items-center justify-center transition-all">
          
          <PanelRightOpen className="w-4 h-4" />
        </motion.button>
      </div>

      {/* Category Sidebar Panel — always mounted, CSS-only transitions */}
      {createPortal(
        <>
          {/* Backdrop */}
          <div
            className="fixed left-0 top-0 w-screen h-[100dvh] bg-foreground/20 z-[140] transition-opacity duration-200 ease-out transform-gpu"
            style={{
              opacity: sidebarOpen ? 1 : 0,
              pointerEvents: sidebarOpen ? "auto" : "none",
              touchAction: "none",
              overscrollBehavior: "none",
            }}
            onClick={() => { setSidebarOpen(false); trigger("click" as any); }}
            onTouchMove={(e) => e.preventDefault()}
            onWheel={(e) => e.preventDefault()}
          />

          {/* Panel */}
          <div
            className="fixed left-0 top-0 h-[100dvh] w-[260px] max-w-[75vw] bg-card border-r border-border z-[141] flex flex-col shadow-2xl rounded-none transform-gpu will-change-transform transition-transform duration-200 ease-out"
            style={{
              transform: sidebarOpen ? "translateX(0)" : "translateX(-100%)",
              margin: 0,
              padding: 0,
              overscrollBehavior: "contain",
              visibility: sidebarOpen ? "visible" : "hidden",
              transitionProperty: "transform, visibility",
            }}
          >
            {/* Scrollable category list with fade edges */}
            <div className="relative flex-1 min-h-0">
              {/* Top fade */}
              <div
                className="absolute top-0 left-0 right-0 h-6 z-10 pointer-events-none transition-opacity duration-300"
                style={{
                  opacity: sidebarScrollState.atTop ? 0 : 1,
                  background: "linear-gradient(to bottom, hsl(var(--card)), transparent)",
                }}
              />

              <div
                ref={sidebarScrollRef}
                onScroll={handleSidebarScroll}
                className="h-full overflow-y-auto scrollbar-hide"
              >
                <div className="px-2 pt-2 pb-3 space-y-1">
                  {/* All */}
                  <button
                    onClick={() => {
                      handleSidebarSelect("all");
                    }}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left transition-all ${
                      selectedCategory === "all"
                        ? "gradient-primary text-primary-foreground shadow-md shadow-primary/20"
                        : "hover:bg-secondary text-foreground"
                    }`}
                  >
                    <div
                      className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                        selectedCategory === "all" ? "bg-primary-foreground/20" : "bg-secondary"
                      }`}
                    >
                      <Layers className="w-4 h-4" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <span className="font-heading font-semibold text-xs block">All Patterns</span>
                      <span
                        className={`text-[10px] ${
                          selectedCategory === "all" ? "text-primary-foreground/70" : "text-muted-foreground"
                        }`}
                      >
                        {allPresets.length} patterns
                      </span>
                    </div>
                    {selectedCategory === "all" && <div className="w-2 h-2 rounded-full bg-primary-foreground shrink-0" />}
                  </button>

                  {categories.map((cat, catIdx) => {
                    const Icon = getIcon(cat);
                    const count = categoryCounts[cat] ?? 0;
                    const isActive = selectedCategory === cat;
                    const gradientClass = getColor(cat);

                    return (
                      <button
                        key={cat}
                        onClick={() => {
                          handleSidebarSelect(cat);
                        }}
                        className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left transition-all ${
                          isActive
                            ? "gradient-primary text-primary-foreground shadow-md shadow-primary/20"
                            : "hover:bg-secondary text-foreground"
                        }`}
                      >
                        <span className={`text-[10px] font-heading font-bold w-5 text-center shrink-0 ${isActive ? "text-primary-foreground/70" : "text-muted-foreground/50"}`}>{catIdx + 1}</span>
                        <div
                          className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                            isActive
                              ? "bg-primary-foreground/20"
                              : "bg-foreground/[0.04] backdrop-blur-md border border-foreground/[0.08] shadow-[inset_0_1px_1px_rgba(255,255,255,0.5),inset_0_-1px_1px_rgba(0,0,0,0.04),0_1px_3px_rgba(0,0,0,0.06)]"
                          }`}
                        >
                          <Icon className={`w-4 h-4 ${isActive ? "" : "text-foreground/60"}`} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <span className="font-heading font-semibold text-xs block truncate">{getLabel(cat)}</span>
                          <span className={`text-[10px] ${isActive ? "text-primary-foreground/70" : "text-muted-foreground"}`}>
                            {count} pattern{count !== 1 ? "s" : ""}
                          </span>
                        </div>
                        {isActive && <div className="w-2 h-2 rounded-full bg-primary-foreground shrink-0" />}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Bottom fade */}
              <div
                className="absolute bottom-0 left-0 right-0 h-6 z-10 pointer-events-none transition-opacity duration-300"
                style={{
                  opacity: sidebarScrollState.atBottom ? 0 : 1,
                  background: "linear-gradient(to top, hsl(var(--card)), transparent)",
                }}
              />
            </div>
          </div>
        </>,
        document.body,
      )}

      {/* Filter Panel */}
      <AnimatePresence>
      {showFilters &&
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="overflow-hidden">
          
        <div className="rounded-xl border border-border bg-card p-4 space-y-4">
          {/* Duration */}
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="text-[10px] font-heading font-semibold text-muted-foreground uppercase tracking-wider">Duration</span>
              {activeFilterCount > 0 &&
                <button
                  onClick={clearFilters}
                  className="text-[10px] font-heading font-semibold text-destructive hover:underline">
                  
                  Clear all filters
                </button>
                }
            </div>
            <div className="flex flex-wrap gap-1.5 mt-2">
              {([
                { value: "all", label: "All" },
                { value: "micro", label: "Micro (<120ms)" },
                { value: "short", label: "Short (120-300ms)" },
                { value: "medium", label: "Medium (300-700ms)" },
                { value: "long", label: "Long (0.7-1.5s)" },
                { value: "epic", label: "Epic (1.5-4s)" },
                { value: "cinematic", label: "Cinematic (4s+)" }] as
                {value: DurationFilter;label: string;}[]).map((opt) =>
                <button
                  key={opt.value}
                  onClick={() => {setDurationFilter(opt.value);trigger("click" as any);}}
                  className={`h-7 px-3 rounded-lg text-[10px] font-heading font-semibold transition-all ${
                  durationFilter === opt.value ?
                  "gradient-primary text-primary-foreground shadow-sm" :
                  "bg-secondary text-muted-foreground hover:text-foreground"}`
                  }>
                  
                  {opt.label}
                </button>
                )}
            </div>
          </div>

          {/* Complexity */}
          <div>
            <span className="text-[10px] font-heading font-semibold text-muted-foreground uppercase tracking-wider">Complexity</span>
            <div className="flex flex-wrap gap-1.5 mt-2">
              {([
                { value: "all", label: "All" },
                { value: "simple", label: "Simple (1-3)" },
                { value: "moderate", label: "Moderate (4-8)" },
                { value: "complex", label: "Complex (9-15)" },
                { value: "ultra", label: "Ultra (16-28)" },
                { value: "extreme", label: "Extreme (29+)" }] as
                {value: ComplexityFilter;label: string;}[]).map((opt) =>
                <button
                  key={opt.value}
                  onClick={() => {setComplexityFilter(opt.value);trigger("click" as any);}}
                  className={`h-7 px-3 rounded-lg text-[10px] font-heading font-semibold transition-all ${
                  complexityFilter === opt.value ?
                  "gradient-primary text-primary-foreground shadow-sm" :
                  "bg-secondary text-muted-foreground hover:text-foreground"}`
                  }>
                  
                  {opt.label}
                </button>
                )}
            </div>
          </div>

          {/* Sort */}
          <div>
            <span className="text-[10px] font-heading font-semibold text-muted-foreground uppercase tracking-wider">Sort By</span>
            <div className="flex flex-wrap gap-1.5 mt-2">
              {([
                { value: "default", label: "Default" },
                { value: "name", label: "Name (A-Z)" },
                { value: "duration-asc", label: "Duration ↑" },
                { value: "duration-desc", label: "Duration ↓" },
                { value: "segments", label: "Most Segments" }] as
                {value: SortOption;label: string;}[]).map((opt) =>
                <button
                  key={opt.value}
                  onClick={() => {setSortOption(opt.value);trigger("click" as any);}}
                  className={`h-7 px-3 rounded-lg text-[10px] font-heading font-semibold transition-all ${
                  sortOption === opt.value ?
                  "gradient-primary text-primary-foreground shadow-sm" :
                  "bg-secondary text-muted-foreground hover:text-foreground"}`
                  }>
                  
                  {opt.label}
                </button>
                )}
            </div>
          </div>
        </div>
        </motion.div>
        }
      </AnimatePresence>

      {/* Category Tabs */}
      <div className="relative -mx-1">
        <div className="absolute left-0 top-0 bottom-2 w-6 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-2 w-6 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />
        <div ref={categoryTabsRef} className="flex gap-2 overflow-x-auto pb-2 scrollbar-thin px-1">
        <motion.button
          whileTap={{ scale: 0.95 }}
          onClick={() => {startTransition(() => setSelectedCategory("all"));trigger("click" as any);}}
          className={`shrink-0 h-9 px-4 rounded-xl font-heading font-semibold text-xs transition-all ${
          selectedCategory === "all" ?
          "gradient-primary text-primary-foreground shadow-md shadow-primary/20" :
          "bg-secondary text-muted-foreground hover:text-foreground"}`
          }>
          
          All ({allPresets.length})
        </motion.button>
        {categories.map((cat) => {
          const Icon = getIcon(cat);
          const count = categoryCounts[cat] ?? 0;
          return (
            <motion.button
              key={cat}
              whileTap={{ scale: 0.95 }}
              onClick={() => {startTransition(() => setSelectedCategory(cat));trigger("click" as any);}}
              className={`shrink-0 h-9 px-3 rounded-xl font-heading font-semibold text-xs transition-all flex items-center gap-1.5 ${
              selectedCategory === cat ?
              "gradient-primary text-primary-foreground shadow-md shadow-primary/20" :
              "bg-secondary text-muted-foreground hover:text-foreground"}`
              }>
              
              <Icon className="w-3.5 h-3.5" />
              {getLabel(cat)} ({count})
            </motion.button>);

        })}
        </div>
      </div>

      {/* Controls bar */}
      <div className="flex items-center justify-between gap-2">
        <p className="text-xs text-muted-foreground font-heading">
          {Math.min(visibleCount, presetCount)} / {presetCount} pattern{presetCount !== 1 ? "s" : ""}
          {searchQuery ? ` matching "${searchQuery}"` : ""}
          {activeFilterCount > 0 ? ` (${activeFilterCount} filter${activeFilterCount > 1 ? "s" : ""})` : ""}
        </p>
        <div className="flex items-center gap-2">
          <button
            onClick={() => {
              const next = !repeatMode;
              setRepeatMode(next);
              if (!next) stopRepeat();
              trigger("toggle-on" as any);
            }}
            className={`flex items-center gap-1.5 h-8 px-3 rounded-lg text-[10px] font-heading font-semibold transition-all ${
            repeatMode ?
            "gradient-primary text-primary-foreground shadow-sm" :
            "bg-secondary text-muted-foreground hover:text-foreground"}`
            }>
            
            <Repeat className="w-3.5 h-3.5" />
            {repeatMode ? "Repeat ON" : "Repeat"}
          </button>

          <button
            onClick={() => {
              setGridMode((prev) => prev === 2 ? 3 : prev === 3 ? 1 : 2);
              trigger("click" as any);
            }}
            className={`flex items-center justify-center w-8 h-8 rounded-lg transition-all ${
            gridMode !== 2 ?
            "gradient-primary text-primary-foreground shadow-sm" :
            "bg-secondary text-muted-foreground hover:text-foreground"}`
            }>
            
            {gridMode === 2 ? <Grid2X2 className="w-4 h-4" /> : gridMode === 3 ? <Grid3X3 className="w-4 h-4" /> : <LayoutList className="w-4 h-4" />}
          </button>

          {activePattern && repeatMode &&
          <motion.button
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            whileTap={{ scale: 0.9 }}
            onClick={stopRepeat}
            className="flex items-center gap-1.5 h-8 px-3 rounded-lg bg-destructive text-destructive-foreground text-[10px] font-heading font-semibold">
            
              <Square className="w-3 h-3" />
              Stop
            </motion.button>
          }
        </div>
      </div>

      {/* Grid */}
      <div className="space-y-3">
        {renderedPresetRows}
      </div>

      {presetCount > visibleCount &&
      <div className="flex justify-center pt-1">
          <button
          onClick={() => setVisibleCount((prev) => prev + 120)}
          className="h-9 px-4 rounded-xl bg-secondary text-foreground text-xs font-heading font-semibold hover:bg-secondary/80 transition-colors">
          
            Show {Math.min(120, presetCount - visibleCount)} More
          </button>
        </div>
      }

      {filteredPresets.length === 0 &&
      <div className="text-center py-12">
          <Search className="w-8 h-8 text-muted-foreground/30 mx-auto mb-3" />
          <p className="font-heading font-semibold text-muted-foreground text-sm">No patterns found</p>
          <p className="text-xs text-muted-foreground/60 mt-1">Try a different search, category, or filter</p>
          {activeFilterCount > 0 &&
        <button onClick={clearFilters} className="mt-3 text-xs font-heading font-semibold text-primary hover:underline">
              Clear all filters
            </button>
        }
        </div>
      }
    </div>);

}