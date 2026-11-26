// Generated from the Kinetune API spec by the Kinetune monorepo (do not edit): the operations, request
// building and schemas the CLI's commands are made from. Released with each CLI version.
// ../../../../../../../../Users/prismosoft/Sites/kinetune/.claude/worktrees/release-admin/saas/packages/composition/src/categories.ts
var CATEGORY_IDS = [
  "release",
  "fall",
  "halloween",
  "christmas",
  "summer",
  "valentines",
  "mood",
  "retro",
  "synthwave",
  "street",
  "nature",
  "luxury",
  "abstract",
  "minimal",
  "neon",
  "pop-art",
  "lo-fi",
  "grunge",
  "cosmic",
  "cyber",
  "dreamy"
];

// ../../../../../../../../Users/prismosoft/Sites/kinetune/.claude/worktrees/release-admin/saas/packages/composition/src/look.ts
import { z as z4 } from "zod";

// ../../../../../../../../Users/prismosoft/Sites/kinetune/.claude/worktrees/release-admin/saas/packages/composition/src/clips.ts
import { z } from "zod";

// ../../../../../../../../Users/prismosoft/Sites/kinetune/.claude/worktrees/release-admin/saas/packages/composition/src/song.ts
var SPECTRUM_BANDS = 32;
var SECTION_TYPES = ["intro", "verse", "chorus", "drop", "bridge", "outro"];
var FRAME_BYTES = 5 + SPECTRUM_BANDS;

// ../../../../../../../../Users/prismosoft/Sites/kinetune/.claude/worktrees/release-admin/saas/packages/composition/src/clips.ts
var CUT_DENSITIES = ["one", "fewer", "even", "more"];
var MAX_CLIP_SOURCES = 50;
var TRANSITIONS = {
  slam: { name: "Bass slam", kind: "hit" },
  zoom: { name: "Zoom punch", kind: "blend" },
  flash: { name: "Flash", kind: "hit" },
  glitch: { name: "Glitch", kind: "hit" },
  whip: { name: "Whip", kind: "blend" },
  stack: { name: "Stack", kind: "blend" },
  spin: { name: "Spin", kind: "hit" },
  shutter: { name: "Shutter", kind: "blend" },
  ink: { name: "Ink", kind: "blend" },
  dissolve: { name: "Beat dissolve", kind: "blend" },
  wipe: { name: "Word wipe", kind: "blend" },
  stretch: { name: "Stretch", kind: "blend" },
  warp: { name: "Lens warp", kind: "blend" },
  flare: { name: "Flare", kind: "blend" },
  leak: { name: "Light leak", kind: "blend" },
  impact: { name: "Impact frame", kind: "hit" },
  strobe: { name: "Strobe", kind: "hit" },
  slip: { name: "Film slip", kind: "blend" },
  slice: { name: "Slice", kind: "blend" },
  grid: { name: "Grid", kind: "blend" }
};
var TRANSITION_IDS = Object.keys(TRANSITIONS);
var CLIP_ENTRANCES = ["cut", ...TRANSITION_IDS];
var TRANSITION_STYLES = {
  auto: null,
  impact: ["slam", "zoom", "flash", "impact", "strobe", "glitch", "spin"],
  flash: ["flash", "flare", "leak", "strobe", "shutter", "impact"],
  smooth: ["dissolve", "ink", "whip", "stack", "stretch", "warp", "leak"],
  none: []
};
var TRANSITION_STYLE_IDS = Object.keys(TRANSITION_STYLES);
var JOIN_SECONDS = { min: 0.07, max: 1, default: 0.6 };
var TRANSITION_DIRECTIONS = ["left", "right", "up", "down"];
var GRADES = {
  clean: { name: "Clean", filter: "none" },
  vivid: { name: "Vivid", filter: "saturate(1.55) contrast(1.08)" },
  punch: { name: "Punch", filter: "contrast(1.35) saturate(1.2)" },
  warm: { name: "Warm", filter: "sepia(.28) saturate(1.25) brightness(1.03)" },
  cool: { name: "Cool", filter: "hue-rotate(-14deg) saturate(.92) brightness(1.04)" },
  golden: { name: "Golden hour", filter: "sepia(.45) saturate(1.4) brightness(1.06)" },
  blue: { name: "Blue hour", filter: "hue-rotate(-28deg) saturate(1.1) brightness(.92)" },
  tangerine: { name: "Tangerine", filter: "sepia(.35) hue-rotate(-12deg) saturate(1.6)" },
  teal: { name: "Teal & orange", filter: "contrast(1.12) saturate(1.35) hue-rotate(-6deg)" },
  faded: { name: "Faded film", filter: "contrast(.82) brightness(1.1) saturate(.75)" },
  matte: { name: "Matte", filter: "contrast(.78) brightness(1.06)" },
  silver: { name: "Silver", filter: "grayscale(.7) contrast(1.1)" },
  deep: { name: "Deep blacks", filter: "contrast(1.45) brightness(.9)" },
  glow: { name: "Glow", filter: "brightness(1.15) contrast(.92) saturate(1.1)" },
  vhs: { name: "VHS", filter: "saturate(1.3) contrast(.9) hue-rotate(6deg)" },
  super8: { name: "Super 8", filter: "sepia(.4) contrast(1.1) saturate(1.15)" },
  halation: { name: "Halation", filter: "brightness(1.1) saturate(1.25) contrast(1.05)" },
  bleach: { name: "Bleach bypass", filter: "saturate(.45) contrast(1.4)" },
  dream: { name: "Dream", filter: "brightness(1.15) saturate(1.1) contrast(.9)" },
  duotone: { name: "Duotone", filter: "grayscale(1) sepia(1) hue-rotate(250deg) saturate(3)" },
  cross: { name: "Cross process", filter: "hue-rotate(20deg) saturate(1.5) contrast(1.15)" },
  noir: { name: "Noir", filter: "grayscale(1) contrast(1.5)" },
  poster: { name: "Poster", filter: "contrast(2) saturate(1.6)" },
  night: { name: "Night vision", filter: "grayscale(1) sepia(1) hue-rotate(70deg) saturate(4) brightness(1.1)" },
  infrared: { name: "Infrared", filter: "invert(.85) hue-rotate(180deg) saturate(1.6)" },
  cctv: { name: "CCTV", filter: "grayscale(1) contrast(1.3) brightness(1.1)" },
  thermal: { name: "Thermal", filter: "grayscale(1) invert(1) sepia(1) hue-rotate(300deg) saturate(6)" }
};
var GRADE_IDS = Object.keys(GRADES);
var GRADE_AMOUNT = { min: 0, max: 1, default: 1, step: 0.05 };
var CLIP_SHAPES = ["both", "tall", "wide"];
var CLIP_FILLS = ["cover", "blur", "bars"];
var CLIP_SPEEDS = [0.5, 0.75, 1, 1.5, 2];
var ClipMoodIdSchema = z.string().regex(/^[a-z0-9][a-z0-9-]{1,39}$/, "A mood id (lowercase letters, digits and dashes)");
var ClipFolderIdSchema = z.string().regex(/^folder_[0-9a-f-]{36}$/, "A clip folder id (folder_\u2026)");
var ClipIdSchema = z.string().regex(/^clip_[0-9a-f-]{36}$/, "A clip id (clip_\u2026)");
var ClipSourcesSchema = z.object({
  moods: z.array(ClipMoodIdSchema).max(MAX_CLIP_SOURCES).default([]),
  folders: z.array(ClipFolderIdSchema).max(MAX_CLIP_SOURCES).default([])
}).strict().refine((s) => s.moods.length + s.folders.length >= 1, { message: "Name at least one mood or folder" }).refine((s) => s.moods.length + s.folders.length <= MAX_CLIP_SOURCES, { message: `At most ${MAX_CLIP_SOURCES} moods and folders together` });
var TransitionsSchema = z.object({
  style: z.enum(TRANSITION_STYLE_IDS).default("auto"),
  amount: z.number().min(0).max(1).default(0.5),
  feel: z.number().min(0).max(1).default(0.5),
  off: z.array(z.enum(TRANSITION_IDS)).max(TRANSITION_IDS.length).default([]),
  seed: z.number().int().min(0).max(2 ** 31 - 1).default(1)
}).strict();
var EditClipSchema = z.object({
  clip_id: ClipIdSchema,
  /** Where it starts in the video (s). */
  at: z.number().min(0).max(3600),
  /** Where in the clip it starts playing (s). */
  in: z.number().min(0).max(600),
  /** How long it shows (s): until the next clip. */
  duration: z.number().min(0.1).max(3600),
  transition: z.enum(CLIP_ENTRANCES),
  /** Set on the timeline for this join: the transition's length (s), where it travels, how hard it hits (0–1, 0.5 = as designed). */
  transition_seconds: z.number().min(JOIN_SECONDS.min).max(JOIN_SECONDS.max).optional(),
  direction: z.enum(TRANSITION_DIRECTIONS).optional(),
  intensity: z.number().min(0).max(1).optional()
}).strict();
var EditSchema = z.object({
  seed: z.number().int().min(0).max(2 ** 31 - 1),
  density: z.enum(CUT_DENSITIES),
  clips: z.array(EditClipSchema).min(1).max(6e3)
}).strict();

// ../../../../../../../../Users/prismosoft/Sites/kinetune/.claude/worktrees/release-admin/saas/packages/composition/src/fonts.ts
var FONTS = {
  inter: { family: "Inter", kind: "sans", weights: [300, 500, 700, 800] },
  montserrat: { family: "Montserrat", kind: "sans", weights: [500, 700, 800] },
  poppins: { family: "Poppins", kind: "sans", weights: [300, 500, 700, 800] },
  "dm-sans": { family: "DM Sans", kind: "sans", weights: [500, 700] },
  outfit: { family: "Outfit", kind: "sans", weights: [500, 700, 800] },
  sora: { family: "Sora", kind: "sans", weights: [500, 700, 800] },
  "space-grotesk": { family: "Space Grotesk", kind: "sans", weights: [500, 700] },
  syne: { family: "Syne", kind: "sans", weights: [600, 800] },
  "league-spartan": { family: "League Spartan", kind: "sans", weights: [600, 800] },
  unbounded: { family: "Unbounded", kind: "display", weights: [600, 800] },
  "archivo-black": { family: "Archivo Black", kind: "display", weights: [400] },
  "bebas-neue": { family: "Bebas Neue", kind: "condensed", weights: [400] },
  anton: { family: "Anton", kind: "condensed", weights: [400] },
  oswald: { family: "Oswald", kind: "condensed", weights: [500, 700] },
  "barlow-condensed": { family: "Barlow Condensed", kind: "condensed", weights: [500, 600, 800] },
  "big-shoulders-display": { family: "Big Shoulders Display", kind: "condensed", weights: [700, 900] },
  "playfair-display": { family: "Playfair Display", kind: "serif", weights: [600, 800] },
  "dm-serif-display": { family: "DM Serif Display", kind: "serif", weights: [400] },
  "cormorant-garamond": { family: "Cormorant Garamond", kind: "serif", weights: [600, 700] },
  fraunces: { family: "Fraunces", kind: "serif", weights: [600, 800] },
  "abril-fatface": { family: "Abril Fatface", kind: "serif", weights: [400] },
  "libre-baskerville": { family: "Libre Baskerville", kind: "serif", weights: [400, 700] },
  "bodoni-moda": { family: "Bodoni Moda", kind: "serif", weights: [600, 800] },
  "instrument-serif": { family: "Instrument Serif", kind: "serif", weights: [400] },
  pacifico: { family: "Pacifico", kind: "script", weights: [400] },
  "dancing-script": { family: "Dancing Script", kind: "script", weights: [600, 700] },
  caveat: { family: "Caveat", kind: "script", weights: [600, 700] },
  "great-vibes": { family: "Great Vibes", kind: "script", weights: [400] },
  "permanent-marker": { family: "Permanent Marker", kind: "script", weights: [400] },
  satisfy: { family: "Satisfy", kind: "script", weights: [400] },
  monoton: { family: "Monoton", kind: "display", weights: [400] },
  righteous: { family: "Righteous", kind: "display", weights: [400] },
  bungee: { family: "Bungee", kind: "display", weights: [400] },
  "press-start-2p": { family: "Press Start 2P", kind: "display", weights: [400] },
  shrikhand: { family: "Shrikhand", kind: "display", weights: [400] },
  "rubik-mono-one": { family: "Rubik Mono One", kind: "display", weights: [400] },
  creepster: { family: "Creepster", kind: "display", weights: [400] },
  "mountains-of-christmas": { family: "Mountains of Christmas", kind: "display", weights: [700] },
  "space-mono": { family: "Space Mono", kind: "mono", weights: [400, 700] },
  arimo: { family: "Arimo", kind: "sans", weights: [400, 700] },
  kanit: { family: "Kanit", kind: "sans", weights: [700] },
  "do-hyeon": { family: "Do Hyeon", kind: "sans", weights: [400] },
  "six-caps": { family: "Six Caps", kind: "condensed", weights: [400] },
  staatliches: { family: "Staatliches", kind: "display", weights: [400] },
  "krona-one": { family: "Krona One", kind: "display", weights: [400] },
  "pirata-one": { family: "Pirata One", kind: "display", weights: [400] }
};
var FONT_IDS = Object.keys(FONTS);
var LYRIC_FONT_IDS = FONT_IDS.filter((id3) => ["sans", "condensed", "serif", "mono"].includes(FONTS[id3].kind) && id3 !== "abril-fatface");
var SCRIPT_FONTS = [
  { id: "noto-sans-arabic", family: "Noto Sans Arabic", subset: "arabic", weights: [400, 700, 900], range: "U+0600-06FF,U+0750-077F,U+0870-08FF,U+FB50-FDFF,U+FE70-FEFF" },
  { id: "noto-sans-hebrew", family: "Noto Sans Hebrew", subset: "hebrew", weights: [400, 700, 900], range: "U+0590-05FF,U+FB1D-FB4F" },
  { id: "noto-sans-syriac", family: "Noto Sans Syriac", subset: "syriac", weights: [400, 700], range: "U+0700-074F,U+0860-086F" },
  { id: "noto-sans-thaana", family: "Noto Sans Thaana", subset: "thaana", weights: [400, 700], range: "U+0780-07BF" },
  { id: "noto-sans-nko", family: "Noto Sans NKo", subset: "nko", weights: [400], range: "U+07C0-07FF" }
];
var SCRIPT_FONT_STACK = SCRIPT_FONTS.map((f) => `"${f.family}"`).join(", ");
var SCRIPT_CHAR = new RegExp(`[${SCRIPT_FONTS.flatMap((f) => f.range.split(",")).map((r) => r.replace("U+", "").split("-").map((h) => `\\u{${h}}`).join("-")).join("")}]`, "gu");

// ../../../../../../../../Users/prismosoft/Sites/kinetune/.claude/worktrees/release-admin/saas/packages/composition/src/effects.ts
import { z as z2 } from "zod";
var EFFECTS = {
  "light-leak": { name: "Light leak", group: "light" },
  "god-rays": { name: "God rays", group: "light" },
  glow: { name: "Glow", group: "light" },
  vignette: { name: "Vignette", group: "light" },
  "film-burn": { name: "Film burn", group: "film" },
  "film-grain": { name: "Film grain", group: "film" },
  "old-footage": { name: "Old footage", group: "film" },
  shake: { name: "Shake", group: "camera" },
  mirror: { name: "Mirror", group: "camera" },
  blur: { name: "Blur in/out", group: "camera" },
  vhs: { name: "VHS", group: "digital" },
  glitch: { name: "Glitch", group: "digital" },
  "rgb-split": { name: "RGB split", group: "digital" }
};
var EFFECT_IDS = Object.keys(EFFECTS);
var MAX_EFFECTS = 3;
var DEFAULT_EFFECT_AMOUNT = 0.6;
var EffectSchema = z2.object({ id: z2.enum(EFFECT_IDS), amount: z2.number().min(0).max(1).default(DEFAULT_EFFECT_AMOUNT) }).strict();
var EffectsSchema = z2.array(EffectSchema).max(MAX_EFFECTS).refine((list) => new Set(list.map((e) => e.id)).size === list.length, { message: "Each effect once" });
var TAU = Math.PI * 2;

// ../../../../../../../../Users/prismosoft/Sites/kinetune/.claude/worktrees/release-admin/saas/packages/composition/src/visualizers/engine-ids.ts
var VIZZ_ENGINE_IDS = [
  "mesh-grid",
  "sphericalShader",
  "waveform-v2",
  "audioReactiveSphere",
  "dot-grid",
  "particleDance",
  "audioTunnel",
  "frequency-bars-shader",
  "polar-curves",
  "light-trails",
  "classic-spectrum"
];
var LIQUID_ENGINE = "liquid";
var VISUALIZER_ENGINE_IDS = [...VIZZ_ENGINE_IDS, LIQUID_ENGINE];

// ../../../../../../../../Users/prismosoft/Sites/kinetune/.claude/worktrees/release-admin/saas/packages/composition/src/lyric-styles.ts
import { z as z3 } from "zod";

// ../../../../../../../../Users/prismosoft/Sites/kinetune/.claude/worktrees/release-admin/saas/packages/composition/src/short-styles.ts
var S = (x, y, blur, opacity) => ({ x, y, blur, opacity });
var F = (font2, weight, more = {}) => ({ font: font2, weight, ...more });
var SHORT_SPECS = {
  // Bold
  chant: {
    filter: "bold",
    mode: "word",
    effect: "chant",
    face: F("anton", 400, { italic: true, upper: true }),
    size: 0.12,
    fit: 0.7,
    ink: "text",
    key: { size: 0.15, fit: 0.62, ink: "accent" },
    motion: {
      in: { ms: 220, ease: "out", pose: { rotate: -14, scale: 1.12, blur: 10, opacity: 0 } },
      out: { ms: 110, ease: "in", pose: { scale: 1.08, blur: 12, opacity: 0 } },
      handover: true,
      shadow: S(0, 2, 8, 0.65),
      lineHeight: 0.91,
      orbit: { rx: 0.02, ry: 0.015, period: 4 },
      tilt: { min: -12, max: -2, spin: 2 }
    },
    glow: 0.9
  },
  doodle: {
    filter: "bold",
    mode: "word",
    effect: "doodle",
    face: F("bebas-neue", 400, { upper: true }),
    size: 0.2,
    fit: 0.86,
    ink: "text",
    key: { face: F("anton", 400, { upper: true }), size: 0.3, fit: 0.8, ink: "accent" },
    motion: { out: { ms: 260, ease: "out", pose: { opacity: 0, blur: 12, scale: 1.05 } }, lineHeight: 0.99 }
  },
  highlight: {
    filter: "bold",
    mode: "word",
    effect: "highlight",
    face: F("arimo", 700),
    size: 0.16,
    fit: 0.7,
    ink: "text",
    key: { size: 0.19, fit: 0.76 },
    motion: { shadow: S(0, 2, 8, 0.55) }
  },
  smear: {
    filter: "bold",
    mode: "word",
    effect: "smear",
    face: F("pirata-one", 400),
    size: 0.075,
    fit: 0.62,
    ink: "text",
    key: { face: F("krona-one", 400), size: 0.09, fit: 0.62, ink: "accent" },
    motion: { in: { ms: 150, ease: "out", pose: { y: -0.065, scaleY: 3.2, blur: 6, opacity: 0.8 } } },
    place: "right"
  },
  twin: {
    filter: "bold",
    mode: "word",
    effect: "twin",
    face: F("poppins", 700, { upper: true }),
    size: 0.21,
    fit: 0.81,
    ink: "text",
    key: { ink: "accent" },
    motion: {}
  },
  marquee: {
    filter: "bold",
    mode: "word",
    effect: "marquee",
    face: F("archivo-black", 400, { upper: true }),
    size: 0.13,
    fit: 0.84,
    ink: "text",
    key: { size: 0.15, fit: 0.88, ink: "accent" },
    motion: { in: { ms: 60, ease: "out", pose: { x: -0.25, scaleX: 1.8, blur: 16, opacity: 0.7 } }, shadow: S(0, 4, 4, 0.85) }
  },
  gilded: {
    filter: "bold",
    mode: "line",
    effect: "gilded",
    face: F("playfair-display", 600, { italic: true }),
    size: 0.062,
    fit: 0.86,
    ink: "text",
    key: { size: 0.15, fit: 0.8, ink: "accent" },
    motion: { in: { ms: 420, ease: "out", pose: { y: 0.06, blur: 14, opacity: 0 } }, shadow: S(0, 1, 6, 0.45) }
  },
  sparkle: {
    filter: "bold",
    mode: "word",
    effect: "sparkle",
    face: F("anton", 400, { upper: true }),
    size: 0.34,
    fit: 0.8,
    ink: "accent",
    key: { size: 0.4, fit: 0.94, ink: "text" },
    aside: F("instrument-serif", 400, { italic: true }),
    motion: {},
    glow: 0.8
  },
  flare: {
    filter: "bold",
    mode: "word",
    effect: "flare",
    face: F("montserrat", 800, { upper: true }),
    size: 0.075,
    fit: 0.6,
    ink: "text",
    key: { size: 0.09 },
    motion: {}
  },
  circuit: {
    filter: "bold",
    mode: "word",
    effect: "circuit",
    face: F("bebas-neue", 400, { upper: true, tracking: 0.02 }),
    size: 0.17,
    fit: 0.6,
    ink: "accent",
    key: { size: 0.2 },
    motion: {},
    blend: "difference"
  },
  spark: {
    filter: "bold",
    mode: "line",
    effect: "spark",
    face: F("righteous", 400, { upper: true }),
    size: 0.108,
    fit: 0.86,
    ink: "text",
    motion: { shadow: S(3, 4, 2, 0.8) },
    glow: 0.75
  },
  loose: {
    filter: "bold",
    mode: "grid",
    effect: "loose",
    face: F("arimo", 400, { scaleX: 0.8 }),
    size: 0.13,
    fit: 0.65,
    ink: "muted",
    motion: { shadow: S(0, 2, 8, 0.5) }
  },
  // The phrase packed into a solid block of heavy caps as it is sung: two words a row, each stretched or squeezed so the
  // pair fills the block's width; rows of different heights stack down with no gaps.
  slab: { filter: "bold", mode: "word", effect: "slab", face: F("archivo-black", 400, { upper: true }), size: 0.2, fit: 0.82, ink: "text", motion: { shadow: S(0, 2, 8, 0.35) } },
  // One heavy word at a time, every word stretched or squeezed to the same width: short words go wide, long ones tall.
  stamp: { filter: "bold", mode: "word", effect: "stamp", face: F("archivo-black", 400, { upper: true }), size: 0.22, fit: 0.78, ink: "text", motion: { shadow: S(0, 2, 8, 0.35) } },
  // Layered
  whisper: {
    filter: "layered",
    mode: "word",
    effect: "whisper",
    face: F("bebas-neue", 400, { upper: true, scaleY: 1.15 }),
    size: 0.17,
    fit: 0.5,
    ink: "text",
    key: { size: 0.17, fit: 0.5, ink: "accent" },
    aside: F("instrument-serif", 400, { italic: true }),
    motion: {}
  },
  tiles: {
    filter: "layered",
    mode: "word",
    effect: "tiles",
    face: F("krona-one", 400, { upper: true }),
    size: 0.2,
    fit: 0.7,
    ink: "text",
    key: { ink: "accent" },
    aside: F("anton", 400, { upper: true }),
    motion: {}
  },
  nested: {
    filter: "layered",
    mode: "word",
    effect: "nested",
    face: F("anton", 400, { upper: true, italic: true }),
    size: 0.24,
    fit: 0.5,
    ink: "text",
    key: { size: 0.33, fit: 0.52, ink: "accent" },
    motion: { in: { ms: 240, ease: "out", pose: { x: -0.05, scaleX: 0.75, blur: 12, opacity: 0 } }, out: { ms: 180, ease: "out", pose: { x: 0.05, scaleX: 1.3, blur: 16, opacity: 0 } }, handover: true, shadow: S(0, 2, 10, 0.5) },
    glow: 0.7
  },
  pair: {
    filter: "layered",
    mode: "word",
    effect: "pair",
    face: F("krona-one", 400),
    size: 0.15,
    fit: 0.5,
    ink: "accent",
    aside: F("pirata-one", 400),
    motion: {}
  },
  tall: {
    filter: "layered",
    mode: "word",
    effect: "tall",
    face: F("do-hyeon", 400, { upper: true }),
    size: 0.2,
    fit: 0.84,
    ink: "text",
    key: { face: F("six-caps", 400, { upper: true }), size: 0.42, fit: 0.6, ink: "accent" },
    motion: { out: { ms: 220, ease: "in", pose: { x: -0.2, blur: 10, opacity: 0 } } }
  },
  baton: {
    filter: "layered",
    mode: "line",
    effect: "baton",
    face: F("anton", 400, { upper: true }),
    size: 0.2,
    fit: 0.8,
    ink: "text",
    key: { ink: "text" },
    aside: F("poppins", 700, { upper: true }),
    motion: {},
    dim: 0.65
  },
  mixtape: {
    filter: "layered",
    mode: "word",
    effect: "mixtape",
    face: F("staatliches", 400, { upper: true }),
    size: 0.29,
    fit: 0.84,
    ink: "text",
    key: { face: F("righteous", 400), ink: "accent" },
    motion: {}
  },
  trail: {
    filter: "layered",
    mode: "word",
    effect: "trail",
    face: F("kanit", 700, { upper: true }),
    size: 0.085,
    fit: 0.5,
    ink: "accent",
    key: { face: F("shrikhand", 400, { upper: true }), size: 0.17, fit: 0.72, ink: "text" },
    motion: { shadow: S(0, 2, 6, 0.45) }
  },
  // Minimal
  caption: { filter: "minimal", mode: "line", effect: "caption", face: F("arimo", 400, { italic: true }), size: 0.082, fit: 0.86, ink: "accent", motion: { shadow: S(1, 2, 6, 0.3) } },
  focus: {
    filter: "minimal",
    mode: "word",
    effect: "focus",
    face: F("anton", 400),
    size: 0.16,
    fit: 0.4,
    ink: "text",
    key: { face: F("monoton", 400, { upper: true }), size: 0.17, fit: 0.66, ink: "accent" },
    aside: F("archivo-black", 400, { upper: true }),
    motion: { shadow: S(0, 2, 8, 0.45) },
    glow: 0.35
  },
  hush: { filter: "minimal", mode: "word", effect: "hush", face: F("poppins", 700, { upper: true }), size: 0.09, fit: 0.6, ink: "text", motion: { shadow: S(0, 2, 8, 0.25) } },
  dusk: { filter: "minimal", mode: "word", effect: "dusk", face: F("inter", 300), size: 0.085, fit: 0.55, ink: "accent", motion: { in: { ms: 70, ease: "linear", pose: { opacity: 0 } }, out: { ms: 70, ease: "linear", pose: { opacity: 0 } }, shadow: S(0, 1, 3, 0.35) } },
  murmur: {
    filter: "minimal",
    mode: "word",
    effect: "murmur",
    face: F("libre-baskerville", 400, { italic: true }),
    size: 0.075,
    fit: 0.7,
    ink: "accent",
    aside: F("libre-baskerville", 400, { italic: true }),
    motion: { out: { ms: 350, ease: "out", pose: { opacity: 0, blur: 4 } }, shadow: S(0, 2, 8, 0.45) }
  },
  steel: { filter: "minimal", mode: "word", effect: "steel", face: F("oswald", 700, { upper: true }), size: 0.17, fit: 0.66, ink: "text", motion: {}, blend: "difference" },
  sway: { filter: "minimal", mode: "line", effect: "sway", face: F("poppins", 700, { upper: true }), size: 0.075, fit: 0.86, ink: "text", motion: { shadow: S(0, 2, 8, 0.4) }, glow: 0.55 }
};
var SHORT_STYLE_IDS = Object.keys(SHORT_SPECS);
var MIXTAPE_FLICKER = [
  F("anton", 400),
  F("playfair-display", 800),
  F("bungee", 400),
  F("pacifico", 400),
  F("archivo-black", 400),
  F("monoton", 400),
  F("permanent-marker", 400),
  F("abril-fatface", 400)
];

// ../../../../../../../../Users/prismosoft/Sites/kinetune/.claude/worktrees/release-admin/saas/packages/composition/src/lyric-styles.ts
var LYRIC_STAGES = ["showcase", "kinetic"];
var LYRIC_LAYOUTS = ["line", "stack", "word", "scatter", "typewriter", "cascade", "subtitle", "chat", "short"];
var SHADER_REVEALS = ["burn", "ink", "smoke", "particles", "drip"];
var LYRIC_REVEALS = ["fade", "rise", "pop", "blur", "slide", "drop", "flip", "glitch", "wipe", "type", ...SHADER_REVEALS];
var LYRIC_EXITS = ["fade", "blur", "rise", "scale", "glitch", "cut", ...SHADER_REVEALS];
var LYRIC_EFFECTS = ["fill", "glow", "scale", "lift", "color", "none"];
var LYRIC_EMPHASES = ["none", "accent", "box", "underline", "size", "font"];
var LYRIC_MATERIALS = ["solid", "glow", "outline", "shadow", "extrude", "chrome", "gradient", "grunge"];
var LYRIC_POSITIONS = ["center", "upper", "lower"];
var LYRIC_PLACES = ["front", "behind", "screen"];
var SPECTRUM_STYLES = ["none", "bars", "mirror", "line", "wave", "dots", "circle"];
var SPECTRUM_PLACEMENTS = ["bottom", "center", "top"];
var PLAYER_STYLES = ["none", "bar", "card", "minimal"];
var HERO_KINDS = ["none", "vinyl", "album", "tv", "cube", "cassette", "phone", "glass"];
var amount = z3.number().min(0).max(1);
var LyricsSchema = z3.object({
  stage: z3.enum(LYRIC_STAGES),
  layout: z3.enum(LYRIC_LAYOUTS),
  reveal: z3.enum(LYRIC_REVEALS),
  exit: z3.enum(LYRIC_EXITS),
  effect: z3.enum(LYRIC_EFFECTS),
  emphasis: z3.enum(LYRIC_EMPHASES),
  material: z3.enum(LYRIC_MATERIALS),
  panel: z3.enum(["none", "soft", "solid"]),
  size: z3.number().min(0.7).max(1.5),
  // × the layout's own size
  position: z3.enum(LYRIC_POSITIONS),
  // Where the lyrics sit: in front of everything; behind the photo's subject (a cut-out of the
  // plate is drawn over them); or on a screen inside the generated scene (corner-pinned onto it).
  // Without the cut-out or the screen they stay in front.
  place: z3.enum(LYRIC_PLACES)
}).strict();
var FxSchema = z3.object({
  shake: amount,
  // the frame jolts on hits
  zoom: amount,
  // the frame punches in on hits
  flash: amount,
  // an exposure flash on the strongest hits
  rgb: amount,
  // the lyrics split into red and cyan on hits
  glitch: amount
  // the lyrics slice and jump on the strongest hits
}).strict();
var SpectrumSchema = z3.object({
  style: z3.enum(SPECTRUM_STYLES),
  placement: z3.enum(SPECTRUM_PLACEMENTS),
  // circle is always centred
  size: z3.number().min(0.5).max(1.5),
  opacity: z3.number().min(0.2).max(1)
}).strict();
var FinishSchema = z3.object({
  grain: amount,
  vignette: amount,
  leak: amount,
  // drifting warm light leaks
  dust: amount,
  // specks and scratches
  droplets: amount,
  // rain on the glass in front of the frame, drops running down
  scanlines: z3.boolean(),
  // CRT lines and a faint flicker
  letterbox: z3.boolean()
  // cinema bars
}).strict();
var L = (lyrics) => ({
  stage: "kinetic",
  layout: "line",
  reveal: "rise",
  exit: "fade",
  effect: "none",
  emphasis: "none",
  material: "solid",
  panel: "none",
  size: 1,
  position: "center",
  place: "front",
  ...lyrics
});
var FX = (fx = {}) => ({ shake: 0, zoom: 0, flash: 0, rgb: 0, glitch: 0, ...fx });
var SP = (style = "none", spectrum = {}) => ({ style, placement: "bottom", size: 1, opacity: 0.8, ...spectrum });
var FIN = (finish = {}) => ({ grain: 0, vignette: 0.3, leak: 0, dust: 0, droplets: 0, scanlines: false, letterbox: false, ...finish });
var short = (id3, label, description, fx) => ({
  label,
  description,
  lyrics: L({ layout: "short", reveal: "pop", exit: "fade", effect: "none" }),
  fx,
  spectrum: SP(),
  finish: FIN({ vignette: 0.25 }),
  player: "none",
  fonts: [SHORT_SPECS[id3].face.font],
  short: SHORT_SPECS[id3].filter
});
var CONDENSED = ["bebas-neue", "anton", "oswald", "barlow-condensed", "big-shoulders-display", "archivo-black", "league-spartan"];
var LYRIC_STYLES = {
  showcase: {
    label: "Showcase",
    description: "The release is the hero: cover, title and artist, with a karaoke line under them.",
    lyrics: L({ stage: "showcase", effect: "fill" }),
    fx: FX(),
    spectrum: SP(),
    finish: FIN({ vignette: 0 }),
    player: "none"
  },
  "block-stack": {
    label: "Block stack",
    description: "Words build into a bold justified block; short words grow huge.",
    lyrics: L({ layout: "stack", reveal: "pop", exit: "blur", effect: "none", emphasis: "accent", size: 1 }),
    fx: FX({ zoom: 0.35, shake: 0.15 }),
    spectrum: SP(),
    finish: FIN({ grain: 0.25, vignette: 0.45 }),
    player: "none",
    fonts: CONDENSED
  },
  punch: {
    label: "Punch",
    description: "One huge word at a time, hitting on the beat, with the line underneath.",
    lyrics: L({ layout: "word", reveal: "pop", exit: "cut", emphasis: "box", size: 1.1 }),
    fx: FX({ shake: 0.45, zoom: 0.5, flash: 0.2 }),
    spectrum: SP(),
    finish: FIN({ grain: 0.3, vignette: 0.5 }),
    player: "none",
    fonts: CONDENSED
  },
  "depth-scatter": {
    label: "Depth scatter",
    description: "Words float in at different depths and sharpen into focus.",
    lyrics: L({ layout: "scatter", reveal: "blur", exit: "blur", emphasis: "size", material: "glow" }),
    fx: FX({ zoom: 0.25, rgb: 0.25 }),
    spectrum: SP(),
    finish: FIN({ grain: 0.2, vignette: 0.5, dust: 0.2 }),
    player: "none"
  },
  neon: {
    label: "Neon",
    description: "Glowing tube-light lyrics with a spectrum glowing below.",
    lyrics: L({ layout: "line", reveal: "fade", exit: "fade", effect: "glow", material: "glow" }),
    fx: FX({ zoom: 0.2, flash: 0.15 }),
    spectrum: SP("mirror", { opacity: 0.7 }),
    finish: FIN({ vignette: 0.5 }),
    player: "none"
  },
  terminal: {
    label: "Terminal",
    description: "Lyrics typed out line by line on a glowing screen, with a cursor.",
    lyrics: L({ layout: "typewriter", reveal: "type", exit: "cut", effect: "color", material: "glow" }),
    fx: FX({ rgb: 0.2, glitch: 0.15 }),
    spectrum: SP("bars", { size: 0.8, opacity: 0.75 }),
    finish: FIN({ scanlines: true, grain: 0.15, vignette: 0.55 }),
    player: "minimal",
    fonts: ["space-mono"]
  },
  cinematic: {
    label: "Cinematic",
    description: "Elegant titles that breathe in and out of focus between cinema bars.",
    lyrics: L({ layout: "line", reveal: "blur", exit: "blur", effect: "none", emphasis: "font", size: 0.95 }),
    fx: FX(),
    spectrum: SP(),
    finish: FIN({ letterbox: true, grain: 0.3, vignette: 0.55, leak: 0.35 }),
    player: "none"
  },
  player: {
    label: "Player",
    description: "A music-app lyric sheet that scrolls with the song, with cover and progress bar.",
    lyrics: L({ layout: "cascade", reveal: "fade", exit: "fade", effect: "fill", size: 0.95 }),
    fx: FX(),
    spectrum: SP(),
    finish: FIN({ vignette: 0.25 }),
    player: "card"
  },
  "lo-fi": {
    label: "Lo-fi",
    description: "Soft words drifting up over grain and dust, with a quiet progress bar.",
    lyrics: L({ layout: "line", reveal: "rise", exit: "rise", effect: "color", size: 0.95 }),
    fx: FX({ zoom: 0.1 }),
    spectrum: SP(),
    finish: FIN({ grain: 0.45, dust: 0.35, vignette: 0.4, leak: 0.2 }),
    player: "bar"
  },
  zine: {
    label: "Zine",
    description: "Raw stacked type with grit, RGB hits and scratches.",
    lyrics: L({ layout: "stack", reveal: "slide", exit: "glitch", emphasis: "box", material: "grunge" }),
    fx: FX({ shake: 0.35, rgb: 0.5, glitch: 0.35, zoom: 0.25 }),
    spectrum: SP(),
    finish: FIN({ grain: 0.5, dust: 0.5, vignette: 0.45 }),
    player: "none",
    fonts: CONDENSED
  },
  glitch: {
    label: "Glitch",
    description: "Digital lyrics that tear, split and flicker with the beat.",
    lyrics: L({ layout: "line", reveal: "glitch", exit: "glitch", effect: "color", material: "solid" }),
    fx: FX({ rgb: 0.75, glitch: 0.7, shake: 0.25, flash: 0.15 }),
    spectrum: SP("line", { opacity: 0.6 }),
    finish: FIN({ scanlines: true, grain: 0.25, vignette: 0.4 }),
    player: "none"
  },
  "pop-art": {
    label: "Pop art",
    description: "Chunky words that bounce in with hard shadows and highlighter boxes.",
    lyrics: L({ layout: "stack", reveal: "drop", exit: "scale", emphasis: "box", material: "shadow" }),
    fx: FX({ zoom: 0.3, shake: 0.1 }),
    spectrum: SP(),
    finish: FIN({ vignette: 0.1 }),
    player: "none"
  },
  dreamy: {
    label: "Dreamy",
    description: "A soft lyric sheet that drifts through haze and light leaks.",
    lyrics: L({ layout: "cascade", reveal: "blur", exit: "blur", effect: "glow", material: "glow", size: 1.05 }),
    fx: FX({ zoom: 0.1 }),
    spectrum: SP(),
    finish: FIN({ leak: 0.5, grain: 0.2, vignette: 0.35 }),
    player: "none"
  },
  chrome: {
    label: "Chrome",
    description: "Polished metal lyrics that flip into place.",
    lyrics: L({ layout: "stack", reveal: "flip", exit: "scale", emphasis: "size", material: "chrome", size: 1.05 }),
    fx: FX({ zoom: 0.3, flash: 0.25 }),
    spectrum: SP(),
    finish: FIN({ vignette: 0.5, grain: 0.15 }),
    player: "none",
    fonts: CONDENSED
  },
  visualizer: {
    label: "Visualizer",
    description: "The cover inside a circular spectrum, lyrics beneath it.",
    lyrics: L({ layout: "subtitle", reveal: "rise", exit: "fade", effect: "fill", position: "lower", size: 0.9 }),
    fx: FX({ zoom: 0.3, shake: 0.1 }),
    spectrum: SP("circle", { opacity: 0.9 }),
    finish: FIN({ vignette: 0.45, grain: 0.1 }),
    player: "none"
  },
  minimal: {
    label: "Minimal",
    description: "Clean centred lines; the sung word lights up.",
    lyrics: L({ layout: "line", reveal: "rise", exit: "fade", effect: "color" }),
    fx: FX(),
    spectrum: SP(),
    finish: FIN({ vignette: 0.2 }),
    player: "none"
  },
  outline: {
    label: "Outline",
    description: "Hollow letters that fill in as each word is sung.",
    lyrics: L({ layout: "line", reveal: "wipe", exit: "fade", effect: "fill", material: "outline", size: 1.1 }),
    fx: FX({ zoom: 0.2 }),
    spectrum: SP("wave", { opacity: 0.5 }),
    finish: FIN({ vignette: 0.35, grain: 0.15 }),
    player: "none",
    fonts: CONDENSED
  },
  messages: {
    label: "Messages",
    description: "Each line arrives as a chat message, typed as it is sung.",
    lyrics: L({ layout: "chat", reveal: "pop", exit: "fade", effect: "none", position: "lower", size: 0.9 }),
    fx: FX(),
    spectrum: SP(),
    finish: FIN({ vignette: 0.25 }),
    player: "none"
  },
  vinyl: {
    label: "Vinyl",
    description: "Your cover spinning on a 3D turntable, the lyrics beside it.",
    lyrics: L({ layout: "line", reveal: "rise", exit: "fade", effect: "fill", size: 0.9 }),
    fx: FX({ zoom: 0.1 }),
    spectrum: SP(),
    finish: FIN({ grain: 0.25, vignette: 0.45, leak: 0.25 }),
    player: "none",
    hero: "vinyl"
  },
  album: {
    label: "Album",
    description: "Your cover floating in 3D over its reflection, lyrics beneath.",
    lyrics: L({ layout: "subtitle", reveal: "blur", exit: "blur", effect: "color", size: 0.95 }),
    fx: FX({ zoom: 0.15 }),
    spectrum: SP("line", { opacity: 0.55 }),
    finish: FIN({ vignette: 0.45, grain: 0.12 }),
    player: "none",
    hero: "album"
  },
  tv: {
    label: "Retro TV",
    description: "A 3D CRT television typing your lyrics on its glowing screen.",
    lyrics: L({ layout: "typewriter", reveal: "type", exit: "cut", effect: "color", material: "glow" }),
    fx: FX({ rgb: 0.15 }),
    spectrum: SP(),
    finish: FIN({ grain: 0.3, vignette: 0.5, dust: 0.2 }),
    player: "none",
    hero: "tv",
    fonts: ["space-mono"]
  },
  cube: {
    label: "Cube",
    description: "Each line printed on a face of a 3D cube that turns with the song.",
    lyrics: L({ layout: "line", reveal: "fade", exit: "cut", effect: "color", emphasis: "accent" }),
    fx: FX({ zoom: 0.2, shake: 0.1 }),
    spectrum: SP(),
    finish: FIN({ grain: 0.2, vignette: 0.5 }),
    player: "none",
    hero: "cube",
    fonts: CONDENSED
  },
  cassette: {
    label: "Boombox",
    description: "A 3D boombox whose display scrolls your lyrics while the tape turns.",
    lyrics: L({ layout: "typewriter", reveal: "type", exit: "cut", effect: "color", material: "glow" }),
    fx: FX({ zoom: 0.15 }),
    spectrum: SP(),
    finish: FIN({ grain: 0.3, vignette: 0.5, leak: 0.2 }),
    player: "none",
    hero: "cassette",
    fonts: ["space-mono"]
  },
  phone: {
    label: "Phone",
    description: "Your lyrics arriving as messages on a 3D phone.",
    lyrics: L({ layout: "chat", reveal: "pop", exit: "fade", effect: "none" }),
    fx: FX({ zoom: 0.1 }),
    spectrum: SP(),
    finish: FIN({ vignette: 0.45, grain: 0.1 }),
    player: "none",
    hero: "phone"
  },
  glass: {
    label: "Glass",
    description: "Iridescent glass shapes drifting over your lyrics and bending them.",
    lyrics: L({ layout: "line", reveal: "blur", exit: "blur", effect: "color", size: 1.1 }),
    fx: FX({ zoom: 0.15 }),
    spectrum: SP(),
    finish: FIN({ vignette: 0.45, grain: 0.12 }),
    player: "none",
    hero: "glass",
    fonts: CONDENSED
  },
  embers: {
    label: "Embers",
    description: "Lines burn in from glowing edges and burn away to ash.",
    lyrics: L({ layout: "line", reveal: "burn", exit: "burn", effect: "color", size: 1.05 }),
    fx: FX({ zoom: 0.2, flash: 0.1 }),
    spectrum: SP(),
    finish: FIN({ grain: 0.3, vignette: 0.55 }),
    player: "none"
  },
  ink: {
    label: "Ink",
    description: "Words bleed in like ink in water, then wash away.",
    lyrics: L({ layout: "line", reveal: "ink", exit: "ink", effect: "fill", size: 1.05 }),
    fx: FX(),
    spectrum: SP(),
    finish: FIN({ grain: 0.2, vignette: 0.35 }),
    player: "none"
  },
  smoke: {
    label: "Smoke",
    description: "Lyrics form out of smoke and drift away.",
    lyrics: L({ layout: "line", reveal: "smoke", exit: "smoke", effect: "glow", material: "glow" }),
    fx: FX({ zoom: 0.1 }),
    spectrum: SP(),
    finish: FIN({ leak: 0.2, grain: 0.2, vignette: 0.5 }),
    player: "none"
  },
  stardust: {
    label: "Stardust",
    description: "Each line swarms together out of glowing particles and blows away.",
    lyrics: L({ layout: "line", reveal: "particles", exit: "particles", effect: "color", material: "glow" }),
    fx: FX({ zoom: 0.15 }),
    spectrum: SP(),
    finish: FIN({ vignette: 0.5, grain: 0.1 }),
    player: "none"
  },
  drip: {
    label: "Drip",
    description: "Chromatic letters that smear and drip down, splitting on the beat.",
    lyrics: L({ layout: "line", reveal: "drip", exit: "drip", effect: "color", size: 1.1 }),
    fx: FX({ rgb: 0.45, glitch: 0.15, zoom: 0.2 }),
    spectrum: SP(),
    finish: FIN({ grain: 0.25, vignette: 0.45 }),
    player: "none",
    fonts: CONDENSED
  },
  rain: {
    label: "Rainy window",
    description: "Lyrics behind a window streaked with rain.",
    lyrics: L({ layout: "line", reveal: "blur", exit: "blur", effect: "color" }),
    fx: FX(),
    spectrum: SP(),
    finish: FIN({ droplets: 0.8, vignette: 0.45, grain: 0.15 }),
    player: "none"
  },
  screen: {
    label: "On screen",
    description: "Your lyrics typed on a screen inside the scene: a phone, a monitor, a billboard.",
    lyrics: L({ layout: "typewriter", reveal: "type", exit: "cut", effect: "color", material: "glow", place: "screen" }),
    fx: FX({ rgb: 0.1 }),
    spectrum: SP(),
    finish: FIN({ grain: 0.2, vignette: 0.4 }),
    player: "none"
  },
  behind: {
    label: "Behind",
    description: "Giant words stacked behind the singer or subject of your clips, who stands in front of them.",
    lyrics: L({ layout: "stack", reveal: "rise", exit: "fade", emphasis: "accent", size: 1.3, position: "upper", place: "behind" }),
    fx: FX({ zoom: 0.15 }),
    spectrum: SP(),
    finish: FIN({ grain: 0.15, vignette: 0.35 }),
    player: "none",
    fonts: CONDENSED
  },
  "big-type": {
    label: "Big type",
    description: "Giant gradient words stacking up, with a spectrum along the floor.",
    lyrics: L({ layout: "stack", reveal: "rise", exit: "rise", emphasis: "underline", material: "gradient" }),
    fx: FX({ zoom: 0.35, flash: 0.1 }),
    spectrum: SP("bars", { opacity: 0.6 }),
    finish: FIN({ vignette: 0.4 }),
    player: "none",
    fonts: CONDENSED
  },
  // The Short family: built for 9:16 edits over footage (short-styles.ts holds each one's type and effect).
  chant: short("chant", "Chant", "The word stacked three times in glowing italic caps.", FX({ zoom: 0.2 })),
  doodle: short("doodle", "Doodle", "Huge words; the key ones in red with hand-drawn stars and bolts.", FX({ shake: 0.2, zoom: 0.25 })),
  highlight: short("highlight", "Highlight", "The sung word on a coloured block, the word before it above.", FX()),
  smear: short("smear", "Smear", "Key words smear in from above, off to one side.", FX()),
  twin: short("twin", "Twin", "Bold caps pushing each other up; a held key word grows with the last word laid small on top.", FX({ zoom: 0.15 })),
  marquee: short("marquee", "Marquee", "Heavy caps with a reflection; held words fill the frame in scrolling rows.", FX({ zoom: 0.2 })),
  gilded: short("gilded", "Gilded", "Italic serif typing in; key words in a warm gradient over their reflection.", FX()),
  sparkle: short("sparkle", "Sparkle", "Big caps springing in and growing; key words burst into hand-drawn stickers.", FX({ zoom: 0.15 })),
  flare: short("flare", "Flare", "Bold caps over a streak of light that flares on the beat.", FX()),
  circuit: short("circuit", "Circuit", "Neon condensed caps that flicker on like a sign.", FX({ rgb: 0.15 })),
  spark: short("spark", "Spark", "The line in bold caps; the sung word glows.", FX()),
  loose: short("loose", "Loose", "The line spread across loose rows, plain and lowercase.", FX()),
  slab: short("slab", "Slab", "The line packed into a solid block of heavy caps, each word stretched to fill its row.", FX({ zoom: 0.15 })),
  stamp: short("stamp", "Stamp", "One heavy word at a time, every word stretched to the same width.", FX({ zoom: 0.15 })),
  whisper: short("whisper", "Whisper", "Neighbouring words layered: one huge in cyan, the other whispered on top in italics.", FX()),
  tiles: short("tiles", "Tiles", "A phrase stacked four times down the frame, folding into a ladder; then wide single words.", FX()),
  nested: short("nested", "Nested", "Slanted heavy caps; red key words rise in with scattered copies of themselves.", FX()),
  pair: short("pair", "Pair", "Small blackletter words around a wide key word that types in as it is sung.", FX()),
  tall: short("tall", "Tall", "One white word at a time with a streak behind it; a tall red word under a line.", FX({ zoom: 0.15 })),
  baton: short("baton", "Baton", "One line at a time rolling up over dimmed footage, cyan and white in turn.", FX()),
  mixtape: short("mixtape", "Mixtape", "Big stencil caps; key words in rounded cyan that flicker through typefaces.", FX()),
  trail: short("trail", "Trail", "Small caps that slide in leaving a trail.", FX()),
  caption: short("caption", "Caption", "A quiet italic line that fills in as it is sung.", FX()),
  focus: short("focus", "Focus", "Striped neon key words turning slowly; long lines tilt in 3D and stretch tall.", FX({ glitch: 0.15 })),
  hush: short("hush", "Hush", "Quiet bold caps in warm white, one word at a time.", FX()),
  dusk: short("dusk", "Dusk", "One light lowercase word at a time, in a warm tint.", FX()),
  murmur: short("murmur", "Murmur", "Two italic serif words drifting softly.", FX()),
  steel: short("steel", "Steel", "Condensed caps in brushed metal.", FX({ glitch: 0.2 })),
  sway: short("sway", "Sway", "The line in bold caps; the sung word lights up.", FX())
};
var LYRIC_STYLE_IDS = Object.keys(LYRIC_STYLES);
var SHORT_FAMILY = LYRIC_STYLE_IDS.filter((id3) => LYRIC_STYLES[id3].short);
function styleParts(id3) {
  const s = LYRIC_STYLES[id3];
  return { style: id3, lyrics: { ...s.lyrics }, fx: { ...s.fx }, spectrum: { ...s.spectrum }, finish: { ...s.finish }, player: s.player, hero: s.hero ?? "none" };
}

// ../../../../../../../../Users/prismosoft/Sites/kinetune/.claude/worktrees/release-admin/saas/packages/composition/src/look.ts
var LOOK_VERSION = 3;
var ASPECT_RATIOS = ["9:16", "16:9", "1:1"];
var AspectRatioSchema = z4.enum(ASPECT_RATIOS);
var hex = z4.string().regex(/^#[0-9a-fA-F]{6}$/, "6-digit hex color");
var FontIdSchema = z4.enum(FONT_IDS);
var HEADLINES = ["none", "new-release", "out-now", "coming-soon", "listen-now"];
var TITLE_CARDS = ["ends", "breaks", "label"];
var LayoutRecipeSchema = z4.object({
  arrangement: z4.enum(["stack", "split", "hero"]),
  align: z4.enum(["center", "start"]),
  cover_size: z4.number().min(0.25).max(0.9),
  // share of the frame's short side
  gap: z4.number().min(0.5).max(2),
  vertical: z4.enum(["center", "upper", "lower"]),
  text_order: z4.enum(["title-first", "artist-first"])
}).strict();
var TypeRoleSchema = z4.object({
  font: FontIdSchema,
  weight: z4.number().int().min(400).max(900),
  uppercase: z4.boolean(),
  tracking: z4.number().min(-0.05).max(0.3)
  // em
}).strict();
var ShotSchema = z4.object({
  engine: z4.enum(VISUALIZER_ENGINE_IDS),
  preset_id: z4.string().min(1).max(120),
  overrides: z4.record(z4.string(), z4.union([z4.string(), z4.number(), z4.boolean()])).default({}),
  camera: z4.enum(["still", "drift", "push", "pull", "orbit", "roll"]),
  opacity: z4.number().min(0.15).max(1)
}).strict();
var OVERLAYS = ["none", "snow", "leaves", "petals", "embers", "sparkles", "rain", "confetti", "hearts", "dust"];
var PATTERNS = ["stripes", "dots", "grid", "waves", "checker", "sunburst", "halftone", "zigzag"];
var BACKGROUND_MOTIONS = ["still", "zoom-in", "zoom-out", "ken-burns", "tilt", "parallax"];
var MOTION_DIRECTIONS = ["center", "up", "down", "left", "right", "up-left", "up-right", "down-left", "down-right"];
var BACKGROUND_SOURCES = ["generated", "stock", "upload"];
var backgroundMedia = {
  source: z4.enum(BACKGROUND_SOURCES),
  prompt: z4.string().min(10).max(2e3),
  // never asks for text or visualizer-like elements
  search: z4.array(z4.string().min(2).max(80)).min(1).max(3).optional(),
  // A grounded AI background (generated): the stock photo searches for each scene (the first plate, then each
  // of `scenes`), the most specific first, then a broader one; each plate is made from one real photo.
  reference_searches: z4.array(z4.array(z4.string().min(2).max(80)).min(1).max(2)).min(1).max(4).optional(),
  blur: z4.number().min(0).max(24),
  dim: z4.number().min(0).max(0.8),
  // The background shows the artist: the artist photos (ids) the image model kept their identity
  // from. Such a Look stays private and serves only that artist's songs (looks.featured_artist_id).
  artist: z4.object({ photos: z4.array(z4.string().min(1).max(80)).min(1).max(2) }).strict().optional()
};
var BackgroundSchema = z4.discriminatedUnion("kind", [
  z4.object({
    kind: z4.literal("image"),
    ...backgroundMedia,
    motion: z4.enum(BACKGROUND_MOTIONS),
    direction: z4.enum(MOTION_DIRECTIONS),
    // Scene sequences (generated): the prompts of the shots after the first, which cut on the song's
    // sections (see sceneAt).
    scenes: z4.array(z4.string().min(10).max(1e3)).min(1).max(3).optional()
  }).strict(),
  // A seamless loop (its still is the first and last frame) that repeats under the whole song. It
  // only pulses with the beat; the blur is baked into the stored loop. once: the song's own music
  // video, played once from its first frame in step with the song (no loop, no pulse, no blur).
  z4.object({
    kind: z4.literal("video"),
    ...backgroundMedia,
    motion_prompt: z4.string().min(10).max(1e3).optional(),
    // generated: how the scene moves
    once: z4.boolean().optional()
  }).strict(),
  z4.object({
    kind: z4.literal("gradient"),
    colors: z4.array(hex).min(2).max(5),
    style: z4.enum(["mesh", "aurora", "radial", "linear"]),
    grain: z4.number().min(0).max(0.3),
    motion: z4.enum(["still", "drift", "flow"])
  }).strict(),
  z4.object({
    kind: z4.literal("pattern"),
    pattern: z4.enum(PATTERNS),
    base: hex,
    ink: hex,
    scale: z4.number().min(0.5).max(3),
    motion: z4.enum(["still", "drift", "spin"])
  }).strict(),
  // No picture: the visualizer fills the frame behind the lyrics and cards, over this dark ground.
  z4.object({
    kind: z4.literal("visualizer"),
    ground: hex
  }).strict(),
  // Clips cut on the beat (clips.ts): short clips from library moods and the person's folders; each video has its own Edit
  // (which clip plays when), so a Look with clips makes a new cut for every song. The Look keeps the recipe: where the clips
  // come from, how often they cut, how they meet, their grade (and its strength, 1 when left out), the effects over the picture and how
  // a clip of the other shape fills the frame.
  z4.object({
    kind: z4.literal("clips"),
    sources: ClipSourcesSchema,
    density: z4.enum(CUT_DENSITIES),
    transitions: TransitionsSchema,
    grade: z4.enum(GRADE_IDS),
    grade_amount: z4.number().min(0).max(1).optional(),
    effects: EffectsSchema.optional(),
    shape: z4.enum(CLIP_SHAPES),
    fill: z4.enum(CLIP_FILLS),
    speed: z4.union(CLIP_SPEEDS.map((v) => z4.literal(v))),
    dim: z4.number().min(0).max(0.8)
  }).strict()
]);
var LookSpecSchema = z4.object({
  version: z4.literal(LOOK_VERSION),
  category: z4.enum(CATEGORY_IDS),
  name: z4.string().min(2).max(60),
  description: z4.string().min(4).max(240),
  tags: z4.array(z4.string().min(1).max(32)).max(8),
  palette: z4.object({ text: hex, muted: hex, accent: hex, accent2: hex, shade: hex }).strict(),
  type: z4.object({ title: TypeRoleSchema, artist: TypeRoleSchema, headline: TypeRoleSchema, lyrics: TypeRoleSchema }).strict(),
  layout: z4.object({ "9:16": LayoutRecipeSchema, "16:9": LayoutRecipeSchema, "1:1": LayoutRecipeSchema }).strict(),
  cover: z4.object({
    frame: z4.enum(["none", "white", "accent", "rounded", "circle", "vinyl"]),
    tilt: z4.number().min(-8).max(8),
    shadow: z4.number().min(0).max(1),
    glow: z4.number().min(0).max(1)
  }).strict(),
  headline: z4.object({ style: z4.enum(["pill", "plain", "underline", "outline", "ribbon"]), default: z4.enum(HEADLINES) }).strict(),
  badges: z4.object({ style: z4.enum(["light", "dark", "glass", "outline"]) }).strict(),
  // The lyric style the motion below came from (see lyric-styles.ts) and its expanded settings.
  style: z4.enum(LYRIC_STYLE_IDS),
  lyrics: LyricsSchema,
  fx: FxSchema,
  spectrum: SpectrumSchema,
  finish: FinishSchema,
  player: z4.enum(PLAYER_STYLES),
  hero: z4.enum(HERO_KINDS),
  background: BackgroundSchema,
  overlay: z4.object({ kind: z4.enum(OVERLAYS), density: z4.number().min(0).max(1) }).strict(),
  visualizer: z4.object({
    blend: z4.enum(["screen", "lighten", "normal"]),
    // 0 = none: the picture alone (over a picture each visual is also capped at its own measured maximum).
    intensity: z4.number().min(0).max(1),
    // Set by the person over a picture: how strongly every shot shows, in place of intensity, each shot's opacity and the caps.
    strength: z4.number().min(0).max(1).optional(),
    shots: z4.object(Object.fromEntries(SECTION_TYPES.map((t) => [t, ShotSchema]))).strict()
  }).strict(),
  motion: z4.object({
    energy: z4.number().min(0).max(1),
    // strength of beat kicks and camera moves
    intro: z4.enum(["fade", "rise", "zoom"])
  }).strict()
}).strict();
var DISPLAY_SCALES = {
  cover: { min: 0.75, max: 1.25, default: 1 },
  // cover art
  text: { min: 0.85, max: 1.3, default: 1 },
  // song title and artist name together
  artist: { min: 0.85, max: 1.5, default: 1 },
  // artist name on top of that, never past 90% of the title
  spacing: { min: 0.75, max: 1.5, default: 1 }
  // every gap between elements, together
};
var scale = (name, range) => z4.number().min(range.min, { message: `${name} must be between ${range.min} and ${range.max}` }).max(range.max, { message: `${name} must be between ${range.min} and ${range.max}` });
var DisplaySchema = z4.object({
  title: z4.boolean().default(true),
  artist: z4.boolean().default(true),
  cover: z4.boolean().default(true),
  lyrics: z4.boolean().default(true),
  badges: z4.boolean().default(true),
  clips: z4.boolean().optional(),
  // false: the clips are left out (the video's ground and visual show); omitted: on
  song: z4.boolean().optional(),
  // false: the song is left out of the sound (a silent video); omitted: on
  censor: z4.boolean().optional(),
  // swear words show their vowels as * (the song is untouched); omitted: off
  headline: z4.enum(HEADLINES).optional(),
  // omitted: the Look's default
  title_card: z4.enum(TITLE_CARDS).optional(),
  // omitted: "ends" over clips, else "breaks" (TITLE_CARDS)
  cover_scale: scale("cover_scale", DISPLAY_SCALES.cover).optional(),
  // omitted: 1
  text_scale: scale("text_scale", DISPLAY_SCALES.text).optional(),
  // omitted: 1
  artist_scale: scale("artist_scale", DISPLAY_SCALES.artist).optional(),
  // omitted: 1
  spacing_scale: scale("spacing_scale", DISPLAY_SCALES.spacing).optional()
  // omitted: 1
}).strict();
var DEFAULT_DISPLAY = { title: true, artist: true, cover: true, lyrics: true, badges: true };

// ../../../../../../../../Users/prismosoft/Sites/kinetune/.claude/worktrees/release-admin/saas/packages/composition/src/colours.ts
var COLOUR_SETS = {
  midnight: { label: "Midnight", palette: { text: "#F4F6FF", muted: "#AEB8DD", accent: "#5B8CFF", accent2: "#9B7BFF", shade: "#070B1A" } },
  ember: { label: "Ember", palette: { text: "#FFF4EC", muted: "#E3BBA4", accent: "#FF6A2B", accent2: "#FFB23F", shade: "#160805" } },
  neon: { label: "Neon", palette: { text: "#FFFFFF", muted: "#C7F9F1", accent: "#00F0C8", accent2: "#FF2E93", shade: "#05050A" } },
  rose: { label: "Rose", palette: { text: "#FFF1F5", muted: "#E6B8C6", accent: "#FF5C8A", accent2: "#FFB3C7", shade: "#1A0710" } },
  forest: { label: "Forest", palette: { text: "#F1FFF4", muted: "#B8D9BF", accent: "#3DDC84", accent2: "#C6F25B", shade: "#04120A" } },
  gold: { label: "Gold", palette: { text: "#FFF9EA", muted: "#DCCB9F", accent: "#F5C542", accent2: "#FF8A3D", shade: "#120D02" } },
  ocean: { label: "Ocean", palette: { text: "#EFFBFF", muted: "#A9D3E3", accent: "#22B8F0", accent2: "#4AF2D1", shade: "#021018" } },
  violet: { label: "Violet", palette: { text: "#F7F0FF", muted: "#C9B6E8", accent: "#A35BFF", accent2: "#FF6BD6", shade: "#0D0618" } },
  canary: { label: "Canary", palette: { text: "#FFFFFF", muted: "#D6D6CF", accent: "#FFE500", accent2: "#FF4FA3", shade: "#0E0E13" } },
  mono: { label: "Black and white", palette: { text: "#FFFFFF", muted: "#A8A8A8", accent: "#FFFFFF", accent2: "#8A8A8A", shade: "#000000" } }
};
var COLOUR_SET_IDS = Object.keys(COLOUR_SETS);
var COLOUR_CHOICES = ["style", "cover", ...COLOUR_SET_IDS];

// ../../../../../../../../Users/prismosoft/Sites/kinetune/.claude/worktrees/release-admin/saas/packages/composition/src/outro.ts
import { z as z5 } from "zod";

// ../../../../../../../../Users/prismosoft/Sites/kinetune/.claude/worktrees/release-admin/saas/packages/composition/src/defaults.ts
var EXAMPLE_LOOK = {
  version: LOOK_VERSION,
  category: "release",
  name: "Midnight Studio",
  description: "Deep blue studio haze with a crisp white sleeve and bold condensed type.",
  tags: ["bold", "night", "clean"],
  palette: { text: "#FFFFFF", muted: "#C9D2F2", accent: "#5B8CFF", accent2: "#B06BFF", shade: "#070B1A" },
  type: {
    title: { font: "bebas-neue", weight: 400, uppercase: true, tracking: 0.02 },
    artist: { font: "inter", weight: 500, uppercase: false, tracking: 0.01 },
    headline: { font: "inter", weight: 800, uppercase: true, tracking: 0.16 },
    lyrics: { font: "inter", weight: 800, uppercase: false, tracking: 0 }
  },
  layout: {
    "9:16": { arrangement: "stack", align: "center", cover_size: 0.64, gap: 1, vertical: "center", text_order: "title-first" },
    "16:9": { arrangement: "split", align: "start", cover_size: 0.62, gap: 1, vertical: "center", text_order: "title-first" },
    "1:1": { arrangement: "stack", align: "center", cover_size: 0.46, gap: 0.8, vertical: "center", text_order: "title-first" }
  },
  cover: { frame: "white", tilt: 0, shadow: 0.7, glow: 0.3 },
  headline: { style: "pill", default: "new-release" },
  badges: { style: "glass" },
  ...styleParts("showcase"),
  background: { kind: "image", source: "generated", prompt: "A dark blue photo studio with soft haze and a single cool key light on a seamless backdrop.", blur: 2, dim: 0.3, motion: "ken-burns", direction: "right" },
  overlay: { kind: "sparkles", density: 0.35 },
  visualizer: {
    blend: "screen",
    intensity: 0.8,
    shots: {
      intro: { engine: "polar-curves", preset_id: "config-1784810137382-604", overrides: {}, camera: "drift", opacity: 0.6 },
      verse: { engine: "waveform-v2", preset_id: "config-1768065577705-516", overrides: {}, camera: "drift", opacity: 0.7 },
      chorus: { engine: "audioReactiveSphere", preset_id: "config-1741402612225-728", overrides: {}, camera: "push", opacity: 0.85 },
      drop: { engine: "particleDance", preset_id: "config-1770146293356-684", overrides: {}, camera: "orbit", opacity: 0.9 },
      bridge: { engine: "polar-curves", preset_id: "config-1784810137382-604", overrides: {}, camera: "roll", opacity: 0.7 },
      outro: { engine: "waveform-v2", preset_id: "config-1768065577705-516", overrides: {}, camera: "pull", opacity: 0.6 }
    }
  },
  motion: { energy: 0.6, intro: "rise" }
};

// ../../../../../../../../Users/prismosoft/Sites/kinetune/.claude/worktrees/release-admin/saas/packages/composition/src/outro.ts
var hex2 = z5.string().regex(/^#[0-9a-fA-F]{6}$/);
var font = z5.enum(FONT_IDS);
var OUTRO_BACKDROPS = ["scrim", "darken", "blur"];
var OUTRO_TRANSITIONS = ["none", "flash", "glitch", "burn"];
var OutroDesignSchema = z5.object({
  palette: z5.object({ text: hex2, muted: hex2, accent: hex2, shade: hex2 }).strict(),
  title_font: font,
  artist_font: font,
  title_uppercase: z5.boolean(),
  headline: z5.enum(HEADLINES),
  headline_style: z5.enum(["pill", "plain", "underline", "outline", "ribbon"]),
  cover_frame: z5.enum(["none", "white", "accent", "rounded", "circle", "vinyl"]),
  badges: z5.enum(["light", "dark", "glass", "outline"]),
  align: z5.enum(["center", "start"]),
  vertical: z5.enum(["center", "upper", "lower"]),
  entrance: z5.enum(["fade", "rise", "zoom"]),
  /** What sits between the footage and the card: a soft gradient, an even darkening, or the footage blurred. */
  backdrop: z5.enum(OUTRO_BACKDROPS),
  /** How the footage meets the card as it comes in: nothing more than its entrance, or a flash, a glitch or a film burn. */
  transition: z5.enum(OUTRO_TRANSITIONS)
}).strict();
var OutroDisplaySchema = DisplaySchema.omit({ lyrics: true, headline: true, title_card: true });

// ../../../../../../../../Users/prismosoft/Sites/kinetune/.claude/worktrees/release-admin/saas/packages/composition/src/visualizers/choice-schema.ts
import { z as z6 } from "zod";
var VISUAL_STRENGTH = { min: 0.1, max: 1, step: 0.05 };
var VisualKeySchema = z6.string().regex(/^[A-Za-z0-9-]+\/[a-z0-9-]+$/, 'A visual key from GET /v1/options (visualizers), like "liquid/amber-aurora"');
var VisualChoiceSchema = z6.object({
  /** The visual for the whole song, or "none" (no visual at all). */
  preset: z6.union([z6.literal("none"), VisualKeySchema]),
  /** Another visual for some sections (intro, verse, chorus, bridge, drop, outro). */
  sections: z6.partialRecord(z6.enum(SECTION_TYPES), VisualKeySchema).optional(),
  /** How strongly it shows over a picture (clips), 0.1–1; left out, the visual's own level (visualStrength). The Visualizer picture
   *  always plays it at full strength. */
  strength: z6.number().min(VISUAL_STRENGTH.min).max(VISUAL_STRENGTH.max).optional()
}).strict();

// ../../../../../../../../Users/prismosoft/Sites/kinetune/.claude/worktrees/release-admin/saas/packages/composition/src/background-motion.ts
var DIRECTIONS = {
  center: [0, 0],
  up: [0, -1],
  down: [0, 1],
  left: [-1, 0],
  right: [1, 0],
  "up-left": [-Math.SQRT1_2, -Math.SQRT1_2],
  "up-right": [Math.SQRT1_2, -Math.SQRT1_2],
  "down-left": [-Math.SQRT1_2, Math.SQRT1_2],
  "down-right": [Math.SQRT1_2, Math.SQRT1_2]
};

// ../../../../../../../../Users/prismosoft/Sites/kinetune/.claude/worktrees/release-admin/saas/packages/composition/src/stock.ts
var STOCK_PROVIDERS = {
  pexels: { name: "Pexels", url: "https://www.pexels.com", kinds: ["photo", "video"] },
  // Pixabay's API serves photos at most 1280 px: too small for a background, so only its videos are offered.
  pixabay: { name: "Pixabay", url: "https://pixabay.com", kinds: ["video"] }
};
var STOCK_PROVIDER_IDS = Object.keys(STOCK_PROVIDERS);
var STOCK_ITEM_ID_PATTERN = new RegExp(`^(?:(${STOCK_PROVIDER_IDS.join("|")}):)?\\d{1,20}$`);

// ../../../../../../../../Users/prismosoft/Sites/kinetune/.claude/worktrees/release-admin/saas/packages/composition/src/clips-editor.ts
var VISUAL_ENERGIES = [{ value: "all", label: "All" }, { value: "calm", label: "Calm" }, { value: "medium", label: "Medium" }, { value: "bold", label: "Bold" }];
var CLIP_SORTS = [{ value: "best", label: "Best first" }, { value: "newest", label: "Newest" }, { value: "length", label: "Length" }];
var CLIP_BROWSE_SHAPES = [{ value: "both", label: "Both" }, { value: "tall", label: "Tall" }, { value: "wide", label: "Wide" }];

// ../../../../../../../../Users/prismosoft/Sites/kinetune/.claude/worktrees/release-admin/saas/packages/composition/src/canvas-frame.ts
var CANVAS_SPEEDS = [0.25, ...CLIP_SPEEDS];
var CANVAS_CROSSFADE = { min: 0.25, max: 2, default: 0.75, step: 0.05 };
var CANVAS_CAMERAS = ["still", "push", "pull"];
var CANVAS_FILLS = [...CLIP_FILLS, "colour"];
var CANVAS_ROTATIONS = [0, 90, 180, 270];
var CANVAS_ZOOM = { min: 1, max: 3 };
var HEX_COLOUR = /^#[0-9a-fA-F]{6}$/;
var DEFAULT_CANVAS_FRAME = { crossfade: CANVAS_CROSSFADE.default, camera: "still", fade: false, x: 0, y: 0, zoom: 1, rotate: 0, colour: null, steady: false };

// ../../../../../../../../Users/prismosoft/Sites/kinetune/.claude/worktrees/release-admin/saas/packages/composition/src/canvas-settings.ts
import { z as z7 } from "zod";
var CANVAS_SECONDS = { min: 3, max: 8, default: 8 };
var CANVAS_VISUAL_KEY = /^[A-Za-z0-9-]+\/[a-z0-9-]+$/;
var CanvasLookSchema = z7.object({
  loop: z7.enum(["drift", "rebound", "cuts"]).default("drift"),
  seconds: z7.number().min(CANVAS_SECONDS.min).max(CANVAS_SECONDS.max).default(CANVAS_SECONDS.default),
  cut: z7.enum(["hard", "smooth"]).default("hard"),
  crossfade: z7.number().min(CANVAS_CROSSFADE.min).max(CANVAS_CROSSFADE.max).default(CANVAS_CROSSFADE.default),
  camera: z7.enum(CANVAS_CAMERAS).default("still"),
  fade: z7.boolean().default(false),
  fill: z7.enum(CANVAS_FILLS).default("blur"),
  fill_colour: z7.string().regex(HEX_COLOUR, "A colour like #1a1a1a").nullable().default(null),
  speed: z7.number().refine((v) => CANVAS_SPEEDS.includes(v), { message: `speed is one of ${CANVAS_SPEEDS.join(", ")}` }).default(1),
  grade: z7.enum(GRADE_IDS).default("clean"),
  grade_amount: z7.number().min(GRADE_AMOUNT.min).max(GRADE_AMOUNT.max).default(GRADE_AMOUNT.default),
  effects: EffectsSchema.default([]),
  light: z7.string().regex(CANVAS_VISUAL_KEY, "A visual key from GET /v1/options (canvas.visuals)").nullable().default(null),
  atmosphere: z7.enum(OVERLAYS).default("none")
}).strict().refine((v) => v.fill !== "colour" || v.fill_colour, { message: "A colour fill needs fill_colour", path: ["fill_colour"] });

// ../../../../../../../../Users/prismosoft/Sites/kinetune/.claude/worktrees/release-admin/saas/packages/video-types/src/index.ts
import { z as z10 } from "zod";

// ../../../../../../../../Users/prismosoft/Sites/kinetune/.claude/worktrees/release-admin/saas/packages/video-types/src/kit.ts
var KIT_KINDS = ["outfit", "place", "prop"];
var KIT_ANGLES = ["wide", "three-quarter", "side", "reverse", "corner", "low", "high", "overhead", "detail", "framed"];
var KIT_ANGLE_LINES = {
  wide: "The whole set, pulled far back",
  "three-quarter": "Round to one side, in depth",
  side: "Across it, in profile",
  reverse: "Turned round, facing the other way",
  corner: "From a far corner, on the diagonal",
  low: "Near the floor, looking up",
  high: "From up high, looking down",
  overhead: "Straight down from above",
  detail: "Close on one object or texture",
  framed: "Through a doorway or something near"
};
var KIT_HANDLE = /^[a-z0-9][a-z0-9-]{0,39}$/;
var SHOT_SIZES = ["close", "medium", "wide"];
var SHOT_ANGLES = ["front", "three-quarter", "side", "low", "high", "over-shoulder", "back"];
var SHOT_MOVES = ["push-in", "pull-out", "arc", "tilt", "dolly", "handheld", "locked-off"];
var CHARACTER_DESCRIPTION_MIN = 10;
var CHARACTER_DESCRIPTION_MAX = 600;

// ../../../../../../../../Users/prismosoft/Sites/kinetune/.claude/worktrees/release-admin/saas/packages/video-types/src/model-guide.ts
var AA_T2V = { board: "Artificial Analysis \xB7 Text to video with audio", source: "Artificial Analysis Video Arena", url: "https://artificialanalysis.ai/video/leaderboard/text-to-video" };
var AA_I2V = { board: "Artificial Analysis \xB7 Image to video with audio", source: "Artificial Analysis Video Arena", url: "https://artificialanalysis.ai/video/leaderboard/image-to-video" };
var DA_MULTI = { board: "DesignArena \xB7 Multi-image to video", source: "DesignArena", url: "https://designarena.ai/leaderboard?tab=video&section=video&board=multi-to-video" };
var READ = "2026-11-05";
var MOTION = ["dance", "action", "live", "band", "cinematic", "oner", "places"];
var CLOSE = ["performance", "intercut", "story", "surreal", "studio", "instrument", "lyric-led", "vlog", "fashion", "cast-story", "mood"];
var MUSIC_VIDEO_MODEL_GUIDES = {
  "seedance-2-0": {
    bestFor: "Dance, action, live and band videos: anything that moves.",
    strengths: ["Bodies move naturally in dance, fights and chases", "Holds a whole band or a crowd in frame", "Sharpest of the five: up to 4K"],
    weaknesses: ["Costs more than MiniMax H3 Max", "A real person needs a face check first"],
    suits: MOTION,
    benchmarks: [
      { ...AA_T2V, entry: "Dreamina Seedance 2.0", score: 1136, date: READ },
      { ...AA_I2V, entry: "Dreamina Seedance 2.0", score: 1135, date: READ },
      { ...DA_MULTI, entry: "Seedance 2.0", score: 1312, date: READ }
    ]
  },
  "seedance-2-5": {
    bestFor: "Cinematic and moving videos with the newest Seedance.",
    strengths: ["Top image-to-video score on Artificial Analysis", "Moves as well as Seedance 2.0", "Strong with many reference pictures"],
    weaknesses: ["Costs more than MiniMax H3 Max", "Up to 1080p, no 4K", "A real person needs a face check first"],
    suits: MOTION,
    benchmarks: [
      { ...AA_T2V, entry: "Dreamina Seedance 2.5", score: 1155, date: READ },
      { ...AA_I2V, entry: "Dreamina Seedance 2.5", score: 1159, date: READ },
      { ...DA_MULTI, entry: "Seedance 2.5", score: 1352, date: READ }
    ]
  },
  "one-take": {
    bestFor: "Close-up singing and performance videos, for less.",
    strengths: ["Sharp faces and mouths in close-up singing", "Costs less than Seedance 2.0 and 2.5"],
    weaknesses: ["Stiffer than Seedance in dance and action", "Color can drift warm"],
    suits: CLOSE,
    benchmarks: [
      { ...AA_T2V, entry: "MiniMax H3 Max", score: 1148, date: READ },
      { ...AA_I2V, entry: "MiniMax H3 Max", score: 1116, date: READ },
      { ...DA_MULTI, entry: "MiniMax H3 Max", score: 1296, date: READ }
    ]
  },
  "seedance-2-0-fast": {
    bestFor: "Seedance movement for quick social cuts, for less.",
    strengths: ["Seedance 2.0\u2019s movement, quicker and cheaper", "Close to 2.0 with reference pictures"],
    weaknesses: ["Up to 720p", "A real person needs a face check first"],
    suits: MOTION,
    benchmarks: [{ ...DA_MULTI, entry: "Seedance 2.0 Fast", score: 1307, date: READ }]
  },
  "seedance-2-0-mini": {
    bestFor: "Trying an idea in Seedance at the lowest Seedance price.",
    strengths: ["The lowest Seedance price", "Good for drafts and short social clips"],
    weaknesses: ["Up to 720p", "Less detail than Seedance 2.0", "A real person needs a face check first"],
    suits: MOTION,
    benchmarks: [{ ...DA_MULTI, entry: "Seedance 2.0 Mini", score: 1292, date: READ }]
  }
};

// ../../../../../../../../Users/prismosoft/Sites/kinetune/.claude/worktrees/release-admin/saas/packages/video-types/src/visual-styles.ts
var MUSIC_VIDEO_STYLE_IDS = [
  "natural",
  "film",
  "golden-hour",
  "neon-night",
  "noir",
  "vintage",
  "dreamy",
  "super-8",
  "vhs",
  "documentary",
  "glossy-pop",
  "indie",
  "cyberpunk",
  "y2k",
  "lofi",
  "painterly",
  "anime",
  "clay"
];

// ../../../../../../../../Users/prismosoft/Sites/kinetune/.claude/worktrees/release-admin/saas/packages/video-types/src/cover-art.ts
import { z as z8 } from "zod";
var COVER_STYLE_IDS = ["auto", "portrait", "snapshot", "film-still", "object", "place", "painted", "illustrated", "cartoon", "anime", "collage", "3d", "graphic", "type"];
var COVER_VIBE_IDS = ["dark", "sad", "romantic", "aggressive", "luxury", "aesthetic", "urban", "hood", "space", "surreal", "vintage"];
var COVER_VIBES_MAX = 2;
var COVER_WORDS = ["none", "title", "artist_title"];
var COVER_ARTIST_MODES = ["auto", "always", "never"];
var COVER_COUNT = { min: 1, max: 4, default: 1 };
var COVER_IDEA_MAX = 500;
var COVER_NOTE_MAX = 500;
var COVER_FONTS = {
  anton: "Anton",
  "bebas-neue": "Bebas Neue",
  "archivo-black": "Archivo Black",
  "big-shoulders-display": "Big Shoulders",
  oswald: "Oswald",
  "barlow-condensed": "Barlow Condensed",
  inter: "Inter",
  montserrat: "Montserrat",
  syne: "Syne",
  unbounded: "Unbounded",
  "dm-serif-display": "DM Serif Display",
  "playfair-display": "Playfair Display",
  "instrument-serif": "Instrument Serif",
  "bodoni-moda": "Bodoni Moda",
  fraunces: "Fraunces",
  "abril-fatface": "Abril Fatface",
  "cormorant-garamond": "Cormorant Garamond",
  "permanent-marker": "Permanent Marker",
  caveat: "Caveat",
  "space-mono": "Space Mono",
  righteous: "Righteous",
  shrikhand: "Shrikhand",
  "rubik-mono-one": "Rubik Mono One",
  monoton: "Monoton"
};
var COVER_FONT_IDS = Object.keys(COVER_FONTS);
var CoverLookSchema = z8.object({
  colors: z8.array(z8.string().regex(/^#[0-9a-fA-F]{6}$/)).min(1).max(3),
  font: z8.string().min(1).max(40).refine((f) => f in COVER_FONTS, "font is one of the cover typefaces (GET /options: cover_art.fonts)")
}).strict();
var CoverRequestSchema = z8.object({
  song_id: z8.string().min(1),
  count: z8.number().int().min(COVER_COUNT.min).max(COVER_COUNT.max).default(COVER_COUNT.default),
  style: z8.enum(COVER_STYLE_IDS).default("auto"),
  vibes: z8.array(z8.enum(COVER_VIBE_IDS)).max(COVER_VIBES_MAX).default([]).refine((v) => new Set(v).size === v.length, "vibes repeat"),
  artist: z8.enum(COVER_ARTIST_MODES).default("auto"),
  idea: z8.string().trim().max(COVER_IDEA_MAX).optional(),
  words: z8.enum(COVER_WORDS).default("none"),
  /** Overrides the artist's look for this round (it becomes theirs when a cover from it is used). */
  look: CoverLookSchema.optional(),
  credits: z8.number().int().positive()
}).strict().refine((r) => r.style !== "type" || r.words !== "none", { message: "The Type style needs words: title, or artist and title", path: ["words"] });
var CoverRedrawSchema = z8.object({ cover_id: z8.string().min(1), note: z8.string().trim().min(1).max(COVER_NOTE_MAX), credits: z8.number().int().positive() }).strict();

// ../../../../../../../../Users/prismosoft/Sites/kinetune/.claude/worktrees/release-admin/saas/packages/video-types/src/song-models.ts
import { z as z9 } from "zod";
var SONG_MODEL_IDS = ["mureka-v9-5", "lyria-3-5", "eleven-music-v2-5", "minimax-music-3"];
var DEFAULT_SONG_MODEL = "mureka-v9-5";
var SONG_TAKES = { min: 1, max: 4 };
var SONG_STYLE_MAX = 600;
var SONG_IDEA_MAX = 400;
var SONG_TITLE_MAX = 120;
var SONG_VOICE_GENDERS = ["female", "male", "any"];
var SongCreationRequestSchema = z9.object({
  artist_id: z9.string().min(1).max(120),
  model: z9.enum(SONG_MODEL_IDS).default(DEFAULT_SONG_MODEL),
  lyrics: z9.object({ source: z9.enum(["mine", "written", "none"]), text: z9.string().trim().max(5e3).optional() }).strict().refine((l) => l.source === "none" || Boolean(l.text), { message: "Write the lyrics, or choose none for an instrumental" }),
  title: z9.string().trim().min(1).max(SONG_TITLE_MAX).optional(),
  style: z9.string().trim().min(1).max(SONG_STYLE_MAX),
  voice: z9.object({ use: z9.enum(["artist", "new"]).default("new"), gender: z9.enum(SONG_VOICE_GENDERS).default("any") }).strict().default({ use: "new", gender: "any" }),
  /** Seconds, one of the model's choices, or auto. */
  length: z9.union([z9.literal("auto"), z9.number().int().min(30).max(300)]).default("auto"),
  takes: z9.number().int().min(SONG_TAKES.min).max(SONG_TAKES.max).default(2)
}).strict();
var SongDraftFormSchema = z9.object({
  model: z9.enum(SONG_MODEL_IDS).optional(),
  lyrics_source: z9.enum(["mine", "written", "none"]).optional(),
  idea: z9.string().max(SONG_IDEA_MAX).optional(),
  lyrics: z9.string().max(5e3).optional(),
  title: z9.string().max(SONG_TITLE_MAX).optional(),
  style: z9.array(z9.string().trim().min(1).max(80)).max(12).optional(),
  voice: z9.object({ use: z9.enum(["artist", "new"]).optional(), gender: z9.enum(SONG_VOICE_GENDERS).optional() }).strict().optional(),
  length: z9.union([z9.literal("auto"), z9.number().int().min(30).max(300)]).optional(),
  takes: z9.number().int().min(SONG_TAKES.min).max(SONG_TAKES.max).optional(),
  write_id: z9.string().max(80).optional()
}).strict();
var SongWritePickSchema = z9.object({ style: z9.boolean().optional(), voice: z9.boolean().optional() }).strict();

// ../../../../../../../../Users/prismosoft/Sites/kinetune/.claude/worktrees/release-admin/saas/packages/video-types/src/index.ts
var MAX_VARIATIONS = 4;
var variations = z10.number().int().min(1).max(MAX_VARIATIONS).default(1);
var MIN_TRIM_SECONDS = 8;
var TrimSchema = z10.object({
  start_seconds: z10.number().min(0),
  end_seconds: z10.number().positive()
}).strict().refine((v) => v.end_seconds > v.start_seconds, { message: "end_seconds must be greater than start_seconds" }).refine((v) => v.end_seconds - v.start_seconds >= MIN_TRIM_SECONDS - 1e-6, { message: `The trimmed section must be at least ${MIN_TRIM_SECONDS} seconds` });
var StockIdSchema = z10.string().regex(STOCK_ITEM_ID_PATTERN, "A stock photo or video id (from search_stock)");
var KitItemIdSchema = z10.string().regex(/^kit_[0-9a-f-]{36}$/, "A kit piece id (kit_\u2026)");
var ClipsBackgroundRequestSchema = z10.object({
  kind: z10.literal("clips"),
  sources: ClipSourcesSchema,
  density: z10.enum(CUT_DENSITIES).default("even"),
  transitions: TransitionsSchema.default(() => TransitionsSchema.parse({})),
  grade: z10.enum(GRADE_IDS).default("clean"),
  grade_amount: z10.number().min(GRADE_AMOUNT.min).max(GRADE_AMOUNT.max).default(GRADE_AMOUNT.default),
  effects: EffectsSchema.default([]),
  shape: z10.enum(CLIP_SHAPES).default("both"),
  fill: z10.enum(CLIP_FILLS).default("blur"),
  speed: z10.number().refine((v) => CLIP_SPEEDS.includes(v), { message: `speed is one of ${CLIP_SPEEDS.join(", ")}` }).default(1)
}).strict();
var BackgroundChoiceSchema = z10.discriminatedUnion("kind", [ClipsBackgroundRequestSchema, z10.object({ kind: z10.literal("visualizer") }).strict()]);
var EditRequestSchema = z10.object({
  seed: z10.number().int().min(0).max(2 ** 31 - 1).optional(),
  clips: z10.array(EditClipSchema).min(1).max(6e3).optional()
}).strict();
var UPLOAD_CONTENT_TYPES = ["audio/mpeg", "audio/wav", "audio/mp4", "image/jpeg", "image/png", "image/webp", "video/mp4", "video/quicktime", "video/webm"];
var UPLOAD_MAX_BYTES = 300 * 1024 * 1024;
var UploadCreateSchema = z10.object({
  filename: z10.string().trim().min(1).max(200).regex(/^[^/\\\u0000-\u001f]+$/, "A file name, without folders"),
  content_type: z10.enum(UPLOAD_CONTENT_TYPES),
  size_bytes: z10.number().int().min(1).max(UPLOAD_MAX_BYTES)
}).strict();
var LookRequestSchema = z10.object({
  lyric_style: z10.enum(LYRIC_STYLE_IDS).optional(),
  colours: z10.enum(COLOUR_CHOICES).optional(),
  behind: z10.boolean().optional(),
  visual: VisualChoiceSchema.optional(),
  background: BackgroundChoiceSchema.optional()
}).strict();
var common = {
  song_id: z10.string().min(1).max(120),
  variations,
  quote_id: z10.string().uuid().optional(),
  callback_url: z10.string().max(2e3).optional(),
  metadata: z10.record(z10.string(), z10.unknown()).optional()
};
var LyricVideoRequestSchema = z10.object({
  type: z10.literal("lyric-video"),
  ...common,
  look: LookRequestSchema.default({}),
  aspect_ratios: z10.array(AspectRatioSchema).min(1).max(3).refine((v) => new Set(v).size === v.length, { message: "aspect_ratios must be unique" }).default(["9:16"]),
  display: DisplaySchema.default(DEFAULT_DISPLAY),
  trim: TrimSchema.optional(),
  /** A clips video's Edit: its seed, or its clips as previewed. */
  edit: EditRequestSchema.optional()
}).strict().superRefine((value, ctx) => {
  if (value.edit?.clips && value.variations > 1) ctx.addIssue({ code: "custom", path: ["edit", "clips"], message: "An edit with its clips listed makes one video" });
  if (value.variations > 1 && value.look.background?.kind !== "clips") ctx.addIssue({ code: "custom", path: ["variations"], message: "variations go with a clips background (each one draws other clips)" });
});
var CANVAS_MIN_SECONDS = CANVAS_SECONDS.min;
var CANVAS_MAX_SECONDS = CANVAS_SECONDS.max;
var CANVAS_LOOPS = ["drift", "rebound", "cuts"];
var CANVAS_CUT_STYLES = ["hard", "smooth"];
var CANVAS_STILL_MOTIONS = ["push", "drift", "still"];
var GENERATE_STYLES = ["calm", "cinematic", "dreamy", "intense"];
var CANVAS_GENERATE_VIDEO = ["standard", "high"];
var GENERATE_FROM = ["song", "cover"];
var CANVAS_MAX_STOCK_IDS = 3;
var CanvasVisualKeySchema = z10.string().regex(CANVAS_VISUAL_KEY, "A visual key from GET /v1/options (canvas.visuals)");
var SecondsSchema = z10.number().min(CANVAS_MIN_SECONDS).max(CANVAS_MAX_SECONDS).refine((v) => Math.abs(v * 10 - Math.round(v * 10)) < 1e-6, { message: "seconds in tenths" });
var CanvasPictureSchema = z10.discriminatedUnion("kind", [
  // Clips: the sources the loop draws from (omitted: the song's own moods, by rules), and any Pexels items to bring in first.
  // How they sit and move: Drift's crossfade (s), a camera move (Cuts and Rebound), a fade through black at the loop point (Cuts), where
  // the picture sits (x, y from -1 to 1) and its zoom, a quarter turn, the fill (colour: bars in fill_colour) and a steadied copy of each clip.
  z10.object({
    kind: z10.literal("clips"),
    sources: ClipSourcesSchema.optional(),
    stock_ids: z10.array(StockIdSchema).min(1).max(CANVAS_MAX_STOCK_IDS).optional(),
    grade: z10.enum(GRADE_IDS).default("clean"),
    grade_amount: z10.number().min(GRADE_AMOUNT.min).max(GRADE_AMOUNT.max).default(GRADE_AMOUNT.default),
    fill: z10.enum(CANVAS_FILLS).default("blur"),
    fill_colour: z10.string().regex(HEX_COLOUR, "A colour like #1a1a1a").optional(),
    speed: z10.number().refine((v) => CANVAS_SPEEDS.includes(v), { message: `speed is one of ${CANVAS_SPEEDS.join(", ")}` }).default(1),
    cut: z10.enum(CANVAS_CUT_STYLES).default("hard"),
    crossfade: z10.number().min(CANVAS_CROSSFADE.min).max(CANVAS_CROSSFADE.max).default(CANVAS_CROSSFADE.default),
    camera: z10.enum(CANVAS_CAMERAS).default("still"),
    fade: z10.boolean().default(false),
    framing: z10.object({ x: z10.number().min(-1).max(1).default(0), y: z10.number().min(-1).max(1).default(0), zoom: z10.number().min(CANVAS_ZOOM.min).max(CANVAS_ZOOM.max).default(1) }).strict().default({ x: 0, y: 0, zoom: 1 }),
    rotate: z10.union(CANVAS_ROTATIONS.map((v) => z10.literal(v))).default(0),
    steady: z10.boolean().default(false)
  }).strict().refine((v) => v.fill !== "colour" || v.fill_colour, { message: "A colour fill needs fill_colour", path: ["fill_colour"] }),
  // The song's cover, moving.
  z10.object({ kind: z10.literal("cover"), motion: z10.enum(CANVAS_STILL_MOTIONS).default("push") }).strict(),
  // A visualizer (GET /options canvas.visuals: calm and medium) over the cover's own colours, blurred. Omitted: one picked for the song.
  z10.object({ kind: z10.literal("visualizer"), preset: CanvasVisualKeySchema.optional() }).strict(),
  // One call, no editor: a picture generated for this Canvas (it also lands in the workspace's AI folder), from the song or the
  // cover's world, with the artist or a cast character, as a video made to loop or a still (video null). model: the video model it is
  // made with (GET /options video_models.canvas, one of its ids); omitted, the Canvas default. video: standard or high before models
  // were named (high: the dearest offered), kept for older callers; any non-null value means a video.
  z10.object({
    kind: z10.literal("generate"),
    prompt: z10.string().trim().min(3).max(500).optional(),
    from: z10.enum(GENERATE_FROM).default("song"),
    with: z10.union([z10.enum(["none", "artist"]), KitItemIdSchema]).default("none"),
    video: z10.enum(CANVAS_GENERATE_VIDEO).nullable().default("standard"),
    model: z10.string().trim().min(1).max(160).optional(),
    /** How it moves and feels, as Generate's Style. */
    style: z10.enum(GENERATE_STYLES).default("calm")
  }).strict().refine((v) => !(v.model && v.video === null), { message: "A model makes a video: leave video unset, or drop model for a still", path: ["model"] })
]);
var CanvasLightSchema = z10.object({ preset: CanvasVisualKeySchema }).strict();
var CanvasRequestShape = z10.object({
  type: z10.literal("canvas"),
  ...common,
  picture: CanvasPictureSchema.default({ kind: "clips", grade: "clean", grade_amount: GRADE_AMOUNT.default, fill: "blur", speed: 1, cut: "hard", crossfade: CANVAS_CROSSFADE.default, camera: "still", fade: false, framing: { x: 0, y: 0, zoom: 1 }, rotate: 0, steady: false }),
  loop: z10.enum(CANVAS_LOOPS).default("drift"),
  seconds: SecondsSchema.default(CANVAS_MAX_SECONDS),
  /** The clips, as the editor planned and previewed them (times from the loop's start); or the seed they are drawn with. */
  edit: EditRequestSchema.optional(),
  light: CanvasLightSchema.nullable().default(null),
  atmosphere: z10.enum(OVERLAYS).default("none"),
  /** Effects over the whole loop (GET /options effects), up to three, each with a strength; they repeat with the loop, no seam. */
  effects: EffectsSchema.default([])
}).strict();
var DraftCut = z10.number().int().min(1).max(6e3);
var VideoDraftEditShape = z10.object({
  type: z10.enum(["lyric-video", "canvas"]).default("lyric-video"),
  reset: z10.boolean().optional(),
  lyric_style: z10.enum(LYRIC_STYLE_IDS).nullable().optional(),
  /** A lyric video's colours: "style" (its lyric style's own), "cover" (the song's cover's) or a set (get_options colours). */
  colours: z10.enum(COLOUR_CHOICES).optional(),
  behind: z10.boolean().nullable().optional(),
  visual: z10.string().min(1).max(120).nullable().optional(),
  /** How strongly a lyric video's visual shows over clips (0.1–1); null: the visual's own level. */
  visual_strength: z10.number().min(VISUAL_STRENGTH.min).max(VISUAL_STRENGTH.max).nullable().optional(),
  picture: z10.enum(["clips", "visualizer", "cover"]).optional(),
  sources: z10.object({ moods: z10.array(z10.string().min(1).max(80)).max(40).optional(), folders: z10.array(z10.string().min(1).max(80)).max(40).optional() }).strict().optional(),
  density: z10.enum(CUT_DENSITIES).optional(),
  transitions: z10.object({ style: TransitionsSchema.shape.style.unwrap().optional(), amount: z10.number().min(0).max(1).optional(), feel: z10.number().min(0).max(1).optional() }).strict().optional(),
  grade: z10.enum(GRADE_IDS).optional(),
  grade_amount: z10.number().min(GRADE_AMOUNT.min).max(GRADE_AMOUNT.max).optional(),
  effects: EffectsSchema.optional(),
  shape: z10.enum(CLIP_SHAPES).optional(),
  fill: z10.enum(CANVAS_FILLS).optional(),
  speed: z10.number().refine((v) => CANVAS_SPEEDS.includes(v), { message: `speed is one of ${CANVAS_SPEEDS.join(", ")}` }).optional(),
  shuffle: z10.boolean().optional(),
  seed: z10.number().int().min(0).max(2 ** 31 - 1).optional(),
  replace: z10.array(z10.object({ cut: DraftCut, clip_id: z10.string().regex(/^clip_[0-9a-f-]{36}$/) }).strict()).max(200).optional(),
  joins: z10.array(z10.object({
    cut: DraftCut,
    transition: z10.enum(CLIP_ENTRANCES),
    seconds: z10.number().min(JOIN_SECONDS.min).max(JOIN_SECONDS.max).optional(),
    direction: z10.enum(TRANSITION_DIRECTIONS).optional(),
    intensity: z10.number().min(0).max(1).optional()
  }).strict()).max(200).optional(),
  starts: z10.array(z10.object({ cut: DraftCut, at: z10.number().min(0).max(600).nullable() }).strict()).max(200).optional(),
  format: z10.enum(["9:16", "16:9"]).optional(),
  trim: z10.object({ start_seconds: z10.number().min(0), end_seconds: z10.number().positive() }).strict().nullable().optional(),
  display: DisplaySchema.partial().optional(),
  loop: z10.enum(CANVAS_LOOPS).optional(),
  seconds: SecondsSchema.optional(),
  cut: z10.enum(CANVAS_CUT_STYLES).optional(),
  motion: z10.enum(CANVAS_STILL_MOTIONS).optional(),
  light: z10.string().min(1).max(120).nullable().optional(),
  atmosphere: z10.enum(OVERLAYS).optional(),
  frame: z10.object({
    crossfade: z10.number().min(CANVAS_CROSSFADE.min).max(CANVAS_CROSSFADE.max).optional(),
    camera: z10.enum(CANVAS_CAMERAS).optional(),
    fade: z10.boolean().optional(),
    x: z10.number().min(-1).max(1).optional(),
    y: z10.number().min(-1).max(1).optional(),
    zoom: z10.number().min(CANVAS_ZOOM.min).max(CANVAS_ZOOM.max).optional(),
    rotate: z10.union(CANVAS_ROTATIONS.map((r) => z10.literal(r))).optional(),
    colour: z10.string().regex(HEX_COLOUR).nullable().optional(),
    steady: z10.boolean().optional()
  }).strict().optional()
}).strict();
function checkVideoDraftEdit(v, ctx) {
  if (v.type === "lyric-video") {
    for (const key of ["loop", "seconds", "cut", "motion", "light", "atmosphere", "frame"]) if (v[key] !== void 0) ctx.addIssue({ code: "custom", path: [key], message: `${key} is for a Canvas (type canvas)` });
    if (v.picture === "cover") ctx.addIssue({ code: "custom", path: ["picture"], message: "A lyric video's picture is clips or visualizer" });
  } else {
    for (const key of ["lyric_style", "behind", "visual_strength", "density", "shape", "joins", "format", "trim", "display"]) if (v[key] !== void 0) ctx.addIssue({ code: "custom", path: [key], message: `${key} is for a lyric video` });
  }
}
var VideoDraftEditSchema = VideoDraftEditShape.superRefine(checkVideoDraftEdit);
var CANVAS_LEGACY_SUNSET = "2027-02-18";
var CanvasRequestSchema = CanvasRequestShape.superRefine((value, ctx) => {
  if (value.edit?.clips && value.variations > 1) ctx.addIssue({ code: "custom", path: ["edit", "clips"], message: "An edit with its clips listed makes one Canvas" });
  if (value.edit && value.picture.kind !== "clips") ctx.addIssue({ code: "custom", path: ["edit"], message: "edit goes with a clips picture" });
  if (value.loop !== "drift" && value.picture.kind !== "clips" && !(value.picture.kind === "generate" && value.picture.video && value.loop === "rebound"))
    ctx.addIssue({ code: "custom", path: ["loop"], message: "rebound and cuts go with a clips picture (rebound also with a generated video)" });
  if (value.variations > 1 && value.picture.kind !== "clips") ctx.addIssue({ code: "custom", path: ["variations"], message: "variations go with a clips picture (each one draws other clips)" });
});
var MUSIC_VIDEO_CATEGORY_IDS = [
  "performance",
  "intercut",
  "cinematic",
  "story",
  "surreal",
  "studio",
  "live",
  "instrument",
  "lyric-led",
  "vlog",
  "fashion",
  "oner",
  "cast-story",
  "mood",
  "places",
  "dance",
  "band",
  "action"
];
var MUSIC_VIDEO_ABILITIES = ["choreography", "ensemble", "action", "stylized"];
var MUSIC_VIDEO_CATEGORIES = {
  performance: { label: "Performance", description: "The performer sings to camera in one place that suits the song." },
  intercut: { label: "Performance & story", description: "The performer sings to camera, cut against them living the song\u2019s story." },
  cinematic: { label: "Cinematic", description: "A performance on the move: long travelling takes through one place, singing to the lens." },
  story: { label: "Story", description: "The performer lives the song\u2019s story, singing its lines inside it, never on a separate stage." },
  surreal: { label: "Surreal", description: "Impossible things happen in ordinary places while the performer keeps singing." },
  studio: { label: "Studio session", description: "A live take in a recording room: the performer at the mic, the band around them." },
  live: { label: "Live stage", description: "On stage under the lights, the crowd a glow behind them." },
  instrument: { label: "At the instrument", description: "The performer plays and sings the song at their instrument: piano, guitar, decks or drums.", needs: { plays: true } },
  "lyric-led": { label: "Lyric-led story", description: "The performer lives the song\u2019s story and sings its key lines to the lens from inside it.", needs: { sings: true } },
  vlog: { label: "Phone diary", description: "Their own footage of a day, a trip or a tour, the lines sung into the phone." },
  fashion: { label: "Fashion editorial", description: "Poses, fabric and light, cut like a fashion film." },
  oner: { label: "One take", description: "One unbroken take with the performer from start to end, held still or travelling.", needs: { keyframes: true } },
  "cast-story": { label: "Story with a cast", description: "Other people live the song\u2019s story; the performer doesn\u2019t appear.", needs: { onScreen: "cast" } },
  mood: { label: "Mood", description: "One material, its light and color moving with the music; no one on screen.", needs: { onScreen: "none" } },
  places: { label: "Places", description: "A journey through places that suit the song; no one on screen.", needs: { onScreen: "none" } },
  dance: { label: "Dance", description: "Choreography: the performer and dancers move with the song.", needs: { ability: "choreography" } },
  band: { label: "Band", description: "The whole band performs the song together.", needs: { ability: "ensemble" } },
  action: { label: "Action", description: "A chase toward one goal, cut fast to the song, the performer singing between.", needs: { ability: "action" } }
};
var MUSIC_VIDEO_STYLES = {
  natural: { label: "Natural", description: "True-to-life color and light." },
  film: { label: "Film", description: "35 mm film: grain, soft contrast and rich color." },
  "golden-hour": { label: "Golden hour", description: "Warm, low sunlight and long shadows." },
  "neon-night": { label: "Neon night", description: "Night with colored neon and wet reflections." },
  noir: { label: "Noir", description: "High-contrast black and white." },
  vintage: { label: "Vintage", description: "A faded retro grade with period detail." },
  dreamy: { label: "Dreamy", description: "Soft haze, glow and pastel light." },
  "super-8": { label: "Super 8", description: "Home-movie film: heavy grain, warm flicker, soft edges." },
  vhs: { label: "VHS", description: "A camcorder tape: bleeding color, scan lines, a date stamp feel." },
  documentary: { label: "Documentary", description: "Handheld and observed, natural light, nothing staged." },
  "glossy-pop": { label: "Glossy pop", description: "Saturated, polished and bright, a big-budget pop sheen." },
  indie: { label: "Indie", description: "Muted, desaturated color and quiet, real places." },
  cyberpunk: { label: "Cyberpunk", description: "Rain, holograms and a city of hard neon." },
  y2k: { label: "Y2K", description: "Chrome, pastels and early-2000s gloss." },
  lofi: { label: "Lo-fi bedroom", description: "Warm lamps, soft focus, a small room at night." },
  painterly: { label: "Painterly", description: "Moving like a painting: brushstrokes and color fields.", needs: { ability: "stylized" } },
  anime: { label: "Anime", description: "Hand-drawn anime: clean lines, cel shading.", needs: { ability: "stylized" } },
  clay: { label: "Clay", description: "Stop-motion clay: soft forms and handmade texture.", needs: { ability: "stylized" } }
};
var MUSIC_VIDEO_PERFORMANCES = ["sings", "plays", "over"];
var MUSIC_VIDEO_ON_SCREEN = ["artist", "cast", "none"];
var MUSIC_VIDEO_LIPSYNC = ["auto", "never"];
var MUSIC_VIDEO_QUALITY_IDS = ["480p", "720p", "768p", "1080p", "4k"];
var MUSIC_VIDEO_QUALITIES = {
  "480p": { label: "480p", description: "Drafts and small screens; the lowest price." },
  "720p": { label: "720p", description: "HD, sharp on phones and in social feeds." },
  "768p": { label: "768p", description: "Sharp on phones and in social feeds." },
  "1080p": { label: "1080p", description: "Full HD for YouTube and a release." },
  "4k": { label: "4K", description: "Ultra HD for big screens; the highest price." }
};
var PERSON_SLOTS = 2;
var shotRoom = (model, people = 1) => Math.max(0, model.shot.references - Math.min(people, model.shot.people) * PERSON_SLOTS);
function kindsFor(model) {
  return MUSIC_VIDEO_CATEGORY_IDS.filter((id3) => {
    const needs = MUSIC_VIDEO_CATEGORIES[id3].needs;
    if (!needs) return true;
    return (!needs.sings || model.performances.includes("sings")) && (!needs.plays || model.performances.includes("plays")) && (!needs.onScreen || model.onScreen.includes(needs.onScreen)) && (!needs.ability || model.abilities.includes(needs.ability)) && (!needs.keyframes || model.keyframes.start && model.keyframes.end);
  });
}
var looksFor = (model) => MUSIC_VIDEO_STYLE_IDS.filter((id3) => {
  const needs = MUSIC_VIDEO_STYLES[id3].needs;
  return !needs || model.abilities.includes(needs.ability);
});
var withCatalog = (model) => ({ ...model, categories: kindsFor(model), styles: looksFor(model) });
var MUSIC_VIDEO_MODEL_IDS = ["one-take", "seedance-2-0", "seedance-2-0-fast", "seedance-2-0-mini", "seedance-2-5"];
var MUSIC_VIDEO_LENGTH_BOUNDS = { min: 8, max: 1800 };
var DEFAULT_MUSIC_VIDEO_MODEL = "one-take";
function seedance(label, id3, qualities) {
  return {
    label,
    description: MUSIC_VIDEO_MODEL_GUIDES[id3].bestFor,
    qualities,
    defaultQuality: "720p",
    formats: ["9:16", "16:9", "1:1"],
    shot: { references: 9, people: 3 },
    // Clips of up to 15 seconds, each several shots it edits itself (its video keeps its own sound, its lips on it). Its first and last
    // frames go as reference pictures named in the prompt (BytePlus's keyframe anchors), so it makes continuous takes too.
    ...withCatalog({ clip: { fps: 24, frames: 360, context: 0 }, keyframes: { start: true, end: true }, performances: MUSIC_VIDEO_PERFORMANCES, onScreen: ["artist", "cast", "none"], abilities: MUSIC_VIDEO_ABILITIES })
  };
}
var MUSIC_VIDEO_MODELS = {
  "one-take": {
    label: "MiniMax H3 Max",
    description: MUSIC_VIDEO_MODEL_GUIDES["one-take"].bestFor,
    formats: ["9:16", "16:9", "1:1"],
    shot: { references: 9, people: 3 },
    // On screen: the artist, a cast (each kept from their own character, as the artist is) or no one (a shot from words alone, or its
    // places and props). Dances, a band, action and the stylized looks too; its kinds and looks follow from that.
    qualities: ["480p", "768p", "1080p"],
    defaultQuality: "768p",
    ...withCatalog({ clip: { fps: 24, frames: 360, context: 0 }, keyframes: { start: true, end: true }, performances: MUSIC_VIDEO_PERFORMANCES, onScreen: ["artist", "cast", "none"], abilities: MUSIC_VIDEO_ABILITIES })
  },
  // ByteDance's Seedance: shots up to 15 seconds (2.5 makes 30; kept at 15 until a test shows its lip-sync holds longer), nine
  // pictures a shot (2.5 takes 30; the kit stays the same); its first and last frames go as reference pictures named in the prompt,
  // so it opens on drawn frames and makes continuous takes like MiniMax. People in its pictures must be registered with the model first
  // (docs/SEEDANCE.md).
  "seedance-2-0": { ...seedance("Seedance 2.0", "seedance-2-0", ["480p", "720p", "1080p", "4k"]) },
  "seedance-2-0-fast": { ...seedance("Seedance 2.0 Fast", "seedance-2-0-fast", ["480p", "720p"]) },
  "seedance-2-0-mini": { ...seedance("Seedance 2.0 Mini", "seedance-2-0-mini", ["480p", "720p"]) },
  "seedance-2-5": { ...seedance("Seedance 2.5", "seedance-2-5", ["480p", "720p", "1080p"]) }
};
var MusicVideoPlanIdSchema = z10.string().regex(/^plan_[0-9a-f-]{36}$/, "A music video plan id (plan_\u2026)");
var CastingIdSchema = z10.string().regex(/^casting_[0-9a-f-]{36}$/, "A casting id (casting_\u2026)");
var MusicVideoLookIdSchema = z10.string().regex(/^mvlook_[0-9a-f-]{36}$/, "A music video Look id (mvlook_\u2026)");
var MusicVideoCastSchema = z10.object({ outfit_kit: z10.string().regex(/^[a-z0-9-]{1,40}$/, "A kit outfit\u2019s handle").optional() }).strict();
var MUSIC_VIDEO_SCENE_MODES = ["invent", "stock"];
var MusicVideoScenesSchema = z10.object({ mode: z10.enum(MUSIC_VIDEO_SCENE_MODES) }).strict();
var MUSIC_VIDEO_TAKES = ["cuts", "continuous"];
var KitHandleSchema = z10.string().regex(KIT_HANDLE, "Lowercase letters, digits and hyphens, at most 40");
var CropRectSchema = z10.object({ x: z10.number().min(0).max(1), y: z10.number().min(0).max(1), w: z10.number().min(0.02).max(1), h: z10.number().min(0.02).max(1) }).strict().refine((c) => c.x + c.w <= 1.0001 && c.y + c.h <= 1.0001, { message: "The crop must stay inside the image" });
var KitItemCreateSchema = z10.object({
  kind: z10.enum(KIT_KINDS),
  name: z10.string().trim().min(1).max(60),
  handle: KitHandleSchema.optional(),
  description: z10.string().trim().max(300).optional(),
  crop: CropRectSchema.optional()
}).strict();
var KitItemUpdateSchema = z10.object({
  name: z10.string().trim().min(1).max(60).optional(),
  handle: KitHandleSchema.optional(),
  description: z10.string().trim().max(300).nullable().optional(),
  crop: CropRectSchema.optional(),
  /** A character only: it shows an AI-made person (looks like no real person) or a real one. */
  ai_made: z10.boolean().optional(),
  /** Offered to every other artist's studio too (true), or only its own artist's (false). */
  shared: z10.boolean().optional(),
  /** Another angle of a place, waiting (pending): keep it in the kit. Leaving it out is deleting it. */
  kept: z10.literal(true).optional()
}).strict().refine((v) => Object.keys(v).length > 0, { message: "Nothing to change" });
var MusicVideoPersonSchema = z10.object({ character: KitHandleSchema, does: z10.string().trim().min(1).max(300).optional(), outfit: KitHandleSchema.optional() }).strict();
var MUSIC_VIDEO_CAST_MODES = ["exact", "director"];
var castModeOf = (brief) => brief.cast_mode ?? "director";
var CASTING_MAX_PEOPLE = 3;
var CastingPersonSchema = z10.object({
  name: z10.string().trim().min(1).max(30),
  role: z10.string().trim().min(1).max(80),
  does: z10.string().trim().min(1).max(300),
  description: z10.string().trim().min(CHARACTER_DESCRIPTION_MIN).max(CHARACTER_DESCRIPTION_MAX),
  shots: z10.number().int().min(1).max(200)
}).strict();
var CastingDrawSchema = z10.object({
  credits: z10.number().int().min(0),
  people: z10.array(z10.object({
    index: z10.number().int().min(1).max(CASTING_MAX_PEOPLE),
    name: z10.string().trim().min(1).max(30).optional(),
    description: z10.string().trim().min(CHARACTER_DESCRIPTION_MIN).max(CHARACTER_DESCRIPTION_MAX).optional(),
    character: KitHandleSchema.optional()
  }).strict()).max(CASTING_MAX_PEOPLE).refine((list) => new Set(list.map((p) => p.index)).size === list.length, { message: "Each person once" })
}).strict();
var musicVideoBrief = {
  model: z10.enum(MUSIC_VIDEO_MODEL_IDS).default(DEFAULT_MUSIC_VIDEO_MODEL),
  category: z10.enum(MUSIC_VIDEO_CATEGORY_IDS).default("performance"),
  style: z10.enum(MUSIC_VIDEO_STYLE_IDS).optional(),
  aspect_ratio: AspectRatioSchema.default("9:16"),
  trim: TrimSchema.optional(),
  direction: z10.string().trim().max(2e3).optional(),
  // Who is on screen: a performer (artist: the song's artist or the brief's performer, kept from their character), a cast the director
  // describes, or no one. Omitted: the kind's (a story with a cast, a mood video with no one, else the performer). Only what the model
  // makes (MUSIC_VIDEO_MODELS[].onScreen).
  on_screen: z10.enum(MUSIC_VIDEO_ON_SCREEN).optional(),
  // Who performs when someone does (on screen: artist): any character of the workspace (an artist's or the cast), sung or played to
  // camera. Omitted: the song's artist's.
  performer: KitItemIdSchema.optional(),
  cast: MusicVideoCastSchema.optional(),
  // The people besides the performer (one entry a character, in the shots' room for people), each with what they do if the artist
  // says; the director decides the rest. direction may mention them too.
  people: z10.array(MusicVideoPersonSchema).max(8).refine((list) => new Set(list.map((p) => p.character)).size === list.length, { message: "Each person once" }).optional(),
  // Who else may be on screen: only the people given (exact), or the director may cast more (director; omitted: director).
  cast_mode: z10.enum(MUSIC_VIDEO_CAST_MODES).optional(),
  scenes: MusicVideoScenesSchema.default({ mode: "invent" }),
  // How the shots meet: cuts (between lines, like an edit; no pictures), or continuous takes, where the director carries a
  // shot on into the next through one picture drawn for the join (priced per picture).
  takes: z10.enum(MUSIC_VIDEO_TAKES).default("cuts"),
  // Whether the artist sings on camera: the director decides, or never (the song plays over every shot).
  lipsync: z10.enum(MUSIC_VIDEO_LIPSYNC).default("auto"),
  // A music video Look (made public by someone, or the workspace's own) whose direction, places and props the video follows.
  look_id: MusicVideoLookIdSchema.optional(),
  // Only what the kit's pictures show: no other place, prop, person or lighting change (kitOnlyOf). Omitted: on when the brief
  // mentions a kit piece.
  kit_only: z10.boolean().optional()
};
var MUSIC_VIDEO_BRIEF_FIELDS = Object.keys(musicVideoBrief);
var onScreenOf = (brief) => brief.on_screen ?? MUSIC_VIDEO_CATEGORIES[brief.category]?.needs?.onScreen ?? "artist";
var fitsModel = (value, ctx) => {
  const model = MUSIC_VIDEO_MODELS[value.model];
  const issue = (path, message) => ctx.addIssue({ code: "custom", path: [path], message });
  if (!model.categories.includes(value.category)) issue("category", `${model.label} doesn\u2019t make ${MUSIC_VIDEO_CATEGORIES[value.category].label} videos`);
  if (value.style && !model.styles.includes(value.style)) issue("style", `${model.label} doesn\u2019t make the ${MUSIC_VIDEO_STYLES[value.style].label} visual style`);
  if (!model.formats.includes(value.aspect_ratio)) issue("aspect_ratio", `${model.label} makes ${model.formats.join(", ")}`);
  if (value.trim && value.trim.end_seconds - value.trim.start_seconds > MUSIC_VIDEO_LENGTH_BOUNDS.max + 1e-6) issue("trim", `A music video is at most ${MUSIC_VIDEO_LENGTH_BOUNDS.max / 60} minutes: pick a shorter section`);
  if (value.trim && value.trim.end_seconds - value.trim.start_seconds < MUSIC_VIDEO_LENGTH_BOUNDS.min - 1e-6) issue("trim", `A music video is at least ${MUSIC_VIDEO_LENGTH_BOUNDS.min} seconds: pick a longer section`);
  if (value.scenes && value.scenes.mode !== "invent" && !shotRoom(model)) issue("scenes", `${model.label} invents every place`);
  const on = onScreenOf(value);
  if (!model.onScreen.includes(on)) issue("on_screen", `${model.label} doesn\u2019t make videos ${on === "cast" ? "with a cast" : "with no one on screen"} yet`);
  else if (on !== "artist" && value.cast) issue("cast", "The performer isn\u2019t in this video: leave cast out");
  if (on !== "artist" && value.performer) issue("performer", `Nobody performs in a video ${on === "cast" ? "with a cast (mention its characters in direction)" : "with no one on screen"}: leave performer out`);
  if (value.takes === "continuous" && !(model.keyframes.start && model.keyframes.end)) issue("takes", `${model.label} makes no continuous takes`);
  if (value.people?.length && on === "none") issue("people", "Nobody is on screen in this video: leave people out, or put a cast on screen");
  if (value.cast_mode === "exact" && on === "cast" && !value.people?.length) issue("people", "Pick the people in it, or let the director cast (cast_mode director)");
  if (value.lipsync === "never" && MUSIC_VIDEO_CATEGORIES[value.category].needs?.sings) issue("lipsync", `A ${MUSIC_VIDEO_CATEGORIES[value.category].label} video is sung on camera: choose another kind, or let the director decide`);
};
var MusicVideoPlanRequestSchema = z10.object({
  song_id: common.song_id,
  ...musicVideoBrief,
  // Required where a shot list is written (POST /music-video-plans); the brief alone is read without it elsewhere.
  credits: z10.number().int().min(0).max(1e5).optional(),
  revise: z10.object({ plan_id: MusicVideoPlanIdSchema, note: z10.string().trim().min(1).max(1e3) }).strict().optional(),
  // false: answer at once (202) with the shot list being written, read shot by shot at GET /music-video-plan-writes/{id} until it
  // is ready (its plan_id); true (default): wait for the shot list, a minute or more.
  wait: z10.boolean().optional()
}).strict().superRefine(fitsModel);
var MusicVideoCastingRequestSchema = z10.object({ song_id: common.song_id, ...musicVideoBrief }).strict().superRefine(fitsModel);
var MusicVideoRequestSchema = z10.object({
  type: z10.literal("music-video"),
  ...common,
  ...musicVideoBrief,
  plan_id: MusicVideoPlanIdSchema.optional(),
  // Ordered without a plan: the director's casting (POST /music-video-castings) the person said yes to: its proposed people are drawn
  // inside the order (priced in its quote), kept in the song artist's kit and added to the brief's people.
  casting_id: CastingIdSchema.optional(),
  // How sharp it is made; not part of the plan (the treatment and shots are the same in every quality).
  // Omitted: the model's default quality (MUSIC_VIDEO_MODELS[].defaultQuality), filled in below, so a parsed request always has one:
  // optional when parsed, typed as always there.
  quality: z10.enum(MUSIC_VIDEO_QUALITY_IDS).optional(),
  // An outro after the video's last shot (on its last frame, held, the song playing on): a card with the cover, title, artist and
  // streaming badges (as display shows them), designed by the director, or the release card (kind "release-card": the artist's lyric
  // style's colours and type, the card their lyric videos end on). Omitted: none. Free with the video; not part of the plan.
  outro: z10.object({ display: OutroDisplaySchema, kind: z10.enum(["director", "release-card"]).optional() }).strict().optional(),
  // Finishing a delivered music video again (its kept, un-outro'd master), only its outro changed: no shot is made, no plan.
  refinish: z10.object({ video_id: z10.string().uuid() }).strict().optional(),
  // A test of a plan before the whole video: only its test shots (the chorus's first, about 20 seconds), at TEST_QUALITY whatever
  // quality is sent, with the plan's seeds and pictures. An ordinary video marked as a test: never revised, no outro.
  test: z10.boolean().optional()
}).strict().overwrite((value) => ({ ...value, quality: value.quality ?? MUSIC_VIDEO_MODELS[value.model].defaultQuality })).superRefine(fitsModel).superRefine((value, ctx) => {
  const model = MUSIC_VIDEO_MODELS[value.model];
  if (value.quality && !model.qualities.includes(value.quality)) ctx.addIssue({ code: "custom", path: ["quality"], message: `${model.label} is made in ${model.qualities.map((q) => MUSIC_VIDEO_QUALITIES[q].label).join(", ")}` });
  if (value.refinish && (value.plan_id || value.variations > 1)) ctx.addIssue({ code: "custom", path: ["refinish"], message: "Finishing a video again takes only its song_id, its outro and one variation" });
  if (value.casting_id && (value.plan_id || value.refinish)) ctx.addIssue({ code: "custom", path: ["casting_id"], message: "A plan already has its people: leave casting_id out" });
  if (value.casting_id && castModeOf(value) === "exact") ctx.addIssue({ code: "custom", path: ["casting_id"], message: "Only who you picked is in it (cast_mode exact): leave casting_id out" });
  if (value.test && !value.plan_id) ctx.addIssue({ code: "custom", path: ["test"], message: "A test is made from a plan: send its plan_id" });
  if (value.test && (value.outro || value.refinish || value.variations > 1)) ctx.addIssue({ code: "custom", path: ["test"], message: "A test is one video without an outro: leave outro, refinish and variations out" });
});
var VideoRequestSchema = z10.discriminatedUnion("type", [LyricVideoRequestSchema, CanvasRequestSchema, MusicVideoRequestSchema]);

// ../../../../../../../../Users/prismosoft/Sites/kinetune/.claude/worktrees/release-admin/saas/packages/api-spec/src/song-brief.ts
var SONG_BRIEF_LIMITS = { theme: 400, tone: 80, story: 1200, setting: 300, section: 60, feeling: 240, sections: 40 };

// ../../../../../../../../Users/prismosoft/Sites/kinetune/.claude/worktrees/release-admin/saas/packages/api-spec/src/index.ts
import { z as z12 } from "zod";

// ../../../../../../../../Users/prismosoft/Sites/kinetune/.claude/worktrees/release-admin/saas/packages/api-spec/src/artist-pages.ts
import { z as z11 } from "zod";
var seg = (re) => (url) => url.pathname.match(re)?.[1] ?? null;
var PLATFORMS = [
  { id: "apple_music", name: "Apple Music", category: "listen", icon: "applemusic", color: "#FA243C", hosts: ["music.apple.com", "itunes.apple.com"], externalId: seg(/\/artist\/(?:[^/]+\/)?(\d+)/) },
  { id: "spotify", name: "Spotify", category: "listen", icon: "spotify", color: "#1DB954", hosts: ["open.spotify.com"], externalId: seg(/\/artist\/([A-Za-z0-9]{22})/) },
  { id: "youtube_music", name: "YouTube Music", category: "listen", icon: "youtubemusic", color: "#FF0000", hosts: ["music.youtube.com"], externalId: seg(/\/channel\/([\w-]+)/) },
  { id: "amazon_music", name: "Amazon Music", category: "listen", icon: null, color: "#25D1DA", hosts: ["music.amazon.com", "music.amazon.ca", "music.amazon.co.uk", "music.amazon.de", "music.amazon.fr"], externalId: seg(/\/artists\/([A-Z0-9]+)/) },
  { id: "deezer", name: "Deezer", category: "listen", icon: "deezer", color: "#A238FF", hosts: ["deezer.com"], externalId: seg(/\/artist\/(\d+)/) },
  { id: "tidal", name: "TIDAL", category: "listen", icon: "tidal", color: "#000000", hosts: ["tidal.com", "listen.tidal.com"], externalId: seg(/\/artist\/(\d+)/) },
  { id: "soundcloud", name: "SoundCloud", category: "listen", icon: "soundcloud", color: "#FF5500", hosts: ["soundcloud.com"], externalId: seg(/^\/([\w-]+)\/?$/) },
  { id: "bandcamp", name: "Bandcamp", category: "store", icon: "bandcamp", color: "#408294", hosts: ["bandcamp.com"] },
  { id: "audiomack", name: "Audiomack", category: "listen", icon: "audiomack", color: "#FFA200", hosts: ["audiomack.com"], externalId: seg(/^\/([\w-]+)\/?$/) },
  { id: "shazam", name: "Shazam", category: "listen", icon: "shazam", color: "#0088FF", hosts: ["shazam.com"], externalId: seg(/\/artist\/(?:[^/]+\/)?(\d+)/) },
  { id: "pandora", name: "Pandora", category: "listen", icon: "pandora", color: "#224099", hosts: ["pandora.com"] },
  { id: "qobuz", name: "Qobuz", category: "listen", icon: null, color: "#000000", hosts: ["qobuz.com"] },
  { id: "anghami", name: "Anghami", category: "listen", icon: null, color: "#A800FF", hosts: ["anghami.com"] },
  { id: "boomplay", name: "Boomplay", category: "listen", icon: null, color: "#0A6AF2", hosts: ["boomplay.com", "boomplaymusic.com"] },
  { id: "napster", name: "Napster", category: "listen", icon: null, color: "#000000", hosts: ["napster.com"] },
  { id: "iheartradio", name: "iHeartRadio", category: "listen", icon: null, color: "#C6002B", hosts: ["iheart.com"] },
  { id: "youtube", name: "YouTube", category: "video", icon: "youtube", color: "#FF0000", hosts: ["youtube.com", "youtu.be"], externalId: seg(/\/(?:channel\/([\w-]+)|@[\w.-]+)/) },
  { id: "twitch", name: "Twitch", category: "video", icon: "twitch", color: "#9146FF", hosts: ["twitch.tv"], externalId: seg(/^\/([\w]+)\/?$/) },
  { id: "vimeo", name: "Vimeo", category: "video", icon: null, color: "#1AB7EA", hosts: ["vimeo.com"] },
  { id: "instagram", name: "Instagram", category: "social", icon: "instagram", color: "#E4405F", hosts: ["instagram.com"], externalId: seg(/^\/([\w.]+)\/?$/) },
  { id: "tiktok", name: "TikTok", category: "social", icon: "tiktok", color: "#000000", hosts: ["tiktok.com"], externalId: seg(/^\/@([\w.]+)\/?$/) },
  { id: "twitter", name: "X", category: "social", icon: "x", color: "#000000", hosts: ["twitter.com", "x.com"], externalId: seg(/^\/(\w+)\/?$/) },
  { id: "facebook", name: "Facebook", category: "social", icon: "facebook", color: "#0866FF", hosts: ["facebook.com", "fb.com"] },
  { id: "threads", name: "Threads", category: "social", icon: "threads", color: "#000000", hosts: ["threads.net", "threads.com"], externalId: seg(/^\/@([\w.]+)\/?$/) },
  { id: "bluesky", name: "Bluesky", category: "social", icon: "bluesky", color: "#1185FE", hosts: ["bsky.app"], externalId: seg(/^\/profile\/([\w.:-]+)/) },
  { id: "snapchat", name: "Snapchat", category: "social", icon: null, color: "#FFFC00", hosts: ["snapchat.com"] },
  { id: "discord", name: "Discord", category: "social", icon: null, color: "#5865F2", hosts: ["discord.gg", "discord.com"] },
  { id: "patreon", name: "Patreon", category: "store", icon: "patreon", color: "#000000", hosts: ["patreon.com"] },
  { id: "bandsintown", name: "Bandsintown", category: "live", icon: "bandsintown", color: "#00CEC8", hosts: ["bandsintown.com"], externalId: seg(/\/a\/(\d+)/) },
  { id: "songkick", name: "Songkick", category: "live", icon: "songkick", color: "#F80046", hosts: ["songkick.com"], externalId: seg(/\/artists\/(\d+)/) },
  { id: "ticketmaster", name: "Ticketmaster", category: "live", icon: "ticketmaster", color: "#026CDF", hosts: ["ticketmaster.com", "ticketmaster.ca", "ticketmaster.co.uk"], externalId: seg(/\/artist\/(\d+)/) },
  { id: "dice", name: "DICE", category: "live", icon: null, color: "#000000", hosts: ["dice.fm"] },
  { id: "setlistfm", name: "Setlist.fm", category: "live", icon: null, color: "#000000", hosts: ["setlist.fm"] },
  { id: "genius", name: "Genius", category: "info", icon: "genius", color: "#000000", hosts: ["genius.com"] },
  { id: "discogs", name: "Discogs", category: "info", icon: "discogs", color: "#333333", hosts: ["discogs.com"], externalId: seg(/\/artist\/(\d+)/) },
  { id: "musicbrainz", name: "MusicBrainz", category: "info", icon: "musicbrainz", color: "#BA478F", hosts: ["musicbrainz.org"], externalId: seg(/\/artist\/([0-9a-f-]{36})/) },
  { id: "wikipedia", name: "Wikipedia", category: "info", icon: "wikipedia", color: "#000000", hosts: ["wikipedia.org"] },
  { id: "wikidata", name: "Wikidata", category: "info", icon: null, color: "#006699", hosts: ["wikidata.org"] },
  { id: "lastfm", name: "Last.fm", category: "info", icon: "lastdotfm", color: "#D51007", hosts: ["last.fm"] },
  { id: "allmusic", name: "AllMusic", category: "info", icon: null, color: "#000000", hosts: ["allmusic.com"] },
  { id: "linktree", name: "Linktree", category: "other", icon: "linktree", color: "#43E55E", hosts: ["linktr.ee"] },
  { id: "website", name: "Website", category: "other", icon: null, color: "#3A3A44", hosts: [] }
];
var BY_ID = new Map(PLATFORMS.map((p) => [p.id, p]));
var LINK_URL_MAX = 2e3;
var LINK_SOURCES = ["apple", "discovered", "manual"];
var ArtistLinkSchema = z11.object({
  id: z11.string(),
  platform: z11.string().describe("The service: apple_music, spotify, instagram, tiktok, youtube, website, \u2026 (a new service keeps its own id)"),
  platform_name: z11.string(),
  category: z11.enum(["listen", "social", "video", "live", "info", "store", "other"]),
  url: z11.string(),
  external_id: z11.string().nullable(),
  title: z11.string().nullable().describe("A title the artist gave it, shown instead of the service name"),
  source: z11.enum(LINK_SOURCES).describe("apple: from the Apple Music connection; discovered: found automatically; manual: added by the artist"),
  confirmed: z11.boolean().describe("The artist said this profile is theirs"),
  state: z11.enum(["shown", "hidden"]).describe("hidden: kept but not on the page"),
  position: z11.number().int(),
  discovered_at: z11.string().nullable(),
  updated_at: z11.string()
});
var DISCOVERY_STATES = ["idle", "running", "found", "not_found", "failed"];
var ArtistDiscoverySchema = z11.object({
  state: z11.enum(DISCOVERY_STATES).describe("running: looking now; found: profiles were found (new ones unconfirmed); not_found: none yet (looked again weekly); failed: try again"),
  at: z11.string().nullable(),
  new_links: z11.number().int().describe("Found links not confirmed yet")
});
var RESERVED_WORDS = [
  "admin",
  "administrator",
  "official",
  "support",
  "help",
  "api",
  "app",
  "settings",
  "staff",
  "kinetune",
  "kine",
  "lyrc",
  "null",
  "undefined",
  "me",
  "you",
  "www",
  "mail",
  "email",
  "root",
  "system",
  "about",
  "account",
  "login",
  "logout",
  "signin",
  "signup",
  "register",
  "search",
  "explore",
  "home",
  "new",
  "edit",
  "page",
  "pages",
  "artist",
  "artists",
  "creator",
  "creators",
  "music",
  "video",
  "videos",
  "song",
  "songs",
  "press",
  "status",
  "security",
  "legal",
  "billing",
  "pay",
  "checkout",
  "terms",
  "privacy",
  "refunds",
  "pricing",
  "developers",
  "docs",
  "blog",
  "showcase",
  "looks",
  "styles",
  "tools",
  "guides",
  "compare",
  "for",
  "v",
  "og",
  "go",
  "sitemap",
  "robots",
  "favicon",
  "static",
  "assets",
  "media",
  "contact",
  "welcome",
  "oauth",
  "mcp",
  "embed",
  "org",
  "demos",
  "samples",
  "marketing",
  "webhooks",
  "whats-new",
  "whatsnew",
  "apple",
  "applemusic"
];
var RESERVED_HANDLES = /* @__PURE__ */ new Set([...RESERVED_WORDS, ...PLATFORMS.flatMap((p) => [p.id, p.id.replace(/_/g, ""), p.name.toLowerCase().replace(/[^a-z0-9]/g, "")])]);
var PAGE_THEMES = ["stage", "paper", "neon", "studio"];
var PAGE_FONTS = ["anton", "fraunces", "unbounded", "bebas", "archivo", "playfair"];
var PAGE_BUTTONS = ["solid", "outline", "pill"];
var PAGE_LAYOUTS = ["column", "split"];
var hex3 = z11.string().regex(/^#[0-9a-f]{6}$/i, "A colour like #f0a845");
var id = z11.string().min(1).max(80);
var sectionBase = { id: z11.string().min(1).max(40), visible: z11.boolean().default(true), title: z11.string().trim().max(60).nullable().default(null) };
var PageSectionSchema = z11.discriminatedUnion("type", [
  z11.object({
    ...sectionBase,
    type: z11.literal("out_now"),
    release: z11.enum(["newest", "pinned"]).default("newest"),
    pinned_release_id: id.nullable().default(null).describe("A catalog release id (collection) when release is pinned"),
    plays: z11.enum(["video", "cover"]).default("video"),
    video_id: id.nullable().default(null).describe("The Kinetune video that plays; null picks the newest finished one of that song"),
    buttons: z11.array(z11.string().max(40)).max(6).default(["spotify", "apple_music", "youtube_music"]).describe("Platform ids of the listen buttons under it")
  }),
  z11.object({ ...sectionBase, type: z11.literal("listen"), platforms: z11.array(z11.string().max(40)).max(20).default([]).describe("Platform ids in order; empty shows every shown listen link"), style: z11.enum(["buttons", "icons"]).default("buttons") }),
  z11.object({ ...sectionBase, type: z11.literal("videos"), items: z11.array(z11.discriminatedUnion("kind", [
    z11.object({ kind: z11.literal("kinetune"), video_id: id }),
    z11.object({ kind: z11.literal("embed"), url: z11.string().max(LINK_URL_MAX) })
  ])).max(24).default([]), layout: z11.enum(["row", "grid", "one"]).default("row") }),
  z11.object({ ...sectionBase, type: z11.literal("releases"), mode: z11.enum(["all", "picked"]).default("all"), picked: z11.array(id).max(60).default([]), hidden: z11.array(id).max(200).default([]), count: z11.union([z11.literal(4), z11.literal(8), z11.literal(0)]).default(8).describe("How many to show; 0 shows all") }),
  z11.object({ ...sectionBase, type: z11.literal("links"), links: z11.array(id).max(30).default([]).describe("Ids of the artist's links, in order"), big: id.nullable().default(null).describe("The one link drawn big") }),
  z11.object({ ...sectionBase, type: z11.literal("about"), text: z11.string().max(4e3).default("") })
]);
var PageDocSchema = z11.object({
  theme: z11.enum(PAGE_THEMES).default("stage"),
  accent: hex3.nullable().default(null).describe("null uses the theme's accent"),
  background: z11.discriminatedUnion("kind", [z11.object({ kind: z11.literal("color"), color: hex3 }), z11.object({ kind: z11.literal("photo") })]).nullable().default(null),
  font: z11.enum(PAGE_FONTS).nullable().default(null),
  buttons: z11.enum(PAGE_BUTTONS).nullable().default(null),
  layout: z11.enum(PAGE_LAYOUTS).nullable().default(null),
  name: z11.string().trim().min(1).max(80).nullable().default(null).describe("The name shown; null uses the artist's name"),
  photo: z11.discriminatedUnion("source", [z11.object({ source: z11.literal("picture") }), z11.object({ source: z11.literal("upload"), key: z11.string().max(300) }), z11.object({ source: z11.literal("video"), video_id: id, seconds: z11.number().min(0).max(3600) })]).default({ source: "picture" }),
  genres: z11.array(z11.string().trim().min(1).max(40)).max(5).default([]),
  place: z11.string().trim().max(60).default(""),
  social: z11.array(id).max(8).default([]).describe("Ids of the links shown as icons under the name; empty shows the shown social links"),
  sections: z11.array(PageSectionSchema).max(20),
  tracking: z11.object({
    ga4: z11.string().regex(/^G-[A-Z0-9]{4,12}$/, "A Google Analytics 4 measurement ID like G-ABC123XYZ").nullable().default(null),
    meta_pixel: z11.string().regex(/^\d{8,20}$/, "A Meta Pixel ID (digits)").nullable().default(null),
    tiktok_pixel: z11.string().regex(/^[A-Z0-9]{10,30}$/, "A TikTok Pixel ID").nullable().default(null)
  }).default({ ga4: null, meta_pixel: null, tiktok_pixel: null }).describe("The artist's own tracking IDs (plans only); pixels load after the fan accepts")
});
var PageDocPatchSchema = z11.object(Object.fromEntries(Object.entries(PageDocSchema.shape).map(([key, schema]) => [key, (schema instanceof z11.ZodDefault ? schema.unwrap() : schema).optional()])));

// ../../../../../../../../Users/prismosoft/Sites/kinetune/.claude/worktrees/release-admin/saas/packages/api-spec/src/versioning.ts
var API_VERSION = 1;
var deprecationNote = (d) => `Deprecated since ${d.since}${d.use ? `: use ${d.use} instead` : ""}. It stops working on ${d.sunset}.`;

// ../../../../../../../../Users/prismosoft/Sites/kinetune/.claude/worktrees/release-admin/saas/packages/api-spec/src/queue.ts
var minutes = (seconds) => Math.max(1, Math.round(seconds / 60));
function queueLabel(queue) {
  if (queue.reason === "plan_limit") return queue.position && queue.position > 1 ? `#${queue.position} in line` : "Next in line";
  if (queue.reason === "generator_capacity") return queue.position && queue.position > 1 ? `Generators busy \xB7 #${queue.position} in line` : "Generators busy \xB7 next in line";
  return queue.estimated_wait_seconds != null ? `Machines busy \xB7 about ${minutes(queue.estimated_wait_seconds)} min` : "Machines busy";
}

// ../../../../../../../../Users/prismosoft/Sites/kinetune/.claude/worktrees/release-admin/saas/packages/api-spec/src/index.ts
var SCOPES = ["videos:read", "videos:write", "music:read", "music:write", "library:read", "library:write", "organizations:read", "organizations:write"];
var SCOPE_DESCRIPTIONS = {
  "videos:read": "See videos, quotes and your credit balance",
  "videos:write": "Quote, create, cancel, retry and delete videos (spends credits)",
  "music:read": "See artists, their characters, and songs",
  "music:write": "Add, rename and archive artists and songs, upload songs and make characters",
  "library:read": "See your clips and drafts",
  "library:write": "Change your clips and drafts",
  "organizations:read": "See the workspaces you belong to",
  "organizations:write": "Create workspaces you own, and rename or switch the type of one you own or run"
};
var ARTIST_LINK_KINDS = ["apple_music", "spotify", "youtube", "instagram", "tiktok", "website"];
var id2 = (what) => z12.string().min(1).max(120).describe(`The ${what} id`);
var songId = id2("song");
var artistId = id2("artist");
var videoId = id2("video");
var IDEA_ID = z12.string().regex(/^idea_[A-Za-z0-9]{1,40}$/).describe("The idea id (idea_\u2026)");
var search = (q) => ({
  q: z12.string().max(100).optional().describe(q),
  limit: z12.number().int().min(1).max(100).optional().describe("Results per page, 1-100 (default 50)"),
  offset: z12.number().int().min(0).optional().describe("How many results to skip")
});
var httpsUrl = (what) => z12.string().url().max(2e3).describe(`A public https URL of ${what} (a file on your computer: create_upload, then its file_url)`);
var UploadSchema = z12.looseObject({
  upload_url: z12.string().describe("PUT the file's bytes here, with the headers below, within the hour"),
  method: z12.literal("PUT"),
  headers: z12.record(z12.string(), z12.string()).describe("Send these with the PUT (content-type); content-length must be size_bytes"),
  file_url: z12.string().describe("Once the file is sent: pass it in the *_url field (audio_url, cover_art_url, file_url, photo_urls, image_url) within a day"),
  upload_expires_at: z12.string(),
  file_expires_at: z12.string(),
  uploads_per_day: z12.number().int()
});
var SongBriefSchema = z12.looseObject({
  status: z12.enum(["writing", "ready"]).describe("writing: being written (the fields are null until ready)"),
  theme: z12.string().nullable().describe("What the song is about, in a sentence"),
  tone: z12.string().nullable().describe("Its register, in a few words"),
  story: z12.string().nullable().describe("The story or situation under the words (null for a mood piece)"),
  mood_arc: z12.array(z12.object({ section: z12.string(), feeling: z12.string() })).describe("How the feeling moves through it, section by section"),
  setting: z12.string().nullable().describe("An era, a place or a scene it evokes (null when none)"),
  edited: z12.boolean().describe("The user corrected it: directors read their version, and nothing replaces it until rewrite_song_brief"),
  updated_at: z12.string().nullable()
});
var LYRICS = "The song\u2019s lyrics as text: plain (Suno-style [Verse]/[Chorus] tags and (x2) marks are fine), or the contents of an SRT, WebVTT or LRC file. Every word is still timed from the audio: your text fixes misheard words and sets where lines break in videos, and its section tags set the song\u2019s sections (a chorus sung once is still a chorus). A part sung again (a chorus) can be written once; lyrics that don\u2019t match what\u2019s sung, or cover only part of it, are refused";
var KIT_ABOUT = "The kit is what a music video is made from besides the artist\u2019s character: outfits, places and props. Each is in one artist\u2019s kit (owner_artist_id, a project in a Creator workspace; an outfit\u2019s is its artist_id) and serves their songs; shared true offers it to every other artist\u2019s songs too (owner_name says whose it is). Each has a name and an @handle unique in the workspace; a music video brief (direction) that mentions @handle uses that piece exactly as it is, and the director designs the rest.";
var NEEDS_PLAN = "Needs an active plan (402 plan_required without one; get_account: plan.active) and room in its storage (402 storage_full when it would not fit; get_account: storage).";
var PICTURE_CROP = z12.object({ x: z12.number().min(0).max(1), y: z12.number().min(0).max(1), size: z12.number().min(0.1).max(1) }).optional();
var IMAGE_FALLBACK = "image_url is the picture uploaded for it (null without one); while it has none, image_fallback is the cover of its newest song still there that has one (song_id, preview_url 640 px and thumbnail_url 160 px WebP), to show in its place, or null without such a song. It is read-only, never saved as the picture, and follows the newest song (a new song or an archived one changes it).";
var COVER_SIZES = "cover_art.url is the cover at up to 1536 px (JPEG; width and height describe it), preview_url a 640 px and thumbnail_url a 160 px WebP; cover_art is null for a song without cover art (it is optional). Image links are signed for 7 days and stay the same all day, so they can be cached.";
var { type: _lyricType, quote_id: _lyricQuote, ...lyricShape } = LyricVideoRequestSchema.shape;
var { type: _canvasType, quote_id: _canvasQuote, ...canvasShape } = CanvasRequestSchema.shape;
var { type: _musicType, quote_id: _musicQuote, ...musicShape } = MusicVideoRequestSchema.shape;
var CAST_DESCRIPTION = "The performer in it, kept from their character: what they wear, outfit_kit (a kit outfit's @handle, without the @, worn in every shot they are in); left out, the director picks. Only when the performer is on screen";
var PERFORMER = "Only in a Creator workspace (its projects have no character of their own): who performs (sings to camera lip-synced, or plays), a character in the song's project's kit or one another project shared (list_characters with for_artist_id: its id, kit_\u2026). Anywhere else the song's artist performs, from their character: leave it out. Only when someone performs (on_screen artist: every kind but cast-story, mood and places).";
var ON_SCREEN_DESCRIPTION = "Who is on screen: artist (the song's artist, from their character; in a Creator workspace the character performer names), cast (people the director casts and describes; the artist needn't appear) or none (places, light and objects). Omitted: the kind's (cast-story a cast, mood and places no one, else the artist). Only what the model makes: get_options lists on_screen per model (cast and none are offered once a model is tested with them). Without the artist no character is needed and there are no outfits; continuous takes join on the cast and the place";
var QUOTE_ID = z12.string().uuid().describe("The quote_id from the matching quote: the request must be identical");
var METADATA = z12.record(z12.string(), z12.unknown()).optional().describe("Your own JSON (an order id, for example): kept with the video and returned in its request. Quote and create with the same value");
var CALLBACK = z12.string().max(2e3).optional().describe("An https URL to POST the finished video to (signed; see Callbacks). Quote and create with the same value");
var lyricInput = z12.object({
  ...lyricShape,
  song_id: songId,
  callback_url: CALLBACK,
  metadata: METADATA,
  look: lyricShape.look.describe(`How it looks. Anything left out is the song's draft, picked by rules (get_song_draft shows it). Change any part: "lyric_style" (get_options lyric_styles), "behind" (true: big words go behind the subject of the clips, a person or a solid figure, which stands in front of them; only the lyric styles get_options marks behind: true take it, others keep their words in front; the behind style has it on, false turns it off), "colours" ("style": the lyric style's own, the default; "cover": the song's cover's colours, the style's own without a cover; or a set from get_options colours: any colours suit any style), "visual" (get_options visualizers: {"preset":"liquid/\u2026"}, with "strength" 0.1\u20131 for how strongly it shows over clips; left out, the visual's own level; the Visualizer picture plays it at full strength), and "background": {"kind":"clips","sources":{"moods":["euphoria"],"folders":["folder_\u2026"]},"density":"even","transitions":{"style":"auto","amount":0.5,"feel":0.5},"grade":"clean","grade_amount":1,"effects":[{"id":"film-grain","amount":0.5}],"shape":"both","fill":"blur","speed":1} for short clips cut on the beat (moods: get_options clip_moods; folders: list_clip_folders; transitions, grades and densities: get_options; grade_amount: the grade's strength 0\u20131, default 1; effects: up to three from get_options effects, each with an amount 0\u20131, drawn over the clips across the song), or {"kind":"visualizer"} for a visual that fills the frame. The lyric style brings its type, and its colours unless "colours" names others. On a song with no vocals (get_song instrumental) the video is a Visualizer: the title card holds the screen, so pick a style for its colours, title card and effects. No AI designs anything: a lyric video costs its per-video price and render only (quote_lyric_video shows both)`),
  aspect_ratios: lyricShape.aspect_ratios.describe('Formats to render, each its own file: "9:16" (vertical), "16:9" (wide), "1:1" (square)'),
  display: lyricShape.display.describe("Which elements show (title, artist, cover, lyrics, badges, headline) and their sizes. clips false leaves the clips out (the video's ground in its colours, with its visual if it has one); song false leaves the song out of the sound (a silent video); both default to on. title_card: when a kinetic lyric style shows its big title card instead of the small label: ends (before the first line and after the last; the default over clips), breaks (also every break of 3 s or more; the default otherwise) or label (never). censor: true shows swear words with their vowels as * (the song is untouched)"),
  trim: lyricShape.trim.describe("Render only this section of the song (at least 8 seconds). Best: a part from get_song_analysis (parts[]: its start and end never cut a word)"),
  variations: lyricShape.variations.describe("1\u20134 videos with a clips picture, each drawing other clips (the next seed); one otherwise"),
  edit: lyricShape.edit.describe(`A clips picture's cut: {"seed":7} draws the clips (same seed, same video; another seed, other clips on the same cuts), or "clips" lists them exactly as a studio previewed them (list_clips and @kinetune/composition planEdit: {clip_id, at, in, duration, transition}, each cut where you want it, each clip from where you want it to start); a clip may also set its own transition's transition_seconds (0.07\u20131), direction (left, right, up, down: whip, stack, wipe, slip, slice) and intensity (0\u20131, 0.5 as designed: hits, zooms, flashes, warps); one variation only`)
});
var legacy = (schema, use) => schema.optional().meta({ deprecated: true, "x-sunset": CANVAS_LEGACY_SUNSET }).describe(`Deprecated: use ${use}. Stops working on ${CANVAS_LEGACY_SUNSET}.`);
var CANVAS_LEGACY_INPUT = {
  source: legacy(z12.enum(["ai-video", "ai-image", "stock-photo", "stock-video"]), "picture (generate for ai-video and ai-image, clips for stock)"),
  quality: legacy(z12.enum(["standard", "high"]), "picture.video"),
  resolution: legacy(z12.enum(["720p", "1080p"]), "nothing (a Canvas is always 1080 \xD7 1920)"),
  style: legacy(z12.enum(["cinematic", "dreamy", "abstract", "surreal", "retro", "minimal", "dark", "vibrant", "nature", "urban"]), "picture.prompt, or a clips picture's grade"),
  direction: legacy(z12.string().max(2e3), "picture.prompt"),
  inspiration: legacy(z12.enum(["cover", "song"]), "picture.from"),
  feature_artist: legacy(z12.enum(["auto", "always", "never"]), "picture.with"),
  performer: legacy(KitItemIdSchema, "picture.with"),
  stock_id: legacy(StockIdSchema, "picture.stock_ids")
};
var canvasInput = z12.object({
  ...canvasShape,
  song_id: songId,
  callback_url: CALLBACK,
  metadata: METADATA,
  picture: canvasShape.picture.describe(`What the Canvas shows. {"kind":"clips"} (the default): clips from library moods and the workspace's folders, "sources":{"moods":["euphoria"],"folders":["folder_\u2026"]} (left out: the song's own moods, by rules: get_song_draft with type canvas shows them), "stock_ids" (up to 3 Pexels videos from search_stock, brought into the Pexels folder first), "grade" (get_options grades) and "grade_amount" (its strength, 0\u20131; default 1), "fill" (blur, cover, bars or colour for a clip of the other shape; colour takes "fill_colour":"#rrggbb"), "speed" (0.25\u20132, get_options canvas.speeds), "cut" (hard or smooth, for a cuts loop), "crossfade" (drift: 0.25\u20132 seconds of the footage after the loop blended over its start; default 0.75), "camera" (still, push or pull: a slow push in or pull out over each cut, or in and back out over a rebound; a drift stays still), "fade" (cuts: fade through black at the loop point), "framing" ({"x":-1\u20261,"y":-1\u20261,"zoom":1\u20263}: where the picture sits and how far it is zoomed; x 1 shows its left edge, y 1 its top), "rotate" (0, 90, 180 or 270 degrees, clockwise) and "steady" (true: each clip plays a stabilised copy, made once; get_clip_steady shows it). {"kind":"cover","motion":"push"|"drift"|"still"}: the song's cover, moving. {"kind":"visualizer","preset":"sphericalShader/ring-bowl"}: a calm or medium visual, 3D or Liquid (get_options canvas.visuals). {"kind":"generate","prompt":"\u2026","from":"song"|"cover","with":"none"|"artist"|"kit_\u2026","video":"standard"|"high"|null,"model":"\u2026","style":"calm"|"cinematic"|"dreamy"|"intense"}: a picture generated for this Canvas in the same order (from the song's brief or the cover's world, with the artist or a cast character; a video made to loop by a model from get_options video_models with loops, or a still when video is null; style shapes how it looks and moves, calm by default), priced in the quote and kept in the AI folder. No AI decides anything else`),
  loop: canvasShape.loop.describe("How it loops: drift (default: one clip that flows into itself with no seam), rebound (one clip forward, then backward) or cuts (two or three clips, calm cuts, never flashing). rebound and cuts go with a clips picture (rebound also with a generated video)"),
  seconds: canvasShape.seconds.describe("3\u20138 seconds in tenths (default 8). Spotify plays it on a loop of its own, out of time with the song, so no part of the song is chosen"),
  edit: canvasShape.edit.describe(`A clips picture's clips: {"seed":7} draws them, or "clips" lists them as the editor previewed them ({clip_id, at, in, duration, transition}, times from the loop's start; "in" is where in its clip each one starts, so a drift or rebound plays the part of the clip you chose: get_clip_loop finds where it loops best); one variation only`),
  light: canvasShape.light.describe(`Light over the picture: {"preset":"polar-curves/halo-ring"}, a visual from get_options canvas.visuals with over_picture true (3D in the cover's colours, Liquid in its own); null for none`),
  atmosphere: canvasShape.atmosphere.describe("Something drifting over the picture: none (default), snow, leaves, petals, embers, sparkles, rain, confetti, hearts or dust (get_options canvas.atmospheres)"),
  effects: canvasShape.effects.describe('Effects over the whole loop, any picture: up to three of get_options effects (light-leak, god-rays, glow, vignette, film-burn, film-grain, old-footage, shake, mirror, blur, vhs, glitch, rgb-split), each once, as [{"id":"light-leak","amount":0.6}] with an amount 0\u20131 (default 0.6). They repeat with the loop, no seam. Default none'),
  variations: canvasShape.variations.describe("1\u20134 different Canvases with a clips picture (each draws other clips)"),
  ...CANVAS_LEGACY_INPUT
});
var DIRECTION = `Optional notes for the director (a place, an era, a story idea, a mood). Mention kit pieces by @handle (list_kit): "@nina-kazora in the @blue-set on the @rooftop, the @chrome-mic in hand"; a mentioned piece is used exactly as it is and the director designs the rest. Mention characters by @handle (list_characters) to put them in the shots beside the performer (those in the song's artist's kit and those other artists shared, list_characters with for_artist_id; the song's artist's own too when another character performs; in a story with a cast, they are the cast): "@mia-torres dances behind her in the last chorus". An unknown handle, or another artist's piece they haven't shared, answers 400. Pin a change to a moment with a sentence that says on "<words sung>" (on every "\u2026" for each time they are sung) or at m:ss (the song's time), for example: On "Drop it" cut to @rooftop-club. / @grandma appears on "She said yes". / At 1:05 the lights go out. A shot starts exactly there (the plan has one more shot when the usual cut runs over it), set in the first kit place the sentence names, with the characters it names appearing in it (and not in the shot before); shots[].cue shows it. Words the section doesn't sing, or two moments under 2 seconds apart, answer 400`;
var LOOK_ID = "A music video Look (list_music_video_looks: one made public, or the workspace's own) the video follows: its treatment leads the director and its places and props join the kit. Send its category, style, takes and lipsync too (or your own)";
var LIPSYNC = '"auto" (default: the director has the artist sing the important lines on camera) or "never" (nobody sings on camera; the song plays over every shot). A kind sung on camera (lyric-led) refuses "never"; an instrumental song never lip-syncs';
var KIT_ONLY = "Only what the kit's pictures show: no place, prop, person or lighting change beyond them (every shot in one of the kit's places, lit as in its picture; only the props and the people the brief names). Omitted: on when the brief mentions a kit piece by @handle (an outfit, a place or a prop), off otherwise; send false to let the director add to the kit";
var CAST_MODE = `Who else may be on screen besides the performer and people: "director" (default when left out: the director may cast up to 3 more, each drawn as a character sheet only after the user says yes: cast_music_video) or "exact" (only who was picked; the song's other people are carried by the scene, an empty chair or a coat left out, never shown). Nobody appears on screen without a character sheet; with nobody cast, crowds and dancers are faceless. A cast-story video with "exact" needs people`;
var CASTING_ID = `Ordered without a plan: a casting (cast_music_video) the user said yes to in full. Its people still proposed are drawn inside the order (the quote's "New cast" line, at the character sheet price each; only those drawn are charged), kept in the song artist's kit as AI-made and added to people. Not with plan_id or cast_mode exact`;
var musicVideoInput = z12.object({
  ...musicShape,
  song_id: songId.describe("The song; its artist performs the video and needs their character (list_characters; start_character makes one), unless performer names another character"),
  callback_url: CALLBACK,
  metadata: METADATA,
  model: musicShape.model.describe("The music video model: one-take (default; MiniMax H3 Max), seedance-2-0, seedance-2-0-fast, seedance-2-0-mini or seedance-2-5. get_options lists the models offered to you with the categories, styles, formats, takes and length each makes, and guide: what each is best for, its strengths, weaknesses and public benchmark scores. When the person hasn't named a model, suggest the kind's recommended_model (get_options music_video.categories) with its best_for line and the price difference between models from quotes, and let them choose any"),
  scenes: musicShape.scenes.describe(`Where it is set besides the places the direction mentions from the kit: {"mode":"invent"} (default: the director imagines the others) or {"mode":"stock"} (it finds a real stock photo of each place it writes, empty of people, and the artist is put into it; the photos are searched and picked in one era and style, world.look, so the places belong together), up to the model's kit.places in all`),
  category: musicShape.category.describe("performance (default: sings to camera in one place), intercut (performance cut against the artist living the song's story), cinematic (a moving camera through a location), story (acts out the song's story) or surreal (the world transforms with the song). get_options lists the ones each model makes"),
  style: musicShape.style.describe("Optional visual style, how it is rendered: natural, film, golden-hour, neon-night, noir, vintage, dreamy, super-8, vhs, documentary, glossy-pop, indie, cyberpunk, y2k, lofi, painterly, anime or clay (get_options lists the ones each model makes). Omit it and the director picks one from the cover"),
  aspect_ratio: musicShape.aspect_ratio.describe('The one format of the file: "9:16" (default, vertical), "16:9" (wide) or "1:1" (square)'),
  takes: musicShape.takes.describe(`How the shots meet: "cuts" (default: shots meet with a cut between the song's lines, like an edit) or "continuous" (the director may carry a shot on into the next through a picture drawn of the moment they meet, priced per picture; the quote before a plan counts every join, the plan's quote only the ones it draws)`),
  trim: musicShape.trim.describe("Perform only this section of the song (15 seconds to 10 minutes); omitted, the whole song (15 seconds to 10 minutes long). The price follows its length. Best: a part from get_song_analysis (parts[]: its start and end never cut a word)"),
  direction: musicShape.direction.describe(DIRECTION),
  look_id: musicShape.look_id.describe(LOOK_ID),
  lipsync: musicShape.lipsync.describe(LIPSYNC),
  kit_only: musicShape.kit_only.describe(KIT_ONLY),
  on_screen: musicShape.on_screen.describe(ON_SCREEN_DESCRIPTION),
  performer: musicShape.performer.describe(PERFORMER),
  cast: musicShape.cast.describe(CAST_DESCRIPTION),
  cast_mode: musicShape.cast_mode.describe(CAST_MODE),
  casting_id: musicShape.casting_id.describe(CASTING_ID),
  plan_id: musicShape.plan_id.describe("Make the video from this plan (plan_music_video): its brief (model, kind, visual style, format, section\u2026) replaces the one sent, so send song_id and plan_id; quality left out is the plan's model's default. Omitted, the director plans it while it is made"),
  quality: musicShape.quality.describe("The resolution it is made at: one of the qualities get_options lists for the model (left out, the model's default_quality: 768p for MiniMax H3 Max, 720p for Seedance; a sharper one is the same video for more credits); not part of the plan, so a plan is made in any quality. get_options lists each model's qualities with about how long each takes; credits.music_video.models has a minute by model and quality"),
  variations: musicShape.variations.describe("1\u20134 different music videos"),
  outro: musicShape.outro.describe(`Optional: end on a release card after the last shot, the song playing on under it (the delivered video is up to 5 seconds longer; the director designs it for the video, or kind "release-card": the artist's lyric style's colours and type, the card their lyric videos end on). display: title, artist, cover, badges (true/false) and optional cover_scale, text_scale, artist_scale, spacing_scale. Free with the video`),
  refinish: musicShape.refinish.describe("Finish a delivered music video again with another outro, or none (send song_id, refinish.video_id and outro or not; one variation): no shot is made again (its kept shots are joined again under the song), only setup and delivery are charged. Needs the video's revisable_until ahead"),
  test: musicShape.test.describe("With plan_id: test the plan before the whole video. Only its test shots are made (the first chorus, else the sung section with the most lead words; whole shots, about 20 seconds at most), at 480p whatever quality is sent, with the plan's seeds and pictures, for a fraction of the price. The quote and get_video say which shots and seconds (test). It is an ordinary video marked as a test: no outro, one variation, never revised. Then order the whole video from the same plan_id without test")
});
var musicVideoPlanInput = z12.object({
  ...MusicVideoPlanRequestSchema.shape,
  song_id: songId.describe("The song; its artist performs the video and needs their character (list_characters; start_character makes one), unless performer names another character"),
  model: musicShape.model.describe("The music video model: one-take (default; MiniMax H3 Max), seedance-2-0, seedance-2-0-fast, seedance-2-0-mini or seedance-2-5. get_options lists the models offered to you with the categories, styles, formats, takes and length each makes, and guide: what each is best for, its strengths, weaknesses and public benchmark scores. When the person hasn't named a model, suggest the kind's recommended_model (get_options music_video.categories) with its best_for line and the price difference between models from quotes, and let them choose any"),
  scenes: musicShape.scenes.describe(`Where it is set besides the places the direction mentions from the kit: {"mode":"invent"} (default: the director imagines the others) or {"mode":"stock"} (it finds a real stock photo of each place it writes, empty of people, and the artist is put into it; the photos are searched and picked in one era and style, world.look, so the places belong together), up to the model's kit.places in all`),
  category: musicShape.category.describe("performance (default), intercut, cinematic, story or surreal"),
  style: musicShape.style.describe("Optional visual style (get_options: music_video.styles); omitted, the director picks one from the cover"),
  aspect_ratio: musicShape.aspect_ratio.describe('"9:16" (default), "16:9" or "1:1"'),
  takes: musicShape.takes.describe(`How the shots meet: "cuts" (default: shots meet with a cut between the song's lines, like an edit) or "continuous" (the director may carry a shot on into the next through a picture drawn of the moment they meet, priced per picture; the quote before a plan counts every join, the plan's quote only the ones it draws)`),
  trim: musicShape.trim.describe("Only this section of the song (15 seconds to 10 minutes); omitted, the whole song (15 seconds to 10 minutes long). Best: a part from get_song_analysis (parts[]: its start and end never cut a word)"),
  direction: musicShape.direction.describe(DIRECTION),
  look_id: musicShape.look_id.describe(LOOK_ID),
  lipsync: musicShape.lipsync.describe(LIPSYNC),
  kit_only: musicShape.kit_only.describe(KIT_ONLY),
  on_screen: musicShape.on_screen.describe(ON_SCREEN_DESCRIPTION),
  performer: musicShape.performer.describe(PERFORMER),
  cast: musicShape.cast.describe(CAST_DESCRIPTION),
  cast_mode: musicShape.cast_mode.describe(CAST_MODE),
  credits: z12.number().int().min(0).max(1e5).describe("The price the user agreed to: list_music_video_drafts price.credits for this song (a rewrite costs the same). A different price answers 409 with the current one (price); without enough credits, 402. Held while it is written, charged once it is saved, nothing when it fails"),
  revise: MusicVideoPlanRequestSchema.shape.revise.describe(`Rewrite an earlier plan of this song: {"plan_id":"plan_\u2026","note":"what to change"} (the next draft). It keeps that plan's brief (model, format, style, direction, people, section\u2026): send song_id and revise alone, or with only the brief fields to change`),
  wait: MusicVideoPlanRequestSchema.shape.wait.describe("true (default): answer with the shot list once written (a minute or more). false: answer at once (202) with the shot list being written (id, status writing); read it with get_music_video_plan_write every second or two, its shots arriving as they are written, until status is ready (plan_id) or failed (error). Asking again for the same brief while it is written returns the same one")
});
var MusicVideoPlanSchema = z12.looseObject({
  id: z12.string(),
  song_id: z12.string(),
  draft: z12.number().int().describe("1 for the first plan, n+1 for a rewrite"),
  revision_of: z12.string().nullable(),
  note: z12.string().nullable(),
  brief: z12.record(z12.string(), z12.unknown()).describe("What it was planned from: model, category, style, aspect_ratio, trim, direction, on_screen, performer, cast. brief.model is the model it is made with"),
  written_for: z12.string().nullable().optional().describe("The model the director wrote it for: brief.model, or another one when the shot list was moved to brief.model (switch_music_video_model)"),
  title: z12.string().nullable().describe("The film's name, as the director titled it"),
  concept: z12.string(),
  style: z12.string(),
  clips: z12.number().int(),
  character: z12.object({ id: z12.string(), name: z12.string().nullable().optional().describe("The performer's name as shots read it") }).nullable().optional().describe("The character who performs (the brief's performer, else the artist's; list_characters; null when nobody performs): each outfit is drawn on it when the video is made, priced in the quote"),
  people: z12.array(z12.object({
    index: z12.number().int(),
    character: z12.object({ id: z12.string(), name: z12.string(), handle: z12.string() }),
    name: z12.string(),
    wardrobe: z12.string(),
    outfit: z12.object({ id: z12.string(), name: z12.string(), handle: z12.string() }).nullable().optional().describe("The kit outfit they wear throughout (picked in the brief); null: the director dresses them")
  })).optional().describe("The other characters in its shots (mentioned by @handle in direction: the artist's own and those other artists shared), each in one outfit throughout"),
  on_screen: z12.enum(["artist", "cast", "none"]).optional().describe("Who is on screen: the artist, a cast or no one"),
  revision: z12.object({ video_id: z12.string(), shots: z12.array(z12.number().int()), asked: z12.array(z12.number().int()).optional().describe("The shots the artist asked to change, each rewritten from its note (shots adds those carried straight on from them)") }).nullable().describe("A revision of a delivered music video (revise_music_video_shot): that video, and the shots made again (the others are reused as they were); null for a plan of a new video"),
  world: z12.object({ setting: z12.string(), look: z12.string().nullable().optional().describe('The era and style every place of the video shares ("modern minimalist", "1970s retro"): its places are found and drawn in it so they belong together; null on shot lists written before 2026-11-23'), wardrobe: z12.string(), light: z12.string() }).describe("What every shot keeps"),
  places: z12.array(z12.object({
    index: z12.number().int(),
    description: z12.string(),
    kit: z12.object({ id: z12.string(), name: z12.string(), handle: z12.string() }).nullable(),
    photo: z12.object({ stock_id: z12.string(), thumbnail_url: z12.string(), credit: z12.record(z12.string(), z12.unknown()).nullable() }).nullable(),
    drawn: z12.boolean().optional().describe("A place drawn as a picture (no kit piece or photo): a place the director wrote, or an angle. list_music_video_pictures shows its picture once drawn"),
    angle: z12.object({
      of: z12.number().int().describe("The place it is an angle of (places[].index)"),
      from: z12.number().int().nullable().describe("The angle beside it that it is drawn from too, or null"),
      kind: z12.enum(KIT_ANGLES).nullable().describe("The kind of angle. New values may be added"),
      camera: z12.string().describe("Where the camera stands, in the director's words")
    }).nullable().optional().describe("An angle of another place: the same set from another camera position, which shots cut to for coverage; null for a place")
  })).describe("The places it is set in: kit pieces (kit), stock photos the director found (photo), places drawn as pictures (drawn), and the angles of each (angle). Empty: every place is imagined (plans made before drawn places)"),
  outfits: z12.array(z12.object({ index: z12.number().int(), kit: z12.object({ id: z12.string(), name: z12.string(), handle: z12.string() }), description: z12.string() })).describe("The kit outfits it uses"),
  props: z12.array(z12.object({ index: z12.number().int(), kit: z12.object({ id: z12.string(), name: z12.string(), handle: z12.string() }), description: z12.string() })).describe("The kit props it uses"),
  designed_props: z12.array(z12.object({ index: z12.number().int().describe("Numbered after the kit props"), name: z12.string(), description: z12.string() })).optional().describe("The props the director designed (no kit piece), numbered after props: each drawn from its words as a picture of the object alone (list_music_video_pictures)"),
  joins: z12.number().int().describe("In a continuous take, the joins drawn as pictures (priced per picture); 0 otherwise"),
  shots: z12.array(z12.object({
    index: z12.number().int(),
    start_seconds: z12.number(),
    end_seconds: z12.number(),
    section: z12.string().nullable(),
    lyrics: z12.string().describe('What is sung in this clip, line breaks as " / "'),
    summary: z12.string().describe("What we see"),
    places: z12.array(z12.number().int()).describe("The places it happens in (numbers into places)"),
    outfit: z12.number().int().nullable().describe("The kit outfit worn (a number into outfits), or null: the world's wardrobe (world.wardrobe)"),
    props: z12.array(z12.number().int()).describe("The props seen (numbers into props, then designed_props)"),
    people: z12.array(z12.number().int()).optional().describe("The other characters in the shot, as they stand (numbers into people)"),
    continues: z12.boolean().describe("It carries straight on from the shot before (a continuous take), with no cut"),
    performance: z12.enum(MUSIC_VIDEO_PERFORMANCES).describe("sings: the artist sings it on camera (lip-synced); plays: they play an instrument to it; over: the song plays over the shot and nobody sings on camera. New values may be added"),
    on_screen: z12.enum(MUSIC_VIDEO_ON_SCREEN).describe("Who is in the shot: the artist, a cast (other people), or nobody. New values may be added"),
    framing: z12.enum(["close", "wide"]).describe("close: the artist sings it on camera, face and mouth large in frame; wide: the song plays over them (dancing, walking, the place). New values may be added"),
    cue: z12.object({ said: z12.string().nullable().describe("The words sung where it starts"), note: z12.string().describe("The direction's sentence: what changes") }).nullable().optional().describe('The moment the direction pinned a change to (on "\u2026" or at m:ss) that this shot starts on; null when none'),
    camera: z12.object({ size: z12.enum(SHOT_SIZES), angle: z12.enum(SHOT_ANGLES), move: z12.enum(SHOT_MOVES) }).nullable().optional().describe("How the director framed its (first) shot: size (close, medium, wide), angle (front, three-quarter, side, low, high, over-shoulder, back) and move (push-in, pull-out, arc, tilt, dolly, handheld, locked-off). Null for plans made before it. New values may be added")
  })),
  outro: z12.looseObject({}).nullable().optional().describe("The release card the director designed for this video: used only when the video is ordered with outro (create_music_video outro); no outro is added otherwise. null before outros"),
  created_at: z12.string()
});
var QUOTE_FIRST = "Always quote first and tell the user the credits before creating; credits are reserved at creation and charged only when the video is delivered.";
var SharingSchema = z12.object({
  socials: z12.boolean().describe("Kinetune may also post it on its socials"),
  credit_handle: z12.string().nullable().describe("The @handle credited there"),
  shared_at: z12.string().describe("When it was made public"),
  featured: z12.boolean().describe("Kinetune features it (the Community's featured row, and kinetune.com)"),
  hidden: z12.boolean().describe("Kinetune's staff hid it: it stays out of the Community until they lift it")
}).nullable();
var VideoSharingSchema = z12.looseObject({
  video_id: z12.string(),
  sharing: SharingSchema.describe("Its place in the Community, or null while it is private"),
  look: z12.looseObject({
    type: z12.literal("music-video"),
    id: z12.string(),
    name: z12.string(),
    visibility: z12.enum(["private", "public"]),
    reward_credits: z12.number().describe("Credits the workspace holds while the Look stays public")
  }).nullable().describe("A music video's Look (its concept) as making it public or private leaves it; null for other videos, or one without")
});
var SHARE_CONSENT = "Never set rights_confirmed or socials on your own, and never assume them from an earlier answer: only when the user says so for this video.";
var VideoOutputSchema = z12.looseObject({
  aspect_ratio: z12.enum(["9:16", "16:9", "1:1"]).describe("The format of this file"),
  url: z12.string().optional().describe("The full-quality file"),
  download_url: z12.string().optional().describe("The full-quality file, saved under a readable name"),
  web_url: z12.string().optional().describe("A 720p copy, for playback"),
  poster_url: z12.string().optional().describe("A still of the video: for a lyric video one whole lyric line on screen (the hook when it can be), for a Canvas its first frame, for a music video a frame of its first seconds"),
  poster_seconds: z12.number().nullable().describe("Where poster_url was cut, in seconds from the start of this file (a trimmed clip counts from its own start): the cover frame offset for a post that takes one instead of an image (TikTok). Null for videos made before it was kept"),
  url_expires_in_seconds: z12.number().int().optional().describe("How long the links stay valid"),
  duration_seconds: z12.number().nullable().optional(),
  size_bytes: z12.number().int().nullable().optional(),
  bitrate_kbps: z12.number().int().nullable().optional(),
  web_size_bytes: z12.number().int().nullable().optional()
});
var VideoQueueSchema = z12.object({
  reason: z12.enum(["plan_limit", "render_capacity", "generator_capacity"]).describe("plan_limit: the organization already makes as many videos at once as its plan allows, so this one starts when one of them finishes (AI music videos have a limit of their own: half the plan's, rounded up). render_capacity: every render machine is busy, so parts of this video wait their turn (higher plans get a larger share of the machines). generator_capacity: every music video generator is busy, so this music video starts generating when one is free"),
  position: z12.number().int().nullable().describe("plan_limit: its place among the organization's waiting videos (1 starts next); generator_capacity: its place among the music videos waiting for a generator; null otherwise"),
  estimated_wait_seconds: z12.number().int().nullable().describe("render_capacity: about how long until all of it is rendering, in seconds; null otherwise")
});
var VideoSchema = z12.looseObject({
  id: z12.string(),
  type: z12.enum(["lyric-video", "canvas", "music-video"]),
  variation: z12.number().int(),
  variation_count: z12.number().int(),
  quote_id: z12.string().nullable(),
  status: z12.enum(["queued", "processing", "completed", "failed", "cancelled"]),
  stage: z12.string().describe("The step it is at while it is made"),
  progress: z12.number().describe("0\u2013100"),
  queue: VideoQueueSchema.nullable().describe("Why the video is waiting, while it waits (its plan's limit, or every render machine busy); null otherwise"),
  outputs: z12.array(VideoOutputSchema).describe("One file per format, once delivered"),
  song: z12.object({ id: z12.string().nullable(), title: z12.string().nullable(), artist_name: z12.string().nullable() }),
  request: z12.record(z12.string(), z12.unknown()).describe("What the video was made from, with your metadata"),
  look: z12.record(z12.string(), z12.unknown()).nullable().describe("A lyric video's design as it rendered: its lyric style's colours and type, its picture and visual"),
  edit: z12.object({ seed: z12.number().int(), clips: z12.array(z12.record(z12.string(), z12.unknown())) }).passthrough().nullable().optional().describe("A lyric video's or a Canvas's clips as they were cut ({clip_id, at, in, duration, transition}, times from the video's start): send them back as the request's edit to make the same cut again; null for other pictures, or before it is planned"),
  canvas: z12.record(z12.string(), z12.unknown()).nullable().optional().describe("A Canvas: what it was made from (picture, loop, seconds) and, for stock, the credit to show"),
  music_video: z12.object({
    title: z12.string().nullable(),
    concept: z12.string().describe("The idea, in a sentence or three"),
    style: z12.string().describe("The visual style it was made in (the one asked for, or the director's pick)"),
    clips: z12.number().int().describe("How many clips it is generated in"),
    on_screen: z12.enum(["artist", "cast", "none"]).optional().describe("Who is on screen: the artist, a cast or no one"),
    world: z12.object({ setting: z12.string(), look: z12.string().nullable().optional().describe('The era and style every place of the video shares ("modern minimalist", "1970s retro"): its places are found and drawn in it so they belong together; null on shot lists written before 2026-11-23'), wardrobe: z12.string(), light: z12.string() }),
    shots: z12.array(z12.object({
      index: z12.number().int(),
      start_seconds: z12.number(),
      end_seconds: z12.number(),
      section: z12.string().nullable(),
      lyrics: z12.string(),
      summary: z12.string(),
      frame_url: z12.string().nullable().optional().describe("Delivered: a picture of the shot as it came out (from its middle; signed, 7 days); null for a video delivered before these pictures")
    })).describe("Each clip's beat, timed from the start of the video"),
    review: z12.array(z12.object({
      shot: z12.number().int().min(1).describe("The shot (its index in shots)"),
      verdict: z12.enum(["fix", "better"]).describe("fix: needs a fix; better: could be better"),
      finding: z12.string().describe("What is wrong, in one plain line"),
      note: z12.string().describe("A revision note written from the finding, to send as the shot's note to revise_music_video_shot (edit it freely)"),
      at_seconds: z12.number().describe("Where it starts, in seconds from the start of the video"),
      check: z12.enum(["faces", "mouth_backing", "mouth_silence", "lip_sync", "unasked"]).describe("What found it: faces (more faces than the shot has people), mouth_backing / mouth_silence (lips moving where only backing vocals, or nobody, sing), lip_sync, unasked (text, a logo or a prop nobody asked for)")
    })).nullable().optional().describe("Delivered: the director's look at every shot once they were joined, one item per shot that needs a fix or could be better (an empty list: every shot passed; null: not looked at, a video delivered before it). Nothing is made again on its own: revising is the artist's choice (revise_music_video_shot, priced by price_music_video_revision)"),
    lip_sync: z12.array(z12.object({ shot: z12.number().int().min(1), offset_seconds: z12.number().describe("How far the lips were off the lead vocal (positive: late), now lined up") })).optional().describe("Delivered: the sung shots whose picture was moved so the lips land on the lead vocal (measured on the faces, free)"),
    test: z12.object({ shots: z12.array(z12.number().int()).describe("The plan's shots it makes (their index in the plan)"), start_seconds: z12.number(), end_seconds: z12.number() }).nullable().optional().describe("A test of a plan (ordered with test: true): the plan's shots it made and their seconds in the song; null for a whole video")
  }).nullable().optional().describe("A music video's plan, once the director made it (null before)"),
  quoted_credits: z12.number().nullable(),
  charged_credits: z12.number().nullable(),
  error: z12.string().nullable(),
  error_code: z12.string().nullable(),
  retry_of_job_id: z12.string().nullable(),
  sharing: SharingSchema.optional().describe("get_video: its place in the Community (share_video), or null while it is private"),
  created_at: z12.string(),
  updated_at: z12.string()
});
var CALLBACK_EVENTS = ["video.completed", "video.failed", "video.cancelled"];
var OPERATIONS = [
  /* Account */
  {
    id: "account.get",
    group: "account",
    title: "Get the account",
    summary: "Who you are signed in as, the organization (workspace) and its credit balance",
    description: "Returns the organization the credentials act for (the workspace, as the app calls it; type artist holds one artist, label a roster, creator projects), how they authenticate and their scopes, the credit balance (available, monthly, top-ups) and its plan, if any: active says whether it lets the workspace create (without an active plan, creating answers 402 plan_required), storage (used_bytes against limit_bytes: an upload or new video that does not fit answers 402 storage_full, and deleting videos or archiving songs frees space at once), limits.clip_sources (how many clip sources, library moods and your folders together, one clips video may draw from on this plan; more answers 402 plan_required), where it is billed, when the period ends, and a downgrade or interval switch waiting for the renewal as scheduled_change. Without a plan, free_song says where the person stands on the Free plan (signed in as them, never with an API key, where it is null, as it is with a plan): songs_per_month new songs, videos_per_month lyric videos and canvases_per_month Canvases a month, starting again at resets_at (UTC months). state is this month's free song: available (upload it now, with create_song), unverified (they confirm their email first), used (its song_id and title) or taken (it went to another workspace or account). video and canvas, once the workspace has a free song: each kind's made and left this month, available while left is above 0. A free video is a lyric video of one of the workspace's free songs in one aspect ratio, of at most video_max_seconds of it (a trim: a part of a longer song), or a Canvas of it from clips, the cover or a visualizer (not a generated picture), quoted and created as usual: it holds no credits; anything else answers 402 plan_required. Monthly credits reset every month; top-ups never expire. On the organization, " + IMAGE_FALLBACK + " Check it before creating anything.",
    method: "GET",
    path: "/api/v1/account",
    scopes: ["videos:read", "music:read", "library:read"],
    input: z12.object({}),
    readOnly: true,
    destructive: false,
    idempotent: true,
    cli: ["account"],
    mcp: "get_account"
  },
  {
    id: "uploads.create",
    group: "account",
    title: "Send a file from your computer",
    summary: "A signed upload URL for a local file, and the file_url to use it",
    description: `For an agent that has a file on the person's computer but can only pass URLs (the CLI sends files itself): returns upload_url, where you PUT the file's bytes within an hour with the headers given, e.g. curl -X PUT -H "content-type: image/png" --upload-file desk.png "<upload_url>"; then pass file_url in any *_url field within a day: create_song (audio_url, cover_art_url), add_kit_piece (file_url), start_character (photo_urls), import_clips (file_url, into a clip folder), set_artist_image (image_url). That field checks the file like an upload (format, size, rights) and keeps its own copy; this one is deleted after a day. size_bytes must be the file's exact size (up to ${UPLOAD_MAX_BYTES / 1024 / 1024} MB), content_type its type. Up to 100 files a day; without a plan, only a free song's audio and cover.`,
    method: "POST",
    path: "/api/v1/uploads",
    scopes: ["music:write", "videos:write"],
    input: UploadCreateSchema.extend({
      filename: UploadCreateSchema.shape.filename.describe("The file's name, e.g. desk.png (kept on the stored copy)"),
      content_type: UploadCreateSchema.shape.content_type.describe("Its type: audio/mpeg, audio/wav, audio/mp4, image/jpeg, image/png, image/webp, video/mp4, video/quicktime or video/webm"),
      size_bytes: UploadCreateSchema.shape.size_bytes.describe("Its exact size in bytes (the upload must match it)")
    }),
    readOnly: false,
    destructive: false,
    idempotent: false,
    cli: ["uploads", "create"],
    mcp: "create_upload",
    output: { name: "Upload", schema: UploadSchema },
    example: { filename: "desk.png", content_type: "image/png", size_bytes: 1834201 }
  },
  {
    id: "options.get",
    group: "account",
    title: "List the options",
    summary: "Video types, lyric styles, clip moods, formats and the current credit prices",
    description: "Everything a request can choose from (colours: the colour sets a lyric video's look.colours takes, each with its text, muted, accent, accent2 and shade), with the credit table (plans and credit_packs: the plan catalog the app shows, each plan's monthly credits, limits, features and shelf, its prices in cents and the app's highlighted one, and each pack's credits and price; reference only, nothing is bought through the API; music_video.categories: each kind, with demos, the real music videos of it Kinetune chose: one per model (model: its id) and a fallback (model null) for a model without its own; each with sound in video_url, a few silent seconds from its poster moment hover_seconds in hover_url, its poster in still_url, made_with: the model and quality it was made with, and story: its brief, the director's idea and its shots; signed for about a week. Show the one for the model in hand, else the fallback; demo is the fallback alone, as before. music_video.styles: each visual style (how the video is rendered), with its one picture: image_url (512 px square WebP) and thumbnail_url (160 px); its demo and demos are deprecated (still given until 2027-05-05: use image_url). music_video.models[].guide: what each model is best for (best_for), its strengths and weaknesses, the kinds it suits, its sharpest resolution (max_quality), public benchmark scores (board, entry, score, source, url, date) and page_url, the page comparing them; music_video.categories[].recommended_model: the offered model to suggest for that kind when the person hasn't named one. The catalog is set by Kinetune's admins and can change; a subscription keeps what it was bought with. credits.character_sheet: what drawing one character sheet costs now (draw_character_sheet). credits.cover: what a round of covers costs now, counts by how many (1 to 4), and redraw, one cover redrawn with a note (make_cover, redraw_cover). credits.song: what a song made costs now: takes, one take of each model everyone is offered at its usual length (model, label, credits; each take is a different song) and at each length it offers (by_length: seconds, credits; a model that picks its own length: its usual one alone), write_lyrics (lyrics written for you) and voice (setting up the artist's voice, once); the same numbers song.models and quote_new_song give. credits.examples: what a lyric video of a song_seconds song costs now in one 9:16 format, as lyric_video, and clips: the same for the parts of a song people post (seconds: 15, 30, 60). clip_moods: Stock, the clip collections Kinetune keeps for everyone (free): each with id, name, group (kinetune or stock) and group_name, the heading people see (Feelings: moods, mostly tall; Places & textures: real footage), clips (how many are ready), tall and wide (how many of each shape) and poster_url; browse_clip_mood looks inside one. Use it to pick a category or source and to explain prices.",
    method: "GET",
    path: "/api/v1/options",
    scopes: ["videos:read", "music:read", "library:read"],
    input: z12.object({}),
    readOnly: true,
    destructive: false,
    idempotent: true,
    cli: ["options"],
    mcp: "get_options"
  },
  {
    id: "organizations.list",
    group: "account",
    title: "List your organizations",
    summary: "The organizations you belong to, your role in each and the one these credentials act for",
    description: "Every organization (workspace, in the app) the signed-in person is a member of; with an API key, the member who created it (the key needs organizations:read). type is artist (one artist and its songs), creator (projects: the same records as artists, a performer optional) or label (a roster of artists). current marks the organization these credentials act for. " + IMAGE_FALLBACK + " Each organization has its own plan, music, videos, Looks and credits: to work in another one, sign in again and pick it on the consent screen, or use an API key created in it.",
    method: "GET",
    path: "/api/v1/organizations",
    scopes: ["organizations:read"],
    input: z12.object({}),
    readOnly: true,
    destructive: false,
    idempotent: true,
    cli: ["organizations", "list"],
    mcp: "list_organizations"
  },
  {
    id: "organizations.create",
    group: "account",
    title: "Create an organization",
    summary: "A new organization owned by you, with its own music, videos, clips and credits",
    description: "Creates an empty organization (a workspace, in the app) with the signed-in person as its owner; with an API key, the member who created the key (the key needs organizations:write). type artist is for one artist (add that artist next with create_artist; its songs then need no artist_id), label for a roster. It starts with no plan and no credits, so nothing can be created in it until it has one. These credentials keep acting for their current organization: to work in the new one, sign in again and pick it, or create an API key in it.",
    method: "POST",
    path: "/api/v1/organizations",
    scopes: ["organizations:write"],
    input: z12.object({
      name: z12.string().trim().min(2).max(80).describe("The workspace name, as people see it in the app (an artist workspace usually carries the artist name)"),
      type: z12.enum(["artist", "label", "creator"]).describe("artist: one artist and its songs; label: a roster of artists (or a team working for them); creator: projects (artists in the API) whose performer is optional")
    }),
    readOnly: false,
    destructive: false,
    idempotent: false,
    cli: ["organizations", "create"],
    mcp: "create_organization",
    example: { name: "Night Shift Records", type: "label" }
  },
  {
    id: "organizations.update",
    group: "account",
    title: "Update the organization",
    summary: "Rename the organization (workspace) these credentials act for, or switch it between artist, label and creator",
    description: "Owners and admins only. An artist workspace can become a label or creator workspace any time, and those can switch between each other; they can become an artist workspace only while they have one artist or none (409 otherwise).",
    method: "PATCH",
    path: "/api/v1/organization",
    scopes: ["organizations:write"],
    input: z12.object({
      name: z12.string().trim().min(2).max(80).optional().describe("The new workspace name"),
      type: z12.enum(["artist", "label", "creator"]).optional().describe("artist (one artist), label (a roster) or creator (projects)")
    }),
    readOnly: false,
    destructive: false,
    idempotent: true,
    cli: ["organizations", "update"],
    mcp: "update_organization",
    example: { type: "label" }
  },
  /* Artists */
  {
    id: "artists.list",
    group: "artists",
    title: "List artists",
    summary: "Artists by name, with their song counts and a picture",
    description: "Songs belong to an artist; create the artist first. Sorted by name, 50 per page by default: pass q to search by name, and limit/offset to page. " + IMAGE_FALLBACK,
    method: "GET",
    path: "/api/v1/artists",
    scopes: ["music:read", "videos:read"],
    input: z12.object({ ...search("Part of the artist name") }),
    readOnly: true,
    destructive: false,
    idempotent: true,
    cli: ["artists", "list"],
    mcp: "list_artists"
  },
  {
    id: "artists.create",
    group: "artists",
    title: "Create an artist",
    summary: "Add an artist by name",
    description: `Names are unique per organization (409 when taken). An artist workspace holds one artist: a second one is refused (409) until the workspace becomes a label (update_organization). Works without a plan, so onboarding can add the artist first.`,
    method: "POST",
    path: "/api/v1/artists",
    scopes: ["music:write", "videos:write"],
    input: z12.object({ name: z12.string().trim().min(1).max(200).describe("The artist name"), catalog_artist_id: z12.string().regex(/^\d{1,15}$/).optional(), catalog_confirmed: z12.boolean().optional().describe("Set true after the user confirms they manage the selected artist") }),
    readOnly: false,
    destructive: false,
    idempotent: false,
    cli: ["artists", "create"],
    mcp: "create_artist",
    example: { name: "Nova Lane" }
  },
  {
    id: "artists.get",
    group: "artists",
    title: "Get an artist",
    summary: "One artist, with their song count and picture",
    description: IMAGE_FALLBACK,
    method: "GET",
    path: "/api/v1/artists/{artist_id}",
    scopes: ["music:read", "videos:read"],
    input: z12.object({ artist_id: artistId }),
    readOnly: true,
    destructive: false,
    idempotent: true,
    cli: ["artists", "get"],
    mcp: "get_artist"
  },
  {
    id: "artists.update",
    group: "artists",
    title: "Change an artist",
    summary: "Rename an artist, or set their catalog profile, Spotify id and links",
    description: "Send only what changes. catalog_artist_id: their profile in the music catalog (find_artist_in_catalog; link_artist does the same), null unlinks. spotify_artist_id: their Spotify artist id or open.spotify.com link. links: their pages, shown on their artist page: apple_music, spotify, youtube, instagram, tiktok (https links to that site) and website (any https link); a link set to null is removed, the others are kept.",
    method: "PATCH",
    path: "/api/v1/artists/{artist_id}",
    scopes: ["music:write", "videos:write"],
    input: z12.object({
      artist_id: artistId,
      name: z12.string().trim().min(1).max(200).optional().describe("The new name"),
      catalog_artist_id: z12.string().regex(/^\d{1,15}$/).nullable().optional().describe("Their catalog profile id (find_artist_in_catalog), or null to unlink"),
      catalog_confirmed: z12.boolean().optional().describe("Required and true when connecting a catalog profile"),
      spotify_artist_id: z12.string().max(200).nullable().optional().describe("Their Spotify artist id or open.spotify.com/artist link, or null"),
      links: z12.record(z12.enum(ARTIST_LINK_KINDS), z12.string().max(500).nullable()).optional().describe("Their pages by site: apple_music, spotify, youtube, instagram, tiktok, website (https); null removes one")
    }),
    readOnly: false,
    destructive: false,
    idempotent: true,
    cli: ["artists", "rename"],
    mcp: "rename_artist",
    example: { artist_id: "artist_\u2026", links: { instagram: "https://www.instagram.com/novalane" } }
  },
  {
    id: "artists.find_in_catalog",
    group: "artists",
    title: "Find an artist\u2019s released songs",
    summary: "Search the music catalog for an artist by name, to link their released songs",
    description: "The public music catalog (Apple Music\u2019s; no account or login): each match with its id, name, song_count, newest_release and up to five covers of their releases (picture_url, covers), so the user can tell which profile is theirs. Search by the full name they release under (exact matches only), or pass their Apple Music artist link. Then link_artist with the id the user confirms. Only for the user\u2019s own music: they must own or have the rights to the songs they bring in.",
    method: "GET",
    path: "/api/v1/catalog/artists",
    scopes: ["music:read", "videos:read"],
    input: z12.object({ q: z12.string().trim().min(1).max(200).describe("The artist name, or their Apple Music artist link") }),
    readOnly: true,
    destructive: false,
    idempotent: true,
    cli: ["artists", "find"],
    mcp: "find_artist_in_catalog",
    example: { q: "Nina Kazora" }
  },
  {
    id: "artists.link",
    group: "artists",
    title: "Link an artist to their released songs",
    summary: "Set the artist\u2019s catalog profile, once: their released songs are then listed to import",
    description: "Available to Artist and Label workspaces. Send catalog_artist_id from find_artist_in_catalog with catalog_confirmed=true after the user confirms they manage the selected profile. The artist names must match exactly. Also sets their Apple Music link (links.apple_music) unless one is set. Linking again replaces it; unlink with update_artist catalog_artist_id null. Then list_released_songs and import_songs.",
    method: "POST",
    path: "/api/v1/artists/{artist_id}/catalog",
    scopes: ["music:write", "videos:write"],
    input: z12.object({ artist_id: artistId, catalog_artist_id: z12.string().regex(/^\d{1,15}$/).describe("Their catalog profile id (find_artist_in_catalog)"), catalog_confirmed: z12.boolean().optional().describe("Set true after the user confirms they manage the selected artist") }),
    readOnly: false,
    destructive: false,
    idempotent: true,
    cli: ["artists", "link"],
    mcp: "link_artist",
    example: { artist_id: "artist_\u2026", catalog_artist_id: "6803333408", catalog_confirmed: true }
  },
  {
    id: "artists.archive",
    group: "artists",
    title: "Archive an artist",
    summary: "Remove an artist that has no songs",
    description: "Refused (409) while the artist still has songs.",
    method: "DELETE",
    path: "/api/v1/artists/{artist_id}",
    scopes: ["music:write", "videos:write"],
    input: z12.object({ artist_id: artistId }),
    readOnly: false,
    destructive: true,
    idempotent: true,
    cli: ["artists", "archive"],
    mcp: "archive_artist"
  },
  {
    id: "artists.set_image",
    group: "artists",
    title: "Set the artist image",
    summary: "Upload or replace the artist\u2019s image, their picture on the artist page and in lists",
    description: "The artist image (image_url on the artist) is kept as a 512 px square: upload the file (or a public https image_url, JPEG, PNG or WebP, at least 512 px on the short side, up to 15 MB) and, optionally, crop: the square to keep in fractions of the upright image (x/y the top-left corner, size the side relative to the image\u2019s short side); left out, it is centered. It replaces the current image, which can\u2019t be brought back; the uploaded file itself is not kept. It is only a display picture: never shown to a model (videos keep the artist from their character: list_characters). Works without a plan.",
    method: "POST",
    path: "/api/v1/artists/{artist_id}/image",
    scopes: ["music:write", "videos:write"],
    input: z12.object({
      artist_id: artistId,
      image_url: httpsUrl("the image").optional().describe("A public https URL of the image (a file on your computer: create_upload's file_url, or upload it with the CLI)"),
      crop: PICTURE_CROP.describe("The square to keep, in fractions of the image; centered when omitted")
    }),
    files: [{ field: "image", urlField: "image_url", accept: ["image/jpeg", "image/png", "image/webp"], description: "The artist image" }],
    readOnly: false,
    destructive: true,
    idempotent: true,
    cli: ["artists", "image", "set"],
    mcp: "set_artist_image",
    example: { artist_id: "artist_\u2026", image_url: "https://example.com/nova-lane.jpg", crop: { x: 0.1, y: 0, size: 0.8 } }
  },
  {
    id: "artists.remove_image",
    group: "artists",
    title: "Remove the artist image",
    summary: "Remove the artist\u2019s image: they show their initial until another is set",
    description: "",
    method: "DELETE",
    path: "/api/v1/artists/{artist_id}/image",
    scopes: ["music:write", "videos:write"],
    input: z12.object({ artist_id: artistId }),
    readOnly: false,
    destructive: true,
    idempotent: true,
    cli: ["artists", "image", "remove"],
    mcp: "remove_artist_image"
  },
  /* Artist pages and profiles (docs/features/08-artist-page.md) */
  {
    id: "artists.profiles.list",
    group: "artists",
    title: "List an artist\u2019s profiles",
    summary: "The artist\u2019s links on other services, with the automatic search\u2019s state",
    description: "Their profiles on music, social, video and ticket services (several per service allowed), in the order the page shows them. source: apple (from the Apple Music connection), discovered (found automatically; new ones have confirmed false until the user says they are theirs) or manual (added). state: shown or hidden. discovery.state: running, found, not_found (nothing found yet; looked again weekly), failed (try discover_artist_profiles again) or idle. Never trust a discovered profile the user has not confirmed: only confirmed ones (and the ones added by hand) are on the page. removed: the ones the user removed (searches never add them again); update_artist_profile state shown brings one back.",
    method: "GET",
    path: "/api/v1/artists/{artist_id}/profiles",
    scopes: ["music:read", "videos:read"],
    input: z12.object({ artist_id: artistId }),
    readOnly: true,
    destructive: false,
    idempotent: true,
    cli: ["artists", "profiles", "list"],
    mcp: "list_artist_profiles",
    output: { name: "ArtistProfiles", schema: z12.object({ profiles: z12.array(ArtistLinkSchema), removed: z12.array(ArtistLinkSchema), discovery: ArtistDiscoverySchema }) }
  },
  {
    id: "artists.profiles.confirm_all",
    group: "artists",
    title: "Add every found profile",
    summary: "Say every profile the automatic search found is the artist\u2019s",
    description: "Confirms every discovered profile still waiting (confirmed false, shown): they go on the page at once. Only when the user says all of them are theirs. Answers how many and the list.",
    method: "POST",
    path: "/api/v1/artists/{artist_id}/profiles/confirm",
    scopes: ["music:write", "videos:write"],
    input: z12.object({ artist_id: artistId }),
    readOnly: false,
    destructive: false,
    idempotent: true,
    cli: ["artists", "profiles", "confirm-all"],
    mcp: "confirm_all_artist_profiles"
  },
  {
    id: "artists.profiles.add",
    group: "artists",
    title: "Add a profile",
    summary: "Add one of the artist\u2019s links (any service; it is recognised from the address)",
    description: 'Any https link: the service is recognised from the address (platform overrides it; it must then be on that service\u2019s site). Added links are confirmed. title replaces the service name on the page (e.g. "Tour dates"). 409 when the same link is already there.',
    method: "POST",
    path: "/api/v1/artists/{artist_id}/profiles",
    scopes: ["music:write", "videos:write"],
    input: z12.object({ artist_id: artistId, url: z12.string().min(3).max(2e3).describe("The link (https)"), platform: z12.string().max(40).optional().describe("The service id when the address alone doesn\u2019t say it"), title: z12.string().max(80).optional().describe("A title shown instead of the service name") }),
    readOnly: false,
    destructive: false,
    idempotent: false,
    cli: ["artists", "profiles", "add"],
    mcp: "add_artist_profile",
    output: { name: "ArtistProfile", schema: ArtistLinkSchema },
    example: { artist_id: "artist_\u2026", url: "https://www.instagram.com/novalane" }
  },
  {
    id: "artists.profiles.reorder",
    group: "artists",
    title: "Order the profiles",
    summary: "Put the artist\u2019s profiles in a new order",
    description: "order: profile ids, first to last; profiles left out keep their place after them.",
    method: "PATCH",
    path: "/api/v1/artists/{artist_id}/profiles",
    scopes: ["music:write", "videos:write"],
    input: z12.object({ artist_id: artistId, order: z12.array(z12.string().max(60)).max(200).describe("Profile ids in order") }),
    readOnly: false,
    destructive: false,
    idempotent: true,
    cli: ["artists", "profiles", "order"],
    mcp: "reorder_artist_profiles"
  },
  {
    id: "artists.profiles.update",
    group: "artists",
    title: "Change a profile",
    summary: "Confirm, hide, show, retitle or correct one of the artist\u2019s profiles",
    description: "Send only what changes. confirmed true: the user says this found profile is theirs. state hidden keeps it off the page; state shown on a removed profile brings it back. A corrected url or a title marks it as the user\u2019s own: automatic searches leave it alone from then on.",
    method: "PATCH",
    path: "/api/v1/artists/{artist_id}/profiles/{profile_id}",
    scopes: ["music:write", "videos:write"],
    input: z12.object({ artist_id: artistId, profile_id: id2("profile"), url: z12.string().max(2e3).optional(), title: z12.string().max(80).nullable().optional(), state: z12.enum(["shown", "hidden"]).optional(), confirmed: z12.boolean().optional(), position: z12.number().int().min(0).optional() }),
    readOnly: false,
    destructive: false,
    idempotent: true,
    cli: ["artists", "profiles", "update"],
    mcp: "update_artist_profile",
    output: { name: "ArtistProfile", schema: ArtistLinkSchema }
  },
  {
    id: "artists.profiles.remove",
    group: "artists",
    title: "Remove a profile",
    summary: "Remove one of the artist\u2019s profiles for good",
    description: "It leaves the page, and automatic searches never add the same link again; it stays listed in removed, and update_artist_profile state shown brings it back. To keep it but not show it, update_artist_profile state hidden.",
    method: "DELETE",
    path: "/api/v1/artists/{artist_id}/profiles/{profile_id}",
    scopes: ["music:write", "videos:write"],
    input: z12.object({ artist_id: artistId, profile_id: id2("profile") }),
    readOnly: false,
    destructive: true,
    idempotent: true,
    cli: ["artists", "profiles", "remove"],
    mcp: "remove_artist_profile"
  },
  {
    id: "artists.profiles.discover",
    group: "artists",
    title: "Find the artist\u2019s profiles",
    summary: "Look for the artist\u2019s profiles on other services again, from their Apple Music connection",
    description: "Runs in the background (answers 202 with discovery.state running): a few seconds later list_artist_profiles shows what was found, new ones unconfirmed. Needs the Apple Music connection (link_artist) or a confirmed Spotify profile (409 not_connected otherwise). Profiles the user added, edited or removed are never changed. Connecting Apple Music starts one by itself.",
    method: "POST",
    path: "/api/v1/artists/{artist_id}/profiles/discover",
    scopes: ["music:write", "videos:write"],
    input: z12.object({ artist_id: artistId }),
    readOnly: false,
    destructive: false,
    idempotent: true,
    cli: ["artists", "profiles", "discover"],
    mcp: "discover_artist_profiles"
  },
  {
    id: "artists.page.get",
    group: "artists",
    title: "Get the artist page",
    summary: "The artist\u2019s page at kinetune.com/@handle: its address, status and draft",
    description: 'Available to Artist and Label workspaces. status: no_handle (claim one with claim_artist_handle), draft (never published), live, unpublished, in_review (a staff check before an artist with a large audience goes live) or offline (the workspace is a Creator one). has_changes: the draft differs from what fans see. draft: the page as edited (theme, look, name, photo, genres, place, social icons, sections). extras: the plan includes a year of stats, no "Made with Kinetune" and the artist\u2019s own tracking.',
    method: "GET",
    path: "/api/v1/artists/{artist_id}/page",
    scopes: ["music:read", "videos:read"],
    input: z12.object({ artist_id: artistId }),
    readOnly: true,
    destructive: false,
    idempotent: true,
    cli: ["artists", "page", "get"],
    mcp: "get_artist_page"
  },
  {
    id: "artists.page.update",
    group: "artists",
    title: "Edit the artist page",
    summary: "Change the page\u2019s draft: look, photo, genres, sections, featured music and videos",
    description: "Send only the fields that change; sections replaces the whole list (their order is the page\u2019s). Section types: out_now (release newest or pinned; plays video or cover; buttons: service ids), listen (platforms in order), videos (items: kinetune video_id of a finished video of this artist, or embed url on YouTube, Vimeo or TikTok), releases (all or picked; hidden release ids; count 4, 8 or 0 for all), links (profile ids from list_artist_profiles; big: one drawn big), about (text). Fans see changes only after publish_artist_page. tracking (GA4, Meta Pixel, TikTok Pixel ids) needs a plan with the page extras (402).",
    method: "PATCH",
    path: "/api/v1/artists/{artist_id}/page",
    scopes: ["music:write", "videos:write"],
    input: PageDocPatchSchema.extend({ artist_id: artistId }),
    readOnly: false,
    destructive: true,
    idempotent: true,
    cli: ["artists", "page", "update"],
    mcp: "update_artist_page",
    example: { artist_id: "artist_\u2026", theme: "paper", genres: ["Alt-pop"], place: "Montr\xE9al" }
  },
  {
    id: "artists.page.preview",
    group: "artists",
    title: "Preview the artist page",
    summary: "The draft as fans will see it once published",
    description: "The same shape as the live page: the artist, the resolved look, social icons and every section with its releases, videos and links.",
    method: "GET",
    path: "/api/v1/artists/{artist_id}/page/preview",
    scopes: ["music:read", "videos:read"],
    input: z12.object({ artist_id: artistId }),
    readOnly: true,
    destructive: false,
    idempotent: true,
    cli: ["artists", "page", "preview"],
    mcp: "preview_artist_page"
  },
  {
    id: "artists.page.publish",
    group: "artists",
    title: "Publish the artist page",
    summary: "Put the draft live at kinetune.com/@handle",
    description: "Owners and admins. Needs an address (claim_artist_handle) and the Apple Music connection or at least one song. One live page per Apple Music artist across Kinetune (409 claimed). An artist with a large audience goes to in_review first. Ask the user before publishing.",
    method: "POST",
    path: "/api/v1/artists/{artist_id}/page/publish",
    scopes: ["music:write", "videos:write"],
    input: z12.object({ artist_id: artistId }),
    readOnly: false,
    destructive: false,
    idempotent: true,
    cli: ["artists", "page", "publish"],
    mcp: "publish_artist_page"
  },
  {
    id: "artists.page.unpublish",
    group: "artists",
    title: "Unpublish the artist page",
    summary: "Take the page offline (everything is kept)",
    description: "Owners and admins. The address, draft and stats are kept; publishing again brings it back.",
    method: "POST",
    path: "/api/v1/artists/{artist_id}/page/unpublish",
    scopes: ["music:write", "videos:write"],
    input: z12.object({ artist_id: artistId }),
    readOnly: false,
    destructive: true,
    idempotent: true,
    cli: ["artists", "page", "unpublish"],
    mcp: "unpublish_artist_page"
  },
  {
    id: "artists.page.stats",
    group: "artists",
    title: "Artist page stats",
    summary: "Views, visitors, clicks and click rate, by day, service, link and referrer",
    description: "days: the period, up to 30 without the page extras (max_days says the limit), a year with them. Visitors are counted once a day without cookies; nothing personal is kept.",
    method: "GET",
    path: "/api/v1/artists/{artist_id}/page/stats",
    scopes: ["music:read", "videos:read"],
    input: z12.object({ artist_id: artistId, days: z12.number().int().min(1).max(365).optional().describe("The period in days (default 30)") }),
    readOnly: true,
    destructive: false,
    idempotent: true,
    cli: ["artists", "page", "stats"],
    mcp: "get_artist_page_stats"
  },
  {
    id: "artists.handle.claim",
    group: "artists",
    title: "Claim the page address",
    summary: "Claim or change the artist page\u2019s address (kinetune.com/@handle)",
    description: 'Owners and admins. 3 to 30 lowercase letters, numbers, "." and "_"; case doesn\u2019t matter. check_handle first. When the address is the caller\u2019s own username (problem yours), take_from_profile true moves it here and their creator profile gets a new username. A changed address forwards for 90 days; it can change 3 times in 30 days.',
    method: "POST",
    path: "/api/v1/artists/{artist_id}/handle",
    scopes: ["music:write", "videos:write"],
    input: z12.object({ artist_id: artistId, handle: z12.string().min(3).max(31).describe("The address, without kinetune.com/@"), take_from_profile: z12.boolean().optional().describe("Move your own username here") }),
    readOnly: false,
    destructive: false,
    idempotent: true,
    cli: ["artists", "page", "claim"],
    mcp: "claim_artist_handle",
    example: { artist_id: "artist_\u2026", handle: "novalane" }
  },
  {
    id: "handles.check",
    group: "artists",
    title: "Check a page address",
    summary: "Whether kinetune.com/@handle is free, with suggestions",
    description: "available, or problem: invalid, reserved, taken, or yours (it is your own username, which can move to the page: claim_artist_handle take_from_profile). artist_id makes the artist\u2019s own current address count as free and suggestions come from their name.",
    method: "GET",
    path: "/api/v1/handles/{handle}",
    scopes: ["music:read", "videos:read"],
    input: z12.object({ handle: z12.string().min(1).max(60).describe("The address to check"), artist_id: artistId.optional() }),
    readOnly: true,
    destructive: false,
    idempotent: true,
    cli: ["artists", "page", "check"],
    mcp: "check_handle",
    example: { handle: "novalane" }
  },
  /* The artist kit */
  {
    id: "characters.list",
    group: "artists",
    title: "List characters",
    summary: "The people videos can show: your artists' characters and your cast",
    description: "Each character is one sheet in the kit (a front close-up, full body front, three-quarter, profile and back, in a plain base outfit), made with start_character. artist_id set: it is that artist (one each); otherwise cast, used by its handle. Each is in one artist's kit (owner_artist_id, owner_name; an artist's character is in their own) and appears in their videos; shared true offers it to every other artist's videos too (update_kit_piece shares it). outfit is the base outfit line it was drawn in; missing lists the views an added sheet doesn't show.",
    method: "GET",
    path: "/api/v1/characters",
    scopes: ["music:read", "videos:read"],
    input: z12.object({
      artist_id: artistId.optional().describe("Only this artist's character"),
      owner_artist_id: artistId.optional().describe("Only those in this artist's kit: their own character and the people kept for them"),
      for_artist_id: artistId.optional().describe("Those a video of this artist's songs can show: theirs first, then those other artists shared")
    }),
    readOnly: true,
    destructive: false,
    idempotent: true,
    cli: ["characters", "list"],
    mcp: "list_characters"
  },
  {
    id: "characters.face_check.get",
    group: "artists",
    title: "Get a face check",
    summary: "Whether a model can show this real person yet: their face check for it",
    description: "Some models (get_options: music_video.models[].face_check) show a real person only once they have proved, live on camera, that the face on the character is theirs: a Kinetune face check, done once and covering every model that shares it. status: not_needed (the model needs none, or the character is AI-made: ai_made); not_checked; waiting (a check started in the last 30 minutes); passed; failed (the last one didn't pass: start another). Asked before quoting such a model for each real person in it (the performer and the people).",
    method: "GET",
    path: "/api/v1/characters/{character_id}/face-check",
    scopes: ["music:read", "videos:read"],
    input: z12.object({ character_id: z12.string().min(1).describe("The character id (kit_\u2026)"), model: z12.enum(MUSIC_VIDEO_MODEL_IDS).describe("The music video model") }),
    readOnly: true,
    destructive: false,
    idempotent: true,
    cli: ["characters", "face-check", "get"],
    mcp: "get_face_check"
  },
  {
    id: "characters.face_check.start",
    group: "artists",
    title: "Start a face check",
    summary: "The page where the person proves, live on camera, that the face is theirs",
    description: "Returns only a link (url, good for 30 minutes) to Kinetune's own face check page: this tool takes and returns no image, video or face data, and nothing about a face passes through the conversation. Only the person shown on the character can pass it, on that page, on a phone with a camera; then get_face_check says passed or failed. consent: the person said, in their own words, that they agree to Kinetune checking their face on that page and keeping the result to match their pictures in this model's videos (kinetune.com/privacy, Face checks); ask them first, never assume it or set it for them. They can delete it any time with withdraw_face_check. A failed check is started again.",
    method: "POST",
    path: "/api/v1/characters/{character_id}/face-check",
    scopes: ["music:write", "videos:write"],
    input: z12.object({
      character_id: z12.string().min(1).describe("The character id (kit_\u2026)"),
      model: z12.enum(MUSIC_VIDEO_MODEL_IDS).describe("The music video model it is for"),
      consent: z12.literal(true).describe("The person agreed to the face check")
    }),
    readOnly: false,
    destructive: false,
    idempotent: false,
    cli: ["characters", "face-check", "start"],
    mcp: "start_face_check"
  },
  {
    id: "characters.face_check.withdraw",
    group: "artists",
    title: "Withdraw a face check",
    summary: "Deletes the person's checked face: the model stops showing them",
    description: "Their checked face is deleted with every picture registered against it, and the models it covered can't show them until they pass a new check. Videos already made stay. Deleting the character withdraws every check.",
    method: "DELETE",
    path: "/api/v1/characters/{character_id}/face-check",
    scopes: ["music:write", "videos:write"],
    input: z12.object({ character_id: z12.string().min(1).describe("The character id (kit_\u2026)"), model: z12.enum(MUSIC_VIDEO_MODEL_IDS).optional().describe("The music video model it was for; left out, every face check of this person") }),
    readOnly: false,
    destructive: true,
    idempotent: true,
    cli: ["characters", "face-check", "withdraw"],
    mcp: "withdraw_face_check"
  },
  {
    id: "character_requests.create",
    group: "artists",
    title: "Start a character",
    summary: "Photos of a person to draw a sheet from, a finished sheet to add, the camera's six shots, or a made-up person described in words",
    description: `mode generate: 1 to 6 photos of one person (any angles); they are read (a clear face is needed, someone else is set aside) and given a base outfit line, which can be edited before drawing (draw_character_sheet, priced in credits). mode add: one finished sheet, read (one person, a clear face, the views it shows, any text on it) and kept as it is, free. mode camera: the six shots of Take from camera, in its order (the face from the front, the head turned left and right, the whole body from the front, the side and the back), or the three head shots when the body is skipped, each cut out and laid out as the standard sheet, which then goes the way of mode add (free; the shots themselves are not kept). mode describe: a made-up person from a description (description: looks, age, build, hair, style; no photos), read first (one adult, made up: never a real or famous person, 422 otherwise) and given a base outfit line, then drawn like photos (draw_character_sheet, priced in credits) and kept as AI-made. Photos, sheets and shots only with the rights to use these images (rights_confirmed). Uploads are kept until the character is kept (keep_character), or a day; a sheet drawn and paid for, 30 days (list_character_requests finds it). modes generate and describe need an active plan (402 plan_required without one; get_account: plan.active); modes add and camera work without one. A workspace starts at most 30 characters an hour and 50 a day (6 and 10 without a plan; 429 past them). Both need room in storage (402 storage_full when it would not fit; get_account: storage).`,
    method: "POST",
    path: "/api/v1/character-requests",
    scopes: ["music:write", "videos:write"],
    input: z12.object({
      mode: z12.enum(["generate", "add", "camera", "describe"]).optional().describe("generate (default): draw a sheet from photos; add: a finished sheet; camera: the camera shots in order (six, or the three head shots); describe: a made-up person from description"),
      description: z12.string().trim().min(CHARACTER_DESCRIPTION_MIN).max(CHARACTER_DESCRIPTION_MAX).optional().describe("mode describe: who they are, in words (looks, age, build, hair, style); a made-up adult, never a real or famous person"),
      photo_urls: z12.array(httpsUrl("a photo")).min(1).max(6).optional().describe("Public https URLs of the photos, or of the one sheet (files on your computer: create_upload's file_url for each, or upload them with the CLI)"),
      rights_confirmed: z12.literal(true).optional().describe("You have the rights to use these images of this person (needed with photos, a sheet or camera shots; not for describe)")
    }),
    files: [{ field: "photos", urlField: "photo_urls", multiple: true, accept: ["image/jpeg", "image/png", "image/webp"], description: "Photos of the person, or the one sheet" }],
    readOnly: false,
    destructive: false,
    idempotent: false,
    cli: ["characters", "start"],
    mcp: "start_character"
  },
  {
    id: "character_requests.list",
    group: "artists",
    title: "List sheets waiting to be kept",
    summary: "Photos read and ready to draw, character sheets being drawn, or drawn and paid for but not kept yet",
    description: "Newest first. Photos read and ready to draw (status analyzed, nothing charged yet) wait a day; a sheet drawn and paid for waits 30 days to be kept (keep_character), then is deleted; one being drawn shows status drawing.",
    method: "GET",
    path: "/api/v1/character-requests",
    scopes: ["music:read", "videos:read"],
    input: z12.object({}),
    readOnly: true,
    destructive: false,
    idempotent: true,
    cli: ["characters", "waiting"],
    mcp: "list_character_requests"
  },
  {
    id: "character_requests.get",
    group: "artists",
    title: "Get a character in the making",
    summary: "What was read from the photos, the outfit line, the sheet as drawn",
    description: "status: analyzed (problem says what stops it, if anything), drawing (about a minute), drawn (a sheet to keep: sheet.url), failed. price.credits is what drawing costs now; charged is what the drawn sheet cost. extras, on an added sheet: what keeps it from being a plain base (jewellery, glasses, a hat, something held); draw_character_sheet draws it again as a base sheet.",
    method: "GET",
    path: "/api/v1/character-requests/{request_id}",
    scopes: ["music:read", "videos:read"],
    input: z12.object({ request_id: z12.string().min(1).describe("The request id (charreq_\u2026)") }),
    readOnly: true,
    destructive: false,
    idempotent: true,
    cli: ["characters", "get"],
    mcp: "get_character_request"
  },
  {
    id: "character_requests.draw",
    group: "artists",
    title: "Draw a character sheet",
    summary: "Draws the sheet for the credits shown (again with a note to redraw)",
    description: 'From photos, a description (mode describe), or an added sheet drawn again as a plain base sheet (nothing worn or held beyond one plain outfit). credits must be price.credits from get_character_request: tell the user first. outfit: the base outfit line as the user left it (always drawn plain: one top and fitted trousers or skirt, solid colours, barefoot, no jewellery). note: what to change when drawing again ("her hair is shorter"). Charged only once the sheet passes its check (one person, a clear face, no text); a failed check is redrawn once at no charge. Needs an active plan (402 plan_required without one; get_account: plan.active).',
    method: "POST",
    path: "/api/v1/character-requests/{request_id}/draw",
    scopes: ["music:write", "videos:write"],
    input: z12.object({
      request_id: z12.string().min(1).describe("The request id (charreq_\u2026)"),
      credits: z12.number().int().positive().describe("price.credits, as shown to the user"),
      outfit: z12.string().trim().max(220).optional().describe("The base outfit line"),
      note: z12.string().trim().max(500).optional().describe("What to change, when drawing again")
    }),
    readOnly: false,
    destructive: false,
    idempotent: false,
    cli: ["characters", "draw"],
    mcp: "draw_character_sheet"
  },
  {
    id: "character_requests.keep",
    group: "artists",
    title: "Keep a character",
    summary: "Keeps the sheet in the kit, as an artist or as named cast",
    description: "artist_id: it is that artist (one each, in their own kit; replace true takes the place of theirs); or name: cast, with an @handle from the name (or handle), in owner_artist_id's kit (left out: the workspace's only artist, else its first, shared). shared true offers them to every other artist's videos too (default false). ai_made: ask the user whether this is an AI-made person who looks like no real person, or a real person (false: a model that needs a face check shows them once they pass it); never guess it. Left out, they count as real. The uploads are deleted, and replace true deletes the artist's current character for good.",
    method: "POST",
    path: "/api/v1/character-requests/{request_id}/keep",
    scopes: ["music:write", "videos:write"],
    input: z12.object({
      request_id: z12.string().min(1).describe("The request id (charreq_\u2026)"),
      artist_id: artistId.optional().describe("It is this artist"),
      owner_artist_id: artistId.optional().describe("Cast only: the artist whose kit they go in (a project in a Creator workspace)"),
      shared: z12.boolean().optional().describe("Offer them to every other artist's videos too (default false)"),
      name: z12.string().trim().min(1).max(60).optional().describe("A cast member's name"),
      handle: z12.string().regex(/^[a-z0-9-]{1,40}$/).optional().describe("The @handle, without @"),
      replace: z12.boolean().optional().describe("Replace the artist's character"),
      ai_made: z12.boolean().optional().describe("An AI-made person who looks like no real person (true), or a real person (false)")
    }),
    readOnly: false,
    destructive: true,
    idempotent: false,
    cli: ["characters", "keep"],
    mcp: "keep_character"
  },
  {
    id: "character_requests.delete",
    group: "artists",
    title: "Discard a character in the making",
    summary: "Deletes its uploads and sheet",
    description: "",
    method: "DELETE",
    path: "/api/v1/character-requests/{request_id}",
    scopes: ["music:write", "videos:write"],
    input: z12.object({ request_id: z12.string().min(1).describe("The request id (charreq_\u2026)") }),
    readOnly: false,
    destructive: true,
    idempotent: true,
    cli: ["characters", "discard"],
    mcp: "discard_character_request"
  },
  {
    id: "kit.list",
    group: "artists",
    title: "List the kit",
    summary: "Outfits, places and props a music video brief can mention",
    description: `${KIT_ABOUT} With artist_id: what a brief for their song can mention, their own pieces first, then those other artists shared; with owner_artist_id: only their own (their kit page); without either, every piece. url is the piece cropped, up to 1536 px (what the AI receives; width and height describe it), thumbnail_url a 320 px copy, source_url the image the crop is a rectangle of. Every piece by default; pass q to search by name, @handle or description, and limit/offset to page. total is how many pieces match.`,
    method: "GET",
    path: "/api/v1/kit",
    scopes: ["music:read", "videos:read"],
    input: z12.object({
      artist_id: artistId.optional().describe("What a brief for this artist\u2019s song can mention: theirs and those shared"),
      owner_artist_id: artistId.optional().describe("Only the pieces in this artist\u2019s kit"),
      kind: z12.enum(KIT_KINDS).optional().describe("outfit, place or prop"),
      q: z12.string().max(100).optional().describe("Part of the name, @handle or description"),
      limit: z12.number().int().min(1).max(100).optional().describe("Pieces per page, 1-100 (default: every piece)"),
      offset: z12.number().int().min(0).optional().describe("How many pieces to skip")
    }),
    readOnly: true,
    destructive: false,
    idempotent: true,
    cli: ["kit", "list"],
    mcp: "list_kit"
  },
  {
    id: "kit.add",
    group: "artists",
    title: "Add a kit piece",
    summary: "An outfit, place or prop from an image, a link or a stock photo, cropped",
    description: `${KIT_ABOUT} An outfit needs artist_id (its artist's kit); a place or prop goes in owner_artist_id's kit (left out: the workspace's only artist, else its first, shared). shared true offers it to every other artist's songs too (default false). The image is an upload or file_url (JPEG, PNG or WebP, at least 512 px on its short side, up to 15 MB, with rights_confirmed) or a stock_id from search_stock (credited, no rights needed). crop keeps a rectangle of it (fractions; at least 256 px on its short side), for a prop cut out of a bigger photo. handle follows the name (Blue set \u2192 blue-set; -2 when taken) unless given. ${NEEDS_PLAN}`,
    method: "POST",
    path: "/api/v1/kit",
    scopes: ["music:write", "videos:write"],
    input: z12.object({
      kind: z12.enum(KIT_KINDS).describe("outfit (an artist\u2019s), place or prop"),
      name: z12.string().trim().min(1).max(60).describe("What it is called, e.g. Blue set"),
      artist_id: artistId.optional().describe("The artist an outfit belongs to (outfits only)"),
      owner_artist_id: artistId.optional().describe("A place or prop: the artist whose kit it goes in (a project in a Creator workspace)"),
      shared: z12.boolean().optional().describe("Offer it to every other artist\u2019s songs too (default false)"),
      handle: KitHandleSchema.optional().describe("Its @handle (default: from the name)"),
      description: z12.string().trim().max(300).optional().describe("What it is, for the director (a stock photo\u2019s caption by default)"),
      crop: CropRectSchema.optional().describe('The rectangle to keep, in fractions of the image: {"x","y","w","h"}; the whole image when omitted'),
      file_url: httpsUrl("the image").optional().describe("A public https URL of the image (a file on your computer: create_upload's file_url, or upload it with the CLI)"),
      stock_id: StockIdSchema.optional().describe("A stock photo id from search_stock instead of an image"),
      rights_confirmed: z12.literal(true).optional().describe("You have the rights to use the image (needed for an upload or file_url)")
    }),
    files: [{ field: "file", urlField: "file_url", accept: ["image/jpeg", "image/png", "image/webp"], description: "The image of the piece" }],
    readOnly: false,
    destructive: false,
    idempotent: false,
    cli: ["kit", "add"],
    mcp: "add_kit_piece",
    example: { kind: "prop", name: "Chrome mic", stock_id: "1105666", crop: { x: 0.3, y: 0.2, w: 0.25, h: 0.4 } }
  },
  {
    id: "kit.get",
    group: "artists",
    title: "Get a kit piece",
    summary: "One outfit, place or prop",
    description: "",
    method: "GET",
    path: "/api/v1/kit/{kit_id}",
    scopes: ["music:read", "videos:read"],
    input: z12.object({ kit_id: id2("kit piece") }),
    readOnly: true,
    destructive: false,
    idempotent: true,
    cli: ["kit", "get"],
    mcp: "get_kit_piece"
  },
  {
    id: "kit.update",
    group: "artists",
    title: "Change a kit piece",
    summary: "Rename it, change its handle or description, crop it again, or share it",
    description: "crop is cut again from the image the piece was added from. kept true keeps a pending piece: another angle of a place, or a picture drawn for a shot list (a brief can mention it then). shared: offer it (a character too) to every other artist's songs (true), or keep it to its own artist's (false); it stays in its own artist's kit either way. ai_made, on a character only: an AI-made person who looks like no real person (true), or a real one (false); a person who passed a face check is real (withdraw it first). Plans already made keep the pieces as they were planned.",
    method: "PATCH",
    path: "/api/v1/kit/{kit_id}",
    scopes: ["music:write", "videos:write"],
    input: z12.object({
      kit_id: id2("kit piece"),
      name: z12.string().trim().min(1).max(60).optional(),
      handle: KitHandleSchema.optional(),
      description: z12.string().trim().max(300).nullable().optional(),
      crop: CropRectSchema.optional().describe("The new rectangle, in fractions of the source image"),
      ai_made: z12.boolean().optional().describe("A character only: an AI-made person (true) or a real one (false)"),
      shared: z12.boolean().optional().describe("Offer it to every other artist\u2019s songs too (true), or only its own artist\u2019s (false)"),
      kept: z12.literal(true).optional().describe("A pending piece (another angle of a place, draw_place_angles, or a shot list's picture, draw_music_video_pictures): keep it in the kit. To leave it out, delete it")
    }),
    readOnly: false,
    destructive: false,
    idempotent: true,
    cli: ["kit", "update"],
    mcp: "update_kit_piece"
  },
  {
    id: "kit.delete",
    group: "artists",
    title: "Delete a kit piece",
    summary: "Remove an outfit, place or prop",
    description: "A plan that used it can\u2019t be made any more: plan again.",
    method: "DELETE",
    path: "/api/v1/kit/{kit_id}",
    scopes: ["music:write", "videos:write"],
    input: z12.object({ kit_id: id2("kit piece") }),
    readOnly: false,
    destructive: true,
    idempotent: true,
    cli: ["kit", "delete"],
    mcp: "delete_kit_piece"
  },
  {
    id: "kit.angles",
    group: "artists",
    title: "Draw other angles of a place",
    summary: "The same set from the angles you pick (wide, reverse, low, overhead\u2026), each a new place (spends credits)",
    description: `A place only. Pick one or more angles from a photographer's range: ${KIT_ANGLES.map((a) => `${a} (${KIT_ANGLE_LINES[a].toLowerCase()})`).join(", ")}. Without confirm: the price (credits per angle and the total), nothing drawn; tell the user, then send confirm true after their go (and credits: the total shown; a different price answers 409 with the current quote). Each angle is one picture of the same place, its layout, props, colours and light, from a camera position worked out for this place (a new composition, not the photo nudged), empty of people, drawn in about a minute; it comes back as a new place in the same artist's kit (owned and shared like the place), named "<place> \xB7 side", with angle_of (the first place of its set) and angle. A new angle is pending: the user keeps it (update_kit_piece with kept true) or leaves it out (delete_kit_piece); a brief can mention it once kept. A brief that mentions places of one set gets them as one set: the director cuts between the angles. Credits are held, then charged for each picture drawn (failed lists any that couldn't be, not charged). ${NEEDS_PLAN}`,
    method: "POST",
    path: "/api/v1/kit/{kit_id}/angles",
    scopes: ["videos:write"],
    input: z12.object({
      kit_id: id2("place (kit piece)"),
      angles: z12.array(z12.enum(KIT_ANGLES)).min(1).max(KIT_ANGLES.length).optional().describe(`Which angles, one or more of ${KIT_ANGLES.join(", ")} (default: three-quarter, side and low). New values may be added`),
      confirm: z12.boolean().optional().describe("true: draw them (spends credits); left out: only the price"),
      credits: z12.number().int().positive().optional().describe("With confirm: the total price shown, so a changed price is refused")
    }),
    readOnly: false,
    destructive: false,
    idempotent: false,
    cli: ["kit", "angles"],
    mcp: "draw_place_angles",
    example: { angles: ["reverse", "low", "overhead"], confirm: true, credits: 54 }
  },
  /* Songs */
  {
    id: "songs.list",
    group: "songs",
    title: "List songs",
    summary: "Songs with their cover, duration and analysis status",
    description: `A song must be analyzed (analysis.status "ready") before videos can be made. 50 per page by default: pass q to search, and limit/offset to page. ${COVER_SIZES}`,
    method: "GET",
    path: "/api/v1/songs",
    scopes: ["music:read", "videos:read"],
    input: z12.object({
      artist_id: artistId.optional().describe("Only this artist\u2019s songs"),
      ...search("Part of the song title or artist name"),
      status: z12.enum(["pending", "processing", "ready", "failed"]).optional().describe("Only songs whose analysis has this status (ready = usable for videos)"),
      sort: z12.enum(["title", "newest"]).optional().describe("title (default): by artist then title; newest: latest uploads first"),
      include: z12.enum(["videos"]).optional().describe("videos: each song also answers videos, its lyric videos, Canvases and music videos by kind (ready and in_production counts, the newest ready one's latest_video_id, poster_url and web_url (its 720p MP4), and your own draft of that kind or null), to see what a song still needs"),
      source: z12.enum(["made", "uploaded"]).optional().describe("made: only songs Kinetune made (make_song); uploaded: only songs uploaded or imported"),
      counts: z12.boolean().optional().describe("true: also answer counts: songs (the artist's when artist_id is given), made, uploaded, and artists")
    }),
    readOnly: true,
    destructive: false,
    idempotent: true,
    cli: ["songs", "list"],
    mcp: "list_songs"
  },
  {
    id: "songs.create",
    group: "songs",
    title: "Upload a song",
    summary: "Add a song: master audio, and square cover art if it has one",
    description: `Audio: MP3, WAV or M4A up to 250 MB. Cover (optional): a square JPEG or PNG, 1000\u20136000 px (3000\xD73000 recommended), up to 20 MB; it is kept at 1536, 640 and 160 px, not as uploaded. Without one the song has no cover (cover_art null) and every video still works; set_song_cover adds one later. The song is analyzed next (lyrics, beats, sections): poll get_song until analysis.status is "ready", usually about a minute. Pass lyrics (or set them later with set_song_lyrics) to have the videos spell every word right. The file\u2019s tags fill what is left out: its title, ISRC, embedded lyrics and embedded cover (a square one, 1000 px or more). The same song already in the workspace (the same audio file, or the same ISRC) is refused with 409, code duplicate, and its song_id. A released song of a linked artist can be imported instead of uploaded (import_songs). ${NEEDS_PLAN}`,
    method: "POST",
    path: "/api/v1/songs",
    scopes: ["music:write", "videos:write"],
    input: z12.object({
      artist_id: artistId.optional().describe("The artist id. An artist workspace may leave it out: its songs are its artist's"),
      title: z12.string().trim().min(1).max(300).optional().describe("The song title; left out, the file\u2019s title tag, then its file name"),
      language: z12.string().regex(/^[a-z]{2,3}$/).optional().describe('Lyrics language (ISO 639-1, e.g. "en"); detected when omitted'),
      audio_url: httpsUrl("the master audio").optional(),
      cover_art_url: httpsUrl("the square cover art").optional().describe("Optional: a public https URL of the square cover art (a file on your computer: create_upload's file_url, or upload it with the CLI). Leave it out for a song without cover art"),
      lyrics: z12.string().max(1e5).optional().describe(`Optional. ${LYRICS} once the song is analyzed (get_song: analysis.lyrics.status "mismatch")`),
      instrumental: z12.boolean().optional().meta({ deprecated: true, "x-sunset": "2027-04-30" }).describe("Deprecated: the analysis hears whether a song has vocals (get_song: instrumental). true still skips transcription: lyric videos have no words and music videos never lip-sync (no lyrics with it). Stops working on 2027-04-30.")
    }),
    files: [
      { field: "audio", urlField: "audio_url", accept: ["audio/mpeg", "audio/wav", "audio/mp4"], description: "Master audio (MP3, WAV or M4A)" },
      { field: "cover_art", urlField: "cover_art_url", accept: ["image/jpeg", "image/png"], description: "Square cover art (JPEG or PNG), optional" }
    ],
    textFiles: ["lyrics"],
    readOnly: false,
    destructive: false,
    idempotent: false,
    cli: ["songs", "create"],
    mcp: "create_song"
  },
  {
    id: "songs.list_released",
    group: "songs",
    title: "List an artist\u2019s released songs",
    summary: "The linked artist\u2019s songs in the music catalog, each saying whether it is already in Kinetune",
    description: "Newest release first; an EP or album\u2019s tracks in order. other_version marks a remix, live take or similar, or a song on someone else\u2019s release (a compilation, a soundtrack): show those after the artist\u2019s own. Slices of DJ mixes are left out (they have no audio of their own). Each has id (the track_id to import), title, release (name, kind single, ep or album, date; a date of null is announced, not out yet), track_number, duration_seconds, cover_url (up to 3000 px), song_id when it is already in the workspace, possible_duplicates for close title and duration matches, and import while it is being imported (status, error). q narrows them to a title or release. The artist must be linked first (409 artist_not_linked: find_artist_in_catalog, then link_artist).",
    method: "GET",
    path: "/api/v1/artists/{artist_id}/releases",
    scopes: ["music:read", "videos:read"],
    input: z12.object({ artist_id: artistId, q: z12.string().max(100).optional().describe("Part of a title or release name") }),
    readOnly: true,
    destructive: false,
    idempotent: true,
    cli: ["songs", "released"],
    mcp: "list_released_songs"
  },
  {
    id: "songs.import",
    group: "songs",
    title: "Import released songs",
    summary: "Bring in released songs of a linked artist by their track ids, without uploading",
    description: `Each track (list_released_songs: id) becomes an import: Kinetune fetches the song\u2019s audio (about half a minute each), then the song is made with the release\u2019s title and cover and analyzed like an upload; poll get_song_import or list_song_imports (status queued, fetching, done with song_id, or failed with why). A song we can\u2019t fetch fails, and the user adds the file to it instead (add_song_import_audio). Songs already in the workspace or being imported are skipped (skipped: track_id and reason). Up to 50 at once, and a daily number per workspace (429 daily_limit). Only the user\u2019s own songs: confirm they own or have the rights to them. ${NEEDS_PLAN} Without a plan, the user\u2019s free song of the month covers one import.`,
    method: "POST",
    path: "/api/v1/song-imports",
    scopes: ["music:write", "videos:write"],
    input: z12.object({
      artist_id: artistId,
      track_ids: z12.array(z12.string().regex(/^\d{1,15}$/)).min(1).max(50).describe("The released songs\u2019 ids (list_released_songs)"),
      distinct_track_ids: z12.array(z12.string()).max(50).optional().describe("Selected releases the user confirmed are distinct from possible duplicates")
    }),
    readOnly: false,
    destructive: false,
    idempotent: false,
    cli: ["songs", "import"],
    mcp: "import_songs",
    example: { artist_id: "artist_\u2026", track_ids: ["6817595861", "6816549264"] }
  },
  {
    id: "imports.list",
    group: "songs",
    title: "List song imports",
    summary: "Released songs being imported, failed ones waiting for a file, and today\u2019s done ones",
    description: "Newest first. status: queued, fetching, done (song_id: the song made) or failed (error says why; add_song_import_audio with the file, or cancel_song_import).",
    method: "GET",
    path: "/api/v1/song-imports",
    scopes: ["music:read", "videos:read"],
    input: z12.object({ artist_id: artistId.optional().describe("Only this artist\u2019s imports"), status: z12.enum(["queued", "fetching", "failed", "done"]).optional().describe("Only imports with this status") }),
    readOnly: true,
    destructive: false,
    idempotent: true,
    cli: ["songs", "imports"],
    mcp: "list_song_imports"
  },
  {
    id: "imports.get",
    group: "songs",
    title: "Get a song import",
    summary: "One import: queued, fetching, done (with its song) or failed (and why)",
    description: "",
    method: "GET",
    path: "/api/v1/song-imports/{import_id}",
    scopes: ["music:read", "videos:read"],
    input: z12.object({ import_id: z12.string().min(1).max(120).describe("The import id (import_\u2026)") }),
    readOnly: true,
    destructive: false,
    idempotent: true,
    cli: ["songs", "import-status"],
    mcp: "get_song_import"
  },
  {
    id: "imports.add_audio",
    group: "songs",
    title: "Add the file to a song import",
    summary: "Give the audio of a released song Kinetune couldn\u2019t fetch",
    description: "The song is made from the file with the release\u2019s title and cover (MP3, WAV or M4A up to 250 MB), and analyzed. For a failed import (or one still queued).",
    method: "POST",
    path: "/api/v1/song-imports/{import_id}/audio",
    scopes: ["music:write", "videos:write"],
    input: z12.object({ import_id: z12.string().min(1).max(120).describe("The import id (import_\u2026)"), audio_url: httpsUrl("the song\u2019s audio").optional() }),
    files: [{ field: "audio", urlField: "audio_url", accept: ["audio/mpeg", "audio/wav", "audio/mp4"], description: "The song\u2019s audio (MP3, WAV or M4A)" }],
    readOnly: false,
    destructive: false,
    idempotent: false,
    cli: ["songs", "import-audio"],
    mcp: "add_song_import_audio"
  },
  {
    id: "imports.cancel",
    group: "songs",
    title: "Let a song import go",
    summary: "Remove a failed (or queued) import from the list",
    description: "Its song isn\u2019t made; it can be imported again later.",
    method: "DELETE",
    path: "/api/v1/song-imports/{import_id}",
    scopes: ["music:write", "videos:write"],
    input: z12.object({ import_id: z12.string().min(1).max(120).describe("The import id (import_\u2026)") }),
    readOnly: false,
    destructive: true,
    idempotent: true,
    cli: ["songs", "import-cancel"],
    mcp: "cancel_song_import"
  },
  {
    id: "songs.get",
    group: "songs",
    title: "Get a song",
    summary: "One song and its analysis status",
    description: `${COVER_SIZES} analysis.lyrics.status says whose words its videos show: "transcribed" (as heard), "checked" (your lyrics, timed from the audio; corrected, added and kept count what checking did; edited_at once words were fixed by hand with set_song_words), "waiting" (your lyrics, checked once the analysis finishes) or "mismatch" (your lyrics didn\u2019t match what\u2019s sung, so the transcription is used). brief: what the song is about as every director reads it (theme, tone, story, mood_arc by section, setting), null before the analysis; status writing while it is written in the background (get it again in half a minute), edited true once the user corrected it (edit_song_brief).`,
    method: "GET",
    path: "/api/v1/songs/{song_id}",
    scopes: ["music:read", "videos:read"],
    input: z12.object({ song_id: songId }),
    readOnly: true,
    destructive: false,
    idempotent: true,
    cli: ["songs", "get"],
    mcp: "get_song"
  },
  {
    id: "songs.update",
    group: "songs",
    title: "Rename a song",
    summary: "Change a song\u2019s title",
    description: `A new title changes nothing else. instrumental is deprecated: the analysis hears whether a song has vocals (get_song: instrumental; instrumental_by says whether the analysis heard none or it was marked). Switching it still analyzes the song again (an instrumental isn't transcribed; its own lyrics are kept, set aside): poll get_song until analysis.status is "ready". When the analysis missed a song's vocals, transcribe_song with vocals: true finds its words. Leave instrumental out.`,
    method: "PATCH",
    path: "/api/v1/songs/{song_id}",
    scopes: ["music:write", "videos:write"],
    input: z12.object({
      song_id: songId,
      title: z12.string().trim().min(1).max(300).optional().describe("The new title"),
      instrumental: z12.boolean().optional().meta({ deprecated: true, "x-sunset": "2027-04-30" }).describe("Deprecated: the analysis hears whether a song has vocals. true: a song without vocals (never transcribed, never lip-synced). Stops working on 2027-04-30.")
    }),
    readOnly: false,
    destructive: true,
    idempotent: true,
    cli: ["songs", "rename"],
    mcp: "rename_song"
  },
  {
    id: "songs.set_cover",
    group: "songs",
    title: "Change a song\u2019s cover",
    summary: "Replace a song\u2019s cover art, or add one",
    description: "Adds cover art to a song without one, or replaces it. The new cover is checked like an upload\u2019s (a square JPEG or PNG, 1000\u20136000 px, up to 20 MB) and kept at its full size and at 1536, 640 and 160 px; the cover before stays on the song (list_song_covers) and can be put back in use (use_cover). Videos already made keep the cover they had; quotes, Looks, Canvas loops, music video plans and videos made from then on use the new one. Refused (409, code song_busy) while a video of the song is being made: try again once it is done.",
    method: "POST",
    path: "/api/v1/songs/{song_id}/cover",
    scopes: ["music:write", "videos:write"],
    input: z12.object({ song_id: songId, cover_art_url: httpsUrl("the square cover art").optional().describe("A public https URL of the new cover (or upload the file with the CLI)") }),
    files: [{ field: "cover_art", urlField: "cover_art_url", accept: ["image/jpeg", "image/png"], description: "Square cover art (JPEG or PNG)" }],
    readOnly: false,
    destructive: true,
    idempotent: true,
    cli: ["songs", "set-cover"],
    mcp: "set_song_cover",
    example: { song_id: "song_\u2026", cover_art_url: "https://example.com/cover-3000.jpg" }
  },
  {
    id: "song_creations.write_lyrics",
    group: "songs",
    title: "Write song lyrics",
    summary: "Writes a song\u2019s lyrics, title and a style line from the user\u2019s idea, for an artist",
    description: 'For Create a song: original lyrics in the language asked, with sections in square brackets ([Verse 1], [Chorus]\u2026), sized for the chosen model, in the artist\u2019s world (their analysed songs). Nothing is made yet: show the lyrics, let the user edit them, then make_song with lyrics.source "written". The answer also says who should sing it (gender: female, male or any, from whose story the words tell). pick: what the user wants the director to choose too: style (its style line is meant to replace theirs; style given is then only a reference) and voice (for a new voice, use gender in make_song). Each write is kept in the user\u2019s draft for the artist (get_song_creation_draft), write_id naming it, with what was picked put in the draft too. credits: song.write_lyrics.credits from get_options, as shown to the user (a few credits a write). Needs a plan.',
    method: "POST",
    path: "/api/v1/song-lyrics",
    scopes: ["music:write"],
    input: z12.object({
      artist_id: z12.string().min(1).describe("The artist (or project) the song is for"),
      idea: z12.string().trim().min(3).max(SONG_IDEA_MAX).describe("What the song is about, in the user\u2019s words"),
      language: z12.string().regex(/^[a-z]{2,3}$/).optional().describe("ISO 639-1 code (default: the idea\u2019s language)"),
      model: z12.enum(SONG_MODEL_IDS).optional().describe("The model the song will be made with (sizes the lyrics)"),
      style: z12.string().trim().max(SONG_STYLE_MAX).optional().describe("The style, when the user has one"),
      pick: z12.object({ style: z12.boolean().optional().describe("The director picks the style, replacing the user\u2019s"), voice: z12.boolean().optional().describe("The director picks female or male, for a new voice") }).strict().optional().describe("What the director also picks"),
      credits: z12.number().int().min(0).describe("song.write_lyrics.credits from get_options")
    }),
    readOnly: false,
    destructive: false,
    idempotent: false,
    cli: ["songs", "write-lyrics"],
    mcp: "write_song_lyrics",
    example: { artist_id: "artist_\u2026", idea: "Last train missed, dancing on the platform at midnight", language: "fr", pick: { style: true, voice: true }, credits: 3 }
  },
  {
    id: "song_creations.quote",
    group: "songs",
    title: "Price a new song",
    summary: "What making a song costs: its takes from a model",
    description: "The same body as make_song without credits. credits is for every take (one take: a different song from the same request); tell the user before make_song and send the same credits. Refused (422) when the model can\u2019t do what is asked (its length, lyrics too long, the artist\u2019s voice with a model that can\u2019t sing in it).",
    method: "POST",
    path: "/api/v1/song-creations/quote",
    scopes: ["music:read", "music:write"],
    input: z12.object({
      artist_id: z12.string().min(1).describe("The artist (or project) the song is for"),
      model: z12.enum(SONG_MODEL_IDS).optional().describe("A song model from get_options song.models (default: song.default_model)"),
      lyrics: z12.object({ source: z12.enum(["mine", "written", "none"]).describe("mine: the user\u2019s lyrics; written: from write_song_lyrics; none: an instrumental"), text: z12.string().max(5e3).optional().describe("The lyrics, sections in square brackets") }).describe("The lyrics, or none for an instrumental"),
      title: z12.string().trim().max(SONG_TITLE_MAX).optional().describe("The song\u2019s title (default: from the lyrics, else Untitled)"),
      style: z12.string().trim().min(1).max(SONG_STYLE_MAX).describe("Genre, mood, tempo, instruments; never another artist\u2019s name"),
      voice: z12.object({ use: z12.enum(["artist", "new"]).optional().describe("artist: the artist\u2019s own Voice (get_artist_voice; only models with voice-clone); new: a new voice (default)"), gender: z12.enum(SONG_VOICE_GENDERS).optional().describe("A new voice: female, male or any (default)") }).optional().describe("Whose voice sings (ignored for an instrumental)"),
      length: z12.union([z12.literal("auto"), z12.number().int()]).optional().describe("Seconds, one of the model\u2019s lengths, or auto (default)"),
      takes: z12.number().int().min(SONG_TAKES.min).max(SONG_TAKES.max).optional().describe("How many takes, 1 to 4 (default 2)")
    }),
    readOnly: true,
    destructive: false,
    idempotent: true,
    cli: ["songs", "quote-new"],
    mcp: "quote_new_song"
  },
  {
    id: "song_creations.create",
    group: "songs",
    title: "Make a song",
    summary: "Kinetune makes a new song for an artist with an AI music model: 1 to 4 takes",
    description: "Each take is a different song from the same request; each that comes back (about a minute) is an ordinary song of the artist (audio_source made, made: what it was made with), analysed like an upload and ready for videos, Canvas and covers. Only takes made are charged. Poll get_song_creation. credits: quote_new_song\u2019s credits, as shown to the user. Needs a plan.",
    method: "POST",
    path: "/api/v1/song-creations",
    scopes: ["music:write"],
    input: z12.object({
      artist_id: z12.string().min(1).describe("The artist (or project) the song is for"),
      model: z12.enum(SONG_MODEL_IDS).optional().describe("A song model from get_options song.models"),
      lyrics: z12.object({ source: z12.enum(["mine", "written", "none"]).describe("mine, written (write_song_lyrics) or none (an instrumental)"), text: z12.string().max(5e3).optional().describe("The lyrics, sections in square brackets") }).describe("The lyrics, or none"),
      title: z12.string().trim().max(SONG_TITLE_MAX).optional().describe("The song\u2019s title"),
      style: z12.string().trim().min(1).max(SONG_STYLE_MAX).describe("Genre, mood, tempo, instruments; never another artist\u2019s name"),
      voice: z12.object({ use: z12.enum(["artist", "new"]).optional().describe("artist (the artist\u2019s Voice) or new (default)"), gender: z12.enum(SONG_VOICE_GENDERS).optional().describe("A new voice: female, male or any") }).optional().describe("Whose voice sings"),
      length: z12.union([z12.literal("auto"), z12.number().int()]).optional().describe("Seconds, one of the model\u2019s lengths, or auto (always auto in the artist\u2019s voice on a model without voice-length)"),
      takes: z12.number().int().min(SONG_TAKES.min).max(SONG_TAKES.max).optional().describe("How many takes, 1 to 4 (default 2)"),
      credits: z12.number().int().min(0).describe("credits from quote_new_song")
    }),
    readOnly: false,
    destructive: true,
    idempotent: false,
    cli: ["songs", "make"],
    mcp: "make_song",
    example: { artist_id: "artist_\u2026", model: "mureka-v9-5", lyrics: { source: "mine", text: "[Verse]\n\u2026\n[Chorus]\n\u2026" }, style: "French pop, warm synths, 104 BPM", voice: { use: "new", gender: "female" }, takes: 2, credits: 146 }
  },
  {
    id: "song_creations.get",
    group: "songs",
    title: "Get a song being made",
    summary: "A song creation\u2019s status and its takes, each with the song it became",
    description: "status: queued, making (takes arrive one by one), done (at least one take made) or failed (nothing charged; error says why). takes[].status: making, done (song: the new song) or failed (not charged).",
    method: "GET",
    path: "/api/v1/song-creations/{creation_id}",
    scopes: ["music:read", "videos:read"],
    input: z12.object({ creation_id: z12.string().min(1).describe("The creation id (songmake_\u2026)") }),
    readOnly: true,
    destructive: false,
    idempotent: true,
    cli: ["songs", "creation"],
    mcp: "get_song_creation"
  },
  {
    id: "song_creations.list",
    group: "songs",
    title: "List songs made",
    summary: "An artist\u2019s song creations, newest first, a page at a time",
    description: "Each with its request and takes. next_cursor: pass as cursor for the next page.",
    method: "GET",
    path: "/api/v1/song-creations",
    scopes: ["music:read", "videos:read"],
    input: z12.object({ artist_id: z12.string().optional().describe("Only this artist\u2019s"), limit: z12.number().int().min(1).max(50).optional().describe("How many (default 20)"), cursor: z12.string().optional().describe("next_cursor from the page before") }),
    readOnly: true,
    destructive: false,
    idempotent: true,
    cli: ["songs", "creations"],
    mcp: "list_song_creations"
  },
  {
    id: "song_drafts.get",
    group: "songs",
    title: "Get a song draft",
    summary: "The user\u2019s Create a song draft for an artist, with every lyrics write kept",
    description: "One per person and artist, so nothing typed or paid for is lost. form: the fields as they left them (null when there is no draft). writes: every write_song_lyrics kept, newest first (10 at most), each with its idea, title, lyrics, style, language and credits; form.write_id names the one in use. Deleted when a song is made for the artist, on delete_song_creation_draft, or after 30 days.",
    method: "GET",
    path: "/api/v1/artists/{artist_id}/song-draft",
    scopes: ["music:read", "music:write"],
    input: z12.object({ artist_id: z12.string().min(1).describe("The artist (or project) the draft is for") }),
    readOnly: true,
    destructive: false,
    idempotent: true,
    cli: ["songs", "new-draft"],
    mcp: "get_song_creation_draft"
  },
  {
    id: "song_drafts.save",
    group: "songs",
    title: "Save a song draft",
    summary: "Saves the user\u2019s Create a song fields for an artist, to pick up later",
    description: "Replaces the form; the kept writes stay. Every field is optional (a draft is unfinished). Nothing is made or charged.",
    method: "PATCH",
    path: "/api/v1/artists/{artist_id}/song-draft",
    scopes: ["music:write"],
    input: z12.object({
      artist_id: z12.string().min(1).describe("The artist (or project) the draft is for"),
      form: z12.object({
        model: z12.enum(SONG_MODEL_IDS).optional().describe("A song model from get_options song.models"),
        lyrics_source: z12.enum(["mine", "written", "none"]).optional().describe("mine, written (write_song_lyrics) or none (an instrumental)"),
        idea: z12.string().max(SONG_IDEA_MAX).optional().describe("What the song is about, for write_song_lyrics"),
        lyrics: z12.string().max(5e3).optional().describe("The lyrics, sections in square brackets"),
        title: z12.string().max(SONG_TITLE_MAX).optional().describe("The song\u2019s title"),
        style: z12.array(z12.string().max(80)).max(12).optional().describe("Style words: genre, mood, tempo, instruments"),
        voice: z12.object({ use: z12.enum(["artist", "new"]).optional().describe("artist (the artist\u2019s Voice) or new"), gender: z12.enum(SONG_VOICE_GENDERS).optional().describe("A new voice: female, male or any") }).optional().describe("Whose voice sings"),
        length: z12.union([z12.literal("auto"), z12.number().int()]).optional().describe("Seconds, one of the model\u2019s lengths, or auto (always auto in the artist\u2019s voice on a model without voice-length)"),
        takes: z12.number().int().min(SONG_TAKES.min).max(SONG_TAKES.max).optional().describe("How many takes, 1 to 4"),
        write_id: z12.string().optional().describe("The kept write the lyrics came from (get_song_creation_draft writes[].id)")
      }).describe("The Create a song fields")
    }),
    readOnly: false,
    destructive: true,
    idempotent: true,
    cli: ["songs", "save-new-draft"],
    mcp: "save_song_creation_draft"
  },
  {
    id: "song_drafts.delete",
    group: "songs",
    title: "Delete a song draft",
    summary: "Starts the user\u2019s Create a song for an artist over; its kept lyrics writes go with it",
    description: "Only when the user asks: the writes kept in it (paid for) are deleted too. Songs already made are never touched. Answers deleted.",
    method: "DELETE",
    path: "/api/v1/artists/{artist_id}/song-draft",
    scopes: ["music:write"],
    input: z12.object({ artist_id: z12.string().min(1).describe("The artist (or project) the draft is for") }),
    readOnly: false,
    destructive: true,
    idempotent: true,
    cli: ["songs", "delete-new-draft"],
    mcp: "delete_song_creation_draft"
  },
  {
    id: "voices.get",
    group: "artists",
    title: "Get an artist\u2019s voice",
    summary: "The artist\u2019s Voice for songs Kinetune makes, the style their songs suggest, and what setting one up costs",
    description: 'voice: null when none (many artists never need one: instrumentals, one-off songs). status: preparing, ready (songs can be sung in it with voice.use "artist" on a model with voice-clone) or failed. phrase: what a real singer says aloud when setting up their voice. credits: by source.',
    method: "GET",
    path: "/api/v1/artists/{artist_id}/voice",
    scopes: ["music:read"],
    input: z12.object({ artist_id: z12.string().min(1).describe("The artist id") }),
    readOnly: true,
    destructive: false,
    idempotent: true,
    cli: ["artists", "voice"],
    mcp: "get_artist_voice"
  },
  {
    id: "voices.create",
    group: "artists",
    title: "Set up an artist\u2019s voice",
    summary: "Keeps 15-30 seconds of the artist\u2019s voice so songs Kinetune makes can be sung in it",
    description: "source: song (song_id: one of their analysed songs; the lead vocal is separated and the best 25 seconds kept), take (song_id: a made take whose voice they like, for an AI artist) or upload (upload_url: 15 to 30 seconds of the voice alone). ai_made: ask the user whether this is an AI-made voice or a real person's; never guess. A real voice needs consent: confirmed true only when the user says it is their own voice or they have the singer's written permission, and phrase_url, the singer saying the phrase from get_artist_voice. It replaces the voice they had once ready. credits: from get_artist_voice, as shown to the user. Needs a plan.",
    method: "POST",
    path: "/api/v1/artists/{artist_id}/voice",
    scopes: ["music:write"],
    input: z12.object({
      artist_id: z12.string().min(1).describe("The artist id"),
      source: z12.enum(["song", "take", "upload"]).describe("Where the voice comes from"),
      song_id: z12.string().optional().describe("source song or take: the song"),
      upload_url: z12.string().url().optional().describe("source upload: 15-30 s of the voice alone (create_upload\u2019s file_url)"),
      ai_made: z12.boolean().describe("true: an AI-made voice; false: a real person\u2019s (needs consent)"),
      consent: z12.object({
        confirmed: z12.boolean().describe("The user says it is their own voice or they have the singer\u2019s written permission"),
        phrase_url: z12.string().url().optional().describe("The singer saying the phrase from get_artist_voice (create_upload\u2019s file_url)")
      }).optional().describe("A real voice\u2019s consent"),
      credits: z12.number().int().min(0).describe("credits from get_artist_voice for this source")
    }),
    readOnly: false,
    destructive: true,
    idempotent: false,
    cli: ["artists", "set-voice"],
    mcp: "set_artist_voice"
  },
  {
    id: "voices.delete",
    group: "artists",
    title: "Forget an artist\u2019s voice",
    summary: "Deletes the artist\u2019s Voice; songs already made keep their sound",
    description: "The sample and the spoken phrase are deleted and every provider\u2019s copy dropped.",
    method: "DELETE",
    path: "/api/v1/artists/{artist_id}/voice",
    scopes: ["music:write"],
    input: z12.object({ artist_id: z12.string().min(1).describe("The artist id") }),
    readOnly: false,
    destructive: true,
    idempotent: true,
    cli: ["artists", "forget-voice"],
    mcp: "delete_artist_voice"
  },
  {
    id: "covers.list",
    group: "songs",
    title: "List a song\u2019s covers",
    summary: "Every cover the song has had, made or uploaded, the one in use marked, and what making more costs",
    description: "Newest first; each cover is kept until deleted (delete_cover). in_use is the cover the song uses; any other can be put back in use (use_cover). A made cover (source made, ai_made true) has the idea it came from (title, pitch, style, director_pick). download_url saves its full size (full_size px square: 3000 for a made cover). rounds: covers being made now (make_cover), and the newest round if it failed. can.plan: making covers needs a paid plan; can.ready: the song is analysed; can.artist: the artist can be on a cover (they have a character). price.counts: the credits for 1 to 4 covers; price.redraw: redrawing one with a note. artist_look: the colours and typeface the artist's covers keep, once their first made cover is used.",
    method: "GET",
    path: "/api/v1/songs/{song_id}/covers",
    scopes: ["music:read", "videos:read"],
    input: z12.object({ song_id: songId }),
    readOnly: true,
    destructive: false,
    idempotent: true,
    cli: ["covers", "list"],
    mcp: "list_song_covers"
  },
  {
    id: "covers.quote",
    group: "songs",
    title: "Price covers",
    summary: "What a round of 1 to 4 covers costs, and a redraw",
    description: "credits: what a round of count covers costs now (the direction once, each cover on top); redraw_credits: redrawing one cover with a note. Tell the user before make_cover or redraw_cover, and send the same credits.",
    method: "GET",
    path: "/api/v1/cover-requests/quote",
    scopes: ["music:read", "videos:read"],
    input: z12.object({ count: z12.number().int().min(COVER_COUNT.min).max(COVER_COUNT.max).optional().describe("How many covers (1 to 4, default 1)") }),
    readOnly: true,
    destructive: false,
    idempotent: true,
    cli: ["covers", "quote"],
    mcp: "quote_cover"
  },
  {
    id: "covers.make",
    group: "songs",
    title: "Make covers",
    summary: "Kinetune\u2019s cover art director makes 1 to 4 covers for a song, each a different idea",
    description: `The director reads the song (its meaning, never a lyric drawn literally), the user's choices and the artist's character, and the image model draws each cover; each is checked (no letters in the picture, reads as a thumbnail) and kept on the song (list_song_covers) as it is drawn, in about a minute. Only covers that pass are charged; the song keeps its cover until the user picks one (use_cover). style: how it is made (auto: the director picks); vibes: up to ${COVER_VIBES_MAX} moods (dark, sad, hood, luxury\u2026); artist: auto (the director decides), always (needs their character), never; when the song is about two people (a love song, a duet) the director may show the other person beside the artist, partly or fully, always an invented person, never a real likeness (never with artist never); idea: the user's own words; words: none, title, or artist_title, lettered into the cover in the artist's typeface and read back letter by letter, always spelled as the song (the type style needs words); look: overrides the artist's colours and typeface. Ask the user for their choices rather than guessing, and quote first (quote_cover): credits must match. Needs a paid plan (402 plan_required) and an analysed song (409 song_not_ready); one round per song at a time (409 covers_in_progress).`,
    method: "POST",
    path: "/api/v1/cover-requests",
    scopes: ["music:write", "videos:write"],
    input: z12.object({
      song_id: songId,
      count: z12.number().int().min(COVER_COUNT.min).max(COVER_COUNT.max).optional().describe("How many covers, each a different idea (1 to 4, default 1)"),
      style: z12.enum(COVER_STYLE_IDS).optional().describe("How it is made (default auto: the director picks)"),
      vibes: z12.array(z12.enum(COVER_VIBE_IDS)).max(COVER_VIBES_MAX).optional().describe("Up to two moods or worlds"),
      artist: z12.enum(COVER_ARTIST_MODES).optional().describe("Who is on it: auto (the director decides), always (the artist), never (no one). With the artist, a song about two people may also show the other person, always invented"),
      idea: z12.string().trim().max(COVER_IDEA_MAX).optional().describe("The user's idea, in their words"),
      words: z12.enum(COVER_WORDS).optional().describe("Words on the cover, spelled exactly as the song: none (default), title, artist_title"),
      look: CoverLookSchema.optional().describe("The artist's colours (hex) and typeface for this round"),
      credits: z12.number().int().positive().describe("credits from quote_cover for this count, as shown to the user")
    }),
    readOnly: false,
    destructive: false,
    idempotent: false,
    cli: ["covers", "make"],
    mcp: "make_cover",
    example: { song_id: "song_\u2026", count: 2, style: "auto", vibes: ["sad"], words: "none", credits: 190 }
  },
  {
    id: "covers.get",
    group: "songs",
    title: "Get a round of covers",
    summary: "Each idea with its cover once drawn",
    description: "status: queued, drawing (covers appear as they are drawn), drawn, or failed (nothing charged; error says why). covers[].status: drawing, ready (cover: the cover kept on the song) or failed (it failed its check twice; not charged). credits: what the round cost.",
    method: "GET",
    path: "/api/v1/cover-requests/{request_id}",
    scopes: ["music:read", "videos:read"],
    input: z12.object({ request_id: z12.string().min(1).describe("The round id (coverreq_\u2026)") }),
    readOnly: true,
    destructive: false,
    idempotent: true,
    cli: ["covers", "get"],
    mcp: "get_cover_request"
  },
  {
    id: "covers.redraw",
    group: "songs",
    title: "Redraw a cover",
    summary: "Draws one cover of a round again with the user\u2019s note",
    description: 'Keeps the idea and changes what the note asks ("warmer, the moon bigger"). A new round of one cover; the cover it came from stays on the song. credits: redraw_credits from quote_cover, as shown to the user. Needs a paid plan.',
    method: "POST",
    path: "/api/v1/cover-requests/{request_id}/draw",
    scopes: ["music:write", "videos:write"],
    input: z12.object({
      request_id: z12.string().min(1).describe("The round the cover came from (coverreq_\u2026)"),
      cover_id: z12.string().min(1).describe("The cover to redraw (cover_\u2026)"),
      note: z12.string().trim().min(1).max(COVER_NOTE_MAX).describe("What to change, in the user's words"),
      credits: z12.number().int().positive().describe("redraw_credits from quote_cover")
    }),
    readOnly: false,
    destructive: false,
    idempotent: false,
    cli: ["covers", "redraw"],
    mcp: "redraw_cover"
  },
  {
    id: "covers.use",
    group: "songs",
    title: "Use a cover",
    summary: "Puts one of the song\u2019s covers in use",
    description: "Everything made from now on uses it; videos already made keep theirs. A made cover's colours and typeface become the artist's look for their next covers. Refused (409 song_busy) while a video of the song is being made. No plan needed.",
    method: "POST",
    path: "/api/v1/songs/{song_id}/covers/{cover_id}/use",
    scopes: ["music:write", "videos:write"],
    input: z12.object({ song_id: songId, cover_id: z12.string().min(1).describe("The cover id (cover_\u2026)") }),
    readOnly: false,
    destructive: false,
    idempotent: true,
    cli: ["covers", "use"],
    mcp: "use_cover"
  },
  {
    id: "covers.delete",
    group: "songs",
    title: "Delete a cover",
    summary: "Deletes one of the song\u2019s covers for good",
    description: "Its files go too. Deleting the cover in use leaves the song without one (409 song_busy while a video of the song is being made). Ask the user first.",
    method: "DELETE",
    path: "/api/v1/songs/{song_id}/covers/{cover_id}",
    scopes: ["music:write", "videos:write"],
    input: z12.object({ song_id: songId, cover_id: z12.string().min(1).describe("The cover id (cover_\u2026)") }),
    readOnly: false,
    destructive: true,
    idempotent: true,
    cli: ["covers", "delete"],
    mcp: "delete_cover"
  },
  {
    id: "songs.archive",
    group: "songs",
    title: "Archive a song",
    summary: "Remove a song (its videos stay)",
    description: "",
    method: "DELETE",
    path: "/api/v1/songs/{song_id}",
    scopes: ["music:write", "videos:write"],
    input: z12.object({ song_id: songId }),
    readOnly: false,
    destructive: true,
    idempotent: true,
    cli: ["songs", "archive"],
    mcp: "archive_song"
  },
  {
    id: "songs.analysis",
    group: "songs",
    title: "Get a song\u2019s analysis",
    summary: "Word-timed lyrics, tempo, beats, sections, hook and the parts a video can be cut to",
    description: 'parts lists where a video can start and end without cutting a word: each section (Verse 1, Chorus 1\u2026), clips of about 15 seconds cut between the lines of long sections (kind "clip", parent: its section) and each verse with the chorus after it (kind "pair"); pass a part\u2019s start and end as a video\u2019s trim (start_seconds, end_seconds), picking one at least as long as the video type\u2019s minimum (a lyric video 8 seconds, a music video 15). default_part is the one the app starts on: the sung part nearest 15 seconds. lyrics.text is the song\u2019s lyrics to edit: yours as you gave them, or the transcription a line per phrase (lyrics.yours says which). The analysis also listens for who sings: map.voices lists where someone other than the lead artist sings (voice "other": another solo voice; "group": a choir, a crowd or backing singers), and those words carry backing: true (music videos keep them off camera, never lip-synced by the artist); map.instrumental is true when no vocals were heard. A song analyzed before voices were heard has no map.voices until its first music video plan listens to it. While the analysis runs it answers its status and audio_url, so the song plays before its analysis is in.',
    method: "GET",
    path: "/api/v1/songs/{song_id}/analysis",
    scopes: ["music:read", "videos:read"],
    input: z12.object({ song_id: songId, min_seconds: z12.number().min(8).max(600).optional().describe("The parts for a video at least this long: a music video 15 (its clips are cut no shorter). Default 8, a lyric video") }),
    readOnly: true,
    destructive: false,
    idempotent: true,
    cli: ["songs", "analysis"],
    mcp: "get_song_analysis"
  },
  {
    id: "songs.reanalyze",
    group: "songs",
    title: "Analyze a song again",
    summary: "Retry a failed analysis",
    description: "",
    method: "POST",
    path: "/api/v1/songs/{song_id}/analysis",
    scopes: ["music:write", "videos:write"],
    input: z12.object({ song_id: songId }),
    readOnly: false,
    destructive: false,
    idempotent: true,
    cli: ["songs", "reanalyze"],
    mcp: "reanalyze_song"
  },
  {
    id: "songs.set_lyrics",
    group: "songs",
    title: "Set a song\u2019s lyrics",
    summary: "Give a song its own lyrics, or replace them",
    description: `${LYRICS} (409, the song unchanged). They are checked right away (analysis.lyrics in the answer says what changed), or once the analysis finishes if it hasn\u2019t (202). Videos made from then on use them; videos already made stay as they are.`,
    method: "POST",
    path: "/api/v1/songs/{song_id}/lyrics",
    scopes: ["music:write", "videos:write"],
    input: z12.object({ song_id: songId, lyrics: z12.string().min(1).max(1e5).describe("The lyrics: text, or an SRT, WebVTT or LRC file\u2019s contents") }),
    textFiles: ["lyrics"],
    readOnly: false,
    destructive: true,
    idempotent: true,
    cli: ["songs", "set-lyrics"],
    mcp: "set_song_lyrics"
  },
  {
    id: "songs.clear_lyrics",
    group: "songs",
    title: "Remove a song\u2019s lyrics",
    summary: "Go back to the transcribed words",
    description: "Videos made from then on show the words as transcribed.",
    method: "DELETE",
    path: "/api/v1/songs/{song_id}/lyrics",
    scopes: ["music:write", "videos:write"],
    input: z12.object({ song_id: songId }),
    readOnly: false,
    destructive: true,
    idempotent: true,
    cli: ["songs", "clear-lyrics"],
    mcp: "clear_song_lyrics"
  },
  {
    id: "songs.set_words",
    group: "songs",
    title: "Set a song\u2019s timed words",
    summary: "Fix words and their timing by hand: text, start, end and line breaks",
    description: "The song\u2019s words as the videos show them, edited by hand: get them from get_song_analysis (words), change what is wrong (a word\u2019s text, where it starts or ends, line: true on the first word of each line, a word removed or added) and send them all back. Sorted by start, never overlapping, inside the song, up to 5000 words of 1 to 60 characters. Saved as they are (nothing is timed again): analysis.lyrics.edited_at says when, and set_song_lyrics or clear_song_lyrics later times every word from the audio again. A video can censor swear words on its own (display.censor). Videos made from then on use them; videos already made stay as they are. 409 while the song is being analysed.",
    method: "POST",
    path: "/api/v1/songs/{song_id}/words",
    scopes: ["music:write", "videos:write"],
    input: z12.object({ song_id: songId, words: z12.array(z12.object({
      text: z12.string().min(1).max(60),
      start: z12.number().min(0).describe("Seconds into the song"),
      end: z12.number().describe("Seconds into the song, after start"),
      line: z12.boolean().optional().describe("true on the first word of a line"),
      backing: z12.boolean().optional().describe("Sung by other voices, not the lead (kept from the analysis)")
    }).strict()).min(1).max(5e3).describe("Every word of the song, in order") }),
    readOnly: false,
    destructive: true,
    idempotent: true,
    cli: ["songs", "set-words"],
    mcp: "set_song_words"
  },
  {
    id: "songs.transcription_price",
    group: "songs",
    title: "Price of transcribing a song again",
    summary: "What listening to a song again costs, in credits",
    description: "credits: what transcribe_song costs now for this song (it follows the song\u2019s length and the transcription model in use).",
    method: "GET",
    path: "/api/v1/songs/{song_id}/transcription",
    scopes: ["music:read", "videos:read"],
    input: z12.object({ song_id: songId }),
    readOnly: true,
    destructive: false,
    idempotent: true,
    cli: ["songs", "transcription-price"],
    mcp: "get_transcription_price"
  },
  {
    id: "songs.transcribe",
    group: "songs",
    title: "Transcribe a song again",
    summary: "Listen to a song again, for a few credits",
    description: 'Costs credits: tell the user the price (get_transcription_price) and send it as credits only after their go. The song is listened to again with Kinetune\u2019s current transcription model, in language when given (the language it is sung in, e.g. "fr"; use it when the words came out in the wrong language). Their own lyrics (set_song_lyrics) stay and are timed to the new hearing; without them, the new words are the song\u2019s. Timing fixed by hand (set_song_words) is replaced. Takes up to a minute or two. 409 with the new price when credits differ, 402 without enough credits, 422 when no words were heard (nothing charged), 429 when it was just done.',
    method: "POST",
    path: "/api/v1/songs/{song_id}/transcription",
    scopes: ["music:write", "videos:write"],
    input: z12.object({
      song_id: songId,
      credits: z12.number().int().min(0).optional().describe("The price you were shown (get_transcription_price)"),
      language: z12.string().max(20).nullable().optional().describe('The language it is sung in, e.g. "fr"; omitted: the one the analysis found'),
      vocals: z12.boolean().optional().describe("true: the user says a song the analysis heard as instrumental has vocals; it is listened to for its words, and once some are heard it is a song with vocals (nothing is charged if none are). Only with the user's word")
    }),
    readOnly: false,
    destructive: true,
    idempotent: false,
    cli: ["songs", "transcribe"],
    mcp: "transcribe_song"
  },
  {
    id: "songs.edit_brief",
    group: "songs",
    title: "Correct a song\u2019s brief",
    summary: "Rewrite what the song is about, in the user\u2019s words",
    description: `The brief (get_song: brief) is what every director reads before making anything for the song: its theme, the story under it, how the feeling moves through its sections (mood_arc), the setting it evokes and its tone. When it reads the song wrong ("it\u2019s about my father, not a breakup"), send the fields to change; the others stay. mood_arc replaces the whole list (a section with an empty feeling is dropped); null or "" clears tone, story or setting; theme can\u2019t be emptied. Plain text, on one line each. The correction is the user\u2019s: brief.edited is true, every video, Canvas and cover made from then on reads it, and nothing replaces it (new lyrics or a new analysis keep it) until rewrite_song_brief. 409 while a song without a brief yet is sent no theme.`,
    method: "PATCH",
    path: "/api/v1/songs/{song_id}/brief",
    scopes: ["music:write", "videos:write"],
    input: z12.object({
      song_id: songId,
      theme: z12.string().max(SONG_BRIEF_LIMITS.theme).optional().describe("What the song is about, in a sentence"),
      tone: z12.string().max(SONG_BRIEF_LIMITS.tone).nullable().optional().describe("Its register, in a few words (tender, comic parody, defiant\u2026)"),
      story: z12.string().max(SONG_BRIEF_LIMITS.story).nullable().optional().describe("The story or situation under the words: who it is about, what happens"),
      setting: z12.string().max(SONG_BRIEF_LIMITS.setting).nullable().optional().describe("An era, a place or a scene it evokes"),
      mood_arc: z12.array(z12.object({
        section: z12.string().min(1).max(SONG_BRIEF_LIMITS.section).describe("The section, as the brief names it (Verse 1, Chorus 2\u2026)"),
        feeling: z12.string().max(SONG_BRIEF_LIMITS.feeling).describe("The feeling there, in a few words")
      })).max(SONG_BRIEF_LIMITS.sections).optional().describe("How the feeling moves through the song, section by section: replaces the whole list")
    }),
    readOnly: false,
    destructive: true,
    idempotent: true,
    cli: ["songs", "edit-brief"],
    mcp: "edit_song_brief",
    output: { name: "SongBrief", schema: SongBriefSchema },
    example: { song_id: "song_\u2026", theme: "A daughter talking to her late father about the life he missed" }
  },
  {
    id: "songs.remake_brief",
    group: "songs",
    title: "Rewrite a song\u2019s brief from the song",
    summary: "Drop the user\u2019s correction and read the song again",
    description: "Writes the brief again from the song as it is now (its lyrics and analysis), in the background: the answer has status writing; poll get_song until brief.status is ready, usually within half a minute. The user\u2019s correction (brief.edited) is dropped, so ask first. Free; a few times a day per song (429 past that). 409 while the song is being analysed.",
    method: "POST",
    path: "/api/v1/songs/{song_id}/brief",
    scopes: ["music:write", "videos:write"],
    input: z12.object({ song_id: songId }),
    readOnly: false,
    destructive: true,
    idempotent: false,
    cli: ["songs", "rewrite-brief"],
    mcp: "rewrite_song_brief",
    output: { name: "SongBrief", schema: SongBriefSchema }
  },
  /* The person's draft: what an agent builds, the card plays and the editor opens */
  {
    id: "songs.video_draft.get",
    group: "clips",
    title: "Open the video draft",
    summary: "The person's lyric video or Canvas draft for a song: its clips, cut and exact request",
    description: "The draft the studio's editor keeps for this song (one per person and kind; when there is none, the one the song's rules make, saved on its first change: id and editor_url are null until then). Answers the lyric style, picture, sources (Stock moods, folders), recipe (density, transitions, grade, effects, shape, fill, speed), seed, format and section, and cuts: every clip of the cut in order (cut 1, 2, \u2026; its time, clip_id, source, poster_url and the transition into it). request is exactly what it makes: pass it to quote_lyric_video or quote_canvas, then create with the quote_id. editor_url opens it in the editor. Change it with edit_video_draft. Free (no AI).",
    method: "GET",
    path: "/api/v1/songs/{song_id}/video-draft",
    scopes: ["videos:read", "videos:write"],
    input: z12.object({ song_id: songId, type: z12.enum(["lyric-video", "canvas"]).optional().describe("lyric-video (default) or canvas") }),
    readOnly: true,
    destructive: false,
    idempotent: true,
    cli: ["drafts", "get"],
    mcp: "get_video_draft",
    example: { song_id: "song_\u2026", type: "lyric-video" }
  },
  {
    id: "songs.video_draft.edit",
    group: "clips",
    title: "Change the video draft",
    summary: "Change the person's lyric video or Canvas draft: style, clips, a clip at a cut, transitions, grade, effects, format",
    description: "Changes the draft get_video_draft answers, as the editor would, and saves it: the person sees the same draft in the editor (with no change, it only saves it, for editor_url). Send only what changes. Clips: sources (Stock mood ids from get_options clip_moods or browse_clip_mood; the workspace's folders from list_clip_folders, where the person's own uploads and the clips cut from their links land: import_clips), shuffle (other clips on the same cuts), replace [{cut, clip_id}] (one clip at a cut, e.g. one found with similar_clips or list_clips), joins [{cut, transition, seconds, direction, intensity}] (the transition into a cut: get_options transitions, or cut), starts [{cut, at}] (where in its clip a cut starts). Style: lyric_style, behind, visual, visual_strength (how strongly the visual shows over clips, 0.1\u20131; null: the visual's own level; get_video_draft answers the level it shows at). Recipe: density, transitions {style, amount, feel}, grade, grade_amount, effects, shape, fill, speed. format 9:16 or 16:9, trim (null: the whole song), display. Canvas (type canvas): picture clips|cover|visualizer, loop, seconds, cut, motion, visual, light, atmosphere, frame, effects. reset true starts over from the song's rules draft. A change to sources, density, shape, speed, seed, format or section plans a new cut and lets go of clips put in by hand. Answers the draft (cuts, request) like get_video_draft. Free (no AI); only making the video costs, after a quote and the person's yes.",
    method: "PATCH",
    path: "/api/v1/songs/{song_id}/video-draft",
    scopes: ["videos:write"],
    input: z12.object({ song_id: songId, ...VideoDraftEditShape.shape }).superRefine(checkVideoDraftEdit),
    readOnly: false,
    destructive: true,
    idempotent: false,
    cli: ["drafts", "edit"],
    mcp: "edit_video_draft",
    example: { song_id: "song_\u2026", type: "lyric-video", replace: [{ cut: 5, clip_id: "clip_\u2026" }], joins: [{ cut: 6, transition: "whip" }] }
  },
  /* Clips */
  {
    id: "songs.draft",
    group: "clips",
    title: "Get a song's draft lyric video",
    summary: "The lyric style and clips picture Kinetune picks for a song, at once and without AI",
    description: `Everything picked by rules from the song, no AI: lyric_style (as lively as the song, able to keep up with how fast it is sung), background (a clips picture: moods, the feelings of the song's sections from its brief; density from its tempo; transitions from its tempo and loudness; grade and effects from its main feeling; shape, fill, speed), edit.seed, picture (visualizer for a song with nothing sung, else clips), suggested_visual (the visual that suits the song: as lively as it is, in its feeling's light and near its lyric style's colours) and visual (what the draft plays: {"preset": suggested_visual} on the Visualizer picture, null over clips, where a visual is only added when picked). The lyric style brings the type and, unless look.colours names others, the colours; cover_colours are the song's cover's (what colours "cover" draws with; null without a cover) and instrumental says no vocals were heard (its lyric video is a Visualizer: no Short styles are picked for it). The artist's last lyric video brings its lyric_style, behind (words behind the subject) and folders back. Each section of the song's map (get_song_analysis) carries its mood, and the cut draws that section's clips from it. A create_lyric_video that leaves look out makes exactly this. With type canvas: the song's draft Canvas instead (picture: its clips sources and grade, loop drift, seconds 8, edit.seed), what a create_canvas with a clips picture and no sources makes. Change anything before creating.`,
    method: "GET",
    path: "/api/v1/songs/{song_id}/draft",
    scopes: ["videos:read", "videos:write"],
    input: z12.object({ song_id: songId, type: z12.enum(["lyric-video", "canvas"]).optional().describe("lyric-video (default) or canvas") }),
    readOnly: true,
    destructive: false,
    idempotent: true,
    cli: ["songs", "draft"],
    mcp: "get_song_draft"
  },
  {
    id: "clips.list",
    group: "clips",
    title: "List clips",
    summary: "The clips of library moods and your folders, to plan a clips video's cut",
    description: "The ready clips (1\u20135 s each) of as many sources together as your plan allows (get_account limits.clip_sources; more answers 402 plan_required): library moods (get_options clip_moods), and your folders (list_clip_folders). Each has id, source, cut_from (the source video it was cut from: pieces sharing one look alike), duration_seconds, width, height, energy (how much it moves, 0\u20131), brightness, color (its main colour, hex), preview_url (a light MP4), poster_url, subject (null until it is analysed: each clip, once and for everyone, the first time analyze_clips asks for it or a video is made with it: faces, each box as fractions of the poster x, y, w, h, which text keeps clear; aspect; and mask, the subject's silhouette, when it has a matte), subject_clear (whether it has a clear subject, a person or a solid figure, words can go behind; null until analysed), matte_url (null, or an MP4 holding the clip and its subject's mask side by side, or one over the other for a wide clip: made for a clear subject once words go behind it, then the words go behind the subject) and still_url and depth_url (a photo clip's picture and its depth map, white is near: it moves in 3D; null until analysed), loop_score (how well it loops as a Canvas drift, 0\u2013100; 60 and up loops well) and strip_url (ten frames along it, side by side); both null until measured, shortly after import. Send edit.seed and Kinetune draws the clips (with words behind the subject, clips with a clear subject under the sung lines), or plan the cut yourself and send edit.clips.",
    method: "GET",
    path: "/api/v1/clips",
    scopes: ["videos:read", "videos:write", "library:read"],
    input: z12.object({ moods: z12.string().trim().max(260).optional().describe('Mood ids, comma-separated, e.g. "city,golden"'), folders: z12.string().trim().max(300).optional().describe("Folder ids, comma-separated") }),
    readOnly: true,
    destructive: false,
    idempotent: true,
    cli: ["clips", "list"],
    mcp: "list_clips",
    example: { moods: "city" }
  },
  {
    id: "clip_moods.browse",
    group: "clips",
    title: "Browse a Stock collection",
    summary: "The clips inside one Stock collection, a page at a time",
    description: "Stock is the clip library Kinetune keeps for everyone, free: collections in three groups, Feelings (moods, mostly tall), Places & textures (real footage) and Seasons & holidays (a song's draft picks one only when the song is about it). get_options clip_moods lists them. This answers one collection (id, name, group, tall and wide: how many of each shape) and a page of its clips, each with id, width, height, duration_seconds, energy (how much it moves, 0\u20131), brightness, color (its main colour, hex), poster_url, preview_url (a light MP4), credit (who filmed it, where a stock site asks for it), loop_score (how well it loops as a Canvas drift, 0\u2013100, null until measured) and strip_url (frames along it, side by side). shape keeps tall or wide clips only; energy keeps the collection's calmest, middle or liveliest third; sort is best (liveliest first), newest or length. total is how many match, next_offset the next page's offset (null on the last). Pick clips for a video by naming the collection in look.background.sources.moods, or plan the cut with their ids (edit.clips). No credits.",
    method: "GET",
    path: "/api/v1/clip-moods/{mood_id}",
    scopes: ["videos:read", "videos:write", "library:read"],
    input: z12.object({
      mood_id: ClipMoodIdSchema.describe('A Stock collection id (get_options clip_moods), e.g. "city"'),
      shape: z12.enum(CLIP_BROWSE_SHAPES.map((s) => s.value)).optional().describe("both (default), tall or wide"),
      energy: z12.enum(VISUAL_ENERGIES.map((e) => e.value)).optional().describe("all (default), calm, medium or bold: the collection's own thirds"),
      sort: z12.enum(CLIP_SORTS.map((s) => s.value)).optional().describe("best (default, liveliest first), newest or length (longest first)"),
      offset: z12.number().int().min(0).max(1e5).optional().describe("Where the page starts (next_offset of the last page); default 0"),
      limit: z12.number().int().min(1).max(120).optional().describe("Clips a page, 1\u2013120; default 60")
    }),
    readOnly: true,
    destructive: false,
    idempotent: true,
    cli: ["clips", "browse"],
    mcp: "browse_clip_mood",
    example: { mood_id: "city", shape: "tall", sort: "best" }
  },
  {
    id: "clips.rebound",
    group: "clips",
    title: "A clip as a Rebound",
    summary: "A clip played forward, then backward: the file a Canvas Rebound loops",
    description: "9:16, from at for half seconds at speed, then the same backward. Cached beside the clip (the first call takes a few seconds); the render uses the same file, so a Canvas with loop rebound plays exactly what this shows. Answers {url}, signed for a day. No AI and no credits.",
    method: "GET",
    path: "/api/v1/clips/{clip_id}/rebound",
    scopes: ["videos:read", "videos:write"],
    input: z12.object({
      clip_id: z12.string().regex(/^clip_[0-9a-f-]{36}$/).describe("A clip id (clip_\u2026; browse_clip_mood, get_clip_folder or list_clips)"),
      at: z12.number().min(0).max(600).optional().describe("Where in the clip it starts, in seconds; default 0"),
      half: z12.number().min(1.5).max(4).describe("How long it plays forward, 1.5\u20134 seconds (the loop is twice that)"),
      speed: z12.number().min(0.25).max(2).optional().describe("0.25\u20132; default 1"),
      steady: z12.boolean().optional().describe("true: from the clip's stabilised copy (a Canvas with steady on)")
    }),
    readOnly: true,
    destructive: false,
    idempotent: true,
    cli: ["clips", "rebound"],
    mcp: "get_clip_rebound"
  },
  {
    id: "clips.steady",
    group: "clips",
    title: "A clip, steadied",
    summary: "A clip with handheld shake smoothed out: the file a Canvas with steady on plays",
    description: "The clip stabilised (two passes of ffmpeg vidstab), cached beside the clip (the first call takes a few seconds); the render uses the same file, so a Canvas with steady on plays exactly what this shows. Answers {url}, signed for a day. No AI and no credits.",
    method: "GET",
    path: "/api/v1/clips/{clip_id}/steady",
    scopes: ["videos:read", "videos:write"],
    input: z12.object({ clip_id: z12.string().regex(/^clip_[0-9a-f-]{36}$/).describe("A clip id (clip_\u2026; browse_clip_mood, get_clip_folder or list_clips)") }),
    readOnly: true,
    destructive: false,
    idempotent: true,
    cli: ["clips", "steady"],
    mcp: "get_clip_steady"
  },
  {
    id: "clips.loop",
    group: "clips",
    title: "Where a clip loops best",
    summary: "Best spot: where in a clip a Canvas drift window loops best, and its loop score",
    description: "For a window of span seconds that crossfades seam seconds into its start (both in the clip's own time: a drift plays seconds + crossfade of picture at its speed), the start in the clip whose ends look most alike, steady and with no cut inside, and its loop score 0\u2013100. Put the start in the Canvas edit's clips[0].in. Answers {start, score, measured}; a clip not measured yet answers start 0 and score null. Each clip's own score (for a default 8-second drift) is loop_score on list_clips, browse_clip_mood and get_clip_folder. No AI and no credits.",
    method: "GET",
    path: "/api/v1/clips/{clip_id}/loop",
    scopes: ["videos:read", "videos:write"],
    input: z12.object({
      clip_id: z12.string().regex(/^clip_[0-9a-f-]{36}$/).describe("A clip id (clip_\u2026; browse_clip_mood, get_clip_folder or list_clips)"),
      span: z12.number().min(0.5).max(60).describe("How much of the clip the window plays before the loop point, in seconds of the clip"),
      seam: z12.number().min(0).max(4).optional().describe("How much more it plays into the crossfade, in seconds of the clip; default 0.75")
    }),
    readOnly: true,
    destructive: false,
    idempotent: true,
    cli: ["clips", "loop"],
    mcp: "get_clip_loop"
  },
  {
    id: "clips.similar",
    group: "clips",
    title: "More like this",
    summary: "Clips that look and move like one clip, from Stock and your folders",
    description: "Up to limit clips (default 24) from every Stock collection and your own folders that look and move like this one: the same collection or folder counts, then how lively, how bright and the colour, so a clip from another collection can match. Clips cut from the same video show once. Each has the fields of browse_clip_mood plus source (the collection or folder it is in). No AI and no credits. The clip must be in Stock or one of your folders (404 otherwise).",
    method: "GET",
    path: "/api/v1/clips/{clip_id}/similar",
    scopes: ["videos:read", "videos:write", "library:read"],
    input: z12.object({
      clip_id: z12.string().regex(/^clip_[0-9a-f-]{36}$/).describe("A clip id (clip_\u2026; browse_clip_mood, get_clip_folder or list_clips)"),
      limit: z12.number().int().min(1).max(48).optional().describe("How many, 1\u201348; default 24")
    }),
    readOnly: true,
    destructive: false,
    idempotent: true,
    cli: ["clips", "similar"],
    mcp: "similar_clips"
  },
  {
    id: "clips.delete",
    group: "clips",
    title: "Delete a clip",
    summary: "Remove one of your clips",
    description: "Videos already made with it keep it.",
    method: "DELETE",
    path: "/api/v1/clips/{clip_id}",
    scopes: ["videos:write", "library:write"],
    input: z12.object({ clip_id: z12.string().regex(/^clip_[0-9a-f-]{36}$/).describe("A clip id (clip_\u2026)") }),
    readOnly: false,
    destructive: true,
    idempotent: true,
    cli: ["clips", "delete"],
    mcp: "delete_clip"
  },
  {
    id: "clips.move",
    group: "clips",
    title: "Move clips",
    summary: "Move some of your clips into another of your folders",
    description: "clip_ids: your own clips (from get_clip_folder; library clips belong to no folder and never move), folder_id: one of your folders (list_clip_folders). Answers how many moved. Videos already made keep their clips.",
    method: "POST",
    path: "/api/v1/clips/move",
    scopes: ["videos:write", "library:write"],
    input: z12.object({ clip_ids: z12.array(z12.string().max(80)).min(1).max(200).describe("Clip ids (clip_\u2026), 1\u2013200"), folder_id: z12.string().max(80).describe("The folder to move them into (folder_\u2026)") }),
    readOnly: false,
    destructive: false,
    idempotent: true,
    cli: ["clips", "move"],
    mcp: "move_clips",
    example: { clip_ids: ["clip_\u2026"], folder_id: "folder_\u2026" }
  },
  {
    id: "clips.analyze",
    group: "clips",
    title: "Analyse clips",
    summary: "Find the subject and faces of clips a preview shows",
    description: "For a preview you plan yourself (planEdit): send the clip_ids it shows, and behind: true when its words go behind the subject. Each not yet analysed is analysed in the background, once (a few seconds): its subject and faces, a photo's depth map, and with behind its matte when it has a clear subject. list_clips answers what it found once done; a clip analysed once stays analysed, for everyone. At most daily_limit new clips of your own a day (Stock clips don't count) (limited: true held some back until tomorrow); a video made with clips analyses them anyway, with no limit, so you never need this to make one. Free. Answers pending (the clips still being analysed), limited and daily_limit.",
    method: "POST",
    path: "/api/v1/clips/analyze",
    scopes: ["videos:write", "library:write"],
    input: z12.object({ clip_ids: z12.array(z12.string().max(80)).min(1).max(200).describe("The clips the preview shows (clip_\u2026), 1\u2013200"), behind: z12.boolean().optional().describe("Words go behind the subject: make the mattes too") }),
    readOnly: false,
    destructive: false,
    idempotent: true,
    cli: ["clips", "analyze"],
    mcp: "analyze_clips",
    example: { clip_ids: ["clip_\u2026"], behind: true }
  },
  {
    id: "clips.generate",
    group: "clips",
    title: "Generate clips",
    summary: "New pictures or short video clips into your AI folder, from your words, the song or its cover",
    description: "The only paid part of a lyric video's or a Canvas's picture. Send prompt (or from with song_id: the song's brief, or the cover's world with the cover as the model's reference), kind (image or video), shape (tall or wide), count (1\u20134), and optionally with (the artist, or a cast character's kit id: their character sheet keeps them recognizable), quality (standard or high video) and loop (a video that starts and ends on the same frame, kept whole: a seamless Drift for a Canvas). Without credits it answers the price ({quote: {credits, per_item_credits}}) and the prompt it will use, and with from song three ideas built from the song's brief (ideas: each a title, a line, 2\u20133 tags, a prompt, the first best: true; no extra AI call, none while the song has no brief): offer them, and send the picked idea's prompt as prompt; show it, and with the user's yes send the same with credits: they are held and the clips are made in the background. get_clip_folder on the returned folder_id shows each one on its way (imports: status queued, working or failed; stage drawing, animating or cutting; expected_seconds), and each is charged only once it is a clip (a failed one is given back; retry_clip_import tries it again).",
    method: "POST",
    path: "/api/v1/clips/generate",
    scopes: ["videos:write"],
    input: z12.object({
      prompt: z12.string().trim().min(3).max(500).optional().describe('What it shows, e.g. "a diner at 3am, rain on the window". Optional with from'),
      kind: z12.enum(["image", "video"]),
      shape: z12.enum(["tall", "wide"]).optional().describe("Default tall"),
      count: z12.number().int().min(1).max(4).optional().describe("Default 1"),
      song_id: songId.optional().describe("The song it is for (with from or with)"),
      from: z12.enum(["song", "cover"]).optional().describe("Start from the song (its brief) or the cover's world"),
      with: z12.string().max(60).optional().describe("none (default), artist (the song's artist's character) or a cast character's kit id (kit_\u2026)"),
      model: z12.string().optional().describe("Video only: the video model, one of the ids get_options lists in video_models.clips (by its real name, each with its price for one clip). Left out: the default, the first listed"),
      quality: z12.enum(["standard", "high"]).optional().describe("Video only, before models were named: standard is the default model, high the dearest offered. Ignored with model"),
      loop: z12.boolean().optional().describe("Video only: made to loop (starts and ends on the same frame)"),
      style: z12.enum(GENERATE_STYLES).optional().describe("How it moves and feels: calm, cinematic, dreamy or intense (shapes the motion, camera and pace). Left out: as the prompt says"),
      credits: z12.number().int().min(1).optional().describe("The quoted credits, to make them; left out, only the price")
    }),
    readOnly: false,
    destructive: false,
    idempotent: false,
    cli: ["clips", "generate"],
    mcp: "generate_clips"
  },
  {
    id: "clip_imports.retry",
    group: "clips",
    title: "Try a clip import again",
    summary: "Try a failed link, upload, stock or generated clip again",
    description: "For an import get_clip_folder lists as failed. A generated one holds its credits again (at today's price) before it is made.",
    method: "POST",
    path: "/api/v1/clip-imports/{import_id}",
    scopes: ["videos:write"],
    input: z12.object({ import_id: z12.string().regex(/^import_[0-9a-f-]{36}$/).describe("The import id (import_\u2026)") }),
    fixed: { action: "retry" },
    readOnly: false,
    destructive: false,
    idempotent: true,
    cli: ["clips", "retry-import"],
    mcp: "retry_clip_import"
  },
  {
    id: "clip_imports.dismiss",
    group: "clips",
    title: "Dismiss a failed clip import",
    summary: "Take a failed import's tile out of its folder",
    description: "For an import get_clip_folder lists as failed, when it isn't worth trying again (retry_clip_import). Nothing is charged.",
    method: "DELETE",
    path: "/api/v1/clip-imports/{import_id}",
    scopes: ["videos:write"],
    input: z12.object({ import_id: z12.string().regex(/^import_[0-9a-f-]{36}$/).describe("The import id (import_\u2026)") }),
    readOnly: false,
    destructive: true,
    idempotent: true,
    cli: ["clips", "dismiss-import"],
    mcp: "dismiss_clip_import"
  },
  {
    id: "clip_folders.list",
    group: "clips",
    title: "List your clip folders",
    summary: "Your clip folders with how many clips each holds",
    description: "My footage: each folder with id, name, kind (user: yours, where links, uploads, cut videos and stock you found land; ai: what you generate), clips, importing (on their way) and poster_url.",
    method: "GET",
    path: "/api/v1/clip-folders",
    scopes: ["videos:read", "videos:write", "library:read"],
    input: z12.object({}),
    readOnly: true,
    destructive: false,
    idempotent: true,
    cli: ["clip-folders", "list"],
    mcp: "list_clip_folders"
  },
  {
    id: "clip_folders.create",
    group: "clips",
    title: "Make a clip folder",
    summary: "A new folder for your clips",
    description: "A folder in My footage, by name. Anything can be imported into it (import_clips): a link, a file or a stock video found with search_stock.",
    method: "POST",
    path: "/api/v1/clip-folders",
    scopes: ["videos:write", "library:write"],
    input: z12.object({ name: z12.string().trim().min(1).max(60).describe('Its name, e.g. "On stage"') }),
    readOnly: false,
    destructive: false,
    idempotent: false,
    cli: ["clip-folders", "create"],
    mcp: "create_clip_folder"
  },
  {
    id: "clip_folders.get",
    group: "clips",
    title: "Get a clip folder",
    summary: "A folder's clips and the imports still on their way",
    description: "clips (as list_clips) and imports (status queued, working or failed with error; done ones leave the list).",
    method: "GET",
    path: "/api/v1/clip-folders/{folder_id}",
    scopes: ["videos:read", "videos:write", "library:read"],
    input: z12.object({ folder_id: z12.string().regex(/^folder_[0-9a-f-]{36}$/).describe("A clip folder id (folder_\u2026; list_clip_folders)") }),
    readOnly: true,
    destructive: false,
    idempotent: true,
    cli: ["clip-folders", "get"],
    mcp: "get_clip_folder"
  },
  {
    id: "clip_folders.rename",
    group: "clips",
    title: "Rename a clip folder",
    summary: "Rename one of your clip folders",
    description: "",
    method: "PATCH",
    path: "/api/v1/clip-folders/{folder_id}",
    scopes: ["videos:write", "library:write"],
    input: z12.object({ folder_id: z12.string().regex(/^folder_[0-9a-f-]{36}$/).describe("A clip folder id (folder_\u2026; list_clip_folders)"), name: z12.string().trim().min(1).max(60) }),
    readOnly: false,
    destructive: false,
    idempotent: true,
    cli: ["clip-folders", "rename"],
    mcp: "rename_clip_folder"
  },
  {
    id: "clip_folders.delete",
    group: "clips",
    title: "Delete a clip folder",
    summary: "Remove a folder and its clips",
    description: "Videos already made with its clips keep them.",
    method: "DELETE",
    path: "/api/v1/clip-folders/{folder_id}",
    scopes: ["videos:write", "library:write"],
    input: z12.object({ folder_id: z12.string().regex(/^folder_[0-9a-f-]{36}$/).describe("A clip folder id (folder_\u2026; list_clip_folders)") }),
    readOnly: false,
    destructive: true,
    idempotent: true,
    cli: ["clip-folders", "delete"],
    mcp: "delete_clip_folder"
  },
  {
    id: "clip_folders.import",
    group: "clips",
    title: "Import clips",
    summary: "Cut a video into clips in one of your folders: a link, a file or a stock video",
    description: "One of: url (a YouTube, TikTok or Instagram link, up to 20 minutes), file_url (a video or photo sent with create_upload) or stock_id (a stock video from search_stock: it lands in this folder of yours, like any other source). Kinetune cuts it at every scene change into clips of 1\u20135 s, in the background (get_clip_folder shows it on its way). Only use clips you have the rights to. Free with an active plan (402 plan_required without one; get_account: plan.active); counts toward your storage.",
    method: "POST",
    path: "/api/v1/clip-folders/{folder_id}/imports",
    scopes: ["videos:write", "library:write"],
    input: z12.object({
      folder_id: z12.string().regex(/^folder_[0-9a-f-]{36}$/).describe("A clip folder id (folder_\u2026; list_clip_folders)"),
      url: z12.string().url().max(2e3).optional().describe("A YouTube, TikTok or Instagram link"),
      file_url: httpsUrl("a video or photo").optional(),
      stock_id: StockIdSchema.optional().describe("A stock video id (search_stock kind video)")
    }),
    readOnly: false,
    destructive: false,
    idempotent: false,
    cli: ["clip-folders", "import"],
    mcp: "import_clips"
  },
  {
    id: "canvas_presets.list",
    group: "clips",
    title: "List your Canvas presets",
    summary: "Your saved Canvas looks, the latest saved first",
    description: "Each with id, name and look: loop, seconds, cut, crossfade, camera, fade, fill (and fill_colour), speed, grade and grade_amount, effects, light and atmosphere. A look holds no clips or song: to use one, send its fields in a Canvas request (picture fields for the clips settings, loop, seconds, light as {preset}, atmosphere and effects at the top).",
    method: "GET",
    path: "/api/v1/canvas-presets",
    scopes: ["videos:read", "videos:write"],
    input: z12.object({}),
    readOnly: true,
    destructive: false,
    idempotent: true,
    cli: ["canvas-presets", "list"],
    mcp: "list_canvas_presets"
  },
  {
    id: "canvas_presets.save",
    group: "clips",
    title: "Save a Canvas preset",
    summary: "Keep a Canvas look under a name for the next Canvas",
    description: "name (1\u201360 characters) and look (as list_canvas_presets shows it; fields left out take their defaults). The same name again replaces that preset's look. Up to 50 a workspace. Free.",
    method: "POST",
    path: "/api/v1/canvas-presets",
    scopes: ["videos:write"],
    input: z12.object({ name: z12.string().trim().min(1).max(60).describe('Its name, e.g. "Night drive"'), look: CanvasLookSchema }),
    readOnly: false,
    destructive: true,
    idempotent: false,
    cli: ["canvas-presets", "save"],
    mcp: "save_canvas_preset",
    example: { name: "Night drive", look: { loop: "drift", seconds: 8, crossfade: 1, grade: "noir", grade_amount: 0.7, effects: [{ id: "film-grain", amount: 0.5 }], atmosphere: "dust" } }
  },
  {
    id: "canvas_presets.rename",
    group: "clips",
    title: "Rename a Canvas preset",
    summary: "Rename one of your Canvas presets",
    description: "",
    method: "PATCH",
    path: "/api/v1/canvas-presets/{preset_id}",
    scopes: ["videos:write"],
    input: z12.object({ preset_id: z12.string().regex(/^preset_[0-9a-f-]{36}$/).describe("A Canvas preset id (preset_\u2026; list_canvas_presets)"), name: z12.string().trim().min(1).max(60) }),
    readOnly: false,
    destructive: false,
    idempotent: true,
    cli: ["canvas-presets", "rename"],
    mcp: "rename_canvas_preset"
  },
  {
    id: "canvas_presets.delete",
    group: "clips",
    title: "Delete a Canvas preset",
    summary: "Remove one of your Canvas presets",
    description: "Canvases already made with it keep their look.",
    method: "DELETE",
    path: "/api/v1/canvas-presets/{preset_id}",
    scopes: ["videos:write"],
    input: z12.object({ preset_id: z12.string().regex(/^preset_[0-9a-f-]{36}$/).describe("A Canvas preset id (preset_\u2026; list_canvas_presets)") }),
    readOnly: false,
    destructive: true,
    idempotent: true,
    cli: ["canvas-presets", "delete"],
    mcp: "delete_canvas_preset"
  },
  {
    id: "stock.search",
    group: "clips",
    title: "Search stock media",
    summary: "Find stock photos or clips for your clip folders, a Canvas or a kit piece",
    description: `24 results a page. Pass a video's id to import_clips (stock_id) to cut it into your clips, or an item's id as a Canvas's stock_id to use it instead of the director's pick, and credit its creator (credit: author, author_url, source_url and provider, the site it comes from) wherever you show it. Results come from every stock site Kinetune is set up with: ids from the first are digits, others are prefixed ("pixabay:123"); pass them as given. orientation: portrait for 9:16 and 1:1, landscape when 16:9 is among the formats (a Canvas is portrait). Clips too short for the loop are left out: pass seconds for a Canvas. thumbnail_url is a 480 px still, preview_url a 1280 px one (the photo, or the clip's poster), preview_video_url a small MP4 of a clip.`,
    method: "GET",
    path: "/api/v1/stock",
    scopes: ["videos:read", "videos:write", "library:read"],
    input: z12.object({
      kind: z12.enum(["photo", "video"]).describe("photo or video"),
      q: z12.string().trim().min(1).max(100).describe('Search words, e.g. "foggy pine forest"'),
      orientation: z12.enum(["portrait", "landscape"]).optional().describe("Default portrait"),
      page: z12.number().int().min(1).max(50).optional().describe("Default 1; next_page says whether there are more"),
      seconds: z12.number().int().min(5).max(8).optional().describe("Clips for a Canvas of this length (5\u20138); omit otherwise")
    }),
    readOnly: true,
    destructive: false,
    idempotent: true,
    cli: ["stock", "search"],
    mcp: "search_stock",
    example: { kind: "photo", q: "foggy pine forest", orientation: "portrait" }
  },
  /* Quotes and videos */
  {
    id: "quotes.lyric_video",
    group: "videos",
    title: "Quote a lyric video",
    summary: "The exact credits for a lyric video, before anything is charged",
    description: `Returns quote_id, credits (total), credits_per_video and a breakdown, and free: true when, without a plan, it is one of the month's free videos (create_video then holds no credits). ${QUOTE_FIRST} A quote is valid for 30 minutes.`,
    method: "POST",
    path: "/api/v1/quotes",
    scopes: ["videos:write", "videos:read"],
    input: lyricInput,
    fixed: { type: "lyric-video" },
    readOnly: true,
    destructive: false,
    idempotent: true,
    cli: ["quote", "lyric-video"],
    mcp: "quote_lyric_video",
    example: { song_id: "song_\u2026", look: { background: { kind: "clips", sources: { moods: ["city"], folders: [] } } }, aspect_ratios: ["9:16", "16:9"] }
  },
  {
    id: "quotes.canvas",
    group: "videos",
    title: "Quote a Canvas",
    summary: "The exact credits for a Spotify Canvas, before anything is charged",
    description: `Returns quote_id, credits and a breakdown. ${QUOTE_FIRST}`,
    method: "POST",
    path: "/api/v1/quotes",
    scopes: ["videos:write", "videos:read"],
    input: canvasInput,
    fixed: { type: "canvas" },
    readOnly: true,
    destructive: false,
    idempotent: true,
    cli: ["quote", "canvas"],
    mcp: "quote_canvas",
    example: { song_id: "song_\u2026", picture: { kind: "clips", sources: { moods: ["euphoria"], folders: [] } }, loop: "cuts", seconds: 8 }
  },
  {
    id: "music_video_plans.create",
    group: "videos",
    title: "Write a music video shot list",
    summary: "The director's shot list for a music video, the idea and every shot (spends credits)",
    description: "Costs credits, and so does every rewrite with revise: tell the user the price (list_music_video_drafts price.credits) and send it as credits only after their go (a limited number an hour). A video made from it has no creative direction line in its quote: the shot list was paid for. Takes a minute or more (wait false answers at once with the shot list being written, read shot by shot with get_music_video_plan_write). Returns a plan: the concept, the character it keeps the artist from, and its shots (cut between the song's lines, up to about 14 seconds each) with their lyrics and how each comes in (a cut, or carrying on in a continuous take). Show it to the user, rewrite it with revise until they like it, then quote_music_video and create_music_video with its plan_id.",
    method: "POST",
    path: "/api/v1/music-video-plans",
    scopes: ["videos:write"],
    input: musicVideoPlanInput,
    readOnly: false,
    destructive: false,
    idempotent: false,
    cli: ["plan", "music-video"],
    mcp: "plan_music_video",
    output: { name: "MusicVideoPlan", schema: MusicVideoPlanSchema },
    example: { song_id: "song_\u2026", category: "cinematic", aspect_ratio: "9:16", trim: { start_seconds: 32, end_seconds: 96 } }
  },
  {
    id: "music_video_plans.write",
    group: "videos",
    title: "Read a shot list being written",
    summary: "A shot list the director is writing (plan_music_video with wait false): its shots as they are written",
    description: "status: writing, ready or failed. phase: writing, revising (rewriting it to pass the checks) or finishing. title and concept once written; shots: every shot's start_seconds, end_seconds, section and lyrics from the start, and its summary once written (null until then). Once ready, plan_id is the shot list (get_music_video_plan); once failed, error says why (nothing is charged). price.credits: what it costs, charged once ready. One whose writing was cut off reads as failed. The song's shot lists being written are also listed by list_music_video_drafts (writing).",
    method: "GET",
    path: "/api/v1/music-video-plan-writes/{write_id}",
    scopes: ["videos:read", "videos:write"],
    input: z12.object({ write_id: z12.string().regex(/^write_[0-9a-f-]{36}$/).describe("The shot list being written (write_\u2026), from plan_music_video with wait false") }),
    readOnly: true,
    destructive: false,
    idempotent: true,
    cli: ["plans", "writing"],
    mcp: "get_music_video_plan_write",
    example: { write_id: "write_\u2026" }
  },
  {
    id: "music_video_plans.swap_place",
    group: "videos",
    title: "Change a place's photo",
    summary: "Another stock photo for one of a plan's places",
    description: "Returns the next draft: the same shot list, set in this photo (no director call, free). Pick a photo of the same kind of place, with no people, from search_stock, in the look its other places share (world.look) so they still belong together.",
    method: "PATCH",
    path: "/api/v1/music-video-plans/{plan_id}/places/{place}",
    scopes: ["videos:write"],
    input: z12.object({ plan_id: MusicVideoPlanIdSchema.describe("The plan id (plan_\u2026)"), place: z12.number().int().min(1).describe("The place's number (places[].index)"), stock_id: StockIdSchema.describe("A stock photo id from search_stock") }),
    readOnly: false,
    destructive: false,
    idempotent: true,
    cli: ["plans", "swap-place"],
    mcp: "swap_music_video_place",
    output: { name: "MusicVideoPlan", schema: MusicVideoPlanSchema }
  },
  {
    id: "music_video_plans.check_model",
    group: "videos",
    title: "Check another model for a shot list",
    summary: "Whether a shot list can be kept with another video model, and what changes",
    description: "Nothing is saved or charged. Every model makes the same kind of shot list, so one usually moves as it is: can_switch says whether this one can (problems: why not, so it has to be written again with plan_music_video for that model); needs: what the model needs before the video can be paid for (a face check for a real person, a new character sheet its provider would take), which can be done after switching; changes: how the video is made differently with it (lip-sync, continuous takes, whole seconds, a drawn frame it can't open on), to tell the user before they pay; qualities: the resolutions it is offered in. Then switch_music_video_model after the user's yes.",
    method: "GET",
    path: "/api/v1/music-video-plans/{plan_id}/model",
    scopes: ["videos:read", "videos:write"],
    input: z12.object({ plan_id: MusicVideoPlanIdSchema.describe("The plan id (plan_\u2026)"), model: z12.enum(MUSIC_VIDEO_MODEL_IDS).describe("The model to check (get_options music_video.models[].id)") }),
    readOnly: true,
    destructive: false,
    idempotent: true,
    cli: ["plans", "check-model"],
    mcp: "check_music_video_model",
    example: { plan_id: "plan_\u2026", model: "seedance-2-5" }
  },
  {
    id: "music_video_plans.switch_model",
    group: "videos",
    title: "Switch a shot list's model",
    summary: "Keeps a shot list with another video model: the same shots, idea, people and frames",
    description: `Free, no director call. Returns the next draft (note "Made with \u2026"), made with that model: the same concept, shots, characters, places and drawn frames, each shot prompted for the new model; written_for keeps the model the director wrote it for. Quote and order with the new plan id (a test is made with it at 480p); a quote, test or video of the earlier draft keeps its own model. 409 with switch (as check_music_video_model) when the shot list can't be kept with that model. Check first and tell the user its changes and needs.`,
    method: "POST",
    path: "/api/v1/music-video-plans/{plan_id}/model",
    scopes: ["videos:write"],
    input: z12.object({ plan_id: MusicVideoPlanIdSchema.describe("The plan id (plan_\u2026)"), model: z12.enum(MUSIC_VIDEO_MODEL_IDS).describe("The model to make it with") }),
    readOnly: false,
    destructive: false,
    idempotent: true,
    cli: ["plans", "switch-model"],
    mcp: "switch_music_video_model",
    output: { name: "MusicVideoPlan", schema: MusicVideoPlanSchema },
    example: { plan_id: "plan_\u2026", model: "seedance-2-5" }
  },
  /* Versions */
  {
    id: "music_video_plans.versions",
    group: "videos",
    title: "List a shot list's versions",
    summary: "Every version of a shot list, oldest first",
    description: "Each rewrite, place photo change, angle left out or model switch writes a new version of the same shot list. versions: each its id (a plan id: get_music_video_plan opens it, and quote_music_video / create_music_video take it as plan_id), number, the note it was written from, created_at, shots, and video (a video was made from it, so it stays). current: the number of plan_id among them.",
    method: "GET",
    path: "/api/v1/music-video-plans/{plan_id}/versions",
    scopes: ["videos:read"],
    input: z12.object({ plan_id: MusicVideoPlanIdSchema.describe("Any version of the shot list (plan_\u2026)") }),
    readOnly: true,
    destructive: false,
    idempotent: true,
    cli: ["plans", "versions"],
    mcp: "list_music_video_versions"
  },
  {
    id: "music_video_plans.delete_version",
    group: "videos",
    title: "Delete a version of a shot list",
    summary: "Removes one version; the others stay",
    description: "Only a version no video was made from (409 otherwise). The versions written from it are then written from the one before it. Its pictures stay (opening frames and place pictures are kept by what they show). Answers the versions left. To delete the whole shot list, delete_music_video_plan.",
    method: "DELETE",
    path: "/api/v1/music-video-plans/{plan_id}/versions/{version_id}",
    scopes: ["videos:write"],
    input: z12.object({ plan_id: MusicVideoPlanIdSchema.describe("Any version of the shot list (plan_\u2026)"), version_id: MusicVideoPlanIdSchema.describe("The version to delete (versions[].id)") }),
    readOnly: false,
    destructive: true,
    idempotent: true,
    cli: ["plans", "delete-version"],
    mcp: "delete_music_video_version"
  },
  /* A shot list's pictures */
  {
    id: "music_video_plans.pictures",
    group: "videos",
    title: "List a shot list's pictures",
    summary: "Every picture a shot list draws (places, angles, outfits on its people, designed props), with each once drawn",
    description: "What a shot list's shots are made from that is drawn, each one picture: its places drawn from words and the angles of its places (kind place or angle: place, places[].index; angle), the outfits drawn on its people (kind outfit: the performer in outfits[].index, null for world.wardrobe; kind person: people[].index), and the props the director designed (kind prop: props[].index, those with designed true). key names each (place:3, outfit:1, outfit:world, person:1, prop:2); credits what drawing it costs now; image_url and thumbnail_url once drawn (signed for 7 days; null until then); kit_item_id the piece it waits as in the artist's kit. undrawn: the keys not drawn yet; credits: what drawing them all costs. Those not drawn are drawn while the video is made, in its quote; one drawn here is reused by the video, a later version, a revision and another model while what it shows is unchanged. Every drawn picture also waits in the song artist's kit (pending) until the user keeps it (update_kit_piece kept true) or leaves it out (delete_kit_piece).",
    method: "GET",
    path: "/api/v1/music-video-plans/{plan_id}/pictures",
    scopes: ["videos:read"],
    input: z12.object({ plan_id: MusicVideoPlanIdSchema.describe("The plan id (plan_\u2026)") }),
    readOnly: true,
    destructive: false,
    idempotent: true,
    cli: ["plans", "pictures"],
    mcp: "list_music_video_pictures"
  },
  {
    id: "music_video_plans.draw_pictures",
    group: "videos",
    title: "Draw a shot list's pictures",
    summary: "Draws a shot list's places, angles, outfits and props, to see them before the video (spends credits)",
    description: `Without confirm: what drawing them costs (pictures to be drawn with each one's credits, and credits, the total), nothing drawn; tell the user, then send confirm true after their go with credits, the total shown (a different price answers 409 with the current one). pictures: the keys to draw (list_music_video_pictures), with the places an angle is drawn from that aren't yet; left out, every one not drawn yet. redraw true draws the ones named again (paid again; the earlier picture stays in the kit). Takes about a minute; charged for each picture drawn (failed lists any that couldn't be, not charged). Each waits in the song artist's kit to be kept. Answers like list_music_video_pictures. ${NEEDS_PLAN}`,
    method: "POST",
    path: "/api/v1/music-video-plans/{plan_id}/pictures",
    scopes: ["videos:write"],
    input: z12.object({
      plan_id: MusicVideoPlanIdSchema.describe("The plan id (plan_\u2026)"),
      pictures: z12.array(z12.string().regex(/^(place|outfit|person|prop):(\d+|world)$/)).min(1).max(40).optional().describe("The pictures to draw (pictures[].key: place:3, outfit:1, outfit:world, person:1, prop:2); left out: every one not drawn yet"),
      redraw: z12.boolean().optional().describe("true: draw the ones named again (paid again)"),
      confirm: z12.boolean().optional().describe("true: draw them (spends credits); left out: only the price"),
      credits: z12.number().int().min(0).optional().describe("With confirm: the total price shown")
    }),
    readOnly: false,
    destructive: false,
    idempotent: false,
    cli: ["plans", "draw-pictures"],
    mcp: "draw_music_video_pictures",
    example: { plan_id: "plan_\u2026", confirm: true, credits: 54 }
  },
  {
    id: "music_video_plans.drop_angle",
    group: "videos",
    title: "Leave an angle out of a shot list",
    summary: "The next draft without one set angle: its shots go back to the place's own picture",
    description: "Returns the next draft (free, no director call): the shots shot from that angle are shot from its place's picture (or the angle it was drawn from), the rest unchanged. Only an angle (places[].angle not null).",
    method: "DELETE",
    path: "/api/v1/music-video-plans/{plan_id}/angles/{place}",
    scopes: ["videos:write"],
    input: z12.object({ plan_id: MusicVideoPlanIdSchema.describe("The plan id (plan_\u2026)"), place: z12.number().int().min(1).describe("The angle's number (places[].index)") }),
    readOnly: false,
    destructive: false,
    idempotent: false,
    cli: ["plans", "drop-angle"],
    mcp: "drop_music_video_angle",
    output: { name: "MusicVideoPlan", schema: MusicVideoPlanSchema }
  },
  /* Casting */
  {
    id: "music_video_castings.create",
    group: "videos",
    title: "Cast a music video",
    summary: "The director proposes who else is in it: up to 3 new people, each drawn as a character sheet only after a yes",
    description: `Optional, after the idea and before the shot list (nobody appears on screen without a character sheet). Free (a limited number an hour), a few seconds: returns a casting whose people (at most ${CASTING_MAX_PEOPLE}, never more than the model's room in a shot beside the performer and the people already given) each have a role, a first name, what they do (does), a description their sheet is drawn from, and about how many shots they are in. With cast_mode exact, nobody on screen or no room, it proposes nobody (status ready, people []), without a director call. Show each person with price.per_person (price.credits for all); the user may drop anyone, edit a description, or put a kit character in that role instead; then draw_music_video_cast after their yes, or order the video with casting_id to draw them inside the order. Same brief as plan_music_video. Needs an active plan (402 plan_required without one; get_account: plan.active).`,
    method: "POST",
    path: "/api/v1/music-video-castings",
    scopes: ["videos:write"],
    input: musicVideoPlanInput.omit({ revise: true, credits: true }),
    readOnly: false,
    destructive: false,
    idempotent: false,
    cli: ["casting", "propose"],
    mcp: "cast_music_video",
    example: { song_id: "song_\u2026", category: "story", direction: "She leaves him at the station" }
  },
  {
    id: "music_video_castings.get",
    group: "videos",
    title: "Get a casting",
    summary: "A casting's people as proposed, then as drawn",
    description: "status: proposed (not drawn), drawing (their sheets are drawn: check back in about a minute), ready or failed. Each person: index, name, role, does, description, shots, state (proposed, declined, drawing, kept: drawn and in the song artist's kit; chosen: a kit character in that role; failed, with error) and character once kept or chosen. price.per_person is a sheet's price; charged is what was spent. people_for_brief, once ready: the {character, does} entries to add to people in plan_music_video, design_music_video_shoot and create_music_video.",
    method: "GET",
    path: "/api/v1/music-video-castings/{casting_id}",
    scopes: ["videos:read"],
    input: z12.object({ casting_id: CastingIdSchema.describe("The casting id (casting_\u2026)") }),
    readOnly: true,
    destructive: false,
    idempotent: true,
    cli: ["casting", "get"],
    mcp: "get_music_video_casting"
  },
  {
    id: "music_video_castings.draw",
    group: "videos",
    title: "Draw a music video's cast",
    summary: "Draws the people the user kept as character sheets (spends credits)",
    description: `Only after the user's yes to the people and the price. people: the ones kept, by index (the others are declined), each with an edited name or description if the user changed it, or character: a kit character's handle (list_characters) in that role instead, free. An empty list keeps it to the artist (nobody else is cast). credits must be price.per_person times the people drawn (0 when none is); another price answers 409 with the current one. Each description is read first like start_character's describe mode (one made-up adult, never a real or famous person: 422 naming the person's index). One hold for all; each sheet is drawn plain (base clothes, the person only: the video dresses them later), charged once it passes its check, and kept in the song artist's kit as AI-made, not shared. Poll get_music_video_casting until ready, then add people_for_brief to people. Needs an active plan (402 plan_required without one; get_account: plan.active).`,
    method: "POST",
    path: "/api/v1/music-video-castings/{casting_id}/draw",
    scopes: ["videos:write"],
    input: z12.object({
      casting_id: CastingIdSchema.describe("The casting id"),
      credits: CastingDrawSchema.shape.credits.describe("The price shown: price.per_person \xD7 the people drawn"),
      people: CastingDrawSchema.shape.people.describe('The people kept: [{"index":1},{"index":2,"description":"\u2026"},{"index":3,"character":"mia-torres"}]; [] keeps it to the artist')
    }),
    readOnly: false,
    destructive: false,
    idempotent: false,
    cli: ["casting", "draw"],
    mcp: "draw_music_video_cast"
  },
  {
    id: "music_video_castings.delete",
    group: "videos",
    title: "Delete a casting",
    summary: "Deletes a casting; the people already kept stay in the kit",
    description: "Not while its people are drawn (409).",
    method: "DELETE",
    path: "/api/v1/music-video-castings/{casting_id}",
    scopes: ["videos:write"],
    input: z12.object({ casting_id: CastingIdSchema.describe("The casting id (casting_\u2026)") }),
    readOnly: false,
    destructive: true,
    idempotent: true,
    cli: ["casting", "delete"],
    mcp: "delete_music_video_casting"
  },
  {
    id: "music_video_plans.delete",
    group: "videos",
    title: "Delete a shot list",
    summary: "Deletes a shot list no video was made from, with every draft of it",
    description: "Deletes the shot list with every version of it (list_music_video_versions; delete_music_video_version deletes one). Opening frames drawn for it stay. One a video was made from (or a delivered video's revision) stays with it: 409.",
    method: "DELETE",
    path: "/api/v1/music-video-plans/{plan_id}",
    scopes: ["videos:write"],
    input: z12.object({ plan_id: MusicVideoPlanIdSchema.describe("The plan id (plan_\u2026)") }),
    readOnly: false,
    destructive: true,
    idempotent: true,
    cli: ["plans", "delete"],
    mcp: "delete_music_video_plan"
  },
  {
    id: "music_video_plans.list",
    group: "videos",
    title: "List music video drafts",
    summary: "A song's shot lists not made yet, and what writing one costs",
    description: "price.credits: what writing a shot list (plan_music_video) costs now, and rewriting one from a note. plans: the latest draft of each shot list of the song that no video was made from, from the last 30 days, newest first; pick one up with get_music_video_plan. writing: the shot lists still being written for you.",
    method: "GET",
    path: "/api/v1/music-video-plans",
    scopes: ["videos:read"],
    input: z12.object({ song_id: songId.describe("The song") }),
    readOnly: true,
    destructive: false,
    idempotent: true,
    cli: ["plans", "list"],
    mcp: "list_music_video_drafts"
  },
  {
    id: "music_video_plans.get",
    group: "videos",
    title: "Get a music video plan",
    summary: "A plan made earlier",
    description: "",
    method: "GET",
    path: "/api/v1/music-video-plans/{plan_id}",
    scopes: ["videos:read"],
    input: z12.object({ plan_id: MusicVideoPlanIdSchema.describe("The plan id (plan_\u2026)") }),
    readOnly: true,
    destructive: false,
    idempotent: true,
    cli: ["plans", "get"],
    mcp: "get_music_video_plan",
    output: { name: "MusicVideoPlan", schema: MusicVideoPlanSchema }
  },
  /* Opening frames */
  {
    id: "music_video_plans.frames",
    group: "videos",
    title: "List a plan's opening frames",
    summary: "The opening frames drawn for a plan's shots, and the price of one more",
    description: "Optional, for users who want control over key shots: an opening frame is a picture of the moment a shot opens on (its people, outfit and place, in the video's format), and the video then starts that shot from it, on every model. Returns frames (shot, image_url, thumbnail_url; signed for 7 days), price.credits (what drawing one more costs) and unavailable (shots that can't have one, with the reason: a shot that carries straight on from the one before, or a real person shown with others to Seedance). A frame stays with its shot across drafts while the shot is unchanged, and is never part of the video's quote. 404 when frames aren't offered.",
    method: "GET",
    path: "/api/v1/music-video-plans/{plan_id}/frames",
    scopes: ["videos:read"],
    input: z12.object({ plan_id: MusicVideoPlanIdSchema.describe("The plan id (plan_\u2026)") }),
    readOnly: true,
    destructive: false,
    idempotent: true,
    cli: ["plans", "frames"],
    mcp: "list_music_video_frames"
  },
  {
    id: "music_video_plans.storyboard",
    group: "videos",
    title: "Show the storyboard",
    summary: "A shot list as a storyboard: every shot with its picture, the cast's outfits and what drawing the rest costs",
    description: "In one call, what the studio's Shot list shows: the concept and every shot (its time, lyrics and what happens) with the picture it is made from so far (its opening frame, else its first place drawn, else that place's stock photo; null when none is drawn yet), the outfits on its people, pictures (undrawn keys and what drawing them costs: draw_music_video_pictures) and frames (one frame's price and the shots a Draw all would draw: draw_music_video_frame). The video's price is a quote: quote_music_video with the plan_id (and test true for the chorus test). In chat apps that draw cards it draws the storyboard with the price and Make it. Read only, free.",
    method: "GET",
    path: "/api/v1/music-video-plans/{plan_id}/storyboard",
    scopes: ["videos:read", "videos:write"],
    input: z12.object({ plan_id: MusicVideoPlanIdSchema.describe("The plan id (plan_\u2026)") }),
    readOnly: true,
    destructive: false,
    idempotent: true,
    cli: ["plans", "storyboard"],
    mcp: "show_music_video_plan"
  },
  {
    id: "music_video_plans.draw_frame",
    group: "videos",
    title: "Draw an opening frame",
    summary: "Draws the picture a planned shot opens on (spends credits)",
    description: `Paid per picture: tell the user the price (list_music_video_frames: price.credits) and draw only after their go, then show them the picture (image_url). Drawing a shot again replaces its frame (the earlier picture is gone) for the same price. Good for the shots that matter most (the opening, the hook); the others are made from their references as usual. credits is the price the user agreed to; another price answers 409 with the current one. Takes about a minute; nothing is charged if it fails. 400 with the reason for a shot that can't have one (list_music_video_frames: unavailable). Then quote_music_video and create_music_video with the plan_id as usual. ${NEEDS_PLAN}`,
    method: "POST",
    path: "/api/v1/music-video-plans/{plan_id}/frames",
    scopes: ["videos:write"],
    input: z12.object({
      plan_id: MusicVideoPlanIdSchema.describe("The plan id (plan_\u2026)"),
      shot: z12.number().int().min(1).optional().describe("One shot's number (shots[].index)"),
      all: z12.literal(true).optional().describe("Draw every frame not drawn yet at once, as the studio's Draw all does (in the background: list_music_video_frames batch shows it); send shots and credits with it"),
      shots: z12.array(z12.number().int().positive()).min(1).max(100).optional().describe("With all: the shots list_music_video_frames gives in batch_shots"),
      credits: z12.number().int().positive().describe("The price shown: one frame's price.credits, or with all, price.credits \xD7 batch_shots")
    }).refine((v) => v.all ? Boolean(v.shots) && v.shot === void 0 : v.shot !== void 0 && v.shots === void 0, { message: "Send shot, or all with shots" }),
    readOnly: false,
    destructive: true,
    idempotent: false,
    cli: ["plans", "draw-frame"],
    mcp: "draw_music_video_frame",
    example: { plan_id: "plan_\u2026", shot: 1, credits: 26 }
  },
  {
    id: "quotes.music_video",
    group: "videos",
    title: "Quote a music video",
    summary: "The exact credits for an AI music video, before anything is charged",
    description: `Returns quote_id, credits and a breakdown; the price follows the section's length (clips of about 15 seconds). The song's artist performs it, so the artist needs their character (start_character). With a plan_id, test: true prices testing the plan first (its chorus's shots at 480p; test in the answer says which shots and seconds): offer it beside the whole video's quote. ${QUOTE_FIRST}`,
    method: "POST",
    path: "/api/v1/quotes",
    scopes: ["videos:write", "videos:read"],
    input: musicVideoInput,
    fixed: { type: "music-video" },
    readOnly: true,
    destructive: false,
    idempotent: true,
    cli: ["quote", "music-video"],
    mcp: "quote_music_video",
    example: { song_id: "song_\u2026", category: "cinematic", aspect_ratio: "9:16", trim: { start_seconds: 32, end_seconds: 96 } }
  },
  {
    id: "videos.create_lyric_video",
    group: "videos",
    title: "Create a lyric video",
    summary: "Make the lyric video a quote priced (spends credits)",
    description: `Send the same request as the quote plus its quote_id. Returns the video ids at once; poll get_video until status is completed (or failed). Each video has one file per format. ${NEEDS_PLAN}`,
    method: "POST",
    path: "/api/v1/videos",
    scopes: ["videos:write"],
    input: lyricInput.extend({ quote_id: QUOTE_ID }),
    fixed: { type: "lyric-video" },
    readOnly: false,
    destructive: false,
    idempotent: true,
    cli: ["create", "lyric-video"],
    mcp: "create_lyric_video"
  },
  {
    id: "videos.create_canvas",
    group: "videos",
    title: "Create a Canvas",
    summary: "Make the Canvas a quote priced (spends credits)",
    description: `Send the same request as the quote plus its quote_id. Returns the video ids at once; poll get_video until status is completed. Upload the file in Spotify for Artists. ${NEEDS_PLAN}`,
    method: "POST",
    path: "/api/v1/videos",
    scopes: ["videos:write"],
    input: canvasInput.extend({ quote_id: QUOTE_ID }),
    fixed: { type: "canvas" },
    readOnly: false,
    destructive: false,
    idempotent: true,
    cli: ["create", "canvas"],
    mcp: "create_canvas"
  },
  {
    id: "videos.create_music_video",
    group: "videos",
    title: "Create a music video",
    summary: "Make the music video a quote priced (spends credits)",
    description: `Send the same request as the quote plus its quote_id. Returns the video ids at once; poll get_video until status is completed. It takes about 5 minutes for a minute of song, longer for the whole song. ${NEEDS_PLAN}`,
    method: "POST",
    path: "/api/v1/videos",
    scopes: ["videos:write"],
    input: musicVideoInput.extend({ quote_id: QUOTE_ID }),
    fixed: { type: "music-video" },
    readOnly: false,
    destructive: false,
    idempotent: true,
    cli: ["create", "music-video"],
    mcp: "create_music_video"
  },
  {
    id: "videos.list",
    group: "videos",
    title: "List videos",
    summary: "Videos, newest first, with status and thumbnails",
    description: "A page at a time (limit, default 50): next_cursor is null on the last page, otherwise pass it as cursor for the next one with the same filters. counts says how many videos match song_id, artist_id, quote_id and q: all, and by type (lyric_video, canvas, music_video). Each video's outputs carry aspect_ratio, poster_url, poster_seconds and web_url (for thumbnails and previews); get_video has the download links. A video that is waiting has queue: why (plan_limit or render_capacity), its place in line or about how long. A music video has revisable_until: until when one of its shots can be revised (revise_music_video_shot), or null.",
    method: "GET",
    path: "/api/v1/videos",
    scopes: ["videos:read"],
    input: z12.object({
      song_id: songId.optional().describe("Only this song\u2019s videos"),
      artist_id: artistId.optional().describe("Only videos of this artist\u2019s songs"),
      type: z12.enum(["lyric-video", "canvas", "music-video"]).optional(),
      quote_id: z12.string().uuid().optional().describe("Only the videos this quote made (none until it is used)"),
      q: z12.string().trim().min(1).max(100).optional().describe("Search the song title, artist name or video id"),
      limit: z12.number().int().min(1).max(100).optional(),
      cursor: z12.string().min(1).max(200).optional().describe("next_cursor from the previous page")
    }),
    readOnly: true,
    destructive: false,
    idempotent: true,
    cli: ["videos", "list"],
    mcp: "list_videos"
  },
  {
    id: "videos.get",
    group: "videos",
    title: "Get a video",
    summary: "Status, progress, credits and, when completed, the download links",
    description: "status is queued, processing, completed, failed or cancelled. While it waits, queue says why: plan_limit (the organization already makes as many videos at once as its plan allows; position is its place in line) or render_capacity (every render machine is busy; estimated_wait_seconds is about how long). Completed videos have outputs with download_url (full quality), web_url (720p) and poster_url, signed for 7 days. A lyric video's poster is a frame with one whole lyric line on screen (the hook when it can be), ready to set as the thumbnail where you post it; a Canvas's is its first frame; a music video's a frame of its first seconds. poster_seconds says where in that file the poster was cut, for posts that take a cover frame offset instead of an image (TikTok); null on videos made before it was kept. Failed videos have error and error_code; AI_VIDEO_UNAVAILABLE means the AI video couldn\u2019t be made for a reason on our side, so make it again later.",
    method: "GET",
    path: "/api/v1/videos/{video_id}",
    scopes: ["videos:read"],
    input: z12.object({ video_id: videoId }),
    readOnly: true,
    destructive: false,
    idempotent: true,
    cli: ["videos", "get"],
    mcp: "get_video",
    output: { name: "Video", schema: VideoSchema }
  },
  {
    id: "videos.cancel",
    group: "videos",
    title: "Cancel a video",
    summary: "Stop a queued or processing video (credits released)",
    description: "",
    method: "POST",
    path: "/api/v1/videos/{video_id}/cancel",
    scopes: ["videos:write"],
    input: z12.object({ video_id: videoId }),
    readOnly: false,
    destructive: true,
    idempotent: true,
    cli: ["videos", "cancel"],
    mcp: "cancel_video"
  },
  {
    id: "videos.revision_prices",
    group: "videos",
    title: "Price a music video revision",
    summary: "What revising each shot of a delivered music video costs, before anything is rewritten",
    description: "For a music video whose revisable_until (get_video) is still ahead. shots: each shot's credits (its rewrite and the shots it makes again, remakes: a shot that the next one carries straight on from makes that one again too); base_credits: the revision's setup, paid once whatever is changed; outro_credits: finishing the video again with another outro and no shot made (create_music_video with refinish). A revision of several shots costs base_credits plus theirs; the exact price is the quote of the revision's plan.",
    method: "GET",
    path: "/api/v1/videos/{video_id}/revisions",
    scopes: ["videos:read"],
    input: z12.object({ video_id: videoId }),
    readOnly: true,
    destructive: false,
    idempotent: true,
    cli: ["videos", "revision-prices"],
    mcp: "price_music_video_revision"
  },
  {
    id: "videos.revise_shot",
    group: "videos",
    title: "Revise a music video shot",
    summary: "The director rewrites one shot of a delivered music video from a note, or several shots each from its own note (free)",
    description: "For a music video whose revisable_until (get_video) is still ahead. Free (counted with the plans an hour), about half a minute. Several shots go in one call as shots (up to 12), each with its own note: one plan, one new version. Returns a plan whose revision names the video, the shots asked (asked) and the shots made again (shots): those asked, and each next one when it carries straight on from one of them. Show the rewritten shots, then quote_music_video with song_id, plan_id and the video's quality: only the shots made again are charged, the others are reused. create_music_video makes the revision as a new video; the original never changes.",
    method: "POST",
    path: "/api/v1/videos/{video_id}/revisions",
    scopes: ["videos:write"],
    input: z12.object({
      video_id: videoId,
      shot: z12.number().int().min(1).optional().describe("The shot to change (its index in the plan's shots); with note. Or send shots"),
      note: z12.string().trim().min(1).max(1e3).optional().describe("What should change, in the artist's words"),
      shots: z12.array(z12.object({ shot: z12.number().int().min(1), note: z12.string().trim().min(1).max(1e3) })).min(1).max(12).optional().describe("Several shots, each with its own note (instead of shot and note): all rewritten into one plan, one new version")
    }),
    readOnly: false,
    destructive: false,
    idempotent: false,
    cli: ["videos", "revise"],
    mcp: "revise_music_video_shot",
    output: { name: "MusicVideoPlan", schema: MusicVideoPlanSchema },
    example: { video_id: "00000000-0000-0000-0000-000000000000", shot: 5, note: "Keep the rooftop, but she looks up at the city lights instead of the lens" }
  },
  {
    id: "videos.save_look",
    group: "videos",
    title: "Save a music video's Look",
    summary: "A delivered music video's direction as a reusable Look (free)",
    description: "Made the first time (the director writes its treatment without the song, the lyrics or the artist), private to the workspace until the video is made public; its AI-drawn places and props travel with it, never the artist. Use it with plan_music_video or quote_music_video look_id on any song.",
    method: "POST",
    path: "/api/v1/videos/{video_id}/look",
    scopes: ["videos:write"],
    input: z12.object({ video_id: videoId }),
    readOnly: false,
    destructive: false,
    idempotent: true,
    cli: ["videos", "save-look"],
    mcp: "save_music_video_look"
  },
  {
    id: "music_video_looks.list",
    group: "videos",
    title: "List music video Looks",
    summary: "Music video Looks made public, and the workspace's own",
    description: "scope: all (default), community (public ones) or mine. A Look carries category, style, takes, lipsync, a treatment and its places and props (pieces); pass its id as look_id with those choices.",
    method: "GET",
    path: "/api/v1/music-video-looks",
    scopes: ["videos:read"],
    input: z12.object({
      scope: z12.enum(["all", "community", "mine"]).optional(),
      q: z12.string().max(100).optional().describe("Search names and descriptions"),
      sort: z12.enum(["newest", "popular"]).optional(),
      limit: z12.number().int().min(1).max(100).optional(),
      offset: z12.number().int().min(0).optional()
    }),
    readOnly: true,
    destructive: false,
    idempotent: true,
    cli: ["concepts", "list"],
    mcp: "list_music_video_looks"
  },
  {
    id: "music_video_looks.get",
    group: "videos",
    title: "Get a music video Look",
    summary: "One music video Look",
    description: "With the video it was saved from while that video is public in the Showcase: video (its song_title, aspect_ratio, the artist and creator as the Showcase credits them, poster_url, video_url, poster_seconds, duration_seconds) and story (the director's idea as concept, and its shots along the song: section, start_seconds, end_seconds, summary). Both are null while the video isn't public. Never its maker's written brief.",
    method: "GET",
    path: "/api/v1/music-video-looks/{look_id}",
    scopes: ["videos:read"],
    input: z12.object({ look_id: MusicVideoLookIdSchema.describe("The Look id (mvlook_\u2026)") }),
    readOnly: true,
    destructive: false,
    idempotent: true,
    cli: ["concepts", "get"],
    mcp: "get_music_video_look"
  },
  {
    id: "music_video_looks.archive",
    group: "videos",
    title: "Delete a music video Look",
    summary: "Removes the workspace's own Look (its reward goes back if it was public)",
    description: "",
    method: "DELETE",
    path: "/api/v1/music-video-looks/{look_id}",
    scopes: ["videos:write"],
    input: z12.object({ look_id: MusicVideoLookIdSchema.describe("The Look id") }),
    readOnly: false,
    destructive: true,
    idempotent: true,
    cli: ["concepts", "delete"],
    mcp: "delete_music_video_look"
  },
  {
    id: "videos.retry",
    group: "videos",
    title: "Make a video again",
    summary: "Run a finished, failed or cancelled video again (new charge)",
    description: "A lyric video keeps its choices (lyric style, picture, visual) and draws its clips again; a Canvas or a music video is directed afresh.",
    method: "POST",
    path: "/api/v1/videos/{video_id}/retry",
    scopes: ["videos:write"],
    input: z12.object({ video_id: videoId }),
    readOnly: false,
    destructive: false,
    idempotent: false,
    cli: ["videos", "retry"],
    mcp: "retry_video"
  },
  {
    id: "videos.delete",
    group: "videos",
    title: "Delete a video",
    summary: "Delete a finished video and its files",
    description: "",
    method: "DELETE",
    path: "/api/v1/videos/{video_id}",
    scopes: ["videos:write"],
    input: z12.object({ video_id: videoId }),
    readOnly: false,
    destructive: true,
    idempotent: true,
    cli: ["videos", "delete"],
    mcp: "delete_video"
  },
  {
    id: "video_drafts.list",
    group: "videos",
    title: "List video drafts",
    summary: "Videos started in the studio and not made yet, newest first (kept 30 days)",
    description: "The person's own drafts in this workspace: one per song and kind of video (lyric-video, canvas, music-video), with the step it was left on and when. Starting the same kind again for a song opens its draft. They are made in the studio on web and app; to make a video here, quote and create it.",
    method: "GET",
    path: "/api/v1/video-drafts",
    scopes: ["videos:read", "videos:write"],
    input: z12.object({}),
    readOnly: true,
    destructive: false,
    idempotent: true,
    cli: ["drafts", "list"],
    mcp: "list_video_drafts"
  },
  {
    id: "video_drafts.delete",
    group: "videos",
    title: "Delete video drafts",
    summary: "Delete one draft, or every draft (of a song or a kind)",
    description: "Only when the user asks. id: that draft. Without id, all: true deletes every one of the person's drafts in this workspace, only a song's with song_id, only a kind with type: tell the user how many (list_video_drafts) and ask first. Videos already made are never touched. Answers deleted, how many.",
    method: "DELETE",
    path: "/api/v1/video-drafts",
    scopes: ["videos:write"],
    input: z12.object({
      id: z12.uuid().optional().describe("The draft id (list_video_drafts)"),
      all: z12.literal(true).optional().describe("Without id: every draft, narrowed by song_id or type"),
      song_id: songId.optional().describe("With all: only this song's drafts"),
      type: z12.enum(["lyric-video", "canvas", "music-video"]).optional().describe("With all: only drafts of this kind")
    }),
    readOnly: false,
    destructive: true,
    idempotent: true,
    cli: ["drafts", "delete"],
    mcp: "delete_video_drafts",
    example: { all: true }
  },
  {
    id: "videos.share",
    group: "videos",
    title: "Make a video public",
    summary: "Show a delivered video in the Community, a music video's Look reusable by anyone",
    description: `Only when the user asks for it, in their own words: ask them first and never make a video public on your own. Public, everyone signed in to Kinetune sees it in the Community, Kinetune may feature it on kinetune.com, and a music video's Look (its concept: its kind, visual style, edit, places and props, never the artist or anyone else in it) becomes public with it so anyone can reuse it; the workspace holds the Look's reward credits while it stays public. rights_confirmed (a music video needs it): the user confirms they have the right to show the artist and everyone in it publicly. socials true: the user also lets Kinetune post it on its socials (TikTok, Instagram, YouTube, X), crediting credit_handle. ${SHARE_CONSENT} Sharing again replaces those choices; a video Kinetune's staff hid stays hidden. Only a delivered (completed) video. unshare_video makes it private again; get_video shows sharing.`,
    method: "POST",
    path: "/api/v1/videos/{video_id}/share",
    scopes: ["videos:write"],
    input: z12.object({
      video_id: videoId,
      rights_confirmed: z12.literal(true).optional().describe("The user confirmed they have the right to show the artist and everyone in it publicly (required for a music video). Only when they said so"),
      socials: z12.boolean().optional().describe("The user also lets Kinetune post it on its socials, crediting credit_handle (default false). Only when they said so"),
      credit_handle: z12.string().trim().regex(/^@?[A-Za-z0-9_.]{1,30}$/).optional().describe("With socials: the @handle to credit (letters, digits, dots and underscores, up to 30), as the user gave it")
    }),
    readOnly: false,
    destructive: false,
    idempotent: true,
    cli: ["videos", "share"],
    mcp: "share_video",
    output: { name: "VideoSharing", schema: VideoSharingSchema },
    example: { video_id: "00000000-0000-0000-0000-000000000000", rights_confirmed: true }
  },
  {
    id: "videos.unshare",
    group: "videos",
    title: "Make a video private",
    summary: "Take a video out of the Community, a music video's Look private again",
    description: "It leaves the Community and Kinetune's featured row at once, with the loves it had, and a music video's Look is private again (its reward credits go back). Ask the user first.",
    method: "DELETE",
    path: "/api/v1/videos/{video_id}/share",
    scopes: ["videos:write"],
    input: z12.object({ video_id: videoId }),
    readOnly: false,
    destructive: true,
    idempotent: true,
    cli: ["videos", "unshare"],
    mcp: "unshare_video",
    output: { name: "VideoSharing", schema: VideoSharingSchema }
  },
  /* Community */
  {
    id: "ideas.suggest",
    group: "community",
    title: "Suggest an idea",
    summary: "Suggest a feature or change to Kinetune for others to vote on",
    description: `Posts an idea to the Community board in the app, where everyone signed in can vote and comment, and Kinetune says what is planned and what shipped. Use it when the person asks for something the product can't do yet ("I wish it could\u2026"): say it in their words, one line, with how they would use it in body. It is public to Kinetune's users under the person's name, so leave out private links and contact details, and ask before posting. Suggesting votes for the idea and follows it: the person hears by email when it ships. At most 5 a day.`,
    method: "POST",
    path: "/api/v1/ideas",
    scopes: ["videos:write", "music:write", "library:write"],
    input: z12.object({
      title: z12.string().trim().min(6).max(120).describe("The idea in one line, in the person's words"),
      body: z12.string().trim().max(2e3).optional().describe("How they would use it: their release, the platform, why it matters"),
      area: z12.enum(["lyric-video", "canvas", "music-video", "everything"]).default("everything").describe("What it is about: lyric-video, canvas, music-video, or everything (the whole app)")
    }),
    readOnly: false,
    destructive: false,
    idempotent: false,
    cli: ["ideas", "suggest"],
    mcp: "suggest_idea",
    example: { title: "Export a 15-second cut of the hook for TikTok", area: "lyric-video" }
  },
  {
    id: "ideas.list",
    group: "community",
    title: "List ideas",
    summary: "The Community board's ideas, most voted first, with your vote and follow",
    description: "Everyone's ideas for Kinetune, a page at a time (limit, default 30): next_cursor is null on the last page, otherwise pass it as cursor with the same filters. Before suggesting an idea, search for it (q) and vote for the one that is already there. status: one status, or open for every open one (under_review, planned, in_progress); yours true: ones the person suggested or voted for. counts says how many match area and q, by status. Each idea has its votes, voted and following (the person's), and its author by name only.",
    method: "GET",
    path: "/api/v1/community/ideas",
    scopes: ["videos:read", "music:read", "library:read"],
    input: z12.object({
      q: z12.string().trim().max(100).optional().describe("Words in the title or details"),
      sort: z12.enum(["top", "new"]).optional().describe("top (default: most voted) or new"),
      status: z12.enum(["open", "under_review", "planned", "in_progress", "shipped", "declined"]).optional(),
      area: z12.enum(["lyric-video", "canvas", "music-video", "everything"]).optional(),
      yours: z12.boolean().optional().describe("Only the ones the person suggested or voted for"),
      limit: z12.number().int().min(1).max(100).optional(),
      cursor: z12.string().min(1).max(200).optional().describe("next_cursor from the previous page")
    }),
    readOnly: true,
    destructive: false,
    idempotent: true,
    cli: ["ideas", "list"],
    mcp: "list_ideas"
  },
  {
    id: "ideas.get",
    group: "community",
    title: "Get an idea",
    summary: "One idea with its comments and Kinetune's word on it",
    description: "status_note is the team's word on its status. An idea merged into another answers with that one. People appear by name and picture only.",
    method: "GET",
    path: "/api/v1/community/ideas/{idea_id}",
    scopes: ["videos:read", "music:read", "library:read"],
    input: z12.object({ idea_id: IDEA_ID }),
    readOnly: true,
    destructive: false,
    idempotent: true,
    cli: ["ideas", "get"],
    mcp: "get_idea"
  },
  {
    id: "ideas.vote",
    group: "community",
    title: "Vote for an idea",
    summary: "Add the person's vote to an open idea",
    description: "Upvotes only, while the idea is open (409 once it shipped or was declined). Votes are public as a count, under the person's account: ask before voting.",
    method: "POST",
    path: "/api/v1/community/ideas/{idea_id}/vote",
    scopes: ["videos:write", "music:write", "library:write"],
    input: z12.object({ idea_id: IDEA_ID }),
    readOnly: false,
    destructive: false,
    idempotent: true,
    cli: ["ideas", "vote"],
    mcp: "vote_for_idea"
  },
  {
    id: "ideas.unvote",
    group: "community",
    title: "Take back a vote",
    summary: "Remove the person's vote from an open idea",
    description: "",
    method: "DELETE",
    path: "/api/v1/community/ideas/{idea_id}/vote",
    scopes: ["videos:write", "music:write", "library:write"],
    input: z12.object({ idea_id: IDEA_ID }),
    readOnly: false,
    destructive: false,
    idempotent: true,
    cli: ["ideas", "unvote"],
    mcp: "remove_idea_vote"
  },
  {
    id: "ideas.follow",
    group: "community",
    title: "Follow an idea",
    summary: "The person hears by email when it ships",
    description: "Sent under the Product news email topic (the person can switch it off in the app).",
    method: "POST",
    path: "/api/v1/community/ideas/{idea_id}/follow",
    scopes: ["videos:write", "music:write", "library:write"],
    input: z12.object({ idea_id: IDEA_ID }),
    readOnly: false,
    destructive: false,
    idempotent: true,
    cli: ["ideas", "follow"],
    mcp: "follow_idea"
  },
  {
    id: "ideas.unfollow",
    group: "community",
    title: "Stop following an idea",
    summary: "No more email about it",
    description: "",
    method: "DELETE",
    path: "/api/v1/community/ideas/{idea_id}/follow",
    scopes: ["videos:write", "music:write", "library:write"],
    input: z12.object({ idea_id: IDEA_ID }),
    readOnly: false,
    destructive: false,
    idempotent: true,
    cli: ["ideas", "unfollow"],
    mcp: "unfollow_idea"
  }
];
var operationDescription = (op) => [op.deprecated ? deprecationNote(op.deprecated) : "", op.summary, op.description].filter(Boolean).join("\n\n");
var operation = (opId) => {
  const found = OPERATIONS.find((o) => o.id === opId);
  if (!found) throw new Error(`Unknown operation ${opId}`);
  return found;
};
var pathFields = (op) => [...op.path.matchAll(/\{(\w+)\}/g)].map((m) => m[1]);
function sentInput(parsed, raw) {
  return Object.fromEntries(Object.entries(parsed).filter(([key]) => raw[key] !== void 0));
}
function buildRequest(op, input, baseUrl) {
  const used = new Set(pathFields(op));
  const path = op.path.replace(/\{(\w+)\}/g, (_, name) => {
    const value = input[name];
    if (value === void 0 || value === null || value === "") throw new Error(`${name} is required`);
    return encodeURIComponent(String(value));
  });
  const rest = Object.fromEntries(Object.entries(input).filter(([k, v]) => !used.has(k) && v !== void 0));
  const url = new URL(path, baseUrl.replace(/\/$/, "") + "/");
  if (op.method === "GET" || op.method === "DELETE") {
    for (const [k, v] of Object.entries(rest)) url.searchParams.set(k, typeof v === "object" ? JSON.stringify(v) : String(v));
    return { method: op.method, url: url.toString(), body: void 0 };
  }
  return { method: op.method, url: url.toString(), body: { ...op.fixed, ...rest } };
}
function inputJsonSchema(op) {
  return z12.toJSONSchema(op.input, { io: "input", unrepresentable: "any" });
}
function outputJsonSchema(schema) {
  const { $schema: _, ...rest } = z12.toJSONSchema(schema, { io: "output", unrepresentable: "any" });
  return rest;
}
var operationVariants = (op) => OPERATIONS.filter((o) => o.method === op.method && o.path === op.path);
var openApiOperationId = (op) => {
  const variants = operationVariants(op);
  return variants.length > 1 ? `${variants[0].id.split(".")[0]}.create` : op.id;
};
function variantsTitle(titles) {
  const verb = titles[0].split(" ")[0];
  const parts = titles.every((t) => t.startsWith(`${verb} `)) ? titles.map((t, i) => i ? t.slice(verb.length + 1) : t) : titles;
  return parts.length > 1 ? `${parts.slice(0, -1).join(", ")} or ${parts.at(-1)}` : parts[0];
}
function openApiDocument(input) {
  const paths = {};
  const schemas = { Video: outputJsonSchema(VideoSchema) };
  const groups = /* @__PURE__ */ new Map();
  for (const op of OPERATIONS) {
    const key = `${op.method} ${op.path}`;
    groups.set(key, [...groups.get(key) ?? [], op]);
  }
  for (const ops of groups.values()) {
    const first = ops[0];
    const inPath = new Set(pathFields(first));
    const variants = ops.map((op) => {
      const schema = inputJsonSchema(op);
      const props2 = schema.properties ?? {};
      const required2 = new Set(schema.required ?? []);
      return { op, props: props2, required: required2 };
    });
    const { props, required } = variants[0];
    const params = Object.entries(props).filter(([name]) => inPath.has(name) || first.method === "GET" || first.method === "DELETE").map(([name, s]) => ({
      name,
      in: inPath.has(name) ? "path" : "query",
      required: inPath.has(name) || required.has(name),
      schema: s,
      description: s.description
    }));
    const bodyOf = (v) => ({
      type: "object",
      title: v.op.title,
      properties: { ...Object.fromEntries(Object.entries(v.op.fixed ?? {}).map(([k, val]) => [k, { const: val }])), ...Object.fromEntries(Object.entries(v.props).filter(([name]) => !inPath.has(name))) },
      required: [...Object.keys(v.op.fixed ?? {}), ...[...v.required].filter((r) => !inPath.has(r))]
    });
    const body = first.method === "POST" || first.method === "PATCH" ? { requestBody: { required: true, content: {
      "application/json": { schema: variants.length > 1 ? { oneOf: variants.map(bodyOf) } : bodyOf(variants[0]) },
      ...first.files ? { "multipart/form-data": { schema: { type: "object", properties: Object.fromEntries(first.files.map((f) => [f.field, f.multiple ? { type: "array", items: { type: "string", format: "binary" } } : { type: "string", format: "binary" }])) } } } : {}
    } } } : {};
    if (first.output) schemas[first.output.name] ??= outputJsonSchema(first.output.schema);
    (paths[first.path] ??= {})[first.method.toLowerCase()] = {
      operationId: openApiOperationId(first),
      summary: variantsTitle(variants.map((v) => v.op.title)),
      description: variants.map((v) => operationDescription(v.op)).join("\n\n"),
      tags: [first.group],
      ...first.deprecated ? { deprecated: true, "x-sunset": first.deprecated.sunset } : {},
      parameters: params,
      ...body,
      security: [{ bearer: [] }, { oauth2: [...first.scopes] }],
      "x-operations": variants.map((v) => ({ id: v.op.id, mcpTool: v.op.mcp, cli: `kinetune ${v.op.cli.join(" ")}` })),
      responses: {
        "200": first.output ? { description: "OK", content: { "application/json": { schema: ref(first.output.name) } } } : { description: "OK" },
        "201": { description: "Created" },
        "400": { description: "Invalid request" },
        "401": { description: "Missing or invalid credentials" },
        "402": { description: "Not enough credits, no active plan (code plan_required), or storage full (code storage_full)" },
        "403": { description: "Missing scope" },
        "404": { description: "Not found" },
        "409": { description: "Conflict" },
        "422": { description: "Unprocessable" },
        "503": { description: "Temporarily unavailable (AI video): nothing was held; try again after Retry-After seconds" }
      }
    };
  }
  return {
    openapi: "3.1.0",
    info: { title: "Kinetune API", version: input.version ?? String(API_VERSION), description: "Lyric videos, Spotify Canvas loops and AI music videos from your songs. The same operations power the app, the MCP server, the CLI and the n8n node." },
    servers: [{ url: input.serverUrl }],
    components: { securitySchemes: {
      bearer: { type: "http", scheme: "bearer", description: "An organization API key (kt_live_\u2026) or an OAuth access token" },
      ...input.authorizationServer ? { oauth2: { type: "oauth2", flows: { authorizationCode: {
        authorizationUrl: `${input.authorizationServer}/api/auth/oauth2/authorize`,
        tokenUrl: `${input.authorizationServer}/api/auth/oauth2/token`,
        scopes: SCOPE_DESCRIPTIONS
      } } } } : {}
    }, schemas },
    paths,
    webhooks: { video: { post: {
      operationId: "videos.callback",
      summary: "A video is finished",
      tags: ["videos"],
      description: `POSTed to the request's callback_url once the video is completed, failed or cancelled: the video as get_video returns it. Kinetune-Signature is t=<unix seconds>,v1=<hex HMAC-SHA256 of "<t>.<body>"> with your callback secret. Answer with any 2xx within 10 seconds; anything else is retried after 30 s, 2 min, 10 min, 30 min and 2 h.`,
      parameters: [
        { name: "Kinetune-Event", in: "header", required: true, schema: { type: "string", enum: [...CALLBACK_EVENTS] } },
        { name: "Kinetune-Delivery", in: "header", required: true, description: "A new id for every attempt", schema: { type: "string", format: "uuid" } },
        { name: "Kinetune-Signature", in: "header", required: true, schema: { type: "string" } }
      ],
      requestBody: { required: true, content: { "application/json": { schema: ref("Video") } } },
      responses: { "2XX": { description: "Received" } }
    } } }
  };
}
var ref = (name) => ({ $ref: `#/components/schemas/${name}` });
export {
  OPERATIONS,
  SCOPES,
  buildRequest,
  inputJsonSchema,
  openApiDocument,
  operation,
  operationDescription,
  pathFields,
  queueLabel,
  sentInput
};
