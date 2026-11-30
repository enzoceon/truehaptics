import { cleanPresets } from "./haptics-presets";

export type HapticCategory =
  | "basic"
  | "ui"
  | "alerts"
  | "gestures"
  | "rhythms"
  | "effects"
  | "music"
  | "games"
  | "communication"
  | "nature"
  | "mechanical"
  | "navigation"
  | "songs"
  | "cinematic"
  | "retro"
  | "wellness"
  | "sports"
  | "dance"
  | "weather"
  | "emoji"
  | "sci_fi"
  | "horror"
  | "biometric"
  | "productivity"
  | "transport"
  | "space"
  | "festival"
  | "mythic"
  | "odyssey"
  | "apocalypse"
  | "symphony"
  | "warfare"
  | "dimension"
  | "aurora"
  | "crystal"
  | "ocean_deep"
  | "volcanic"
  | "quantum"
  | "tribal"
  | "arctic"
  | "jungle"
  | "steampunk"
  | "underwater"
  | "cyberpunk"
  | "desert"
  | "gravity"
  | "elemental"
  | "clockwork"
  | "primal"
  | "samurai"
  | "alchemy"
  | "noir"
  | "carnival"
  | "ancient"
  | "dream"
  | "forge"
  | "tempest"
  | "neon"
  | "tectonic"
  | "orchestral"
  | "martial"
  | "ritual"
  | "solar"
  | "lunar"
  | "zen"
  | "gothic"
  | "viking"
  | "pixel"
  | "synthwave"
  | "monsoon"
  | "avalanche"
  | "nebula_core"
  | "cosmos"
  | "hologram"
  | "meridian"
  | "chrome"
  | "ember"
  | "silk"
  | "dragon"
  | "pirate"
  | "typhoon"
  | "cipher"
  | "wraith"
  | "origami"
  | "magnet"
  | "safari_wild"
  | "spectrum_vis"
  | "matrix_dig"
  | "blueprint"
  | "voltage"
  | "velocity"
  | "aurora_wave"
  | "mercury"
  | "glacier"
  | "labyrinth"
  | "kinetic"
  | "fractal"
  | "textile"
  | "sonar"
  | "calligraphy"
  | "mosaic"
  | "pendulum"
  | "storm_surge"
  | "hurricane"
  | "tornado_fury"
  | "blizzard_core"
  | "hailstorm"
  | "temple"
  | "shrine"
  | "monastery"
  | "chapel"
  | "sanctuary_core"
  | "waterfall"
  | "rapids"
  | "stream_flow"
  | "delta_water"
  | "fjord"
  | "illusion"
  | "shimmer_vis"
  | "haze_atmo"
  | "phantom_heat"
  | "fata_morgana"
  | "basalt"
  | "pumice"
  | "geothermal"
  | "lava_rock"
  | "obsidian_glass"
  | "specter"
  | "apparition"
  | "ectoplasm"
  | "poltergeist"
  | "wraith_light"
  | "tesla_coil"
  | "alternator"
  | "turbine"
  | "piston_mech"
  | "flywheel"
  | "lucid_dream"
  | "nightmare_realm"
  | "sleepwalk"
  | "hypnosis"
  | "trance_state"
  | "angelic"
  | "cherubim"
  | "archangel"
  | "halo_glow"
  | "divine_force"
  | "cartography"
  | "topology"
  | "meridian_map"
  | "latitude_zone"
  | "longitude_zone"
  | "abyssal"
  | "kraken"
  | "deep_trench"
  | "coral_reef"
  | "bioluminescent"
  | "medieval_siege"
  | "roman_arena"
  | "pyramid_build"
  | "silk_road"
  | "viking_saga"
  | "black_hole"
  | "pulsar"
  | "solar_flare"
  | "asteroid_belt"
  | "warp_drive"
  | "gladiator_pit"
  | "chariot_arena"
  | "legion_march"
  | "arena_beast"
  | "coliseum_crowd"
  | "enchantment"
  | "golem"
  | "phoenix_rise"
  | "shadow_realm"
  | "arcane_rift"
  | "contagion"
  | "quarantine_zone"
  | "mutation"
  | "outbreak"
  | "antidote"
  | "vapor_trail"
  | "quicksilver"
  | "antimatter"
  | "singularity"
  | "wormhole"
  | "dark_matter"
  | "thundergod"
  | "earthshaker"
  | "skyforge"
  | "ironclad"
  | "stormcaller"
  | "frostbite"
  | "starweaver"
  | "moonrise"
  | "sunburst"
  | "dawnbreak"
  | "twilight_zone"
  | "cosmic_dust"
  | "ragnarok"
  | "olympus"
  | "shogun"
  | "atlantis"
  | "pharaoh"
  | "banshee"
  | "chimera"
  | "oracle_vis"
  | "valkyrie"
  | "minotaur"
  | "sphinx_riddle"
  | "poseidon"
  | "hydra"
  | "griffin"
  | "cerberus"
  | "medusa"
  | "titan_fall"
  | "wyrm"
  | "djinn"
  | "fenrir"
  | "serpent"
  | "kraken_depths"
  | "blood_moon"
  | "shadow_dance"
  | "thunder_forge"
  | "obsidian_edge"
  | "phantom_steps"
  | "magnetar"
  | "tidal_lock"
  | "plasma_arc"
  | "venom_fang"
  | "iron_pulse"
  | "frost_weave"
  | "ember_drift"
  | "stone_echo"
  | "wind_shard"
  | "soul_flare"
  | "void_step"
  | "flame_crest"
  | "ice_vein"
  | "dust_storm"
  | "coral_bloom"
  | "hawk_dive"
  | "steel_wave"
  | "ghost_wire"
  | "ruby_pulse"
  | "storm_anvil"
  | "ash_fall"
  | "tide_crush"
  | "spark_bloom"
  | "lunar_tide"
  | "cave_drip"
  | "sun_forge"
  | "mist_veil"
  | "bone_rattle"
  | "echo_chamber"
  | "crystal_hum"
  | "dark_pulse"
  | "cybernetic"
  | "volcanic_fury"
  | "deep_ocean"
  | "astro_voyage"
  | "thunder_realm"
  | "frost_kingdom"
  | "shadow_ops"
  | "neon_rush"
  | "terra_form"
  | "spirit_walk"
  | "mech_warfare"
  | "aurora_sky"
  | "bone_forge"
  | "silk_thread"
  | "plasma_field"
  | "wild_safari"
  | "crystal_cave"
  | "void_walker"
  | "ember_storm"
  | "pulse_nexus"
  | "arctic_storm_cat"
  | "aurora_borealis_cat"
  | "avalanche_peak"
  | "blueprint_arch_cat"
  | "calligraphy_ink_cat"
  | "celestial_choir_cat"
  | "chrome_engine_cat"
  | "cipher_code_cat"
  | "cosmos_drift_cat"
  | "crystal_matrix_cat"
  | "cyberpunk_wire_cat"
  | "deep_reef"
  | "desert_mirage_cat"
  | "dragon_scale_cat"
  | "dream_logic_cat"
  | "ember_glow_cat"
  | "fractal_geo_cat"
  | "geography_map_cat"
  | "glacier_core_cat"
  | "gothic_cathedral_cat"
  | "hologram_grid_cat"
  | "iron_forge_cat"
  | "jungle_canopy_cat"
  | "kinetic_art_cat"
  | "labyrinth_maze_cat"
  | "magnet_field_cat"
  | "matrix_code_cat"
  | "mercury_flow_cat"
  | "meridian_flow_cat"
  | "mirage_heat_cat"
  | "monsoon_season_cat"
  | "mosaic_tile_cat"
  | "nebula_birth_cat"
  | "ocean_current_cat"
  | "origami_fold_cat"
  | "pendulum_clock_cat"
  | "phantom_realm_cat"
  | "pirate_sea_cat"
  | "pixel_arcade_cat"
  | "quantum_field_cat"
  | "river_delta_cat"
  | "sacred_space_cat"
  | "safari_plains_cat"
  | "samurai_steel_cat"
  | "silk_wave_cat"
  | "solar_wind"
  | "sonar_depth_cat"
  | "spectral_haunt_cat"
  | "spectrum_light_cat"
  | "steampunk_engine_cat"
  | "storm_chase_cat"
  | "synthwave_drive_cat"
  | "tesla_lab_cat"
  | "textile_weave_cat"
  | "thunder_valley"
  | "tribal_drum_cat"
  | "typhoon_eye_cat"
  | "velocity_rush_cat"
  | "viking_raid_cat"
  | "volcanic_ash"
  | "volcanic_glass_cat"
  | "voltage_surge_cat"
  | "wraith_shadow_cat"
  | "galactic_tide"
  | "rune_magic"
  | "seismic_core"
  | "neon_circuit"
  | "shadow_flame"
  | "frost_bloom"
  | "titan_forge"
  | "spirit_echo"
  | "plasma_tide"
  | "lunar_dust"
  | "thunder_hawk"
  | "coral_pulse"
  | "iron_storm"
  | "mystic_grove"
  | "solar_crest"
  | "venom_tide"
  | "crystal_forge"
  | "phantom_wave"
  | "ember_claw"
  | "arctic_howl"
  | "void_pulse"
  | "storm_blade"
  | "atoll"
  | "islet"
  | "tropic_shore"
  | "sea_cave"
  | "mangrove_coast"
  | "horology"
  | "sundial"
  | "carillon"
  | "chronograph"
  | "tundra_wild"
  | "savanna_wild"
  | "rainforest"
  | "alpine_meadow"
  | "wetland"
  | "steppe"
  | "fairy_tale"
  | "legend"
  | "fable"
  | "parable"
  | "epic_tale"
  | "myth_origin"
  | "orchid"
  | "bamboo"
  | "fern"
  | "cactus"
  | "vine_climb"
  | "raptor_bird"
  | "big_cat"
  | "apex_shark"
  | "wolf_pack"
  | "viper_strike"
  | "raptor_dino"
  | "warp_time"
  | "paradox"
  | "epoch"
  | "moment"
  | "subway"
  | "skyscraper"
  | "neon_city"
  | "harbor"
  | "bazaar"
  | "rooftop"
  | "gemstone"
  | "alloy"
  | "ite_mineral"
  | "ore_vein"
  | "symbiont"
  | "parasite"
  | "mycorrhiza"
  | "pollinator"
  | "ecosystem"
  | "abyss_vault"
  | "abyss_chamber"
  | "abyss_well"
  | "abyss_crypt"
  | "abyss_tunnel"
  | "abyss_hollow"
  | "dawn_aurora"
  | "dawn_horizon"
  | "dawn_starfade"
  | "dawn_dew"
  | "dawn_mist"
  | "dawn_chorus"
  | "dawn_warmth"
  | "dawn_frost_melt"
  | "dawn_cloud"
  | "coral_lagoon"
  | "coral_atoll"
  | "coral_trench"
  | "coral_polyp"
  | "coral_shoal"
  | "coral_kelp"
  | "coral_anemone"
  | "coral_barnacle"
  | "coral_urchin"
  | "glacial_crevasse_rift"
  | "glacial_serac"
  | "glacial_moraine"
  | "glacial_erratic"
  | "glacial_cirque"
  | "glacial_drumlin"
  | "glacial_esker"
  | "glacial_kettle"
  | "mech_piston"
  | "mech_turbine"
  | "mech_hydraulic"
  | "mech_gear_train"
  | "mech_crankshaft"
  | "mech_flywheel_core"
  | "mech_cam"
  | "mech_spring"
  | "obsidian_rift"
  | "obsidian_chasm"
  | "obsidian_shard"
  | "obsidian_mirror"
  | "obsidian_pillar"
  | "obsidian_vein"
  | "obsidian_throne"
  | "prism_red"
  | "prism_orange"
  | "prism_yellow"
  | "prism_green_beam"
  | "prism_blue_beam"
  | "prism_indigo"
  | "prism_violet"
  | "prism_uv"
  | "quantum_entangle"
  | "quantum_superpos"
  | "quantum_tunnel_fx"
  | "quantum_decohere"
  | "quantum_spin"
  | "quantum_foam"
  | "quantum_leap_fx"
  | "shadow_void_realm"
  | "shadow_penumbra"
  | "shadow_umbra"
  | "shadow_silhouette"
  | "shadow_eclipse_realm"
  | "shadow_twilight"
  | "shadow_gloom"
  | "solar_corona_fx"
  | "solar_prominence"
  | "solar_spot"
  | "solar_granule"
  | "solar_filament"
  | "solar_spicule"
  | "thunder_summit"
  | "thunder_ridge"
  | "thunder_gorge"
  | "thunder_spire"
  | "thunder_cliff"
  | "thunder_basin"
  | "thunder_crag"
  | "thunder_mesa"
  | "volcanic_magma_core"
  | "volcanic_caldera"
  | "volcanic_vent"
  | "volcanic_tephra"
  | "volcanic_lahar"
  | "volcanic_fumarole"
  | "volcanic_obsidian_flow"
  | "iron_anvil" | "iron_chain" | "iron_helm" | "iron_shield" | "iron_gate" | "iron_crown" | "iron_bell" | "iron_cage" | "iron_rail" | "iron_bolt"
  | "storm_gale" | "storm_squall" | "storm_cyclone" | "storm_downdraft" | "storm_updraft" | "storm_front" | "storm_cell" | "storm_eye" | "storm_tail"
  | "dark_crucible" | "dark_bellows" | "dark_quench" | "dark_slag" | "dark_tongs" | "dark_mold" | "dark_temper" | "dark_weld"
  | "ff_blaze" | "ff_glacier_burn" | "ff_permafrost" | "ff_magma_ice" | "ff_cinder_snow" | "ff_boreal_flame" | "ff_ice_ember" | "ff_thaw_spark" | "ff_frozen_torch" | "ff_steam_crystal" | "ff_aurora_flame"
  | "moon_crescent" | "moon_gibbous" | "moon_eclipse_dark" | "moon_halo" | "moon_phase" | "moon_crater" | "moon_mare" | "moon_regolith" | "moon_earthshine" | "moon_perigee"
  | "star_loom" | "star_thread" | "star_tapestry" | "star_knot" | "star_shuttle" | "star_warp_beam" | "star_bobbin" | "star_heddle" | "star_selvage"
  | "blood_surge" | "blood_moon_rise" | "blood_current" | "blood_vessel" | "blood_iron_hemo" | "blood_plasma" | "blood_oath" | "blood_ruby"
  | "ash_drift_wind" | "ash_plume" | "ash_settle" | "ash_swirl" | "ash_cloud" | "ash_rain" | "ash_blanket" | "ash_ember_wind" | "ash_grit" | "ash_haze" | "ash_fallout"
  | "venom_fissure" | "venom_pool" | "venom_drip" | "venom_mist" | "venom_sting" | "venom_coil" | "venom_spit" | "venom_gland" | "venom_barb" | "venom_antidote"
  | "spiral_helix" | "spiral_fibonacci" | "spiral_galaxy_arm" | "spiral_whirlpool" | "spiral_nautilus" | "spiral_tornado" | "spiral_spring" | "spiral_vine" | "spiral_dna"
  | "rune_fire_glyph" | "rune_ember_mark" | "rune_blaze_seal" | "rune_ash_script" | "rune_spark_word" | "rune_cinder_line" | "rune_flame_bind" | "rune_heat_ward"
  | "crys_geode" | "crys_vug" | "crys_druse" | "crys_phantom" | "crys_scepter" | "crys_twin" | "crys_cluster" | "crys_needle" | "crys_plate" | "crys_window"
  | "phan_blade" | "phan_mirror" | "phan_echo_edge" | "phan_fade" | "phan_flicker" | "phan_trace" | "phan_wisp" | "phan_veil" | "phan_shard"
  | "titan_dusk_set" | "titan_shadow_walk" | "titan_roar" | "titan_grip" | "titan_step" | "titan_slumber" | "titan_wake" | "titan_crown_peak" | "titan_bone" | "titan_blood_flow" | "titan_armor"
  | "ocean_sword" | "ocean_trident_deep" | "ocean_whip" | "ocean_spear" | "ocean_shield_deep" | "ocean_hammer" | "ocean_axe" | "ocean_dagger"
  | "void_thunder" | "void_lightning" | "void_rain" | "void_hail" | "void_wind" | "void_frost" | "void_mist" | "void_surge" | "void_crack" | "void_bloom"
  | "ember_heart" | "ember_spark_core" | "ember_ash_core" | "ember_coal" | "ember_flame_core" | "ember_smoke_core" | "ember_cinder_core" | "ember_warmth" | "ember_glow_core"
  | "sky_anvil" | "sky_hammer_forge" | "sky_bellows" | "sky_crucible" | "sky_quench_forge" | "sky_spark" | "sky_mold" | "sky_polish" | "sky_edge" | "sky_temper_forge" | "sky_weld"
  | "night_jasmine" | "night_cereus" | "night_lily" | "night_orchid" | "night_primrose" | "night_dahlia" | "night_lotus" | "night_magnolia" | "night_wisteria" | "night_peony"
  | "thunder_nerve" | "thunder_artery" | "thunder_capillary" | "thunder_node" | "thunder_pulse_vein" | "thunder_branch" | "thunder_root" | "thunder_crown_vein";

export type HapticType = string;

export interface HapticPreset {
  type: string;
  label: string;
  category: HapticCategory;
  pattern: number | number[];
  description: string;
}

function buildLibrary(): {
  presetCategories: HapticCategory[];
  presetCategoryMap: Map<HapticCategory, HapticPreset[]>;
  presets: HapticPreset[];
} {
  const presetCategoryMap = new Map<HapticCategory, HapticPreset[]>();
  const categoriesSet = new Set<HapticCategory>();

  for (const preset of cleanPresets) {
    categoriesSet.add(preset.category);
    let list = presetCategoryMap.get(preset.category);
    if (!list) {
      list = [];
      presetCategoryMap.set(preset.category, list);
    }
    list.push(preset);
  }

  return {
    presetCategories: Array.from(categoriesSet),
    presetCategoryMap,
    presets: cleanPresets,
  };
}

// Lazy initialization - only compute when first accessed
let _libraryCache: ReturnType<typeof buildLibrary> | null = null;
function getLibrary() {
  if (!_libraryCache) _libraryCache = buildLibrary();
  return _libraryCache;
}

// Lazy accessors
const getPresetCategories = () => getLibrary().presetCategories;
const getPresetCategoryMap = () => getLibrary().presetCategoryMap;
const getPresetsArray = () => getLibrary().presets;

// Lazy preset map
let _presetMap: Map<string, HapticPreset> | null = null;
function getPresetMap() {
  if (!_presetMap) {
    _presetMap = new Map<string, HapticPreset>();
    getPresetsArray().forEach((p) => _presetMap!.set(p.type, p));
  }
  return _presetMap;
}

export const LIBRARY_PRESET_COUNT = cleanPresets.length;
export const LIBRARY_CATEGORY_COUNT = getPresetCategories().length;

export function isHapticsSupported(): boolean {
  return typeof navigator !== "undefined" && "vibrate" in navigator;
}

export function isMobileDevice(): boolean {
  if (typeof window === "undefined") return false;
  return /Android|iPhone|iPad|iPod|webOS|BlackBerry|IEMobile|Opera Mini/i.test(
    navigator.userAgent
  ) || ("ontouchstart" in window && navigator.maxTouchPoints > 0);
}

export function trigger(type: string = "light"): boolean {
  if (!isHapticsSupported()) return false;
  const preset = getPresetMap().get(type);
  if (!preset) return false;
  try {
    return navigator.vibrate(preset.pattern);
  } catch {
    return false;
  }
}

export function triggerCustom(pattern: number | number[]): boolean {
  if (!isHapticsSupported()) return false;
  try {
    return navigator.vibrate(pattern);
  } catch {
    return false;
  }
}

export function stopVibration(): void {
  if (isHapticsSupported()) {
    navigator.vibrate(0);
  }
}

export function getPatternDuration(type: string): number {
  const preset = getPresetMap().get(type);
  if (!preset) return 0;
  const p = preset.pattern;
  if (typeof p === "number") return p;
  return p.reduce((sum, v) => sum + v, 0);
}

export function getPattern(type: string): number | number[] {
  const preset = getPresetMap().get(type);
  return preset ? preset.pattern : 0;
}

export function getPatternArray(type: string): number[] {
  const preset = getPresetMap().get(type);
  if (!preset) return [0];
  return typeof preset.pattern === "number" ? [preset.pattern] : preset.pattern;
}

export function getAllPresets(): HapticPreset[] {
  return getPresetsArray();
}

export function getPresetsByCategory(category: HapticCategory): HapticPreset[] {
  return getPresetCategoryMap().get(category) ?? [];
}

export function getAllCategories(): HapticCategory[] {
  return getPresetCategories();
}

export function getCategoryLabel(cat: HapticCategory): string {
  const labels: Record<HapticCategory, string> = {
    basic: "Basic",
    ui: "UI Interactions",
    alerts: "Alerts & Notifications",
    gestures: "Gestures",
    rhythms: "Rhythms & Beats",
    effects: "Effects & SFX",
    music: "Music & Instruments",
    games: "Gaming",
    communication: "Communication",
    nature: "Nature & Organic",
    mechanical: "Mechanical",
    navigation: "Navigation",
    songs: "Songs & Melodies",
    cinematic: "Cinematic",
    retro: "Retro Gaming",
    wellness: "Wellness & Health",
    sports: "Sports",
    dance: "Dance & Beats",
    weather: "Weather",
    emoji: "Emoji",
    sci_fi: "Sci-Fi",
    horror: "Horror",
    biometric: "Biometric",
    productivity: "Productivity",
    transport: "Transport",
    space: "Space",
    festival: "Festival",
    mythic: "Mythic",
    odyssey: "Odyssey",
    apocalypse: "Apocalypse",
    symphony: "Symphony",
    warfare: "Warfare",
    dimension: "Dimension",
    aurora: "Aurora",
    crystal: "Crystal",
    ocean_deep: "Ocean Deep",
    volcanic: "Volcanic",
    quantum: "Quantum",
    tribal: "Tribal",
    arctic: "Arctic",
    jungle: "Jungle",
    steampunk: "Steampunk",
    underwater: "Underwater",
    cyberpunk: "Cyberpunk",
    desert: "Desert",
    gravity: "Gravity",
    elemental: "Elemental",
    clockwork: "Clockwork",
    primal: "Primal",
    samurai: "Samurai",
    alchemy: "Alchemy",
    noir: "Noir",
    carnival: "Carnival",
    ancient: "Ancient",
    dream: "Dream",
    forge: "Forge",
    tempest: "Tempest",
    neon: "Neon",
    tectonic: "Tectonic",
    orchestral: "Orchestral",
    martial: "Martial Arts",
    ritual: "Ritual",
    solar: "Solar",
    lunar: "Lunar",
    zen: "Zen",
    gothic: "Gothic",
    viking: "Viking",
    pixel: "Pixel",
    synthwave: "Synthwave",
    monsoon: "Monsoon",
    avalanche: "Avalanche",
    nebula_core: "Nebula Core",
    cosmos: "Cosmos",
    hologram: "Hologram",
    meridian: "Meridian",
    chrome: "Chrome",
    ember: "Ember",
    silk: "Silk",
    dragon: "Dragon",
    pirate: "Pirate",
    typhoon: "Typhoon",
    cipher: "Cipher",
    wraith: "Wraith",
    origami: "Origami",
    magnet: "Magnet",
    safari_wild: "Safari",
    spectrum_vis: "Spectrum",
    matrix_dig: "Matrix",
    blueprint: "Blueprint",
    voltage: "Voltage",
    velocity: "Velocity",
    aurora_wave: "Aurora Wave",
    mercury: "Mercury",
    glacier: "Glacier",
    labyrinth: "Labyrinth",
    kinetic: "Kinetic",
    fractal: "Fractal",
    textile: "Textile",
    sonar: "Sonar",
    calligraphy: "Calligraphy",
    mosaic: "Mosaic",
    pendulum: "Pendulum",
    storm_surge: "Storm Surge",
    hurricane: "Hurricane",
    tornado_fury: "Tornado Fury",
    blizzard_core: "Blizzard Core",
    hailstorm: "Hailstorm",
    temple: "Temple",
    shrine: "Shrine",
    monastery: "Monastery",
    chapel: "Chapel",
    sanctuary_core: "Sanctuary",
    waterfall: "Waterfall",
    rapids: "Rapids",
    stream_flow: "Stream Flow",
    delta_water: "Delta",
    fjord: "Fjord",
    illusion: "Illusion",
    shimmer_vis: "Shimmer",
    haze_atmo: "Haze",
    phantom_heat: "Phantom Heat",
    fata_morgana: "Fata Morgana",
    basalt: "Basalt",
    pumice: "Pumice",
    geothermal: "Geothermal",
    lava_rock: "Lava Rock",
    obsidian_glass: "Obsidian Glass",
    specter: "Specter",
    apparition: "Apparition",
    ectoplasm: "Ectoplasm",
    poltergeist: "Poltergeist",
    wraith_light: "Wraith Light",
    tesla_coil: "Tesla Coil",
    alternator: "Alternator",
    turbine: "Turbine",
    piston_mech: "Piston",
    flywheel: "Flywheel",
    lucid_dream: "Lucid Dream",
    nightmare_realm: "Nightmare",
    sleepwalk: "Sleepwalk",
    hypnosis: "Hypnosis",
    trance_state: "Trance",
    angelic: "Angelic",
    cherubim: "Cherubim",
    archangel: "Archangel",
    halo_glow: "Halo Glow",
    divine_force: "Divine Force",
    cartography: "Cartography",
    topology: "Topology",
    meridian_map: "Meridian Map",
    latitude_zone: "Latitude",
    longitude_zone: "Longitude",
    abyssal: "Abyssal",
    kraken: "Kraken",
    deep_trench: "Deep Trench",
    coral_reef: "Coral Reef",
    bioluminescent: "Bioluminescent",
    medieval_siege: "Medieval Siege",
    roman_arena: "Roman Arena",
    pyramid_build: "Pyramid Build",
    silk_road: "Silk Road",
    viking_saga: "Viking Saga",
    black_hole: "Black Hole",
    pulsar: "Pulsar",
    solar_flare: "Solar Flare",
    asteroid_belt: "Asteroid Belt",
    warp_drive: "Warp Drive",
    gladiator_pit: "Gladiator Pit",
    chariot_arena: "Chariot Arena",
    legion_march: "Legion March",
    arena_beast: "Arena Beast",
    coliseum_crowd: "Coliseum Crowd",
    enchantment: "Enchantment",
    golem: "Golem",
    phoenix_rise: "Phoenix Rise",
    shadow_realm: "Shadow Realm",
    arcane_rift: "Arcane Rift",
    contagion: "Contagion",
    quarantine_zone: "Quarantine",
    mutation: "Mutation",
    outbreak: "Outbreak",
    antidote: "Antidote",
    vapor_trail: "Vapor Trail",
    quicksilver: "Quicksilver",
    antimatter: "Antimatter",
    singularity: "Singularity",
    wormhole: "Wormhole",
    dark_matter: "Dark Matter",
    thundergod: "Thundergod",
    earthshaker: "Earthshaker",
    skyforge: "Skyforge",
    ironclad: "Ironclad",
    stormcaller: "Stormcaller",
    frostbite: "Frostbite",
    starweaver: "Starweaver",
    moonrise: "Moonrise",
    sunburst: "Sunburst",
    dawnbreak: "Dawnbreak",
    twilight_zone: "Twilight Zone",
    cosmic_dust: "Cosmic Dust",
    ragnarok: "Ragnarok",
    olympus: "Olympus",
    shogun: "Shogun",
    atlantis: "Atlantis",
    pharaoh: "Pharaoh",
    banshee: "Banshee",
    chimera: "Chimera",
    oracle_vis: "Oracle",
    valkyrie: "Valkyrie",
    minotaur: "Minotaur",
    sphinx_riddle: "Sphinx",
    poseidon: "Poseidon",
    hydra: "Hydra",
    griffin: "Griffin",
    cerberus: "Cerberus",
    medusa: "Medusa",
    titan_fall: "Titan Fall",
    wyrm: "Wyrm",
    djinn: "Djinn",
    fenrir: "Fenrir",
    serpent: "Serpent",
    kraken_depths: "Kraken Depths",
    blood_moon: "Blood Moon",
    shadow_dance: "Shadow Dance",
    thunder_forge: "Thunder Forge",
    obsidian_edge: "Obsidian Edge",
    phantom_steps: "Phantom Steps",
    magnetar: "Magnetar",
    tidal_lock: "Tidal Lock",
    plasma_arc: "Plasma Arc",
    venom_fang: "Venom Fang",
    iron_pulse: "Iron Pulse",
    frost_weave: "Frost Weave",
    ember_drift: "Ember Drift",
    stone_echo: "Stone Echo",
    wind_shard: "Wind Shard",
    soul_flare: "Soul Flare",
    void_step: "Void Step",
    flame_crest: "Flame Crest",
    ice_vein: "Ice Vein",
    dust_storm: "Dust Storm",
    coral_bloom: "Coral Bloom",
    hawk_dive: "Hawk Dive",
    steel_wave: "Steel Wave",
    ghost_wire: "Ghost Wire",
    ruby_pulse: "Ruby Pulse",
    storm_anvil: "Storm Anvil",
    ash_fall: "Ash Fall",
    tide_crush: "Tide Crush",
    spark_bloom: "Spark Bloom",
    lunar_tide: "Lunar Tide",
    cave_drip: "Cave Drip",
    sun_forge: "Sun Forge",
    mist_veil: "Mist Veil",
    bone_rattle: "Bone Rattle",
    echo_chamber: "Echo Chamber",
    crystal_hum: "Crystal Hum",
    dark_pulse: "Dark Pulse",
    cybernetic: "Cybernetic",
    volcanic_fury: "Volcanic Fury",
    deep_ocean: "Deep Ocean",
    astro_voyage: "Astro Voyage",
    thunder_realm: "Thunder Realm",
    frost_kingdom: "Frost Kingdom",
    shadow_ops: "Shadow Ops",
    neon_rush: "Neon Rush",
    terra_form: "Terra Form",
    spirit_walk: "Spirit Walk",
    mech_warfare: "Mech Warfare",
    aurora_sky: "Aurora Sky",
    bone_forge: "Bone Forge",
    silk_thread: "Silk Thread",
    plasma_field: "Plasma Field",
    wild_safari: "Wild Safari",
    crystal_cave: "Crystal Cave",
    void_walker: "Void Walker",
    ember_storm: "Ember Storm",
    pulse_nexus: "Pulse Nexus",
    arctic_storm_cat: "Arctic Storm",
    aurora_borealis_cat: "Aurora Borealis",
    avalanche_peak: "Avalanche Peak",
    blueprint_arch_cat: "Blueprint Arch",
    calligraphy_ink_cat: "Calligraphy Ink",
    celestial_choir_cat: "Celestial Choir",
    chrome_engine_cat: "Chrome Engine",
    cipher_code_cat: "Cipher Code",
    cosmos_drift_cat: "Cosmos Drift",
    crystal_matrix_cat: "Crystal Matrix",
    cyberpunk_wire_cat: "Cyberpunk Wire",
    deep_reef: "Deep Reef",
    desert_mirage_cat: "Desert Mirage",
    dragon_scale_cat: "Dragon Scale",
    dream_logic_cat: "Dream Logic",
    ember_glow_cat: "Ember Glow",
    fractal_geo_cat: "Fractal Geometry",
    geography_map_cat: "Geography Map",
    glacier_core_cat: "Glacier Core",
    gothic_cathedral_cat: "Gothic Cathedral",
    hologram_grid_cat: "Hologram Grid",
    iron_forge_cat: "Iron Forge",
    jungle_canopy_cat: "Jungle Canopy",
    kinetic_art_cat: "Kinetic Art",
    labyrinth_maze_cat: "Labyrinth Maze",
    magnet_field_cat: "Magnet Field",
    matrix_code_cat: "Matrix Code",
    mercury_flow_cat: "Mercury Flow",
    meridian_flow_cat: "Meridian Flow",
    mirage_heat_cat: "Mirage Heat",
    monsoon_season_cat: "Monsoon Season",
    mosaic_tile_cat: "Mosaic Tile",
    nebula_birth_cat: "Nebula Birth",
    ocean_current_cat: "Ocean Current",
    origami_fold_cat: "Origami Fold",
    pendulum_clock_cat: "Pendulum Clock",
    phantom_realm_cat: "Phantom Realm",
    pirate_sea_cat: "Pirate Sea",
    pixel_arcade_cat: "Pixel Arcade",
    quantum_field_cat: "Quantum Field",
    river_delta_cat: "River Delta",
    sacred_space_cat: "Sacred Space",
    safari_plains_cat: "Safari Plains",
    samurai_steel_cat: "Samurai Steel",
    silk_wave_cat: "Silk Wave",
    solar_wind: "Solar Wind",
    sonar_depth_cat: "Sonar Depth",
    spectral_haunt_cat: "Spectral Haunt",
    spectrum_light_cat: "Spectrum Light",
    steampunk_engine_cat: "Steampunk Engine",
    storm_chase_cat: "Storm Chase",
    synthwave_drive_cat: "Synthwave Drive",
    tesla_lab_cat: "Tesla Lab",
    textile_weave_cat: "Textile Weave",
    thunder_valley: "Thunder Valley",
    tribal_drum_cat: "Tribal Drum",
    typhoon_eye_cat: "Typhoon Eye",
    velocity_rush_cat: "Velocity Rush",
    viking_raid_cat: "Viking Raid",
    volcanic_ash: "Volcanic Ash",
    volcanic_glass_cat: "Volcanic Glass",
    voltage_surge_cat: "Voltage Surge",
    wraith_shadow_cat: "Wraith Shadow",
    galactic_tide: "Galactic Tide",
    rune_magic: "Rune Magic",
    seismic_core: "Seismic Core",
    neon_circuit: "Neon Circuit",
    shadow_flame: "Shadow Flame",
    frost_bloom: "Frost Bloom",
    titan_forge: "Titan Forge",
    spirit_echo: "Spirit Echo",
    plasma_tide: "Plasma Tide",
    lunar_dust: "Lunar Dust",
    thunder_hawk: "Thunder Hawk",
    coral_pulse: "Coral Pulse",
    iron_storm: "Iron Storm",
    mystic_grove: "Mystic Grove",
    solar_crest: "Solar Crest",
    venom_tide: "Venom Tide",
    crystal_forge: "Crystal Forge",
    phantom_wave: "Phantom Wave",
    ember_claw: "Ember Claw",
    arctic_howl: "Arctic Howl",
    void_pulse: "Void Pulse",
    storm_blade: "Storm Blade",
    atoll: "Atoll",
    islet: "Islet",
    tropic_shore: "Tropic Shore",
    sea_cave: "Sea Cave",
    mangrove_coast: "Mangrove Coast",
    horology: "Horology",
    sundial: "Sundial",
    carillon: "Carillon",
    chronograph: "Chronograph",
    tundra_wild: "Tundra Wild",
    savanna_wild: "Savanna Wild",
    rainforest: "Rainforest",
    alpine_meadow: "Alpine Meadow",
    wetland: "Wetland",
    steppe: "Steppe",
    fairy_tale: "Fairy Tale",
    legend: "Legend",
    fable: "Fable",
    parable: "Parable",
    epic_tale: "Epic Tale",
    myth_origin: "Myth Origin",
    orchid: "Orchid",
    bamboo: "Bamboo",
    fern: "Fern",
    cactus: "Cactus",
    vine_climb: "Vine Climb",
    raptor_bird: "Raptor Bird",
    big_cat: "Big Cat",
    apex_shark: "Apex Shark",
    wolf_pack: "Wolf Pack",
    viper_strike: "Viper Strike",
    raptor_dino: "Raptor Dino",
    warp_time: "Warp Time",
    paradox: "Paradox",
    epoch: "Epoch",
    moment: "Moment",
    subway: "Subway",
    skyscraper: "Skyscraper",
    neon_city: "Neon City",
    harbor: "Harbor",
    bazaar: "Bazaar",
    rooftop: "Rooftop",
    gemstone: "Gemstone",
    alloy: "Alloy",
    ite_mineral: "Mineral",
    ore_vein: "Ore Vein",
    symbiont: "Symbiont",
    parasite: "Parasite",
    mycorrhiza: "Mycorrhiza",
    pollinator: "Pollinator",
    ecosystem: "Ecosystem",
    abyss_vault: "Vault Echo",
    abyss_chamber: "Chamber Dark",
    abyss_well: "Well Drop",
    abyss_crypt: "Crypt Seal",
    abyss_tunnel: "Tunnel Bore",
    abyss_hollow: "Hollow Void",
    dawn_aurora: "Aurora Rise",
    dawn_horizon: "Horizon Glow",
    dawn_starfade: "Star Fade",
    dawn_dew: "Dew Sparkle",
    dawn_mist: "Mist Lift",
    dawn_chorus: "Bird Song",
    dawn_warmth: "Warm Ray",
    dawn_frost_melt: "Frost Drip",
    dawn_cloud: "Cloud Gold",
    coral_lagoon: "Lagoon Hum",
    coral_atoll: "Atoll Pulse",
    coral_trench: "Trench Flow",
    coral_polyp: "Polyp Bloom",
    coral_shoal: "Shoal Drift",
    coral_kelp: "Kelp Sway",
    coral_anemone: "Anemone Pulse",
    coral_barnacle: "Barnacle Click",
    coral_urchin: "Urchin Spike",
    glacial_crevasse_rift: "Crevasse Deep",
    glacial_serac: "Serac Tower",
    glacial_moraine: "Moraine Pile",
    glacial_erratic: "Erratic Stone",
    glacial_cirque: "Cirque Bowl",
    glacial_drumlin: "Drumlin Hill",
    glacial_esker: "Esker Ridge",
    glacial_kettle: "Kettle Lake",
    mech_piston: "Piston Fire",
    mech_turbine: "Turbine Spin",
    mech_hydraulic: "Hydraulic Press",
    mech_gear_train: "Gear Mesh",
    mech_crankshaft: "Crank Turn",
    mech_flywheel_core: "Flywheel Spin",
    mech_cam: "Cam Lobe",
    mech_spring: "Spring Coil",
    obsidian_rift: "Void Crack",
    obsidian_chasm: "Abyss Call",
    obsidian_shard: "Glass Edge",
    obsidian_mirror: "Dark Reflect",
    obsidian_pillar: "Stone Column",
    obsidian_vein: "Magma Thread",
    obsidian_throne: "Dark Seat",
    prism_red: "Red Beam",
    prism_orange: "Orange Ray",
    prism_yellow: "Yellow Flash",
    prism_green_beam: "Green Wave",
    prism_blue_beam: "Blue Arc",
    prism_indigo: "Indigo Deep",
    prism_violet: "Violet Tip",
    prism_uv: "UV Edge",
    quantum_entangle: "Entangle Pair",
    quantum_superpos: "Superposition",
    quantum_tunnel_fx: "Tunnel Pass",
    quantum_decohere: "Decoherence",
    quantum_spin: "Spin Flip",
    quantum_foam: "Foam Bubble",
    quantum_leap_fx: "Quantum Leap",
    shadow_void_realm: "Void Dark",
    shadow_penumbra: "Penumbra Edge",
    shadow_umbra: "Umbra Core",
    shadow_silhouette: "Silhouette Form",
    shadow_eclipse_realm: "Eclipse Dark",
    shadow_twilight: "Twilight Fade",
    shadow_gloom: "Gloom Deep",
    solar_corona_fx: "Corona Burst",
    solar_prominence: "Prominence Arc",
    solar_spot: "Spot Cycle",
    solar_granule: "Granule Boil",
    solar_filament: "Filament Thread",
    solar_spicule: "Spicule Jet",
    thunder_summit: "Summit Bolt",
    thunder_ridge: "Ridge Flash",
    thunder_gorge: "Gorge Boom",
    thunder_spire: "Spire Crack",
    thunder_cliff: "Cliff Roar",
    thunder_basin: "Basin Rumble",
    thunder_crag: "Crag Strike",
    thunder_mesa: "Mesa Echo",
    volcanic_magma_core: "Magma Pulse",
    volcanic_caldera: "Caldera Rim",
    volcanic_vent: "Vent Steam",
    volcanic_tephra: "Tephra Fall",
    volcanic_lahar: "Lahar Flow",
    volcanic_fumarole: "Fumarole Hiss",
    volcanic_obsidian_flow: "Obsidian Cool",
iron_anvil: "Iron Anvil",
    iron_chain: "Iron Chain",
    iron_helm: "Iron Helm",
    iron_shield: "Iron Shield",
    iron_gate: "Iron Gate",
    iron_crown: "Iron Crown",
    iron_bell: "Iron Bell",
    iron_cage: "Iron Cage",
    iron_rail: "Iron Rail",
    iron_bolt: "Iron Bolt",
    storm_gale: "Storm Gale",
    storm_squall: "Storm Squall",
    storm_cyclone: "Storm Cyclone",
    storm_downdraft: "Downdraft",
    storm_updraft: "Updraft",
    storm_front: "Storm Front",
    storm_cell: "Storm Cell",
    storm_eye: "Storm Eye",
    storm_tail: "Storm Tail",
    dark_crucible: "Dark Crucible",
    dark_bellows: "Dark Bellows",
    dark_quench: "Dark Quench",
    dark_slag: "Dark Slag",
    dark_tongs: "Dark Tongs",
    dark_mold: "Dark Mold",
    dark_temper: "Dark Temper",
    dark_weld: "Dark Weld",
    ff_blaze: "Frost Blaze",
    ff_glacier_burn: "Glacier Burn",
    ff_permafrost: "Permafrost",
    ff_magma_ice: "Magma Ice",
    ff_cinder_snow: "Cinder Snow",
    ff_boreal_flame: "Boreal Flame",
    ff_ice_ember: "Ice Ember",
    ff_thaw_spark: "Thaw Spark",
    ff_frozen_torch: "Frozen Torch",
    ff_steam_crystal: "Steam Crystal",
    ff_aurora_flame: "Aurora Flame",
    moon_crescent: "Crescent Moon",
    moon_gibbous: "Gibbous Moon",
    moon_eclipse_dark: "Moon Eclipse",
    moon_halo: "Moon Halo",
    moon_phase: "Moon Phase",
    moon_crater: "Moon Crater",
    moon_mare: "Moon Mare",
    moon_regolith: "Regolith",
    moon_earthshine: "Earthshine",
    moon_perigee: "Perigee Moon",
    star_loom: "Star Loom",
    star_thread: "Star Thread",
    star_tapestry: "Star Tapestry",
    star_knot: "Star Knot",
    star_shuttle: "Star Shuttle",
    star_warp_beam: "Star Warp",
    star_bobbin: "Star Bobbin",
    star_heddle: "Star Heddle",
    star_selvage: "Star Selvage",
    blood_surge: "Blood Surge",
    blood_moon_rise: "Blood Moon Rise",
    blood_current: "Blood Current",
    blood_vessel: "Blood Vessel",
    blood_iron_hemo: "Blood Iron",
    blood_plasma: "Blood Plasma",
    blood_oath: "Blood Oath",
    blood_ruby: "Blood Ruby",
    ash_drift_wind: "Ash Drift",
    ash_plume: "Ash Plume",
    ash_settle: "Ash Settle",
    ash_swirl: "Ash Swirl",
    ash_cloud: "Ash Cloud",
    ash_rain: "Ash Rain",
    ash_blanket: "Ash Blanket",
    ash_ember_wind: "Ash Ember",
    ash_grit: "Ash Grit",
    ash_haze: "Ash Haze",
    ash_fallout: "Ash Fallout",
    venom_fissure: "Venom Fissure",
    venom_pool: "Venom Pool",
    venom_drip: "Venom Drip",
    venom_mist: "Venom Mist",
    venom_sting: "Venom Sting",
    venom_coil: "Venom Coil",
    venom_spit: "Venom Spit",
    venom_gland: "Venom Gland",
    venom_barb: "Venom Barb",
    venom_antidote: "Antidote Pulse",
    spiral_helix: "Spiral Helix",
    spiral_fibonacci: "Fibonacci Spiral",
    spiral_galaxy_arm: "Galaxy Arm",
    spiral_whirlpool: "Whirlpool",
    spiral_nautilus: "Nautilus",
    spiral_tornado: "Spiral Tornado",
    spiral_spring: "Spiral Spring",
    spiral_vine: "Spiral Vine",
    spiral_dna: "DNA Spiral",
    rune_fire_glyph: "Fire Glyph",
    rune_ember_mark: "Ember Mark",
    rune_blaze_seal: "Blaze Seal",
    rune_ash_script: "Ash Script",
    rune_spark_word: "Spark Word",
    rune_cinder_line: "Cinder Line",
    rune_flame_bind: "Flame Bind",
    rune_heat_ward: "Heat Ward",
    crys_geode: "Crystal Geode",
    crys_vug: "Crystal Vug",
    crys_druse: "Crystal Druse",
    crys_phantom: "Phantom Crystal",
    crys_scepter: "Crystal Scepter",
    crys_twin: "Crystal Twin",
    crys_cluster: "Crystal Cluster",
    crys_needle: "Crystal Needle",
    crys_plate: "Crystal Plate",
    crys_window: "Crystal Window",
    phan_blade: "Phantom Blade",
    phan_mirror: "Phantom Mirror",
    phan_echo_edge: "Phantom Echo",
    phan_fade: "Phantom Fade",
    phan_flicker: "Phantom Flicker",
    phan_trace: "Phantom Trace",
    phan_wisp: "Phantom Wisp",
    phan_veil: "Phantom Veil",
    phan_shard: "Phantom Shard",
    titan_dusk_set: "Titan Dusk",
    titan_shadow_walk: "Titan Shadow",
    titan_roar: "Titan Roar",
    titan_grip: "Titan Grip",
    titan_step: "Titan Step",
    titan_slumber: "Titan Slumber",
    titan_wake: "Titan Wake",
    titan_crown_peak: "Titan Crown",
    titan_bone: "Titan Bone",
    titan_blood_flow: "Titan Blood",
    titan_armor: "Titan Armor",
    ocean_sword: "Ocean Sword",
    ocean_trident_deep: "Ocean Trident",
    ocean_whip: "Ocean Whip",
    ocean_spear: "Ocean Spear",
    ocean_shield_deep: "Ocean Shield",
    ocean_hammer: "Ocean Hammer",
    ocean_axe: "Ocean Axe",
    ocean_dagger: "Ocean Dagger",
    void_thunder: "Void Thunder",
    void_lightning: "Void Lightning",
    void_rain: "Void Rain",
    void_hail: "Void Hail",
    void_wind: "Void Wind",
    void_frost: "Void Frost",
    void_mist: "Void Mist",
    void_surge: "Void Surge",
    void_crack: "Void Crack",
    void_bloom: "Void Bloom",
    ember_heart: "Ember Heart",
    ember_spark_core: "Ember Spark",
    ember_ash_core: "Ember Ash",
    ember_coal: "Ember Coal",
    ember_flame_core: "Ember Flame",
    ember_smoke_core: "Ember Smoke",
    ember_cinder_core: "Ember Cinder",
    ember_warmth: "Ember Warmth",
    ember_glow_core: "Ember Glow",
    sky_anvil: "Sky Anvil",
    sky_hammer_forge: "Sky Hammer",
    sky_bellows: "Sky Bellows",
    sky_crucible: "Sky Crucible",
    sky_quench_forge: "Sky Quench",
    sky_spark: "Sky Spark",
    sky_mold: "Sky Mold",
    sky_polish: "Sky Polish",
    sky_edge: "Sky Edge",
    sky_temper_forge: "Sky Temper",
    sky_weld: "Sky Weld",
    night_jasmine: "Night Jasmine",
    night_cereus: "Night Cereus",
    night_lily: "Night Lily",
    night_orchid: "Night Orchid",
    night_primrose: "Night Primrose",
    night_dahlia: "Night Dahlia",
    night_lotus: "Night Lotus",
    night_magnolia: "Night Magnolia",
    night_wisteria: "Night Wisteria",
    night_peony: "Night Peony",
    thunder_nerve: "Thunder Nerve",
    thunder_artery: "Thunder Artery",
    thunder_capillary: "Thunder Capillary",
    thunder_node: "Thunder Node",
    thunder_pulse_vein: "Thunder Pulse",
    thunder_branch: "Thunder Branch",
    thunder_root: "Thunder Root",
    thunder_crown_vein: "Thunder Crown",
  };
  return labels[cat] || (cat as string).replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
}

export function getPatternCode(type: string): string {
  const preset = getPresetMap().get(type);
  if (!preset) return "";
  const p = preset.pattern;
  if (typeof p === "number") return `navigator.vibrate(${p})`;
  return `navigator.vibrate([${p.join(", ")}])`;
}

export function getAllPatternTypes(): string[] {
  return getPresetsArray().map(p => p.type);
}

const webHaptics = { trigger, triggerCustom, stopVibration, isHapticsSupported, isMobileDevice, getPattern, getAllPatternTypes, getPatternDuration, getAllPresets, getPresetsByCategory, getAllCategories, getCategoryLabel, getPatternCode, getPatternArray };
export default webHaptics;

