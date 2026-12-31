
/* =========================================================================
   1. PALETAS PREDEFINIDAS Y STOCK INICIAL (FÁCIL DE EDITAR AQUÍ)
   ========================================================================= */
const BUILTIN_PALETTES = [
  {
    name: "Plus-Plus +Monet+Hokusai",
    badge: "Plus-Plus",
    colors: [
      { name: "Blanco de titanio",    hex: "#FCFCFC", limit: 337 }, // L* ~99
      { name: "Marfil",               hex: "#F2D9B4", limit: 116 }, // L* ~88
      { name: "Verde veron\u00e9s",   hex: "#98E8BB", limit: 120 }, // L* ~86
      { name: "Amarillo de cadmio",   hex: "#F5C91A", limit: 174 }, // L* ~83
      { name: "Azul cer\u00faleo claro", hex: "#84C8EC", limit: 116 }, // L* ~78
      { name: "Turquesa de cobalto",  hex: "#4AD0D0", limit: 136 }, // L* ~77
      { name: "Titanio crudo",        hex: "#CBB088", limit: 116 }, // L* ~73
      { name: "Verde cinabrio claro", hex: "#52C242", limit: 176 }, // L* ~70
      { name: "Rosa quinacridona",    hex: "#F08DAB", limit: 92 },  // L* ~70
      { name: "Gris neutro",          hex: "#9A9C9E", limit: 242 }, // L* ~64
      { name: "Naranja de cadmio",    hex: "#F06E1C", limit: 178 }, // L* ~62
      { name: "Siena natural",        hex: "#BD8350", limit: 50 },  // L* ~60
      { name: "Verde esmeralda",      hex: "#269641", limit: 180 }, // L* ~55
      { name: "Rojo carm\u00edn",     hex: "#D11D28", limit: 182 }, // L* ~45
      { name: "Azul cobalto",         hex: "#1B59A8", limit: 264 }, // L* ~38
      { name: "Violeta dioxazina",    hex: "#533F87", limit: 171 }, // L* ~32
      { name: "Granate",              hex: "#7D2622", limit: 44 },  // L* ~29
      { name: "Verde de Hooker",      hex: "#1C4830", limit: 44 },  // L* ~27
      { name: "Sombra tostada",       hex: "#4D2C1E", limit: 187 }, // L* ~22
      { name: "Azul de Prusia",       hex: "#1B2D4D", limit: 116 }, // L* ~18
      { name: "Negro marfil",         hex: "#181818", limit: 160 }  // L* ~8
    ]
  },
  {
    name: "Paleta de Zorn (4 pigmentos)",
    badge: "Pict\u00f3rica",
    colors: [
      { name: "Negro Marfil",   hex: "#1C1B1A" },
      { name: "Bermell\u00f3n", hex: "#C23B2B" },
      { name: "Ocre Amarillo",  hex: "#D49B35" },
      { name: "Blanco Plomo",   hex: "#F4EFE4" }
    ]
  },
  {
    name: "Paleta Reducida (\u00d3leo cl\u00e1sico)",
    badge: "Pict\u00f3rica",
    colors: [
      { name: "Negro Marfil",   hex: "#1A1918" },
      { name: "Sombra Tostada", hex: "#5C3A21" },
      { name: "Rojo Cadmio",    hex: "#C83E2B" },
      { name: "Ocre Amarillo",  hex: "#D69F3A" },
      { name: "Azul Ultramar",  hex: "#25437A" },
      { name: "Blanco Titanio", hex: "#F5F2EB" }
    ]
  },
  {
    name: "Van Gogh (Noche y Girasoles)",
    badge: "Pict\u00f3rica",
    colors: [
      { name: "Azul Prusia",        hex: "#15294A" },
      { name: "Azul Cobalto",       hex: "#2D5DA1" },
      { name: "Verde Veron\u00e9s", hex: "#4E8B63" },
      { name: "Ocre Dorado",        hex: "#D18A27" },
      { name: "Amarillo Cromo",     hex: "#F2C12E" },
      { name: "Crema Luz",          hex: "#F4EFE0" }
    ]
  },
  {
    name: "Impresionismo (Monet)",
    badge: "Pict\u00f3rica",
    colors: [
      { name: "Violeta Sombra",       hex: "#3C315B" },
      { name: "Azul Cer\u00faleo",    hex: "#4D8CC4" },
      { name: "Verde Esmeralda",      hex: "#5AA88E" },
      { name: "Rosa Coral",           hex: "#E68A8C" },
      { name: "Amarillo N\u00e1poles",hex: "#F5D77F" },
      { name: "Blanco Luz",           hex: "#F8F6EE" }
    ]
  },
  {
    name: "Goya / Claroscuro",
    badge: "Pict\u00f3rica",
    colors: [
      { name: "Negro Carb\u00f3n", hex: "#121010" },
      { name: "Sombra Natural",    hex: "#473629" },
      { name: "Tierra Roja",       hex: "#8E3B2E" },
      { name: "Ocre P\u00e1lido",  hex: "#C9A46B" },
      { name: "Albayalde",         hex: "#EDE5D5" }
    ]
  },
  {
    name: "Fauvismo (Matisse)",
    badge: "Pict\u00f3rica",
    colors: [
      { name: "Azul \u00cdndigo",    hex: "#1D2B64" },
      { name: "Bermell\u00f3n Vivo", hex: "#E03C31" },
      { name: "Naranja Cadmio",      hex: "#F27D24" },
      { name: "Verde \u00c1cido",    hex: "#63B346" },
      { name: "Amarillo Lim\u00f3n", hex: "#F7E23B" },
      { name: "Marfil",              hex: "#FAF3E0" }
    ]
  },
  {
    name: "Pop Art Cl\u00e1sico",
    badge: "Gr\u00e1fica",
    colors: [
      { name: "Negro Tinta",   hex: "#141414" },
      { name: "Rojo Pop",      hex: "#E63946" },
      { name: "Amarillo Sol",  hex: "#FFB703" },
      { name: "Cian Imprenta", hex: "#00B4D8" },
      { name: "Crema Papel",   hex: "#F7F3E3" }
    ]
  },
  {
    name: "Sepia Vintage",
    badge: "Gr\u00e1fica",
    colors: [
      { name: "Caf\u00e9 Oscuro", hex: "#2B1D14" },
      { name: "Madera",           hex: "#6B4423" },
      { name: "Ocre Tostado",     hex: "#B5835A" },
      { name: "Arena",            hex: "#E5CFAF" },
      { name: "Papel Antiguo",    hex: "#FAF2E6" }
    ]
  },
  {
    name: "Blanco y Negro (4 tonos)",
    badge: "Gr\u00e1fica",
    colors: [
      { name: "Negro Carb\u00f3n", hex: "#111111" },
      { name: "Gris Pizarra",      hex: "#555555" },
      { name: "Gris Plata",        hex: "#AAAAAA" },
      { name: "Blanco Puro",       hex: "#F7F7F7" }
    ]
  }
];

const NAMED_COLORS = [
  ["Negro Carb\u00f3n",       18,  17,  17],
  ["Negro Marfil",            28,  28,  30],
  ["Gris Antracita",          62,  64,  68],
  ["Gris Pizarra",            98, 104, 110],
  ["Gris Neutro",            150, 152, 154],
  ["Gris Perla",             192, 192, 188],
  ["Blanco de Espa\u00f1a",  232, 229, 220],
  ["Blanco de titanio",      248, 247, 244],
  ["Blanco de zinc",         252, 253, 255],
  ["Marfil",                 242, 222, 190],
  ["Crema",                  242, 226, 194],
  ["Titanio crudo",          203, 176, 136],
  ["Arena",                  187, 177, 142],
  ["Ocre p\u00e1lido",       206, 174, 120],
  ["Sombra tostada",          77,  44,  30],
  ["Sombra natural",          98,  82,  62],
  ["Siena tostada",          142,  74,  46],
  ["Siena natural",          189, 131,  80],
  ["Terracota",              188,  92,  58],
  ["Ocre amarillo",          206, 152,  52],
  ["Ocre dorado",            218, 172,  68],
  ["Melocot\u00f3n",         238, 182, 140],
  ["Granate",                114,  30,  34],
  ["Tierra roja",            142,  59,  46],
  ["Carmes\u00ed",           168,  32,  48],
  ["Rojo carm\u00edn",       209,  29,  40],
  ["Rojo de cadmio",         224,  52,  42],
  ["Bermell\u00f3n",         228,  72,  44],
  ["Coral",                  232, 112,  98],
  ["Salm\u00f3n",            238, 146, 126],
  ["Rosa palo",              220, 168, 172],
  ["Rosa quinacridona",      236, 126, 162],
  ["Magenta",                212,  44, 128],
  ["Naranja de cadmio",      240, 110,  28],
  ["Mandarina",              244, 148,  48],
  ["\u00c1mbar",             234, 178,  44],
  ["Amarillo de cadmio",     245, 201,  26],
  ["Amarillo lim\u00f3n",    244, 232,  62],
  ["Amarillo N\u00e1poles",  244, 216, 132],
  ["Tierra verde",            96, 118,  86],
  ["Verde oliva",            104, 114,  52],
  ["Verde musgo",             68, 102,  58],
  ["Verde de Hooker",         28,  72,  48],
  ["Verde esmeralda",         38, 150,  65],
  ["Verde viridian",          34, 138, 104],
  ["Verde cinabrio",          82, 194,  66],
  ["Verde veron\u00e9s",     146, 224, 178],
  ["Turquesa de cobalto",     74, 208, 208],
  ["Turquesa",                36, 168, 172],
  ["Cian",                    32, 178, 218],
  ["Azul cer\u00faleo claro",132, 200, 236],
  ["Azul cer\u00faleo",       74, 144, 202],
  ["Azul cobalto",            27,  89, 168],
  ["Azul ultramar",           38,  62, 148],
  ["Azul de Prusia",          24,  44,  78],
  ["\u00cdndigo",             54,  44, 106],
  ["Violeta dioxazina",       83,  63, 135],
  ["Violeta",                118,  66, 156],
  ["Lavanda",                172, 152, 208],
  ["P\u00farpura",           136,  42, 118]
];
const DEFAULT_PIECES_PER_COLOR = 170;

const SVG_TRASH = '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>';
const SVG_EDIT = '<svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 1 1 3 3L7 19l-4 1 1-4 12.5-12.5z"/></svg>';

const BAYER_4X4 = [
  [0, 8, 2, 10],
  [12, 4, 14, 6],
  [3, 11, 1, 9],
  [15, 7, 13, 5]
];

const ZOOM_STEPS = [0.25, 0.35, 0.5, 0.65, 0.8, 1, 1.25, 1.5, 2, 2.5, 3, 4];
const CELL_SIZE = 20;
const GRID_MARGIN = 28;

const STORAGE_ACTIVE_PALETTE = "estudioUnified_activePalette_v2";
const STORAGE_SAVED_PALETTES = "estudioUnified_savedPalettes_v1";
const STORAGE_COLOR_LIMITS   = "estudioUnified_colorLimits_v2";

/* =========================================================================
   2. ESTADO GLOBAL Y REFERENCIAS DOM
   ========================================================================= */
let palette = loadActivePalette();
let savedPalettes = loadSavedPalettes();
let colorLimits = loadColorLimits(palette);
let lastAutoPalette = [];
let loadedImage = null;
let cropRect = { x: 0, y: 0, w: 0, h: 0 };
let cropDragState = null;
let outputMode = "poster";
let zoomFactor = 1;
let rafPending = false;
let hasResult = false;
let isCompareSplit = false;
let posterImageData = null;
let originalCropImageData = null;

let blackPct = 0;
let whitePct = 100;
let histDragTarget = null;
let lastHistogramData = null;

let colorOverrides = new Map();
let lastRenderState = null;
let activeEditorOrigHex = null;
let lastProcessMs = 0;

let patternData = [];
let gridCols = 30;
let gridRows = 30;
let activeBrushHex = palette[0].hex;
let pixelUndoStack = [];
let pixelRedoStack = [];
let posterUndoStack = [];
let posterRedoStack = [];
let hasManualPixelEdits = false;
let pixelCacheKey = "";
let posterCacheKey = "";
let pixelStrokeState = null;

const undoBtn = document.getElementById("undoBtn");
const redoBtn = document.getElementById("redoBtn");

const leftDropZone = document.getElementById("leftDropZone");
const imageInput = document.getElementById("imageInput");
const cropWrapper = document.getElementById("cropWrapper");
const cropCanvas = document.getElementById("cropCanvas");
const cropCtx = cropCanvas.getContext("2d");
const resetCropBtn = document.getElementById("resetCropBtn");

const histogramCanvas = document.getElementById("histogramCanvas");
const histCtx = histogramCanvas.getContext("2d");
const histTrack = document.getElementById("histTrack");
const histRangeFill = document.getElementById("histRangeFill");
const histStopMin = document.getElementById("histStopMin");
const histStopMax = document.getElementById("histStopMax");
const blackPointInput = document.getElementById("blackPointInput");
const whitePointInput = document.getElementById("whitePointInput");
const resetLevelsBtn = document.getElementById("resetLevelsBtn");
const histogramStats = document.getElementById("histogramStats");

const modeSelect = document.getElementById("modeSelect");
const autoPaletteBox = document.getElementById("autoPaletteBox");
const cmykBox = document.getElementById("cmykBox");
const customModeNoteBox = document.getElementById("customModeNoteBox");
const openPalettesSectionBtn = document.getElementById("openPalettesSectionBtn");
const palettesSection = document.getElementById("palettesSection");
const autoColorsSlider = document.getElementById("autoColorsSlider");
const valAutoColors = document.getElementById("valAutoColors");
const promoteAutoBtn = document.getElementById("promoteAutoBtn");
const cmykLevelsSlider = document.getElementById("cmykLevelsSlider");
const valCmykLevels = document.getElementById("valCmykLevels");

const paletteList = document.getElementById("paletteList");
const bulkLimitInput = document.getElementById("bulkLimitInput");
const applyBulkLimitBtn = document.getElementById("applyBulkLimitBtn");
const clearLimitsBtn = document.getElementById("clearLimitsBtn");
const paletteNameInput = document.getElementById("paletteNameInput");
const savePaletteBtn = document.getElementById("savePaletteBtn");
const savedPalettesSelect = document.getElementById("savedPalettesSelect");
const applySelectedPaletteBtn = document.getElementById("applySelectedPaletteBtn");
const deleteSavedPaletteBtn = document.getElementById("deleteSavedPaletteBtn");

const autoEnhance = document.getElementById("autoEnhance");
const adjBrightness = document.getElementById("adjBrightness");
const adjContrast = document.getElementById("adjContrast");
const adjSaturation = document.getElementById("adjSaturation");
const adjHue = document.getElementById("adjHue");
const valBrightness = document.getElementById("valBrightness");
const valContrast = document.getElementById("valContrast");
const valSaturation = document.getElementById("valSaturation");
const valHue = document.getElementById("valHue");
const resetAdjustBtn = document.getElementById("resetAdjustBtn");

const preBlurSlider = document.getElementById("preBlurSlider");
const valPreBlur = document.getElementById("valPreBlur");
const despeckleSlider = document.getElementById("despeckleSlider");
const valDespeckle = document.getElementById("valDespeckle");
const despeckleGroup = document.getElementById("despeckleGroup");
const edgeOutlineCheck = document.getElementById("edgeOutlineCheck");
const edgeControlsBox = document.getElementById("edgeControlsBox");
const edgeSensitivitySlider = document.getElementById("edgeSensitivitySlider");
const valEdgeSensitivity = document.getElementById("valEdgeSensitivity");
const edgeThicknessSlider = document.getElementById("edgeThicknessSlider");
const valEdgeThickness = document.getElementById("valEdgeThickness");
const edgeStrengthSlider = document.getElementById("edgeStrengthSlider");
const valEdgeStrength = document.getElementById("valEdgeStrength");
const resetSmoothBtn = document.getElementById("resetSmoothBtn");

const outputTabButtons = document.querySelectorAll(".output-tab");
const tabPanelPoster = document.getElementById("tabPanelPoster");
const tabPanelPixel = document.getElementById("tabPanelPixel");
const filterSelect = document.getElementById("filterSelect");
const halftoneSizeBox = document.getElementById("halftoneSizeBox");
const halftoneSizeSlider = document.getElementById("halftoneSizeSlider");
const valHalftoneSize = document.getElementById("valHalftoneSize");
const resolutionSelect = document.getElementById("resolutionSelect");

const colsInput = document.getElementById("colsInput");
const rowsInput = document.getElementById("rowsInput");
const keepAspect = document.getElementById("keepAspect");
const showGrid = document.getElementById("showGrid");
const showSymbols = document.getElementById("showSymbols");
const pixelUsePosterPipeline = document.getElementById("pixelUsePosterPipeline");
const pixelDitheringSelect = document.getElementById("pixelDitheringSelect");
const usePlusPlusPresetBtn = document.getElementById("usePlusPlusPresetBtn");
const smartStockDitherCheck = document.getElementById("smartStockDitherCheck");
const smartAutoTuneBtn = document.getElementById("smartAutoTuneBtn");

const generateBtn = document.getElementById("generateBtn");
const resultModeBadge = document.getElementById("resultModeBadge");
const compareBtn = document.getElementById("compareBtn");
const refreshBtn = document.getElementById("refreshBtn");
const downloadBtn = document.getElementById("downloadBtn");
const zoomOutBtn = document.getElementById("zoomOutBtn");
const zoomResetBtn = document.getElementById("zoomResetBtn");
const zoomInBtn = document.getElementById("zoomInBtn");
const canvasContainer = document.getElementById("canvasContainer");
const resultCanvas = document.getElementById("resultCanvas");
const canvasStage = document.getElementById("canvasStage");
const originalPane = document.getElementById("originalPane");
const originalPreviewCanvas = document.getElementById("originalPreviewCanvas");
const origCtx = originalPreviewCanvas.getContext("2d");
const resultPaneLabel = document.getElementById("resultPaneLabel");
const ctx = resultCanvas.getContext("2d");
const placeholderMsg = document.getElementById("placeholderMsg");
const patternAlert = document.getElementById("patternAlert");
const infoBar = document.getElementById("infoBar");
const resetAllOverridesBtn = document.getElementById("resetAllOverridesBtn");
const legendDiv = document.getElementById("legend");

const colorEditorPopover = document.getElementById("colorEditorPopover");
const editorTitle = document.getElementById("editorTitle");
const editorCloseBtn = document.getElementById("editorCloseBtn");
const editorOrigBox = document.getElementById("editorOrigBox");
const editorNativeLabel = document.getElementById("editorNativeLabel");
const editorNativeInput = document.getElementById("editorNativeInput");
const editorHexInput = document.getElementById("editorHexInput");
const editorCopyHexBtn = document.getElementById("editorCopyHexBtn");
const editorHueSlider = document.getElementById("editorHueSlider");
const editorSatSlider = document.getElementById("editorSatSlider");
const editorLigSlider = document.getElementById("editorLigSlider");
const editorHueVal = document.getElementById("editorHueVal");
const editorSatVal = document.getElementById("editorSatVal");
const editorLigVal = document.getElementById("editorLigVal");
const editorResetBtn = document.getElementById("editorResetBtn");

/* =========================================================================
   3. UTILIDADES Y PERSISTENCIA
   ========================================================================= */
function clamp(val, min = 0, max = 255) {
  return Math.max(min, Math.min(max, val));
}

function normalizeHex(hex) {
  return String(hex || "#000000").trim().toUpperCase();
}

function isValidHex(hex) {
  return /^#[0-9A-F]{6}$/i.test(hex);
}

function rgbToHex(r, g, b) {
  const toHex = (n) => clamp(Math.round(n)).toString(16).padStart(2, "0").toUpperCase();
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
}

function hexToRgb(hex) {
  const clean = hex.replace("#", "");
  const num = parseInt(clean, 16);
  return { r: (num >> 16) & 255, g: (num >> 8) & 255, b: num & 255 };
}

function rgbToHsl(r, g, b) {
  r /= 255; g /= 255; b /= 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  let h = 0;
  let s = 0;
  const l = (max + min) / 2;

  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    if (max === r) h = (g - b) / d + (g < b ? 6 : 0);
    else if (max === g) h = (b - r) / d + 2;
    else h = (r - g) / d + 4;
    h /= 6;
  }
  return { h: Math.round(h * 360), s: Math.round(s * 100), l: Math.round(l * 100) };
}

function hslToRgb(h, s, l) {
  const hn = ((h % 360) + 360) % 360 / 360;
  const sn = clamp(s, 0, 100) / 100;
  const ln = clamp(l, 0, 100) / 100;

  if (sn === 0) {
    const v = Math.round(ln * 255);
    return { r: v, g: v, b: v };
  }
  const hue2rgb = (p, q, t) => {
    let tn = t;
    if (tn < 0) tn += 1;
    if (tn > 1) tn -= 1;
    if (tn < 1 / 6) return p + (q - p) * 6 * tn;
    if (tn < 1 / 2) return q;
    if (tn < 2 / 3) return p + (q - p) * (2 / 3 - tn) * 6;
    return p;
  };
  const q = ln < 0.5 ? ln * (1 + sn) : ln + sn - ln * sn;
  const p = 2 * ln - q;
  return {
    r: Math.round(hue2rgb(p, q, hn + 1 / 3) * 255),
    g: Math.round(hue2rgb(p, q, hn) * 255),
    b: Math.round(hue2rgb(p, q, hn - 1 / 3) * 255)
  };
}

function findKnownColorEntry(hex) {
  const target = normalizeHex(hex);
  for (const p of BUILTIN_PALETTES) {
    const found = p.colors.find((c) => normalizeHex(c.hex) === target);
    if (found) return found;
  }
  return null;
}

function getColorDisplayName(hex) {
  const target = normalizeHex(hex);
  if (modeSelect.value === "custom-palette" || outputMode === "pixel") {
    const match = palette.find((c) => c.hex === target);
    if (match && match.name && match.name !== target) return match.name;
  }
  const known = findKnownColorEntry(target);
  if (known) return known.name;

  const { r, g, b } = hexToRgb(target);
  let bestName = target;
  let minDist = Infinity;
  for (let i = 0; i < NAMED_COLORS.length; i++) {
    const nc = NAMED_COLORS[i];
    const dr = r - nc[1];
    const dg = g - nc[2];
    const db = b - nc[3];
    const d = 2 * dr * dr + 4 * dg * dg + 3 * db * db;
    if (d < minDist) {
      minDist = d;
      bestName = nc[0];
    }
  }
  return bestName;
}

function normalizeColorList(list) {
  return list.map((item) => {
    if (typeof item === "string") {
      const hex = normalizeHex(item);
      const known = findKnownColorEntry(hex);
      return { name: known ? known.name : hex, hex };
    }
    const hex = normalizeHex(item.hex);
    const known = findKnownColorEntry(hex);
    return { name: item.name || (known ? known.name : hex), hex };
  });
}

function loadActivePalette() {
  try {
    const raw = localStorage.getItem(STORAGE_ACTIVE_PALETTE);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length >= 2) return normalizeColorList(parsed);
    }
  } catch (e) {}
  return normalizeColorList(BUILTIN_PALETTES[0].colors);
}

function saveActivePalette() {
  try {
    localStorage.setItem(STORAGE_ACTIVE_PALETTE, JSON.stringify(palette));
  } catch (e) {}
}

function loadSavedPalettes() {
  try {
    const raw = localStorage.getItem(STORAGE_SAVED_PALETTES);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch (e) {}
  return [];
}

function persistSavedPalettes() {
  try {
    localStorage.setItem(STORAGE_SAVED_PALETTES, JSON.stringify(savedPalettes));
  } catch (e) {}
}

function buildDefaultLimits(colorList) {
  const map = {};
  colorList.forEach((c) => {
    const hex = normalizeHex(c.hex || c);
    if (c && typeof c.limit === "number") {
      map[hex] = c.limit;
    } else {
      const known = findKnownColorEntry(hex);
      map[hex] = known && typeof known.limit === "number" ? known.limit : DEFAULT_PIECES_PER_COLOR;
    }
  });
  return map;
}

function loadColorLimits(initialPalette) {
  try {
    const raw = localStorage.getItem(STORAGE_COLOR_LIMITS);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === "object") return parsed;
    }
  } catch (e) {}
  return buildDefaultLimits(initialPalette);
}

function persistColorLimits() {
  try {
    localStorage.setItem(STORAGE_COLOR_LIMITS, JSON.stringify(colorLimits));
  } catch (e) {}
}

/* =========================================================================
   4. SECCIONES PLEGABLES, PESTAÑAS Y CONTROLES
   ========================================================================= */
document.querySelectorAll("[data-collapse]").forEach((headerEl) => {
  headerEl.addEventListener("click", () => {
    const section = headerEl.closest(".section");
    if (section) section.classList.toggle("collapsed");
  });
});

openPalettesSectionBtn.addEventListener("click", () => {
  palettesSection.classList.remove("collapsed");
  palettesSection.scrollIntoView({ behavior: "smooth", block: "nearest" });
});

document.querySelectorAll(".step-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const slider = document.getElementById(btn.dataset.stepTarget);
    if (!slider) return;
    const delta = parseFloat(btn.dataset.delta);
    const min = parseFloat(slider.min);
    const max = parseFloat(slider.max);
    const current = parseFloat(slider.value);
    const next = Math.max(min, Math.min(max, Math.round((current + delta) * 100) / 100));
    if (next !== current) {
      slider.value = next;
      scheduleLiveUpdate(slider.id.startsWith("edge"));
    }
  });
});

document.querySelectorAll('.fine-slider input[type="range"]').forEach((slider) => {
  slider.addEventListener("dblclick", () => {
    if (slider.dataset.default !== undefined) {
      slider.value = slider.dataset.default;
      scheduleLiveUpdate(slider.id.startsWith("edge"));
    }
  });
});

outputTabButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const nextTab = btn.dataset.outputTab;
    if (nextTab === outputMode) return;
    outputMode = nextTab;

    outputTabButtons.forEach((b) => {
      const active = b.dataset.outputTab === outputMode;
      b.classList.toggle("active", active);
      b.setAttribute("aria-selected", active ? "true" : "false");
    });

    tabPanelPoster.style.display = outputMode === "poster" ? "block" : "none";
    tabPanelPixel.style.display = outputMode === "pixel" ? "block" : "none";
    resultModeBadge.textContent = outputMode === "poster" ? "Posterizado HD" : "Pixelado Plus-Plus";
    resultModeBadge.classList.toggle("pixel-active", outputMode === "pixel");
    resultCanvas.classList.toggle("pixel-paintable", outputMode === "pixel");

    closeColorEditor();
    if (outputMode === "pixel" && keepAspect.checked && loadedImage && !hasManualPixelEdits) {
      updateAspectRows();
    }

    if (loadedImage) {
      if (outputMode === "pixel") {
        if (patternData.length > 0 && (hasManualPixelEdits || pixelCacheKey === getPixelSettingsKey())) {
          markResultReady();
          drawPixelCanvas();
          buildOriginalCompareForPixel();
          applyCanvasZoom();
          updatePixelLegend();
          infoBar.textContent = hasManualPixelEdits
            ? `Rejilla: ${gridCols} \u00d7 ${gridRows} (${gridCols * gridRows} fichas) \u00b7 Retoques manuales conservados`
            : `Rejilla: ${gridCols} \u00d7 ${gridRows} (${gridCols * gridRows} fichas)`;
        } else {
          renderPixelPattern();
        }
      } else {
        if (lastRenderState && posterCacheKey === getPosterSettingsKey()) {
          applyPosterOverridesAndRedraw(false);
        } else {
          renderPosterized();
        }
      }
    }
    updateUndoRedoButtons();
  });
});

function updateModeVisibility() {
  const mode = modeSelect.value;
  autoPaletteBox.style.display = mode === "auto-palette" ? "block" : "none";
  cmykBox.style.display = mode === "cmyk" ? "block" : "none";
  customModeNoteBox.style.display = mode === "custom-palette" ? "block" : "none";
}

function updateFilterVisibility() {
  const f = filterSelect.value;
  const isHalftone = f === "halftone-dots" || f === "halftone-lines";
  halftoneSizeBox.style.display = isHalftone ? "block" : "none";
  despeckleGroup.style.opacity = f === "none" ? "1" : "0.45";
}

modeSelect.addEventListener("change", () => {
  colorOverrides.clear();
  closeColorEditor();
  updateModeVisibility();
  if (modeSelect.value === "custom-palette") palettesSection.classList.remove("collapsed");
  if (loadedImage) renderCurrentMode();
});

filterSelect.addEventListener("change", () => {
  updateFilterVisibility();
  if (loadedImage && outputMode === "poster") renderCurrentMode();
});

edgeOutlineCheck.addEventListener("change", () => {
  edgeControlsBox.style.display = edgeOutlineCheck.checked ? "block" : "none";
  if (loadedImage) {
    if (outputMode === "poster" && lastRenderState) applyPosterOverridesAndRedraw();
    else renderCurrentMode();
  }
});

resetSmoothBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  filterSelect.value = "none";
  halftoneSizeSlider.value = 9;
  preBlurSlider.value = 1.5;
  despeckleSlider.value = 1;
  edgeOutlineCheck.checked = false;
  edgeSensitivitySlider.value = 65;
  edgeThicknessSlider.value = 2;
  edgeStrengthSlider.value = 90;
  updateFilterVisibility();
  edgeControlsBox.style.display = "none";
  syncSliderLabels();
  if (loadedImage) renderCurrentMode();
});

resetAdjustBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  blackPct = 0;
  whitePct = 100;
  syncLevelsUI();
  autoEnhance.checked = false;
  adjBrightness.value = 0;
  adjContrast.value = 0;
  adjSaturation.value = 0;
  adjHue.value = 0;
  syncSliderLabels();
  if (loadedImage) renderCurrentMode();
  else drawHistogram();
});

resetLevelsBtn.addEventListener("click", () => {
  blackPct = 0;
  whitePct = 100;
  syncLevelsUI();
  if (loadedImage) renderCurrentMode();
  else drawHistogram();
});

/* =========================================================================
   5. CARGA DE IMAGEN Y RECORTE INTERACTIVO
   ========================================================================= */
function applyLoadedImageObject(img) {
  loadedImage = img;
  colorOverrides.clear();
  closeColorEditor();
  pixelUndoStack = [];
  pixelRedoStack = [];
  posterUndoStack = [];
  posterRedoStack = [];
  hasManualPixelEdits = false;
  patternData = [];
  lastRenderState = null;
  pixelCacheKey = "";
  posterCacheKey = "";
  updateUndoRedoButtons();
  cropRect = { x: 0, y: 0, w: img.width, h: img.height };
  cropWrapper.style.display = "block";
  setupCropCanvas();
  if (keepAspect.checked) updateAspectRows();
  renderCurrentMode();
}

function loadImageFile(file) {
  if (!file || !file.type.startsWith("image/")) {
    alert("Por favor, selecciona un archivo de imagen v\u00e1lido.");
    return;
  }
  const reader = new FileReader();
  reader.onload = (event) => {
    const img = new Image();
    img.onload = () => applyLoadedImageObject(img);
    img.src = event.target.result;
  };
  reader.readAsDataURL(file);
}

function loadImageFromUrl(url) {
  if (!url) return;
  const img = new Image();
  if (!url.startsWith("data:") && !url.startsWith("blob:")) {
    img.crossOrigin = "anonymous";
  }
  img.onload = () => applyLoadedImageObject(img);
  img.onerror = () => {
    alert("Ese sitio web bloquea arrastrar la imagen directamente (CORS). Haz clic derecho \u2192 'Copiar imagen' y p\u00e9gala aqu\u00ed con Cmd+V / Ctrl+V.");
  };
  img.src = url;
}

function extractImageUrlFromDataTransfer(dt) {
  if (!dt) return null;
  const html = dt.getData("text/html");
  if (html) {
    const match = html.match(/<img[^>]+src=["']([^"']+)["']/i);
    if (match && match[1]) return match[1].replace(/&amp;/g, "&");
  }
  const uri = dt.getData("text/uri-list") || dt.getData("text/plain");
  if (uri) {
    const first = uri.split(/\r?\n/).find((line) => line && !line.startsWith("#"));
    if (first && (/^data:image\//i.test(first) || /^https?:\/\//i.test(first))) return first.trim();
  }
  return null;
}

imageInput.addEventListener("change", (e) => {
  const file = e.target.files[0];
  if (file) loadImageFile(file);
});

document.addEventListener("paste", (e) => {
  const tag = e.target && e.target.tagName;
  if ((tag === "INPUT" && e.target.type !== "file") || tag === "TEXTAREA") return;

  const dt = e.clipboardData;
  if (!dt) return;

  if (dt.items) {
    for (const item of dt.items) {
      if (item.type && item.type.startsWith("image/")) {
        const file = item.getAsFile();
        if (file) {
          e.preventDefault();
          loadImageFile(file);
          return;
        }
      }
    }
  }
  if (dt.files && dt.files[0] && dt.files[0].type.startsWith("image/")) {
    e.preventDefault();
    loadImageFile(dt.files[0]);
    return;
  }
  const url = extractImageUrlFromDataTransfer(dt);
  if (url) {
    e.preventDefault();
    loadImageFromUrl(url);
  }
});

function attachDropZone(el) {
  let dragDepth = 0;
  el.addEventListener("dragenter", (e) => {
    e.preventDefault();
    e.stopPropagation();
    dragDepth++;
    el.classList.add("drag-over");
  });
  el.addEventListener("dragover", (e) => {
    e.preventDefault();
    e.stopPropagation();
  });
  el.addEventListener("dragleave", (e) => {
    e.preventDefault();
    e.stopPropagation();
    dragDepth = Math.max(0, dragDepth - 1);
    if (dragDepth === 0) el.classList.remove("drag-over");
  });
  el.addEventListener("drop", (e) => {
    e.preventDefault();
    e.stopPropagation();
    dragDepth = 0;
    el.classList.remove("drag-over");
    const dt = e.dataTransfer;
    const file = dt && dt.files && dt.files[0];
    if (file && file.type.startsWith("image/")) {
      loadImageFile(file);
      return;
    }
    if (dt && dt.items) {
      for (const item of dt.items) {
        if (item.kind === "file" && item.type.startsWith("image/")) {
          const f = item.getAsFile();
          if (f) { loadImageFile(f); return; }
        }
      }
    }
    const url = extractImageUrlFromDataTransfer(dt);
    if (url) loadImageFromUrl(url);
  });
}

attachDropZone(canvasContainer);
attachDropZone(leftDropZone);

function setupCropCanvas() {
  if (!loadedImage) return;
  const maxW = 340;
  const maxH = 220;
  const ratio = Math.min(maxW / loadedImage.width, maxH / loadedImage.height, 1);
  cropCanvas.width = Math.max(120, Math.round(loadedImage.width * ratio));
  cropCanvas.height = Math.max(80, Math.round(loadedImage.height * ratio));
  drawCropCanvas();
}

function getCropHandles(cx, cy, cw, ch) {
  return [
    { name: "nw", x: cx, y: cy, cursor: "nwse-resize" },
    { name: "n",  x: cx + cw / 2, y: cy, cursor: "ns-resize" },
    { name: "ne", x: cx + cw, y: cy, cursor: "nesw-resize" },
    { name: "e",  x: cx + cw, y: cy + ch / 2, cursor: "ew-resize" },
    { name: "se", x: cx + cw, y: cy + ch, cursor: "nwse-resize" },
    { name: "s",  x: cx + cw / 2, y: cy + ch, cursor: "ns-resize" },
    { name: "sw", x: cx, y: cy + ch, cursor: "nesw-resize" },
    { name: "w",  x: cx, y: cy + ch / 2, cursor: "ew-resize" }
  ];
}

function drawCropCanvas() {
  if (!loadedImage) return;
  const scale = cropCanvas.width / loadedImage.width;
  const cx = cropRect.x * scale;
  const cy = cropRect.y * scale;
  const cw = cropRect.w * scale;
  const ch = cropRect.h * scale;

  cropCtx.clearRect(0, 0, cropCanvas.width, cropCanvas.height);
  cropCtx.drawImage(loadedImage, 0, 0, cropCanvas.width, cropCanvas.height);
  cropCtx.fillStyle = "rgba(0, 0, 0, 0.5)";
  cropCtx.fillRect(0, 0, cropCanvas.width, cropCanvas.height);

  cropCtx.save();
  cropCtx.beginPath();
  cropCtx.rect(cx, cy, cw, ch);
  cropCtx.clip();
  cropCtx.drawImage(loadedImage, 0, 0, cropCanvas.width, cropCanvas.height);
  cropCtx.restore();

  cropCtx.strokeStyle = "#ffffff";
  cropCtx.lineWidth = 2;
  cropCtx.strokeRect(cx, cy, cw, ch);

  cropCtx.strokeStyle = "rgba(255, 255, 255, 0.35)";
  cropCtx.lineWidth = 1;
  for (let i = 1; i <= 2; i++) {
    cropCtx.beginPath();
    cropCtx.moveTo(cx + (cw * i) / 3, cy);
    cropCtx.lineTo(cx + (cw * i) / 3, cy + ch);
    cropCtx.stroke();

    cropCtx.beginPath();
    cropCtx.moveTo(cx, cy + (ch * i) / 3);
    cropCtx.lineTo(cx + cw, cy + (ch * i) / 3);
    cropCtx.stroke();
  }

  const handles = getCropHandles(cx, cy, cw, ch);
  for (const h of handles) {
    cropCtx.fillStyle = "#ffffff";
    cropCtx.strokeStyle = "#2c2a29";
    cropCtx.lineWidth = 1.5;
    cropCtx.fillRect(h.x - 4, h.y - 4, 8, 8);
    cropCtx.strokeRect(h.x - 4, h.y - 4, 8, 8);
  }
}

function getCropPointerPos(e) {
  const rect = cropCanvas.getBoundingClientRect();
  return {
    canvasX: ((e.clientX - rect.left) * cropCanvas.width) / rect.width,
    canvasY: ((e.clientY - rect.top) * cropCanvas.height) / rect.height
  };
}

function hitTestCrop(canvasX, canvasY) {
  const scale = cropCanvas.width / loadedImage.width;
  const cx = cropRect.x * scale;
  const cy = cropRect.y * scale;
  const cw = cropRect.w * scale;
  const ch = cropRect.h * scale;

  const handles = getCropHandles(cx, cy, cw, ch);
  for (const h of handles) {
    if (Math.abs(canvasX - h.x) <= 9 && Math.abs(canvasY - h.y) <= 9) {
      return { mode: h.name, cursor: h.cursor };
    }
  }

  const isFull = cropRect.w >= loadedImage.width * 0.98 && cropRect.h >= loadedImage.height * 0.98;
  if (!isFull && canvasX >= cx && canvasX <= cx + cw && canvasY >= cy && canvasY <= cy + ch) {
    return { mode: "move", cursor: "move" };
  }
  return { mode: "new", cursor: "crosshair" };
}

cropCanvas.addEventListener("pointerdown", (e) => {
  if (!loadedImage) return;
  cropCanvas.setPointerCapture(e.pointerId);
  const { canvasX, canvasY } = getCropPointerPos(e);
  const scale = cropCanvas.width / loadedImage.width;
  const hit = hitTestCrop(canvasX, canvasY);
  cropDragState = {
    mode: hit.mode,
    startImgX: clamp(canvasX / scale, 0, loadedImage.width),
    startImgY: clamp(canvasY / scale, 0, loadedImage.height),
    origRect: { ...cropRect }
  };
});

cropCanvas.addEventListener("pointermove", (e) => {
  if (!loadedImage) return;
  const { canvasX, canvasY } = getCropPointerPos(e);
  if (!cropDragState) {
    cropCanvas.style.cursor = hitTestCrop(canvasX, canvasY).cursor;
    return;
  }

  const scale = cropCanvas.width / loadedImage.width;
  const curX = clamp(canvasX / scale, 0, loadedImage.width);
  const curY = clamp(canvasY / scale, 0, loadedImage.height);
  const { mode, startImgX, startImgY, origRect } = cropDragState;
  const minSize = Math.max(12, Math.min(loadedImage.width, loadedImage.height) * 0.05);

  if (mode === "new") {
    cropRect = {
      x: Math.min(startImgX, curX),
      y: Math.min(startImgY, curY),
      w: Math.abs(curX - startImgX),
      h: Math.abs(curY - startImgY)
    };
  } else if (mode === "move") {
    cropRect = {
      x: clamp(origRect.x + curX - startImgX, 0, loadedImage.width - origRect.w),
      y: clamp(origRect.y + curY - startImgY, 0, loadedImage.height - origRect.h),
      w: origRect.w,
      h: origRect.h
    };
  } else {
    let left = origRect.x;
    let top = origRect.y;
    let right = origRect.x + origRect.w;
    let bottom = origRect.y + origRect.h;
    if (mode.includes("w")) left = Math.min(curX, right - minSize);
    if (mode.includes("e")) right = Math.max(curX, left + minSize);
    if (mode.includes("n")) top = Math.min(curY, bottom - minSize);
    if (mode.includes("s")) bottom = Math.max(curY, top + minSize);
    cropRect = {
      x: clamp(left, 0, loadedImage.width - minSize),
      y: clamp(top, 0, loadedImage.height - minSize),
      w: clamp(right - left, minSize, loadedImage.width),
      h: clamp(bottom - top, minSize, loadedImage.height)
    };
  }
  drawCropCanvas();
});

function finishCropDrag() {
  if (!cropDragState) return;
  if (cropDragState.mode === "new" && (cropRect.w < 12 || cropRect.h < 12)) {
    cropRect = { ...cropDragState.origRect };
    drawCropCanvas();
  } else {
    if (keepAspect.checked) updateAspectRows();
    renderCurrentMode();
  }
  cropDragState = null;
}

cropCanvas.addEventListener("pointerup", finishCropDrag);
cropCanvas.addEventListener("pointercancel", finishCropDrag);

resetCropBtn.addEventListener("click", () => {
  if (!loadedImage) return;
  cropRect = { x: 0, y: 0, w: loadedImage.width, h: loadedImage.height };
  drawCropCanvas();
  if (keepAspect.checked) updateAspectRows();
  renderCurrentMode();
});

/* =========================================================================
   6. GESTION DE PALETAS Y STOCK
   ========================================================================= */
function activateCustomPaletteMode() {
  if (modeSelect.value !== "custom-palette") {
    modeSelect.value = "custom-palette";
    updateModeVisibility();
  }
}

function renderPalette() {
  paletteList.innerHTML = "";

  palette.forEach((colorObj, index) => {
    const card = document.createElement("div");
    card.className = "color-card";

    const swatchWrap = document.createElement("label");
    swatchWrap.className = "swatch-picker-wrap";
    swatchWrap.style.backgroundColor = colorObj.hex;
    swatchWrap.title = `Cambiar tono de ${colorObj.name} (${colorObj.hex})`;

    const colorInput = document.createElement("input");
    colorInput.type = "color";
    colorInput.value = colorObj.hex.toLowerCase();
    swatchWrap.appendChild(colorInput);

    const meta = document.createElement("div");
    meta.className = "color-meta";

    const nameEl = document.createElement("div");
    nameEl.className = "color-name";
    nameEl.textContent = colorObj.name;
    nameEl.title = "Pulsa para renombrar";

    const hexEl = document.createElement("div");
    hexEl.className = "color-hex";
    hexEl.textContent = colorObj.hex;

    let editingName = false;
    nameEl.addEventListener("click", (e) => {
      e.stopPropagation();
      if (editingName) return;
      editingName = true;

      const nameInput = document.createElement("input");
      nameInput.type = "text";
      nameInput.className = "color-name-input";
      nameInput.value = palette[index].name;
      nameEl.replaceWith(nameInput);
      nameInput.focus();
      nameInput.select();

      const finishEdit = (save) => {
        if (!editingName) return;
        editingName = false;
        if (save) {
          const trimmed = nameInput.value.trim();
          palette[index].name = trimmed || palette[index].hex;
          saveActivePalette();
          if (hasResult) updateLegendFromCurrent();
        }
        nameEl.textContent = palette[index].name;
        nameInput.replaceWith(nameEl);
      };

      nameInput.addEventListener("keydown", (ev) => {
        if (ev.key === "Enter") { ev.preventDefault(); finishEdit(true); }
        else if (ev.key === "Escape") { ev.preventDefault(); finishEdit(false); }
      });
      nameInput.addEventListener("blur", () => finishEdit(true));
    });

    meta.appendChild(nameEl);
    meta.appendChild(hexEl);

    const limitInput = document.createElement("input");
    limitInput.type = "number";
    limitInput.min = "0";
    limitInput.className = "limit-input";
    limitInput.placeholder = "\u221E";
    limitInput.title = `Stock de ${colorObj.name} (vac\u00edo = sin l\u00edmite)`;
    if (colorLimits[colorObj.hex] !== undefined && colorLimits[colorObj.hex] !== "") {
      limitInput.value = colorLimits[colorObj.hex];
    }

    limitInput.addEventListener("input", () => {
      const val = limitInput.value.trim();
      const currentHex = palette[index].hex;
      if (val === "") delete colorLimits[currentHex];
      else colorLimits[currentHex] = Math.max(0, parseInt(val, 10) || 0);
      persistColorLimits();
      if (hasResult && outputMode === "pixel") updatePixelLegend();
    });

    limitInput.addEventListener("change", () => {
      if (hasResult && outputMode === "pixel" && smartStockDitherCheck.checked && !hasManualPixelEdits) {
        renderCurrentMode();
      }
    });
    
    const removeBtn = document.createElement("button");
    removeBtn.type = "button";
    removeBtn.className = "icon-mini-btn del-btn";
    removeBtn.innerHTML = SVG_TRASH;
    removeBtn.title = "Eliminar color";

    let editRaf = false;
    colorInput.addEventListener("input", () => {
      const oldHex = palette[index].hex;
      const oldName = palette[index].name;
      const newHex = normalizeHex(colorInput.value);
      const knownOld = findKnownColorEntry(oldHex);
      const wasDefault = oldName === oldHex || (knownOld && oldName === knownOld.name);
      const knownNew = findKnownColorEntry(newHex);
      const newName = wasDefault ? (knownNew ? knownNew.name : newHex) : oldName;

      if (oldHex !== newHex) {
        if (colorLimits[oldHex] !== undefined && colorLimits[newHex] === undefined) {
          colorLimits[newHex] = colorLimits[oldHex];
          delete colorLimits[oldHex];
          persistColorLimits();
        }
        if (activeBrushHex === oldHex) activeBrushHex = newHex;
      }

      palette[index] = { name: newName, hex: newHex };
      swatchWrap.style.backgroundColor = newHex;
      nameEl.textContent = newName;
      hexEl.textContent = newHex;
      saveActivePalette();
      activateCustomPaletteMode();

      if (loadedImage && !editRaf) {
        editRaf = true;
        requestAnimationFrame(() => {
          editRaf = false;
          renderCurrentMode();
        });
      }
    });

    removeBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      if (palette.length <= 2) {
        alert("Necesitas al menos 2 colores en la paleta.");
        return;
      }
      const removedHex = palette[index].hex;
      palette.splice(index, 1);
      if (activeBrushHex === removedHex) activeBrushHex = palette[0].hex;
      saveActivePalette();
      renderPalette();
      activateCustomPaletteMode();
      if (loadedImage) renderCurrentMode();
    });

    card.appendChild(swatchWrap);
    card.appendChild(meta);
    card.appendChild(limitInput);
    card.appendChild(removeBtn);
    paletteList.appendChild(card);
  });

  const addCard = document.createElement("label");
  addCard.className = "color-card add-color-card";
  addCard.title = "A\u00f1adir un color nuevo";

  const plusBox = document.createElement("div");
  plusBox.className = "add-swatch-plus";
  plusBox.textContent = "+";

  const addText = document.createElement("div");
  addText.className = "color-name";
  addText.style.color = "var(--muted)";
  addText.style.cursor = "pointer";
  addText.textContent = "A\u00f1adir color";

  const addInput = document.createElement("input");
  addInput.type = "color";
  addInput.value = "#cf6942";
  addInput.addEventListener("change", () => {
    const newHex = normalizeHex(addInput.value);
    if (palette.some((c) => c.hex === newHex)) {
      alert(`El color ${newHex} ya est\u00e1 en tu paleta.`);
      return;
    }
    const known = findKnownColorEntry(newHex);
    palette.push({ name: known ? known.name : newHex, hex: newHex });
    if (Object.keys(colorLimits).length > 0 && colorLimits[newHex] === undefined) {
      colorLimits[newHex] = known && typeof known.limit === "number"
        ? known.limit
        : Math.max(0, parseInt(bulkLimitInput.value, 10) || DEFAULT_PIECES_PER_COLOR);
      persistColorLimits();
    }
    saveActivePalette();
    renderPalette();
    activateCustomPaletteMode();
    if (loadedImage) renderCurrentMode();
  });

  addCard.appendChild(plusBox);
  addCard.appendChild(addText);
  addCard.appendChild(addInput);
  paletteList.appendChild(addCard);
}

function getSelectedPaletteColors() {
  const val = savedPalettesSelect.value || "";
  if (val.startsWith("builtin:")) {
    const idx = parseInt(val.slice(8), 10);
    return BUILTIN_PALETTES[idx] ? BUILTIN_PALETTES[idx].colors : null;
  }
  if (val.startsWith("saved:")) {
    const idx = parseInt(val.slice(6), 10);
    return savedPalettes[idx] ? savedPalettes[idx].colors : null;
  }
  return null;
}

function updateSavedPaletteButtons() {
  const isUserSaved = (savedPalettesSelect.value || "").startsWith("saved:");
  deleteSavedPaletteBtn.style.display = isUserSaved ? "inline-flex" : "none";
}

function applyPalettePreset(rawColors) {
  colorOverrides.clear();
  closeColorEditor();
  palette = normalizeColorList(rawColors);
  activeBrushHex = palette[0].hex;

  const hasPresetLimits = rawColors.some((c) => c && typeof c.limit === "number");
  if (hasPresetLimits) {
    let changed = false;
    rawColors.forEach((c) => {
      if (!c || typeof c !== "object") return;
      const hex = normalizeHex(c.hex);
      if (typeof c.limit === "number") {
        colorLimits[hex] = c.limit;
        changed = true;
      }
    });
    if (changed) persistColorLimits();
  } else if (Object.keys(colorLimits).length > 0) {
    let changed = false;
    rawColors.forEach((c) => {
      const hex = normalizeHex(c.hex || c);
      if (colorLimits[hex] === undefined) {
        const known = findKnownColorEntry(hex);
        const lim = known && typeof known.limit === "number" ? known.limit : DEFAULT_PIECES_PER_COLOR;
        colorLimits[hex] = lim;
        changed = true;
      }
    });
    if (changed) persistColorLimits();
  }

  saveActivePalette();
  renderPalette();
  renderSavedPalettes(); 
  activateCustomPaletteMode();
  if (loadedImage) renderCurrentMode();
}

function renderSavedPalettes() {
  const prevValue = savedPalettesSelect.value;
  savedPalettesSelect.innerHTML = "";
  deleteSavedPaletteBtn.innerHTML = SVG_TRASH;

  const builtinGroup = document.createElement("optgroup");
  builtinGroup.label = "Predefinidas";
  BUILTIN_PALETTES.forEach((bp, idx) => {
    const opt = document.createElement("option");
    opt.value = `builtin:${idx}`;
    opt.textContent = `${bp.name} [${bp.badge || "Preset"}]`;
    builtinGroup.appendChild(opt);
  });
  savedPalettesSelect.appendChild(builtinGroup);

  if (savedPalettes.length > 0) {
    const savedGroup = document.createElement("optgroup");
    savedGroup.label = "Mis paletas guardadas";
    savedPalettes.forEach((sp, idx) => {
      const opt = document.createElement("option");
      opt.value = `saved:${idx}`;
      opt.textContent = `${sp.name} (${sp.colors.length} colores)`;
      savedGroup.appendChild(opt);
    });
    savedPalettesSelect.appendChild(savedGroup);
  }

  const activeSignature = palette.map((c) => c.hex).join(",");
  let matchedValue = "";
  BUILTIN_PALETTES.forEach((bp, idx) => {
    if (!matchedValue && bp.colors.map((c) => normalizeHex(c.hex || c)).join(",") === activeSignature) {
      matchedValue = `builtin:${idx}`;
    }
  });
  savedPalettes.forEach((sp, idx) => {
    if (!matchedValue && sp.colors.map((c) => normalizeHex(c.hex || c)).join(",") === activeSignature) {
      matchedValue = `saved:${idx}`;
    }
  });

  if (matchedValue) savedPalettesSelect.value = matchedValue;
  else if (prevValue && savedPalettesSelect.querySelector(`option[value="${prevValue}"]`)) savedPalettesSelect.value = prevValue;

  updateSavedPaletteButtons();
}

savedPalettesSelect.addEventListener("change", () => {
  updateSavedPaletteButtons();
  const colors = getSelectedPaletteColors();
  if (colors) applyPalettePreset(colors);
});

applySelectedPaletteBtn.addEventListener("click", () => {
  const colors = getSelectedPaletteColors();
  if (colors) applyPalettePreset(colors);
});

deleteSavedPaletteBtn.addEventListener("click", () => {
  const val = savedPalettesSelect.value || "";
  if (!val.startsWith("saved:")) return;
  const idx = parseInt(val.slice(6), 10);
  if (!Number.isNaN(idx) && savedPalettes[idx]) {
    savedPalettes.splice(idx, 1);
    persistSavedPalettes();
    renderSavedPalettes();
  }
});

applyBulkLimitBtn.addEventListener("click", () => {
  const raw = bulkLimitInput.value.trim();
  if (raw === "") {
    colorLimits = {};
  } else {
    const qty = Math.max(0, parseInt(raw, 10) || 0);
    palette.forEach((c) => { colorLimits[c.hex] = qty; });
  }
  persistColorLimits();
  renderPalette();
  if (hasResult && outputMode === "pixel") {
    if (smartStockDitherCheck.checked && !hasManualPixelEdits) renderCurrentMode();
    else updatePixelLegend();
  }
});

clearLimitsBtn.addEventListener("click", () => {
  colorLimits = {};
  persistColorLimits();
  renderPalette();
  if (hasResult && outputMode === "pixel") {
    if (smartStockDitherCheck.checked && !hasManualPixelEdits) renderCurrentMode();
    else updatePixelLegend();
  }
});

savePaletteBtn.addEventListener("click", () => {
  const name = paletteNameInput.value.trim();
  if (!name) {
    alert("Escribe un nombre para guardar esta paleta.");
    return;
  }
  const existing = savedPalettes.findIndex((p) => p.name.toLowerCase() === name.toLowerCase());
  if (existing >= 0) savedPalettes[existing].colors = palette.map((c) => ({ ...c }));
  else savedPalettes.push({ name, colors: palette.map((c) => ({ ...c })) });
  paletteNameInput.value = "";
  persistSavedPalettes();
  renderSavedPalettes();
});

promoteAutoBtn.addEventListener("click", () => {
  if (lastAutoPalette.length < 2) return;
  palette = lastAutoPalette.map((c) => {
    const origHex = rgbToHex(c.r, c.g, c.b);
    const finalHex = colorOverrides.get(origHex) || origHex;
    return { name: getColorDisplayName(finalHex), hex: finalHex };
  });
  activeBrushHex = palette[0].hex;
  colorOverrides.clear();
  closeColorEditor();
  saveActivePalette();
  renderPalette();
  modeSelect.value = "custom-palette";
  updateModeVisibility();
  palettesSection.classList.remove("collapsed");
  if (loadedImage) renderCurrentMode();
});

usePlusPlusPresetBtn.addEventListener("click", () => {
  applyPalettePreset(BUILTIN_PALETTES[0].colors);
});

/* =========================================================================
   7. HISTOGRAMA PROKO Y TIRADORES DE DINÁMICA DE VALORES
   ========================================================================= */
function syncLevelsUI() {
  histStopMin.style.left = `${blackPct}%`;
  histStopMax.style.left = `${whitePct}%`;
  histRangeFill.style.left = `${blackPct}%`;
  histRangeFill.style.width = `${Math.max(0, whitePct - blackPct)}%`;
  histStopMin.setAttribute("aria-valuenow", blackPct);
  histStopMax.setAttribute("aria-valuenow", whitePct);
  blackPointInput.value = blackPct;
  whitePointInput.value = whitePct;
}

function setLevelStops(newBlack, newWhite) {
  let b = Math.round(clamp(newBlack, 0, 98));
  let w = Math.round(clamp(newWhite, 2, 100));
  if (b > w - 2) {
    if (histDragTarget === "min") b = w - 2;
    else w = b + 2;
  }
  if (b !== blackPct || w !== whitePct) {
    blackPct = b;
    whitePct = w;
    syncLevelsUI();
    drawHistogram();
    scheduleLiveUpdate(false);
  } else {
    syncLevelsUI();
  }
}

function getTrackPctFromEvent(e) {
  const rect = histTrack.getBoundingClientRect();
  return clamp(((e.clientX - rect.left) / Math.max(1, rect.width)) * 100, 0, 100);
}

histStopMin.addEventListener("pointerdown", (e) => {
  e.stopPropagation();
  histDragTarget = "min";
  histStopMin.classList.add("dragging");
  histTrack.setPointerCapture(e.pointerId);
});

histStopMax.addEventListener("pointerdown", (e) => {
  e.stopPropagation();
  histDragTarget = "max";
  histStopMax.classList.add("dragging");
  histTrack.setPointerCapture(e.pointerId);
});

histTrack.addEventListener("pointerdown", (e) => {
  if (e.target.closest(".hist-stop-handle")) return;
  const pct = getTrackPctFromEvent(e);
  histDragTarget = Math.abs(pct - blackPct) <= Math.abs(pct - whitePct) ? "min" : "max";
  (histDragTarget === "min" ? histStopMin : histStopMax).classList.add("dragging");
  histTrack.setPointerCapture(e.pointerId);
  if (histDragTarget === "min") setLevelStops(pct, whitePct);
  else setLevelStops(blackPct, pct);
});

histTrack.addEventListener("pointermove", (e) => {
  if (!histDragTarget) return;
  const pct = getTrackPctFromEvent(e);
  if (histDragTarget === "min") setLevelStops(Math.min(pct, whitePct - 2), whitePct);
  else setLevelStops(blackPct, Math.max(pct, blackPct + 2));
});

function endHistDrag() {
  if (!histDragTarget) return;
  histStopMin.classList.remove("dragging");
  histStopMax.classList.remove("dragging");
  histDragTarget = null;
}

histTrack.addEventListener("pointerup", endHistDrag);
histTrack.addEventListener("pointercancel", endHistDrag);

blackPointInput.addEventListener("input", () => {
  const val = parseInt(blackPointInput.value, 10);
  if (!Number.isNaN(val)) {
    blackPct = Math.min(clamp(val, 0, 98), whitePct - 2);
    syncLevelsUI();
    drawHistogram();
    scheduleLiveUpdate(false);
  }
});

blackPointInput.addEventListener("blur", () => {
  const val = parseInt(blackPointInput.value, 10);
  setLevelStops(Number.isNaN(val) ? 0 : Math.min(val, whitePct - 2), whitePct);
});

whitePointInput.addEventListener("input", () => {
  const val = parseInt(whitePointInput.value, 10);
  if (!Number.isNaN(val)) {
    whitePct = Math.max(clamp(val, 2, 100), blackPct + 2);
    syncLevelsUI();
    drawHistogram();
    scheduleLiveUpdate(false);
  }
});

whitePointInput.addEventListener("blur", () => {
  const val = parseInt(whitePointInput.value, 10);
  setLevelStops(blackPct, Number.isNaN(val) ? 100 : Math.max(val, blackPct + 2));
});

function smoothBins(bins, radius = 2) {
  const out = new Float32Array(256);
  for (let i = 0; i < 256; i++) {
    let sum = 0;
    let cnt = 0;
    for (let k = -radius; k <= radius; k++) {
      const j = i + k;
      if (j >= 0 && j < 256) { sum += bins[j]; cnt++; }
    }
    out[i] = sum / cnt;
  }
  return out;
}

function computeHistogramData(rawData, adjustedBuf, pixelCount) {
  const origBins = new Uint32Array(256);
  const step = Math.max(1, Math.floor(pixelCount / 25000));
  let shadows = 0;
  let mids = 0;
  let lights = 0;
  let sampled = 0;

  for (let i = 0; i < pixelCount; i += step) {
    const p4 = i * 4;
    origBins[clamp(Math.round(0.299 * rawData[p4] + 0.587 * rawData[p4 + 1] + 0.114 * rawData[p4 + 2]), 0, 255)]++;

    const p3 = i * 3;
    const adjL = clamp(Math.round(0.299 * adjustedBuf[p3] + 0.587 * adjustedBuf[p3 + 1] + 0.114 * adjustedBuf[p3 + 2]), 0, 255);
    if (adjL < 85) shadows++;
    else if (adjL <= 170) mids++;
    else lights++;
    sampled++;
  }

  const inv = 1 / Math.max(1, sampled);
  lastHistogramData = {
    origSmooth: smoothBins(origBins, 2),
    shadowsPct: Math.round(shadows * inv * 100),
    midsPct: Math.round(mids * inv * 100),
    lightsPct: Math.round(lights * inv * 100)
  };
  drawHistogram();
}

function drawHistogramCurve(smooth, maxVal, w, h, padTop, fillStyle, strokeStyle, lineWidth) {
  const plotH = h - padTop;
  histCtx.beginPath();
  histCtx.moveTo(0, h);
  for (let i = 0; i < 256; i++) {
    histCtx.lineTo((i / 255) * w, h - (smooth[i] / maxVal) * plotH);
  }
  histCtx.lineTo(w, h);
  histCtx.closePath();
  if (fillStyle) {
    histCtx.fillStyle = fillStyle;
    histCtx.fill();
  }
  if (strokeStyle) {
    histCtx.beginPath();
    for (let i = 0; i < 256; i++) {
      const x = (i / 255) * w;
      const y = h - (smooth[i] / maxVal) * plotH;
      if (i === 0) histCtx.moveTo(x, y);
      else histCtx.lineTo(x, y);
    }
    histCtx.strokeStyle = strokeStyle;
    histCtx.lineWidth = lineWidth;
    histCtx.stroke();
  }
}

function drawHistogram() {
  const w = histogramCanvas.width;
  const h = histogramCanvas.height;
  histCtx.clearRect(0, 0, w, h);
  histCtx.fillStyle = "#ffffff";
  histCtx.fillRect(0, 0, w, h);

  const xMin = (blackPct / 100) * w;
  const xMax = (whitePct / 100) * w;
  if (xMin > 0) {
    histCtx.fillStyle = "rgba(44, 42, 41, 0.06)";
    histCtx.fillRect(0, 0, xMin, h);
  }
  if (xMax < w) {
    histCtx.fillStyle = "rgba(44, 42, 41, 0.06)";
    histCtx.fillRect(xMax, 0, w - xMax, h);
  }

  if (!lastHistogramData) {
    histCtx.fillStyle = "#9c968e";
    histCtx.font = "13px system-ui, sans-serif";
    histCtx.textAlign = "center";
    histCtx.textBaseline = "middle";
    histCtx.fillText("Sube una imagen para ver su histograma", w / 2, h / 2);
    return;
  }

  const { origSmooth, shadowsPct, midsPct, lightsPct } = lastHistogramData;
  let maxVal = 1;
  for (let i = 0; i < 256; i++) {
    if (origSmooth[i] > maxVal) maxVal = origSmooth[i];
  }

  drawHistogramCurve(origSmooth, maxVal, w, h, 10, "rgba(205, 200, 192, 0.55)", "rgba(110, 106, 102, 0.9)", 1.6);

  histCtx.save();
  histCtx.strokeStyle = "rgba(44, 42, 41, 0.45)";
  histCtx.lineWidth = 1.2;
  histCtx.setLineDash([3, 3]);
  if (blackPct > 0) {
    histCtx.beginPath();
    histCtx.moveTo(xMin, 0);
    histCtx.lineTo(xMin, h);
    histCtx.stroke();
  }
  if (whitePct < 100) {
    histCtx.beginPath();
    histCtx.moveTo(xMax, 0);
    histCtx.lineTo(xMax, h);
    histCtx.stroke();
  }
  histCtx.restore();

  histogramStats.innerHTML = `
    <span>Sombras: <strong>${shadowsPct}%</strong></span>
    <span>Medios: <strong>${midsPct}%</strong></span>
    <span>Luces: <strong>${lightsPct}%</strong></span>
  `;
}

/* =========================================================================
   8. MOTOR DE PROCESADO COMPARTIDO
   ========================================================================= */
function applyColorAdjustments(srcData, width, height) {
  const count = width * height;
  const out = new Float32Array(count * 3);

  const enhance = autoEnhance.checked;
  const bright = parseInt(adjBrightness.value, 10) || 0;
  const contr = parseInt(adjContrast.value, 10) || 0;
  const sat = parseInt(adjSaturation.value, 10) || 0;
  const hueShift = parseInt(adjHue.value, 10) || 0;

  const bp = (blackPct / 100) * 255;
  const wp = (whitePct / 100) * 255;
  const levelScale = 255 / Math.max(1, wp - bp);

  let minL = 255;
  let maxL = 0;
  if (enhance) {
    for (let i = 0; i < count; i++) {
      const lum = 0.299 * srcData[i * 4] + 0.587 * srcData[i * 4 + 1] + 0.114 * srcData[i * 4 + 2];
      if (lum < minL) minL = lum;
      if (lum > maxL) maxL = lum;
    }
  }
  const range = Math.max(1, maxL - minL);
  const userContrast = Math.pow((100 + contr) / 100, 1.3) * (enhance ? 1.15 : 1.0);
  const userSaturation = Math.max(0, (100 + sat) / 100) * (enhance ? 1.18 : 1.0);

  for (let i = 0; i < count; i++) {
    let r = srcData[i * 4];
    let g = srcData[i * 4 + 1];
    let b = srcData[i * 4 + 2];

    if (enhance && range < 245 && range > 15) {
      r = ((r - minL) / range) * 255;
      g = ((g - minL) / range) * 255;
      b = ((b - minL) / range) * 255;
    }

    if (blackPct > 0 || whitePct < 100) {
      r = clamp((r - bp) * levelScale);
      g = clamp((g - bp) * levelScale);
      b = clamp((b - bp) * levelScale);
    }

    r += bright * 1.35;
    g += bright * 1.35;
    b += bright * 1.35;

    r = (r - 128) * userContrast + 128;
    g = (g - 128) * userContrast + 128;
    b = (b - 128) * userContrast + 128;

    const gray = 0.299 * r + 0.587 * g + 0.114 * b;
    r = clamp(gray + (r - gray) * userSaturation);
    g = clamp(gray + (g - gray) * userSaturation);
    b = clamp(gray + (b - gray) * userSaturation);

    if (hueShift !== 0) {
      const hsl = rgbToHsl(r, g, b);
      const rot = hslToRgb(hsl.h + hueShift, hsl.s, hsl.l);
      r = rot.r;
      g = rot.g;
      b = rot.b;
    }

    out[i * 3] = r;
    out[i * 3 + 1] = g;
    out[i * 3 + 2] = b;
  }
  return out;
}

function boxBlurPass(src, dst, width, height, radius) {
  const temp = new Float32Array(src.length);
  const windowSize = radius * 2 + 1;

  for (let y = 0; y < height; y++) {
    const rowOff = y * width * 3;
    let sumR = 0, sumG = 0, sumB = 0;
    for (let k = -radius; k <= radius; k++) {
      const idx = rowOff + clamp(k, 0, width - 1) * 3;
      sumR += src[idx]; sumG += src[idx + 1]; sumB += src[idx + 2];
    }
    for (let x = 0; x < width; x++) {
      const outIdx = rowOff + x * 3;
      temp[outIdx] = sumR / windowSize;
      temp[outIdx + 1] = sumG / windowSize;
      temp[outIdx + 2] = sumB / windowSize;
      const iAdd = rowOff + clamp(x + radius + 1, 0, width - 1) * 3;
      const iRem = rowOff + clamp(x - radius, 0, width - 1) * 3;
      sumR += src[iAdd] - src[iRem];
      sumG += src[iAdd + 1] - src[iRem + 1];
      sumB += src[iAdd + 2] - src[iRem + 2];
    }
  }

  for (let x = 0; x < width; x++) {
    let sumR = 0, sumG = 0, sumB = 0;
    for (let k = -radius; k <= radius; k++) {
      const idx = (clamp(k, 0, height - 1) * width + x) * 3;
      sumR += temp[idx]; sumG += temp[idx + 1]; sumB += temp[idx + 2];
    }
    for (let y = 0; y < height; y++) {
      const outIdx = (y * width + x) * 3;
      dst[outIdx] = sumR / windowSize;
      dst[outIdx + 1] = sumG / windowSize;
      dst[outIdx + 2] = sumB / windowSize;
      const iAdd = (clamp(y + radius + 1, 0, height - 1) * width + x) * 3;
      const iRem = (clamp(y - radius, 0, height - 1) * width + x) * 3;
      sumR += temp[iAdd] - temp[iRem];
      sumG += temp[iAdd + 1] - temp[iRem + 1];
      sumB += temp[iAdd + 2] - temp[iRem + 2];
    }
  }
}

function applyPreBlur(buf, width, height, amount) {
  if (amount <= 0) return buf;
  const dst = new Float32Array(buf.length);
  if (amount < 1) {
    boxBlurPass(buf, dst, width, height, 1);
    for (let i = 0; i < buf.length; i++) dst[i] = buf[i] * (1 - amount) + dst[i] * amount;
    return dst;
  }
  const radius = Math.max(1, Math.round(amount * 0.9));
  const tmp = new Float32Array(buf.length);
  boxBlurPass(buf, tmp, width, height, radius);
  boxBlurPass(tmp, dst, width, height, Math.max(1, Math.floor(radius * 0.7)));
  return dst;
}

function extractAutoPalette(buf, width, height, k) {
  const total = width * height;
  const step = Math.max(1, Math.floor(total / 3500));
  const samples = [];
  for (let i = 0; i < total; i += step) {
    const idx = i * 3;
    samples.push(buf[idx], buf[idx + 1], buf[idx + 2]);
  }
  const n = samples.length / 3;
  if (n <= k) {
    const res = [];
    for (let i = 0; i < n; i++) res.push({ r: samples[i * 3], g: samples[i * 3 + 1], b: samples[i * 3 + 2] });
    return res;
  }

  let avgR = 0, avgG = 0, avgB = 0;
  for (let i = 0; i < n; i++) {
    avgR += samples[i * 3]; avgG += samples[i * 3 + 1]; avgB += samples[i * 3 + 2];
  }
  avgR /= n; avgG /= n; avgB /= n;

  let firstIdx = 0;
  let bestDist = Infinity;
  for (let i = 0; i < n; i++) {
    const dr = samples[i * 3] - avgR;
    const dg = samples[i * 3 + 1] - avgG;
    const db = samples[i * 3 + 2] - avgB;
    const d = dr * dr + dg * dg + db * db;
    if (d < bestDist) { bestDist = d; firstIdx = i; }
  }

  const centroids = [{ r: samples[firstIdx * 3], g: samples[firstIdx * 3 + 1], b: samples[firstIdx * 3 + 2] }];
  const minDists = new Float32Array(n).fill(Infinity);

  for (let c = 1; c < k; c++) {
    const last = centroids[c - 1];
    let farthestIdx = 0;
    let maxD = -1;
    for (let i = 0; i < n; i++) {
      const dr = samples[i * 3] - last.r;
      const dg = samples[i * 3 + 1] - last.g;
      const db = samples[i * 3 + 2] - last.b;
      const d = dr * dr + dg * dg + db * db;
      if (d < minDists[i]) minDists[i] = d;
      if (minDists[i] > maxD) { maxD = minDists[i]; farthestIdx = i; }
    }
    centroids.push({ r: samples[farthestIdx * 3], g: samples[farthestIdx * 3 + 1], b: samples[farthestIdx * 3 + 2] });
  }

  const sumR = new Float64Array(k);
  const sumG = new Float64Array(k);
  const sumB = new Float64Array(k);
  const counts = new Int32Array(k);

  for (let iter = 0; iter < 8; iter++) {
    sumR.fill(0); sumG.fill(0); sumB.fill(0); counts.fill(0);
    for (let i = 0; i < n; i++) {
      const sr = samples[i * 3], sg = samples[i * 3 + 1], sb = samples[i * 3 + 2];
      let bestC = 0;
      let minD = Infinity;
      for (let c = 0; c < k; c++) {
        const dr = sr - centroids[c].r;
        const dg = sg - centroids[c].g;
        const db = sb - centroids[c].b;
        const d = 2 * dr * dr + 4 * dg * dg + 3 * db * db;
        if (d < minD) { minD = d; bestC = c; }
      }
      sumR[bestC] += sr; sumG[bestC] += sg; sumB[bestC] += sb; counts[bestC]++;
    }
    for (let c = 0; c < k; c++) {
      if (counts[c] > 0) {
        centroids[c].r = Math.round(sumR[c] / counts[c]);
        centroids[c].g = Math.round(sumG[c] / counts[c]);
        centroids[c].b = Math.round(sumB[c] / counts[c]);
      }
    }
  }
  return centroids;
}

function findClosestPaletteColor(r, g, b, palRgbs) {
  let minDist = Infinity;
  let closestIdx = 0;
  for (let k = 0; k < palRgbs.length; k++) {
    const c = palRgbs[k];
    const rmean = clamp((r + c.r) * 0.5);
    const dr = r - c.r;
    const dg = g - c.g;
    const db = b - c.b;
    const dist = (2 + rmean / 256) * dr * dr + 4 * dg * dg + (2 + (255 - rmean) / 256) * db * db;
    if (dist < minDist) { minDist = dist; closestIdx = k; }
  }
  return closestIdx;
}

function quantizeCmykRgb(r, g, b, step) {
  const rn = clamp(r) / 255;
  const gn = clamp(g) / 255;
  const bn = clamp(b) / 255;
  const k = 1 - Math.max(rn, gn, bn);
  let c = 0, m = 0, y = 0;
  if (k < 0.9999) {
    const inv = 1 / (1 - k);
    c = (1 - rn - k) * inv;
    m = (1 - gn - k) * inv;
    y = (1 - bn - k) * inv;
  }
  const cq = Math.min(1, Math.max(0, Math.round(c / step) * step));
  const mq = Math.min(1, Math.max(0, Math.round(m / step) * step));
  const yq = Math.min(1, Math.max(0, Math.round(y / step) * step));
  const kq = Math.min(1, Math.max(0, Math.round(k / step) * step));
  const oneMinusK = 1 - kq;
  return {
    r: Math.round(255 * (1 - cq) * oneMinusK),
    g: Math.round(255 * (1 - mq) * oneMinusK),
    b: Math.round(255 * (1 - yq) * oneMinusK)
  };
}

function despeckleIndexed(indices, width, height, passes) {
  if (passes <= 0) return indices;
  let current = indices;
  let next = new Uint16Array(indices.length);
  for (let p = 0; p < passes; p++) {
    for (let y = 0; y < height; y++) {
      const y0 = y > 0 ? y - 1 : 0;
      const y2 = y < height - 1 ? y + 1 : height - 1;
      for (let x = 0; x < width; x++) {
        const x0 = x > 0 ? x - 1 : 0;
        const x2 = x < width - 1 ? x + 1 : width - 1;
        const pos = y * width + x;
        const vals = [
          current[y0 * width + x0], current[y0 * width + x], current[y0 * width + x2],
          current[y * width + x0],  current[pos],             current[y * width + x2],
          current[y2 * width + x0], current[y2 * width + x], current[y2 * width + x2]
        ];
        let bestVal = vals[4], bestCount = 0;
        for (let i = 0; i < 9; i++) {
          const v = vals[i];
          let cnt = 0;
          for (let j = 0; j < 9; j++) { if (vals[j] === v) cnt++; }
          if (cnt > bestCount) { bestCount = cnt; bestVal = v; }
        }
        next[pos] = bestCount >= 5 ? bestVal : vals[4];
      }
    }
    const swap = current; current = next; next = swap;
  }
  return current;
}

function despeckleRgbBuffer(rgba, width, height, passes) {
  if (passes <= 0) return;
  const copy = new Uint8ClampedArray(rgba.length);
  const keys = new Uint32Array(9);
  for (let p = 0; p < passes; p++) {
    copy.set(rgba);
    for (let y = 0; y < height; y++) {
      const y0 = y > 0 ? y - 1 : 0;
      const y2 = y < height - 1 ? y + 1 : height - 1;
      for (let x = 0; x < width; x++) {
        const x0 = x > 0 ? x - 1 : 0;
        const x2 = x < width - 1 ? x + 1 : width - 1;
        const coords = [
          y0 * width + x0, y0 * width + x, y0 * width + x2,
          y * width + x0,  y * width + x,  y * width + x2,
          y2 * width + x0, y2 * width + x, y2 * width + x2
        ];
        for (let i = 0; i < 9; i++) {
          const idx = coords[i] * 4;
          keys[i] = (copy[idx] << 16) | (copy[idx + 1] << 8) | copy[idx + 2];
        }
        const centerKey = keys[4];
        let bestKey = centerKey, bestCount = 0;
        for (let i = 0; i < 9; i++) {
          const k = keys[i];
          let cnt = 0;
          for (let j = 0; j < 9; j++) { if (keys[j] === k) cnt++; }
          if (cnt > bestCount) { bestCount = cnt; bestKey = k; }
        }
        if (bestCount >= 5 && bestKey !== centerKey) {
          const outIdx = (y * width + x) * 4;
          rgba[outIdx] = (bestKey >> 16) & 255;
          rgba[outIdx + 1] = (bestKey >> 8) & 255;
          rgba[outIdx + 2] = bestKey & 255;
        }
      }
    }
  }
}

function renderHalftone(buf, width, height, outRgba, colorCounts, quantizeFn, mode, cellSize, overridesMap) {
  const angle = (35 * Math.PI) / 180;
  const cosA = Math.cos(angle);
  const sinA = Math.sin(angle);
  const halfCell = cellSize * 0.5;
  const basePaperHex = "#FAF7F0";
  const paperOv = overridesMap && overridesMap.get(basePaperHex);
  const paperRgb = paperOv ? hexToRgb(paperOv) : { r: 250, g: 247, b: 240 };

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const u = x * cosA + y * sinA;
      const v = -x * sinA + y * cosA;
      const cu = (Math.floor(u / cellSize) + 0.5) * cellSize;
      const cv = (Math.floor(v / cellSize) + 0.5) * cellSize;
      const sx = clamp(Math.round(cu * cosA - cv * sinA), 0, width - 1);
      const sy = clamp(Math.round(cu * sinA + cv * cosA), 0, height - 1);
      const sIdx = (sy * width + sx) * 3;

      const sr = buf[sIdx], sg = buf[sIdx + 1], sb = buf[sIdx + 2];
      const q = quantizeFn(sr, sg, sb);
      const origDotHex = rgbToHex(q.r, q.g, q.b);
      const dotOv = overridesMap && overridesMap.get(origDotHex);
      const dotRgb = dotOv ? hexToRgb(dotOv) : q;

      const lum = (0.299 * sr + 0.587 * sg + 0.114 * sb) / 255;
      const darkness = clamp(1 - lum, 0, 1);
      const cov = mode === "halftone-dots"
        ? clamp((Math.sqrt(darkness) * 1.18 - Math.hypot(u - cu, v - cv) / halfCell) * halfCell + 0.5, 0, 1)
        : clamp((darkness * 1.04 - Math.abs(v - cv) / halfCell) * halfCell + 0.5, 0, 1);

      const outIdx = (y * width + x) * 4;
      outRgba[outIdx] = Math.round(paperRgb.r * (1 - cov) + dotRgb.r * cov);
      outRgba[outIdx + 1] = Math.round(paperRgb.g * (1 - cov) + dotRgb.g * cov);
      outRgba[outIdx + 2] = Math.round(paperRgb.b * (1 - cov) + dotRgb.b * cov);
      outRgba[outIdx + 3] = 255;

      const chosenHex = cov >= 0.5 ? origDotHex : basePaperHex;
      colorCounts.set(chosenHex, (colorCounts.get(chosenHex) || 0) + 1);
    }
  }
}

function computeEdgeMap(rawAdjustedBuf, width, height, sensitivity, thickness) {
  const cleanBuf = new Float32Array(rawAdjustedBuf.length);
  boxBlurPass(rawAdjustedBuf, cleanBuf, width, height, 1);
  const threshold = 10 + (100 - sensitivity) * 0.72;
  const rawEdges = new Float32Array(width * height);

  for (let y = 1; y < height - 1; y++) {
    for (let x = 1; x < width - 1; x++) {
      let maxMag = 0;
      for (let ch = 0; ch < 3; ch++) {
        const i00 = cleanBuf[((y - 1) * width + (x - 1)) * 3 + ch];
        const i01 = cleanBuf[((y - 1) * width + x) * 3 + ch];
        const i02 = cleanBuf[((y - 1) * width + (x + 1)) * 3 + ch];
        const i10 = cleanBuf[(y * width + (x - 1)) * 3 + ch];
        const i12 = cleanBuf[(y * width + (x + 1)) * 3 + ch];
        const i20 = cleanBuf[((y + 1) * width + (x - 1)) * 3 + ch];
        const i21 = cleanBuf[((y + 1) * width + x) * 3 + ch];
        const i22 = cleanBuf[((y + 1) * width + (x + 1)) * 3 + ch];
        const gx = -i00 + i02 - 2 * i10 + 2 * i12 - i20 + i22;
        const gy = -i00 - 2 * i01 - i02 + i20 + 2 * i21 + i22;
        const mag = Math.sqrt(gx * gx + gy * gy) * 0.25;
        if (mag > maxMag) maxMag = mag;
      }
      if (maxMag > threshold) rawEdges[y * width + x] = clamp((maxMag - threshold) / 16, 0, 1);
    }
  }

  const rad = Math.max(0, thickness - 1);
  if (rad <= 0) return rawEdges;
  const finalEdges = new Float32Array(width * height);
  for (let y = 0; y < height; y++) {
    const yMin = Math.max(0, y - rad);
    const yMax = Math.min(height - 1, y + rad);
    for (let x = 0; x < width; x++) {
      const xMin = Math.max(0, x - rad);
      const xMax = Math.min(width - 1, x + rad);
      let peak = 0;
      for (let yy = yMin; yy <= yMax; yy++) {
        const row = yy * width;
        for (let xx = xMin; xx <= xMax; xx++) {
          if (rawEdges[row + xx] > peak) peak = rawEdges[row + xx];
        }
      }
      finalEdges[y * width + x] = peak;
    }
  }
  return finalEdges;
}

function applyEdgeOutlinesRgba(rgba, rawAdjustedBuf, width, height, sensitivity, thickness, strengthPct) {
  const finalEdges = computeEdgeMap(rawAdjustedBuf, width, height, sensitivity, thickness);
  const strength = strengthPct / 100;
  for (let i = 0; i < width * height; i++) {
    const a = finalEdges[i] * strength;
    if (a > 0.01) {
      const p = i * 4;
      const inv = 1 - a;
      rgba[p]     = Math.round(rgba[p]     * inv + 20 * a);
      rgba[p + 1] = Math.round(rgba[p + 1] * inv + 18 * a);
      rgba[p + 2] = Math.round(rgba[p + 2] * inv + 18 * a);
    }
  }
}

function applyEdgeOutlinesFloat(buf, rawAdjustedBuf, width, height, sensitivity, thickness, strengthPct) {
  const finalEdges = computeEdgeMap(rawAdjustedBuf, width, height, sensitivity, thickness);
  const strength = strengthPct / 100;
  for (let i = 0; i < width * height; i++) {
    const a = finalEdges[i] * strength;
    if (a > 0.01) {
      const p = i * 3;
      const inv = 1 - a;
      buf[p]     = buf[p]     * inv + 20 * a;
      buf[p + 1] = buf[p + 1] * inv + 18 * a;
      buf[p + 2] = buf[p + 2] * inv + 18 * a;
    }
  }
}

/* =========================================================================
   9. MODO 1: POSTERIZADO HD
   ========================================================================= */
function renderPosterized() {
  const t0 = performance.now();
  const maxDim = parseInt(resolutionSelect.value, 10) || 0;
  let outW = Math.max(1, Math.round(cropRect.w));
  let outH = Math.max(1, Math.round(cropRect.h));

  if (maxDim > 0 && Math.max(outW, outH) > maxDim) {
    const scale = maxDim / Math.max(outW, outH);
    outW = Math.max(1, Math.round(outW * scale));
    outH = Math.max(1, Math.round(outH * scale));
  }

  const workCanvas = document.createElement("canvas");
  workCanvas.width = outW;
  workCanvas.height = outH;
  const workCtx = workCanvas.getContext("2d");
  workCtx.fillStyle = "#ffffff";
  workCtx.fillRect(0, 0, outW, outH);
  workCtx.drawImage(loadedImage, cropRect.x, cropRect.y, cropRect.w, cropRect.h, 0, 0, outW, outH);

  originalCropImageData = workCtx.getImageData(0, 0, outW, outH);
  syncOriginalPreviewCanvas();
  const rawData = originalCropImageData.data;

  const adjustedBuf = applyColorAdjustments(rawData, outW, outH);
  computeHistogramData(rawData, adjustedBuf, outW * outH);

  const blurAmount = parseFloat(preBlurSlider.value) || 0;
  const buf = blurAmount > 0 ? applyPreBlur(adjustedBuf, outW, outH, blurAmount) : adjustedBuf;

  const mode = modeSelect.value;
  const filter = filterSelect.value;
  const despecklePasses = parseInt(despeckleSlider.value, 10) || 0;

  let palRgbs = null;
  let cmykStep = 1 / 3;
  if (mode === "cmyk") {
    cmykStep = 1 / (Math.max(2, parseInt(cmykLevelsSlider.value, 10) || 4) - 1);
  } else if (mode === "auto-palette") {
    const k = Math.max(2, parseInt(autoColorsSlider.value, 10) || 4);
    palRgbs = extractAutoPalette(buf, outW, outH, k);
    lastAutoPalette = palRgbs;
    promoteAutoBtn.disabled = false;
  } else {
    palRgbs = palette.map((c) => hexToRgb(c.hex));
  }

  const quantizeFn = (r, g, b) =>
    mode === "cmyk" ? quantizeCmykRgb(r, g, b, cmykStep) : palRgbs[findClosestPaletteColor(r, g, b, palRgbs)];

  const cellSize = Math.max(4, parseInt(halftoneSizeSlider.value, 10) || 9);
  let baseRgba = null;
  const baseColorCounts = new Map();

  if (filter !== "halftone-dots" && filter !== "halftone-lines") {
    baseRgba = new Uint8ClampedArray(outW * outH * 4);

    if (mode === "cmyk") {
      if (filter === "floyd-steinberg" || filter === "atkinson") {
        const work = new Float32Array(buf);
        const addErr = (x, y, er, eg, eb, w) => {
          if (x < 0 || x >= outW || y < 0 || y >= outH) return;
          const i = (y * outW + x) * 3;
          work[i]     = clamp(work[i]     + er * w, -255, 510);
          work[i + 1] = clamp(work[i + 1] + eg * w, -255, 510);
          work[i + 2] = clamp(work[i + 2] + eb * w, -255, 510);
        };
        for (let y = 0; y < outH; y++) {
          for (let x = 0; x < outW; x++) {
            const i = (y * outW + x) * 3;
            const oR = work[i], oG = work[i + 1], oB = work[i + 2];
            const q = quantizeCmykRgb(oR, oG, oB, cmykStep);
            const p = (y * outW + x) * 4;
            baseRgba[p] = q.r; baseRgba[p + 1] = q.g; baseRgba[p + 2] = q.b; baseRgba[p + 3] = 255;
            const er = oR - q.r, eg = oG - q.g, eb = oB - q.b;
            if (filter === "floyd-steinberg") {
              addErr(x + 1, y,     er, eg, eb, 7 / 16);
              addErr(x - 1, y + 1, er, eg, eb, 3 / 16);
              addErr(x,     y + 1, er, eg, eb, 5 / 16);
              addErr(x + 1, y + 1, er, eg, eb, 1 / 16);
            } else {
              addErr(x + 1, y,     er, eg, eb, 1 / 8);
              addErr(x + 2, y,     er, eg, eb, 1 / 8);
              addErr(x - 1, y + 1, er, eg, eb, 1 / 8);
              addErr(x,     y + 1, er, eg, eb, 1 / 8);
              addErr(x + 1, y + 1, er, eg, eb, 1 / 8);
              addErr(x,     y + 2, er, eg, eb, 1 / 8);
            }
          }
        }
      } else {
        const bayerAmp = cmykStep * 255 * 0.85;
        for (let y = 0; y < outH; y++) {
          for (let x = 0; x < outW; x++) {
            const i = (y * outW + x) * 3;
            const bias = filter === "bayer" ? ((BAYER_4X4[y & 3][x & 3] + 0.5) / 16 - 0.5) * bayerAmp : 0;
            const q = quantizeCmykRgb(buf[i] + bias, buf[i + 1] + bias, buf[i + 2] + bias, cmykStep);
            const p = (y * outW + x) * 4;
            baseRgba[p] = q.r; baseRgba[p + 1] = q.g; baseRgba[p + 2] = q.b; baseRgba[p + 3] = 255;
          }
        }
        if (filter === "none" && despecklePasses > 0) despeckleRgbBuffer(baseRgba, outW, outH, despecklePasses);
      }

      for (let i = 0; i < outW * outH; i++) {
        const p = i * 4;
        const hex = rgbToHex(baseRgba[p], baseRgba[p + 1], baseRgba[p + 2]);
        baseColorCounts.set(hex, (baseColorCounts.get(hex) || 0) + 1);
      }
    } else {
      let indices = new Uint16Array(outW * outH);
      if (filter === "floyd-steinberg" || filter === "atkinson") {
        const work = new Float32Array(buf);
        const addErr = (x, y, er, eg, eb, w) => {
          if (x < 0 || x >= outW || y < 0 || y >= outH) return;
          const i = (y * outW + x) * 3;
          work[i]     = clamp(work[i]     + er * w, -255, 510);
          work[i + 1] = clamp(work[i + 1] + eg * w, -255, 510);
          work[i + 2] = clamp(work[i + 2] + eb * w, -255, 510);
        };
        for (let y = 0; y < outH; y++) {
          for (let x = 0; x < outW; x++) {
            const pos = y * outW + x;
            const i = pos * 3;
            const oR = work[i], oG = work[i + 1], oB = work[i + 2];
            const k = findClosestPaletteColor(oR, oG, oB, palRgbs);
            indices[pos] = k;
            const c = palRgbs[k];
            const er = oR - c.r, eg = oG - c.g, eb = oB - c.b;
            if (filter === "floyd-steinberg") {
              addErr(x + 1, y,     er, eg, eb, 7 / 16);
              addErr(x - 1, y + 1, er, eg, eb, 3 / 16);
              addErr(x,     y + 1, er, eg, eb, 5 / 16);
              addErr(x + 1, y + 1, er, eg, eb, 1 / 16);
            } else {
              addErr(x + 1, y,     er, eg, eb, 1 / 8);
              addErr(x + 2, y,     er, eg, eb, 1 / 8);
              addErr(x - 1, y + 1, er, eg, eb, 1 / 8);
              addErr(x,     y + 1, er, eg, eb, 1 / 8);
              addErr(x + 1, y + 1, er, eg, eb, 1 / 8);
              addErr(x,     y + 2, er, eg, eb, 1 / 8);
            }
          }
        }
      } else {
        for (let y = 0; y < outH; y++) {
          for (let x = 0; x < outW; x++) {
            const pos = y * outW + x;
            const i = pos * 3;
            const bias = filter === "bayer" ? ((BAYER_4X4[y & 3][x & 3] + 0.5) / 16 - 0.5) * 48 : 0;
            indices[pos] = findClosestPaletteColor(buf[i] + bias, buf[i + 1] + bias, buf[i + 2] + bias, palRgbs);
          }
        }
        if (filter === "none" && despecklePasses > 0) indices = despeckleIndexed(indices, outW, outH, despecklePasses);
      }

      for (let i = 0; i < outW * outH; i++) {
        const c = palRgbs[indices[i]];
        const p = i * 4;
        baseRgba[p] = c.r; baseRgba[p + 1] = c.g; baseRgba[p + 2] = c.b; baseRgba[p + 3] = 255;
        const hex = rgbToHex(c.r, c.g, c.b);
        baseColorCounts.set(hex, (baseColorCounts.get(hex) || 0) + 1);
      }
    }
  }

  lastProcessMs = Math.round(performance.now() - t0);
  lastRenderState = { outW, outH, adjustedBuf, buf, filter, quantizeFn, cellSize, baseRgba, baseColorCounts };
  posterCacheKey = getPosterSettingsKey();
  applyPosterOverridesAndRedraw(false);
}

function applyPosterOverridesAndRedraw(skipLegendRebuild = false) {
  if (!lastRenderState || outputMode !== "poster") return;
  const st = lastRenderState;
  const { outW, outH, adjustedBuf, buf, filter, quantizeFn, cellSize } = st;
  const outImgData = ctx.createImageData(outW, outH);
  const outRgba = outImgData.data;

  if (filter === "halftone-dots" || filter === "halftone-lines") {
    const counts = new Map();
    renderHalftone(buf, outW, outH, outRgba, counts, quantizeFn, filter, cellSize, colorOverrides);
    st.baseColorCounts = counts;
  } else {
    outRgba.set(st.baseRgba);
    if (colorOverrides.size > 0) {
      const intOverrideMap = new Map();
      colorOverrides.forEach((newHex, origHex) => {
        if (!st.baseColorCounts.has(origHex)) return;
        const o = hexToRgb(origHex);
        const n = hexToRgb(newHex);
        intOverrideMap.set((o.r << 16) | (o.g << 8) | o.b, [n.r, n.g, n.b]);
      });
      if (intOverrideMap.size > 0) {
        for (let i = 0; i < outW * outH; i++) {
          const p = i * 4;
          const rep = intOverrideMap.get((outRgba[p] << 16) | (outRgba[p + 1] << 8) | outRgba[p + 2]);
          if (rep) { outRgba[p] = rep[0]; outRgba[p + 1] = rep[1]; outRgba[p + 2] = rep[2]; }
        }
      }
    }
  }

  if (edgeOutlineCheck.checked) {
    applyEdgeOutlinesRgba(
      outRgba,
      adjustedBuf,
      outW,
      outH,
      parseInt(edgeSensitivitySlider.value, 10) || 65,
      parseInt(edgeThicknessSlider.value, 10) || 2,
      parseInt(edgeStrengthSlider.value, 10) || 90
    );
  }

  posterImageData = outImgData;
  resultCanvas.width = outW;
  resultCanvas.height = outH;
  ctx.putImageData(posterImageData, 0, 0);

  markResultReady();
  patternAlert.style.display = "none";
  applyCanvasZoom();
  if (!skipLegendRebuild) updatePosterLegend(st.baseColorCounts, outW * outH);
  updateResetAllOverridesButton(st.baseColorCounts);

  infoBar.textContent = `Resoluci\u00f3n: ${outW} \u00d7 ${outH} px \u00b7 ${st.baseColorCounts.size} tonos \u00b7 Procesado en ${lastProcessMs} ms`;
}

/* =========================================================================
   10. MODO 2: PIXELADO PLUS-PLUS
   ========================================================================= */
function updateAspectRows() {
  if (!loadedImage || cropRect.w <= 0) return;
  const cols = Math.max(5, Math.min(120, parseInt(colsInput.value, 10) || 30));
  rowsInput.value = Math.max(5, Math.min(120, Math.round(cols * (cropRect.h / cropRect.w))));
}

document.querySelectorAll(".preset-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const size = parseInt(btn.dataset.preset, 10) || 30;
    colsInput.value = size;
    if (keepAspect.checked && loadedImage) updateAspectRows();
    else rowsInput.value = size;
    if (loadedImage && outputMode === "pixel") renderCurrentMode();
  });
});

colsInput.addEventListener("input", () => {
  if (keepAspect.checked) updateAspectRows();
  if (loadedImage && outputMode === "pixel") scheduleLiveUpdate(false);
});

rowsInput.addEventListener("input", () => {
  if (!keepAspect.checked && loadedImage && outputMode === "pixel") scheduleLiveUpdate(false);
});

keepAspect.addEventListener("change", () => {
  rowsInput.disabled = keepAspect.checked;
  if (keepAspect.checked && loadedImage) {
    updateAspectRows();
    if (outputMode === "pixel") renderCurrentMode();
  }
});

showGrid.addEventListener("change", () => {
  if (hasResult && outputMode === "pixel") {
    drawPixelCanvas();
    buildOriginalCompareForPixel();
    applyCanvasZoom();
  }
});

showSymbols.addEventListener("change", () => {
  if (hasResult && outputMode === "pixel") {
    drawPixelCanvas();
    buildOriginalCompareForPixel();
    applyCanvasZoom();
    updatePixelLegend();
  }
});

[pixelUsePosterPipeline, pixelDitheringSelect, smartStockDitherCheck].forEach((el) => {
  el.addEventListener("change", () => {
    if (loadedImage && outputMode === "pixel") renderCurrentMode();
  });
});

smartAutoTuneBtn.addEventListener("click", runSmartAutoTune);

function buildOriginalCompareForPixel() {
  if (!loadedImage) return;
  const offset = showGrid.checked ? GRID_MARGIN : 0;
  const w = gridCols * CELL_SIZE + offset;
  const h = Math.max(gridRows * CELL_SIZE + offset, resultCanvas.height || 0);
  const tmp = document.createElement("canvas");
  tmp.width = w;
  tmp.height = h;
  const tctx = tmp.getContext("2d");
  tctx.fillStyle = "#ffffff";
  tctx.fillRect(0, 0, w, h);
  tctx.drawImage(
    loadedImage,
    cropRect.x,
    cropRect.y,
    cropRect.w,
    cropRect.h,
    offset,
    offset,
    gridCols * CELL_SIZE,
    gridRows * CELL_SIZE
  );
  originalCropImageData = tctx.getImageData(0, 0, w, h);
  syncOriginalPreviewCanvas();
}

function renderPixelPattern() {
  const t0 = performance.now();
  gridCols = Math.max(5, Math.min(120, parseInt(colsInput.value, 10) || 30));
  gridRows = Math.max(5, Math.min(120, parseInt(rowsInput.value, 10) || 30));
  if (patternData.length > 0 && hasManualPixelEdits) {
    pushPixelUndo();
  }

  const usePre = pixelUsePosterPipeline.checked;
  const blurAmount = usePre ? (parseFloat(preBlurSlider.value) || 0) : 0;
  const needMidRes = usePre && (blurAmount > 0 || edgeOutlineCheck.checked);
  const midScale = needMidRes ? Math.min(6, Math.max(2, Math.floor(320 / Math.max(gridCols, gridRows)))) : 1;

  const workW = gridCols * midScale;
  const workH = gridRows * midScale;
  const workCanvas = document.createElement("canvas");
  workCanvas.width = workW;
  workCanvas.height = workH;
  const workCtx = workCanvas.getContext("2d");
  workCtx.fillStyle = "#ffffff";
  workCtx.fillRect(0, 0, workW, workH);
  workCtx.drawImage(loadedImage, cropRect.x, cropRect.y, cropRect.w, cropRect.h, 0, 0, workW, workH);

  const rawData = workCtx.getImageData(0, 0, workW, workH).data;
  const adjustedBuf = applyColorAdjustments(rawData, workW, workH);
  computeHistogramData(rawData, adjustedBuf, workW * workH);

  let prepared = blurAmount > 0
    ? applyPreBlur(adjustedBuf, workW, workH, blurAmount * (midScale > 1 ? 0.8 : 0.4))
    : adjustedBuf;

  if (usePre && edgeOutlineCheck.checked) {
    if (prepared === adjustedBuf) prepared = new Float32Array(adjustedBuf);
    applyEdgeOutlinesFloat(
      prepared,
      adjustedBuf,
      workW,
      workH,
      parseInt(edgeSensitivitySlider.value, 10) || 65,
      parseInt(edgeThicknessSlider.value, 10) || 2,
      parseInt(edgeStrengthSlider.value, 10) || 90
    );
  }

  const buffer = new Float32Array(gridCols * gridRows * 3);
  if (midScale === 1) {
    buffer.set(prepared);
  } else {
    const area = midScale * midScale;
    for (let r = 0; r < gridRows; r++) {
      for (let c = 0; c < gridCols; c++) {
        let sr = 0, sg = 0, sb = 0;
        for (let dy = 0; dy < midScale; dy++) {
          for (let dx = 0; dx < midScale; dx++) {
            const i = ((r * midScale + dy) * workW + (c * midScale + dx)) * 3;
            sr += prepared[i]; sg += prepared[i + 1]; sb += prepared[i + 2];
          }
        }
        const o = (r * gridCols + c) * 3;
        buffer[o] = sr / area; buffer[o + 1] = sg / area; buffer[o + 2] = sb / area;
      }
    }
  }

  const mode = modeSelect.value;
  const ditherMode = pixelDitheringSelect.value;
  let palRgbs = null;
  let palHexes = null;
  let cmykStep = 1 / 3;

  if (mode === "cmyk") {
    cmykStep = 1 / (Math.max(2, parseInt(cmykLevelsSlider.value, 10) || 4) - 1);
  } else if (mode === "auto-palette") {
    const k = Math.max(2, parseInt(autoColorsSlider.value, 10) || 4);
    palRgbs = extractAutoPalette(buffer, gridCols, gridRows, k);
    lastAutoPalette = palRgbs;
    promoteAutoBtn.disabled = false;
    palHexes = palRgbs.map((c) => rgbToHex(c.r, c.g, c.b));
  } else {
    palRgbs = palette.map((c) => hexToRgb(c.hex));
    palHexes = palette.map((c) => c.hex);
  }

patternData = Array.from({ length: gridRows }, () => Array(gridCols));

  const useSmartStock =
    smartStockDitherCheck.checked &&
    mode !== "cmyk" &&
    palHexes.some((h) => {
      const lim = colorLimits[h];
      return lim !== undefined && lim !== null && lim !== "";
    });

  if (useSmartStock) {
    const limits = palHexes.map((h) => {
      const lim = colorLimits[h];
      return lim !== undefined && lim !== null && lim !== "" ? Math.max(0, parseInt(lim, 10) || 0) : Infinity;
    });
    const smartRes = runSmartStockDithering(buffer, gridCols, gridRows, palRgbs, limits, ditherMode);
    for (let r = 0; r < gridRows; r++) {
      for (let c = 0; c < gridCols; c++) {
        const hex = palHexes[smartRes.indices[r * gridCols + c]];
        patternData[r][c] = colorOverrides.get(hex) || hex;
      }
    }
  } else {
    const addError = (r, c, er, eg, eb, w) => {
      if (r < 0 || r >= gridRows || c < 0 || c >= gridCols) return;
      const idx = (r * gridCols + c) * 3;
      buffer[idx]     = clamp(buffer[idx]     + er * w, -255, 510);
      buffer[idx + 1] = clamp(buffer[idx + 1] + eg * w, -255, 510);
      buffer[idx + 2] = clamp(buffer[idx + 2] + eb * w, -255, 510);
    };

    for (let r = 0; r < gridRows; r++) {
      for (let c = 0; c < gridCols; c++) {
        const idx = (r * gridCols + c) * 3;
        const oldR = buffer[idx], oldG = buffer[idx + 1], oldB = buffer[idx + 2];
        let newRgb, hex;

        if (mode === "cmyk") {
          newRgb = quantizeCmykRgb(oldR, oldG, oldB, cmykStep);
          hex = rgbToHex(newRgb.r, newRgb.g, newRgb.b);
        } else {
          const k = findClosestPaletteColor(oldR, oldG, oldB, palRgbs);
          newRgb = palRgbs[k];
          hex = palHexes[k];
        }

        patternData[r][c] = colorOverrides.get(hex) || hex;

        if (ditherMode !== "none") {
          const er = oldR - newRgb.r, eg = oldG - newRgb.g, eb = oldB - newRgb.b;
          if (ditherMode === "floyd-steinberg") {
            addError(r,     c + 1, er, eg, eb, 7 / 16);
            addError(r + 1, c - 1, er, eg, eb, 3 / 16);
            addError(r + 1, c,     er, eg, eb, 5 / 16);
            addError(r + 1, c + 1, er, eg, eb, 1 / 16);
          } else if (ditherMode === "sierra-lite") {
            addError(r,     c + 1, er, eg, eb, 2 / 4);
            addError(r + 1, c - 1, er, eg, eb, 1 / 4);
            addError(r + 1, c,     er, eg, eb, 1 / 4);
          } else if (ditherMode === "burkes") {
            addError(r,     c + 1, er, eg, eb, 8 / 32);
            addError(r,     c + 2, er, eg, eb, 4 / 32);
            addError(r + 1, c - 2, er, eg, eb, 2 / 32);
            addError(r + 1, c - 1, er, eg, eb, 4 / 32);
            addError(r + 1, c,     er, eg, eb, 8 / 32);
            addError(r + 1, c + 1, er, eg, eb, 4 / 32);
            addError(r + 1, c + 2, er, eg, eb, 2 / 32);
          }
        }
      }
    }
  }

  lastProcessMs = Math.round(performance.now() - t0);
  markResultReady();
  drawPixelCanvas();
  buildOriginalCompareForPixel();
  applyCanvasZoom();
  updatePixelLegend();
  infoBar.textContent = `Rejilla: ${gridCols} \u00d7 ${gridRows} (${gridCols * gridRows} fichas) \u00b7 Procesado en ${lastProcessMs} ms`;
  hasManualPixelEdits = false;
  pixelCacheKey = getPixelSettingsKey();
  updateUndoRedoButtons();
}

  function getDitherKernel(ditherMode) {
  if (ditherMode === "floyd-steinberg") {
    return [[1, 0, 7 / 16], [-1, 1, 3 / 16], [0, 1, 5 / 16], [1, 1, 1 / 16]];
  }
  if (ditherMode === "sierra-lite") {
    return [[1, 0, 2 / 4], [-1, 1, 1 / 4], [0, 1, 1 / 4]];
  }
  if (ditherMode === "burkes") {
    return [
      [1, 0, 8 / 32], [2, 0, 4 / 32],
      [-2, 1, 2 / 32], [-1, 1, 4 / 32], [0, 1, 8 / 32], [1, 1, 4 / 32], [2, 1, 2 / 32]
    ];
  }
  return [];
}

function runConstrainedDitherPass(srcBuf, cols, rows, palRgbs, penalties, hardLimits, kernel) {
  const work = new Float32Array(srcBuf);
  const indices = new Uint16Array(cols * rows);
  const counts = new Int32Array(palRgbs.length);
  const remaining = hardLimits ? hardLimits.slice() : null;
  const bleed = remaining ? 0.88 : 0.94;
  let totalError = 0;

  for (let r = 0; r < rows; r++) {
    const leftToRight = (r % 2) === 0;
    const dir = leftToRight ? 1 : -1;
    const startC = leftToRight ? 0 : cols - 1;
    const endC = leftToRight ? cols : -1;

    for (let c = startC; c !== endC; c += dir) {
      const pos = r * cols + c;
      const idx = pos * 3;
      const oldR = clamp(work[idx], 0, 255);
      const oldG = clamp(work[idx + 1], 0, 255);
      const oldB = clamp(work[idx + 2], 0, 255);

      let bestK = -1;
      let bestScore = Infinity;
      let bestRawDist = 0;

      for (let k = 0; k < palRgbs.length; k++) {
        if (remaining && remaining[k] <= 0) continue;
        if (penalties[k] === Infinity) continue;

        const p = palRgbs[k];
        const rmean = (oldR + p.r) * 0.5;
        const dr = oldR - p.r;
        const dg = oldG - p.g;
        const db = oldB - p.b;
        const rawDist = (2 + rmean / 256) * dr * dr + 4 * dg * dg + (2 + (255 - rmean) / 256) * db * db;
        const score = rawDist + penalties[k];

        if (score < bestScore) {
          bestScore = score;
          bestK = k;
          bestRawDist = rawDist;
        }
      }

      if (bestK === -1) bestK = findClosestPaletteColor(oldR, oldG, oldB, palRgbs);

      indices[pos] = bestK;
      counts[bestK]++;
      totalError += bestRawDist;
      if (remaining && Number.isFinite(remaining[bestK])) remaining[bestK]--;

      if (kernel.length > 0) {
        const chosen = palRgbs[bestK];
        const er = (oldR - chosen.r) * bleed;
        const eg = (oldG - chosen.g) * bleed;
        const eb = (oldB - chosen.b) * bleed;

        for (let i = 0; i < kernel.length; i++) {
          const nc = c + kernel[i][0] * dir;
          const nr = r + kernel[i][1];
          if (nc >= 0 && nc < cols && nr >= 0 && nr < rows) {
            const nIdx = (nr * cols + nc) * 3;
            const w = kernel[i][2];
            work[nIdx]     = clamp(work[nIdx]     + er * w, -255, 510);
            work[nIdx + 1] = clamp(work[nIdx + 1] + eg * w, -255, 510);
            work[nIdx + 2] = clamp(work[nIdx + 2] + eb * w, -255, 510);
          }
        }
      }
    }
  }

  return { indices, counts, totalError };
}

function runSmartStockDithering(srcBuf, cols, rows, palRgbs, limits, ditherMode) {
  const kernel = getDitherKernel(ditherMode);
  const n = palRgbs.length;
  const totalPixels = cols * rows;
  const penalties = new Float64Array(n);

  let finiteSum = 0;
  let hasUnlimited = false;
  for (let i = 0; i < n; i++) {
    if (limits[i] === 0) penalties[i] = Infinity;
    else if (Number.isFinite(limits[i])) finiteSum += limits[i];
    else hasUnlimited = true;
  }

  // Si la rejilla pide más fichas que el stock total existente, escalamos objetivos proporcionalmente
  const enoughStock = hasUnlimited || finiteSum >= totalPixels;
  const targetScale = enoughStock ? 1 : totalPixels / Math.max(1, finiteSum);

  let bestFeasible = null;
  let bestNear = null;
  let minOverflow = Infinity;

  const MAX_ITERS = 16;
  for (let iter = 0; iter < MAX_ITERS; iter++) {
    const res = runConstrainedDitherPass(srcBuf, cols, rows, palRgbs, penalties, null, kernel);

    let overflow = 0;
    for (let i = 0; i < n; i++) {
      if (!Number.isFinite(limits[i]) || limits[i] === 0) continue;
      const targetLim = limits[i] * targetScale;
      if (res.counts[i] > targetLim) overflow += res.counts[i] - targetLim;
    }

    if (overflow === 0) {
      if (!bestFeasible || res.totalError < bestFeasible.totalError) bestFeasible = res;
      if (iter >= 4) break;
    } else if (overflow < minOverflow) {
      minOverflow = overflow;
      bestNear = res;
    }

    const step = 16000 / (1 + iter * 0.28);
    for (let i = 0; i < n; i++) {
      if (!Number.isFinite(limits[i]) || limits[i] === 0) continue;
      const targetLim = Math.max(1, limits[i] * targetScale);
      const ratio = Math.max(-1, Math.min(4, (res.counts[i] - targetLim) / targetLim));
      penalties[i] = Math.max(0, penalties[i] + ratio * step);
    }
  }

  if (bestFeasible) return bestFeasible;
  if (!enoughStock) return bestNear || runConstrainedDitherPass(srcBuf, cols, rows, palRgbs, penalties, null, kernel);

  // Pasada final con tope estricto usando los pesos ya repartidos por toda la imagen
  return runConstrainedDitherPass(srcBuf, cols, rows, palRgbs, penalties, limits, kernel);
}

function runSmartAutoTune() {
  if (!loadedImage) {
    alert("Primero sube o arrastra una imagen.");
    return;
  }

  activateCustomPaletteMode();
  smartStockDitherCheck.checked = true;
  if (pixelDitheringSelect.value === "none") pixelDitheringSelect.value = "floyd-steinberg";

  // Si ningún color de la paleta tiene límite configurado, aplicamos los límites por defecto
  const hasAnyLimit = palette.some((c) => {
    const lim = colorLimits[c.hex];
    return lim !== undefined && lim !== null && lim !== "";
  });
  if (!hasAnyLimit) {
    colorLimits = { ...colorLimits, ...buildDefaultLimits(palette) };
    persistColorLimits();
    renderPalette();
  }

  const cols = Math.max(5, Math.min(120, parseInt(colsInput.value, 10) || 30));
  const rows = Math.max(5, Math.min(120, parseInt(rowsInput.value, 10) || 30));

  const tmp = document.createElement("canvas");
  tmp.width = cols;
  tmp.height = rows;
  const tctx = tmp.getContext("2d");
  tctx.fillStyle = "#ffffff";
  tctx.fillRect(0, 0, cols, rows);
  tctx.drawImage(loadedImage, cropRect.x, cropRect.y, cropRect.w, cropRect.h, 0, 0, cols, rows);
  const rawData = tctx.getImageData(0, 0, cols, rows).data;

  const palRgbs = palette.map((c) => hexToRgb(c.hex));
  const limits = palette.map((c) => {
    const lim = colorLimits[c.hex];
    return lim !== undefined && lim !== null && lim !== "" ? Math.max(0, parseInt(lim, 10) || 0) : Infinity;
  });
  const totalPixels = cols * rows;
  const finiteSum = limits.reduce((acc, v) => acc + (Number.isFinite(v) ? v : 0), 0);
  const hasUnlimited = limits.some((v) => !Number.isFinite(v));
  const targetScale = (hasUnlimited || finiteSum >= totalPixels) ? 1 : totalPixels / Math.max(1, finiteSum);

  const candidates = [
    [0, 0, 0],
    [-10, 8, 5], [-18, 12, 5], [-26, 15, 0],
    [10, 8, 5],  [18, 12, 5],  [0, 15, 15],
    [-10, -8, 0], [10, -8, 0], [-15, 22, 10],
    [0, -15, -10], [-20, 0, -15], [15, 18, 10]
  ];

  const origB = adjBrightness.value;
  const origC = adjContrast.value;
  const origS = adjSaturation.value;

  let bestTuple = [0, 0, 0];
  let bestScore = Infinity;

  for (const [b, c, s] of candidates) {
    adjBrightness.value = b;
    adjContrast.value = c;
    adjSaturation.value = s;

    const adjBuf = applyColorAdjustments(rawData, cols, rows);
    const counts = new Int32Array(palRgbs.length);
    let errSum = 0;

    for (let i = 0; i < totalPixels; i++) {
      const p = i * 3;
      const k = findClosestPaletteColor(adjBuf[p], adjBuf[p + 1], adjBuf[p + 2], palRgbs);
      counts[k]++;
      const col = palRgbs[k];
      const dr = adjBuf[p] - col.r;
      const dg = adjBuf[p + 1] - col.g;
      const db = adjBuf[p + 2] - col.b;
      errSum += (2 * dr * dr + 4 * dg * dg + 3 * db * db) / totalPixels;
    }

    let overflowPenalty = 0;
    for (let k = 0; k < palRgbs.length; k++) {
      if (!Number.isFinite(limits[k])) continue;
      const tLim = Math.max(1, limits[k] * targetScale);
      if (counts[k] > tLim) {
        const ratio = (counts[k] - tLim) / tLim;
        overflowPenalty += ratio * ratio * 18000;
      }
    }

    // Pequeña preferencia por mantener fidelidad cercana al original si empatan
    const deviationPenalty = (Math.abs(b) + Math.abs(c) + Math.abs(s)) * 12;
    const totalScore = errSum + overflowPenalty + deviationPenalty;

    if (totalScore < bestScore) {
      bestScore = totalScore;
      bestTuple = [b, c, s];
    }
  }

  adjBrightness.value = bestTuple[0];
  adjContrast.value = bestTuple[1];
  adjSaturation.value = bestTuple[2];
  syncSliderLabels();

  if (outputMode === "pixel") {
    renderPixelPattern();
    infoBar.textContent = `\uD83E\uDDE0 Smart Stock aplicado (Brillo ${bestTuple[0]}, Contraste ${bestTuple[1]}, Sat ${bestTuple[2]}) \u00b7 ${gridCols}\u00d7${gridRows}`;
  } else {
    renderCurrentMode();
  }
}

function getContrastTextColor(hex) {
  const { r, g, b } = hexToRgb(hex);
  return (0.299 * r + 0.587 * g + 0.114 * b) > 132 ? "#141414" : "#FFFFFF";
}

function getPixelSymbolData() {
  const counts = new Map();
  for (let r = 0; r < gridRows; r++) {
    for (let c = 0; c < gridCols; c++) {
      const hex = patternData[r][c];
      counts.set(hex, (counts.get(hex) || 0) + 1);
    }
  }

  // Orden fijo según la paleta activa para que las letras no bailen al retocar fichas
  const orderedHexes = [];
  const seen = new Set();
  palette.forEach((c) => {
    if (counts.has(c.hex) && !seen.has(c.hex)) {
      orderedHexes.push(c.hex);
      seen.add(c.hex);
    }
  });

  // Colores extra (si estás en modo Auto o CMYK) ordenados de claro a oscuro
  const extras = Array.from(counts.keys()).filter((h) => !seen.has(h));
  extras.sort((a, b) => {
    const ra = hexToRgb(a), rb = hexToRgb(b);
    return (0.299 * rb.r + 0.587 * rb.g + 0.114 * rb.b) - (0.299 * ra.r + 0.587 * ra.g + 0.114 * ra.b);
  });
  orderedHexes.push(...extras);

  const symbols = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789abcdefghijklmnopqrstuvwxyz";
  const symbolMap = new Map();
  const entries = orderedHexes.map((hex, idx) => {
    const sym = idx < symbols.length ? symbols[idx] : `#${idx + 1}`;
    symbolMap.set(hex, sym);
    return { hex, sym, name: getColorDisplayName(hex), count: counts.get(hex) || 0 };
  });

  return { symbolMap, entries };
}

function drawPixelCanvas() {
  const withGrid = showGrid.checked;
  const withSymbols = showSymbols.checked;
  const offset = withGrid ? GRID_MARGIN : 0;
  const gridW = gridCols * CELL_SIZE + offset;
  const gridH = gridRows * CELL_SIZE + offset;

  let symbolMap = null;
  let entries = [];
  let legendCols = 1;
  let legendH = 0;
  const legendTopPad = 32;
  const legendRowH = 24;
  const legendBottomPad = 12;

  if (withSymbols && patternData.length > 0) {
    const res = getPixelSymbolData();
    symbolMap = res.symbolMap;
    entries = res.entries;
    if (entries.length > 0) {
      legendCols = Math.max(1, Math.floor((gridW - 16) / 210));
      const legendRows = Math.ceil(entries.length / legendCols);
      legendH = legendTopPad + legendRows * legendRowH + legendBottomPad;
    }
  }

  resultCanvas.width = gridW;
  resultCanvas.height = gridH + legendH;

  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, resultCanvas.width, resultCanvas.height);

  for (let r = 0; r < gridRows; r++) {
    for (let c = 0; c < gridCols; c++) {
      const hex = patternData[r][c];
      const cx = offset + c * CELL_SIZE;
      const cy = offset + r * CELL_SIZE;
      ctx.fillStyle = hex;
      ctx.fillRect(cx, cy, CELL_SIZE, CELL_SIZE);

      if (withSymbols && symbolMap) {
        const sym = symbolMap.get(hex) || "";
        ctx.fillStyle = getContrastTextColor(hex);
        ctx.font = "bold 11px system-ui, -apple-system, sans-serif";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(sym, cx + CELL_SIZE / 2, cy + CELL_SIZE / 2 + 0.5);
      }
    }
  }

  if (withGrid) {
    ctx.strokeStyle = "rgba(0, 0, 0, 0.22)";
    ctx.lineWidth = 1;
    for (let c = 0; c <= gridCols; c++) {
      const x = offset + c * CELL_SIZE + 0.5;
      ctx.beginPath();
      ctx.moveTo(x, offset);
      ctx.lineTo(x, gridH);
      ctx.stroke();
    }
    for (let r = 0; r <= gridRows; r++) {
      const y = offset + r * CELL_SIZE + 0.5;
      ctx.beginPath();
      ctx.moveTo(offset, y);
      ctx.lineTo(gridW, y);
      ctx.stroke();
    }

    ctx.fillStyle = "#555";
    ctx.font = "10px sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    for (let c = 0; c < gridCols; c++) {
      if (gridCols <= 40 || (c + 1) % 5 === 0 || c === 0) {
        ctx.fillText(c + 1, offset + c * CELL_SIZE + CELL_SIZE / 2, offset / 2);
      }
    }
    for (let r = 0; r < gridRows; r++) {
      if (gridRows <= 40 || (r + 1) % 5 === 0 || r === 0) {
        ctx.fillText(r + 1, offset / 2, offset + r * CELL_SIZE + CELL_SIZE / 2);
      }
    }
  }

  if (withSymbols && entries.length > 0) {
    const startY = gridH + 10;
    ctx.strokeStyle = "#d8d4ce";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(8, startY);
    ctx.lineTo(gridW - 8, startY);
    ctx.stroke();

    ctx.fillStyle = "#333";
    ctx.font = "bold 11px system-ui, -apple-system, sans-serif";
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillText("LEYENDA DE COLORES", 10, startY + 12);

    const colW = (gridW - 16) / legendCols;
    entries.forEach((item, i) => {
      const colIdx = i % legendCols;
      const rowIdx = Math.floor(i / legendCols);
      const x = 8 + colIdx * colW;
      const y = gridH + legendTopPad + rowIdx * legendRowH;

      ctx.fillStyle = item.hex;
      ctx.fillRect(x + 2, y + 3, 17, 17);
      ctx.strokeStyle = "rgba(0,0,0,0.35)";
      ctx.lineWidth = 1;
      ctx.strokeRect(x + 2.5, y + 3.5, 16, 16);

      ctx.fillStyle = getContrastTextColor(item.hex);
      ctx.font = "bold 10px system-ui, -apple-system, sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(item.sym, x + 10.5, y + 12);

      ctx.fillStyle = "#222";
      ctx.font = "11px system-ui, -apple-system, sans-serif";
      ctx.textAlign = "left";
      ctx.textBaseline = "middle";
      ctx.fillText(`${item.name} (${item.count})`, x + 25, y + 12, Math.max(40, colW - 30));
    });
  }

  posterImageData = ctx.getImageData(0, 0, resultCanvas.width, resultCanvas.height);
}

function getCellFromMouse(e) {
  if (outputMode !== "pixel" || patternData.length === 0) return null;
  const rect = resultCanvas.getBoundingClientRect();
  const scaleX = resultCanvas.width / rect.width;
  const scaleY = resultCanvas.height / rect.height;
  const x = (e.clientX - rect.left) * scaleX;
  const y = (e.clientY - rect.top) * scaleY;
  const offset = showGrid.checked ? GRID_MARGIN : 0;
  const col = Math.floor((x - offset) / CELL_SIZE);
  const row = Math.floor((y - offset) / CELL_SIZE);
  if (col >= 0 && col < gridCols && row >= 0 && row < gridRows) return { row, col };
  return null;
}

function clonePattern(mat) {
  return mat.map((row) => row.slice());
}

function getPixelSettingsKey() {
  return JSON.stringify([
    cropRect.x, cropRect.y, cropRect.w, cropRect.h,
    gridCols, gridRows,
    modeSelect.value,
    autoColorsSlider.value,
    cmykLevelsSlider.value,
    palette.map((c) => c.hex),
    smartStockDitherCheck.checked,
    smartStockDitherCheck.checked ? palette.map((c) => colorLimits[c.hex] ?? null) : null,
    pixelUsePosterPipeline.checked,
    pixelDitheringSelect.value,
    blackPct, whitePct,
    autoEnhance.checked,
    adjBrightness.value, adjContrast.value, adjSaturation.value, adjHue.value,
    preBlurSlider.value,
    edgeOutlineCheck.checked, edgeSensitivitySlider.value, edgeThicknessSlider.value, edgeStrengthSlider.value
  ]);
}

function getPosterSettingsKey() {
  return JSON.stringify([
    cropRect.x, cropRect.y, cropRect.w, cropRect.h,
    modeSelect.value,
    autoColorsSlider.value,
    cmykLevelsSlider.value,
    palette.map((c) => c.hex),
    filterSelect.value, halftoneSizeSlider.value, resolutionSelect.value,
    blackPct, whitePct,
    autoEnhance.checked,
    adjBrightness.value, adjContrast.value, adjSaturation.value, adjHue.value,
    preBlurSlider.value, despeckleSlider.value
  ]);
}

function pushPixelUndo(snapshotData = null) {
  if (patternData.length === 0 && !snapshotData) return;
  pixelUndoStack.push({
    gridCols,
    gridRows,
    data: snapshotData ? clonePattern(snapshotData) : clonePattern(patternData),
    manual: hasManualPixelEdits
  });
  if (pixelUndoStack.length > 50) pixelUndoStack.shift();
  pixelRedoStack = [];
  updateUndoRedoButtons();
}

function pushPosterUndo() {
  posterUndoStack.push(new Map(colorOverrides));
  if (posterUndoStack.length > 50) posterUndoStack.shift();
  posterRedoStack = [];
  updateUndoRedoButtons();
}

function updateUndoRedoButtons() {
  if (outputMode === "pixel") {
    undoBtn.disabled = pixelUndoStack.length === 0;
    redoBtn.disabled = pixelRedoStack.length === 0;
  } else {
    undoBtn.disabled = posterUndoStack.length === 0;
    redoBtn.disabled = posterRedoStack.length === 0;
  }
}

function performUndo() {
  if (outputMode === "pixel") {
    if (pixelUndoStack.length === 0) return;
    pixelRedoStack.push({
      gridCols,
      gridRows,
      data: clonePattern(patternData),
      manual: hasManualPixelEdits
    });
    const prev = pixelUndoStack.pop();
    gridCols = prev.gridCols;
    gridRows = prev.gridRows;
    colsInput.value = gridCols;
    rowsInput.value = gridRows;
    patternData = clonePattern(prev.data);
    hasManualPixelEdits = prev.manual;
    drawPixelCanvas();
    buildOriginalCompareForPixel();
    applyCanvasZoom();
    updatePixelLegend();
    updateUndoRedoButtons();
    infoBar.textContent = "Deshecho el \u00faltimo cambio en la rejilla.";
  } else {
    if (posterUndoStack.length === 0) return;
    posterRedoStack.push(new Map(colorOverrides));
    colorOverrides = posterUndoStack.pop();
    if (activeEditorOrigHex) {
      syncEditorControls(colorOverrides.get(activeEditorOrigHex) || activeEditorOrigHex, activeEditorOrigHex);
    }
    applyPosterOverridesAndRedraw(false);
    updateUndoRedoButtons();
  }
}

function performRedo() {
  if (outputMode === "pixel") {
    if (pixelRedoStack.length === 0) return;
    pixelUndoStack.push({
      gridCols,
      gridRows,
      data: clonePattern(patternData),
      manual: hasManualPixelEdits
    });
    const next = pixelRedoStack.pop();
    gridCols = next.gridCols;
    gridRows = next.gridRows;
    colsInput.value = gridCols;
    rowsInput.value = gridRows;
    patternData = clonePattern(next.data);
    hasManualPixelEdits = next.manual;
    drawPixelCanvas();
    buildOriginalCompareForPixel();
    applyCanvasZoom();
    updatePixelLegend();
    updateUndoRedoButtons();
    infoBar.textContent = "Rehecho el cambio en la rejilla.";
  } else {
    if (posterRedoStack.length === 0) return;
    posterUndoStack.push(new Map(colorOverrides));
    colorOverrides = posterRedoStack.pop();
    if (activeEditorOrigHex) {
      syncEditorControls(colorOverrides.get(activeEditorOrigHex) || activeEditorOrigHex, activeEditorOrigHex);
    }
    applyPosterOverridesAndRedraw(false);
    updateUndoRedoButtons();
  }
}

undoBtn.addEventListener("click", performUndo);
redoBtn.addEventListener("click", performRedo);

document.addEventListener("keydown", (e) => {
  const tag = e.target && e.target.tagName;
  if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "z") {
    e.preventDefault();
    if (e.shiftKey) performRedo();
    else performUndo();
  } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "y") {
    e.preventDefault();
    performRedo();
  }
});

resultCanvas.addEventListener("pointerdown", (e) => {
  if (outputMode !== "pixel" || patternData.length === 0 || e.button !== 0) return;
  const cell = getCellFromMouse(e);
  if (!cell) return;
  if (e.pointerType === "mouse") resultCanvas.setPointerCapture(e.pointerId);
  pixelStrokeState = {
    snapshot: clonePattern(patternData),
    changed: false
  };
  if (patternData[cell.row][cell.col] !== activeBrushHex) {
    patternData[cell.row][cell.col] = activeBrushHex;
    pixelStrokeState.changed = true;
    drawPixelCanvas();
    updatePixelLegend();
  }
});

resultCanvas.addEventListener("pointermove", (e) => {
  if (outputMode !== "pixel" || patternData.length === 0) return;
  const cell = getCellFromMouse(e);
  if (pixelStrokeState && cell && patternData[cell.row][cell.col] !== activeBrushHex) {
    patternData[cell.row][cell.col] = activeBrushHex;
    pixelStrokeState.changed = true;
    drawPixelCanvas();
    updatePixelLegend();
  }
  if (cell) {
    const hex = patternData[cell.row][cell.col];
    infoBar.textContent = `Fila ${cell.row + 1}, Col ${cell.col + 1} \u2014 ${getColorDisplayName(hex)} (${hex}) \u00b7 Pincel: ${getColorDisplayName(activeBrushHex)}`;
  } else if (!pixelStrokeState) {
    infoBar.textContent = "Pulsa una tarjeta abajo para elegir pincel y haz clic o arrastra en la cuadr\u00edcula para pintar.";
  }
});

function finishPixelStroke() {
  if (!pixelStrokeState) return;
  if (pixelStrokeState.changed) {
    pushPixelUndo(pixelStrokeState.snapshot);
    hasManualPixelEdits = true;
  }
  pixelStrokeState = null;
}

resultCanvas.addEventListener("pointerup", finishPixelStroke);
resultCanvas.addEventListener("pointercancel", finishPixelStroke);

/* =========================================================================
   11. TARJETAS PANTONE UNIFICADAS + STOCK + EDITOR POPOVER
   ========================================================================= */
function updateResetAllOverridesButton(countsMap) {
  let activeCount = 0;
  colorOverrides.forEach((_, origHex) => {
    if (countsMap && countsMap.has(origHex)) activeCount++;
  });
  if (activeCount > 0 && outputMode === "poster") {
    resetAllOverridesBtn.style.display = "inline-flex";
    resetAllOverridesBtn.textContent = `\u21BA Restablecer colores (${activeCount})`;
  } else {
    resetAllOverridesBtn.style.display = "none";
  }
}

function updateSinglePantoneCardUI(origHex) {
  const card = legendDiv.querySelector(`.pantone-card[data-orig-hex="${origHex}"]`);
  if (!card) return;
  const currentHex = colorOverrides.get(origHex) || origHex;
  const isModified = currentHex !== origHex;
  const colorName = getColorDisplayName(currentHex);

  card.querySelector(".pantone-swatch").style.background = currentHex;
  card.querySelector(".pantone-name").textContent = colorName;
  card.querySelector(".pantone-hex").textContent = currentHex;

  let badge = card.querySelector(".pantone-card-action");
  if (isModified) {
    if (!badge) {
      badge = document.createElement("button");
      badge.type = "button";
      badge.className = "pantone-card-action";
      badge.title = `Restablecer al original (${origHex})`;
      badge.innerHTML = `<span class="pantone-orig-dot" style="background:${origHex}"></span>&#8634;`;
      badge.addEventListener("click", (e) => {
        e.stopPropagation();
        restoreSingleColor(origHex);
      });
      card.querySelector(".pantone-swatch").appendChild(badge);
    }
  } else if (badge) {
    badge.remove();
  }
}

function updatePosterLegend(colorCounts, totalPixels) {
  legendDiv.innerHTML = "";
  const sorted = Array.from(colorCounts.entries()).sort((a, b) => b[1] - a[1]).slice(0, 24);

  sorted.forEach(([origHex, count]) => {
    const pct = ((count / totalPixels) * 100).toFixed(1);
    const currentHex = colorOverrides.get(origHex) || origHex;
    const isModified = currentHex !== origHex;
    const colorName = getColorDisplayName(currentHex);
    const limit = colorLimits[currentHex];
    const hasLimit = limit !== undefined && limit !== null && limit !== "";

    const card = document.createElement("div");
    card.className = "pantone-card" + (activeEditorOrigHex === origHex ? " editing" : "");
    card.dataset.origHex = origHex;
    card.title = `Pulsa para editar ${colorName} (${currentHex})`;

    card.innerHTML = `
      <div class="pantone-swatch" style="background:${currentHex}"></div>
      <div class="pantone-body">
        <div class="pantone-name">${colorName}</div>
        <div class="pantone-meta">
          <span class="pantone-hex">${currentHex}</span>
          <span class="pantone-pct">${pct}%</span>
        </div>
        ${hasLimit ? `<div class="pantone-pieces">Stock: ${limit} uds</div>` : ""}
      </div>
    `;

    if (isModified) {
      const badge = document.createElement("button");
      badge.type = "button";
      badge.className = "pantone-card-action";
      badge.title = `Restablecer al original (${origHex})`;
      badge.innerHTML = `<span class="pantone-orig-dot" style="background:${origHex}"></span>&#8634;`;
      badge.addEventListener("click", (e) => {
        e.stopPropagation();
        restoreSingleColor(origHex);
      });
      card.querySelector(".pantone-swatch").appendChild(badge);
    }

    card.addEventListener("click", (e) => {
      e.stopPropagation();
      openColorEditor(origHex, card);
    });

    legendDiv.appendChild(card);
  });

  if (colorCounts.size > 24) {
    const more = document.createElement("div");
    more.style.fontSize = "0.8rem";
    more.style.color = "var(--muted)";
    more.style.alignSelf = "center";
    more.style.padding = "4px 6px";
    more.textContent = `+${colorCounts.size - 24} tonos m\u00e1s`;
    legendDiv.appendChild(more);
  }
}

function updatePixelLegend() {
  const counts = new Map();
  for (let r = 0; r < gridRows; r++) {
    for (let c = 0; c < gridCols; c++) {
      const hex = patternData[r][c];
      counts.set(hex, (counts.get(hex) || 0) + 1);
    }
  }

  const allHexes = new Set(counts.keys());
  if (modeSelect.value === "custom-palette") palette.forEach((c) => allHexes.add(c.hex));

  if (!allHexes.has(activeBrushHex)) {
    const sortedUsed = Array.from(counts.entries()).sort((a, b) => b[1] - a[1]);
    activeBrushHex = sortedUsed.length > 0 ? sortedUsed[0][0] : palette[0].hex;
  }

  const totalCells = Math.max(1, gridCols * gridRows);
  const exceededList = [];
  legendDiv.innerHTML = "";
  resetAllOverridesBtn.style.display = "none";

  const symbolMap = showSymbols.checked ? getPixelSymbolData().symbolMap : null;

  Array.from(allHexes)
    .map((hex) => ({ hex, count: counts.get(hex) || 0 }))
    .sort((a, b) => b.count - a.count)
    .forEach(({ hex, count }) => {
      const limit = colorLimits[hex];
      const hasLimit = limit !== undefined && limit !== null && limit !== "";
      const limitNum = hasLimit ? parseInt(limit, 10) : Infinity;
      const overLimit = hasLimit && count > limitNum;
      const symPrefix = symbolMap && symbolMap.get(hex) ? `[${symbolMap.get(hex)}] ` : "";
      const labelName = symPrefix + getColorDisplayName(hex);
      const pct = ((count / totalCells) * 100).toFixed(1);

      if (overLimit) exceededList.push(`${labelName} (+${count - limitNum})`);

      const card = document.createElement("div");
      card.className = "pantone-card"
        + (overLimit ? " over-limit" : "")
        + (count === 0 ? " unused-color" : "")
        + (hex === activeBrushHex ? " active-brush" : "");
      card.dataset.origHex = hex;
      card.title = `Pulsa para pintar con ${labelName} (${hex})`;

      const piecesText = hasLimit ? `${count} / ${limit} fichas` : `${count} fichas`;
      card.innerHTML = `
        <div class="pantone-swatch" style="background:${hex}"></div>
        <div class="pantone-body">
          <div class="pantone-name">${labelName}</div>
          <div class="pantone-meta">
            <span class="pantone-hex">${hex}</span>
            <span class="pantone-pct">${pct}%</span>
          </div>
          <div class="pantone-pieces">${piecesText}</div>
        </div>
      `;

      const editBtn = document.createElement("button");
      editBtn.type = "button";
      editBtn.className = "pantone-card-action";
      editBtn.title = `Sustituir este tono (${hex}) en toda la rejilla`;
      editBtn.innerHTML = SVG_EDIT;
      editBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        openColorEditor(hex, card);
      });
      card.querySelector(".pantone-swatch").appendChild(editBtn);

      card.addEventListener("click", () => {
        activeBrushHex = hex;
        updatePixelLegend();
        infoBar.textContent = `Pincel activo: ${labelName} (${hex}) \u2014 Haz clic en la cuadr\u00edcula para pintar.`;
      });

      legendDiv.appendChild(card);
    });

  if (exceededList.length > 0) {
    patternAlert.style.display = "block";
    patternAlert.textContent = `\u26A0 Superas tu stock de referencia en: ${exceededList.join(", ")}. Puedes ajustar el histograma, cambiar dithering o pintar cuadros a mano.`;
  } else {
    patternAlert.style.display = "none";
  }
}

function updateLegendFromCurrent() {
  if (!hasResult) return;
  if (outputMode === "pixel") updatePixelLegend();
  else if (lastRenderState) updatePosterLegend(lastRenderState.baseColorCounts, lastRenderState.outW * lastRenderState.outH);
}

/* =========================================================================
   12. POPOVER EDITOR DE COLOR
   ========================================================================= */
function syncEditorControls(hex, origHex) {
  const { r, g, b } = hexToRgb(hex);
  const hsl = rgbToHsl(r, g, b);
  editorTitle.textContent = getColorDisplayName(hex);
  editorOrigBox.style.background = origHex;
  editorOrigBox.title = `Original: ${origHex} (pulsa para restablecer)`;
  editorNativeLabel.style.background = hex;
  editorNativeInput.value = hex.toLowerCase();
  editorHexInput.value = hex;

  editorHueSlider.value = hsl.h;
  editorSatSlider.value = hsl.s;
  editorLigSlider.value = hsl.l;
  editorHueVal.textContent = `${hsl.h}\u00b0`;
  editorSatVal.textContent = `${hsl.s}%`;
  editorLigVal.textContent = `${hsl.l}%`;
  editorResetBtn.disabled = hex === origHex;
}

function positionEditorNearCard(card) {
  const rect = card.getBoundingClientRect();
  const popW = 280;
  const popH = 290;
  const margin = 10;
  const left = Math.max(margin, Math.min(window.innerWidth - popW - margin, rect.left + (rect.width - popW) / 2));
  let top = rect.top - popH - 8;
  if (top < margin) top = Math.min(window.innerHeight - popH - margin, rect.bottom + 8);
  colorEditorPopover.style.left = `${Math.round(left)}px`;
  colorEditorPopover.style.top = `${Math.round(top)}px`;
}

function openColorEditor(origHex, cardEl) {
  if (activeEditorOrigHex === origHex && colorEditorPopover.style.display === "block") {
    closeColorEditor();
    return;
  }
  activeEditorOrigHex = origHex;
  legendDiv.querySelectorAll(".pantone-card").forEach((c) => c.classList.toggle("editing", c.dataset.origHex === origHex));
  const currentHex = outputMode === "poster" ? (colorOverrides.get(origHex) || origHex) : origHex;
  syncEditorControls(currentHex, origHex);
  colorEditorPopover.style.display = "block";
  positionEditorNearCard(cardEl);
}

function closeColorEditor() {
  activeEditorOrigHex = null;
  colorEditorPopover.style.display = "none";
  legendDiv.querySelectorAll(".pantone-card.editing").forEach((c) => c.classList.remove("editing"));
}

function replacePixelGridHex(fromHex, toHex) {
  if (fromHex === toHex) return;
  pushPixelUndo();
  hasManualPixelEdits = true;
  for (let r = 0; r < gridRows; r++) {
    for (let c = 0; c < gridCols; c++) {
      if (patternData[r][c] === fromHex) patternData[r][c] = toHex;
    }
  }
  if (activeBrushHex === fromHex) activeBrushHex = toHex;
  activeEditorOrigHex = toHex;
  drawPixelCanvas();
  updatePixelLegend();
}

function applyEditedHex(newRawHex, source) {
  if (!activeEditorOrigHex) return;
  const origHex = activeEditorOrigHex;
  const newHex = normalizeHex(newRawHex);
  if (!isValidHex(newHex)) return;

  if (outputMode === "pixel") {
    if (source !== "hsl") {
      syncEditorControls(newHex, newHex);
    } else {
      editorTitle.textContent = getColorDisplayName(newHex);
      editorNativeLabel.style.background = newHex;
      editorNativeInput.value = newHex.toLowerCase();
      editorHexInput.value = newHex;
    }
    replacePixelGridHex(origHex, newHex);
    return;
  }
  
  if (source === "hex" || source === "native") pushPosterUndo();
  if (newHex === origHex) colorOverrides.delete(origHex);
  else colorOverrides.set(origHex, newHex);

  if (source !== "hsl") {
    syncEditorControls(newHex, origHex);
  } else {
    editorTitle.textContent = getColorDisplayName(newHex);
    editorNativeLabel.style.background = newHex;
    editorNativeInput.value = newHex.toLowerCase();
    editorHexInput.value = newHex;
    editorResetBtn.disabled = newHex === origHex;
  }

  updateSinglePantoneCardUI(origHex);
  applyPosterOverridesAndRedraw(true);
}

function restoreSingleColor(origHex) {
  if (outputMode === "pixel") return;
  pushPosterUndo();
  colorOverrides.delete(origHex);
  updateSinglePantoneCardUI(origHex);
  if (activeEditorOrigHex === origHex) syncEditorControls(origHex, origHex);
  applyPosterOverridesAndRedraw(true);
}

editorNativeInput.addEventListener("input", () => applyEditedHex(editorNativeInput.value, "native"));

editorHexInput.addEventListener("input", () => {
  let v = editorHexInput.value.trim().toUpperCase();
  if (!v.startsWith("#")) v = "#" + v;
  if (isValidHex(v)) applyEditedHex(v, "hex");
});

function onEditorHslInput() {
  const h = parseInt(editorHueSlider.value, 10) || 0;
  const s = parseInt(editorSatSlider.value, 10) || 0;
  const l = parseInt(editorLigSlider.value, 10) || 0;
  editorHueVal.textContent = `${h}\u00b0`;
  editorSatVal.textContent = `${s}%`;
  editorLigVal.textContent = `${l}%`;
  const { r, g, b } = hslToRgb(h, s, l);
  applyEditedHex(rgbToHex(r, g, b), "hsl");
}

[editorHueSlider, editorSatSlider, editorLigSlider].forEach((sl) => sl.addEventListener("input", onEditorHslInput));
editorOrigBox.addEventListener("click", () => { if (activeEditorOrigHex) restoreSingleColor(activeEditorOrigHex); });
editorResetBtn.addEventListener("click", () => { if (activeEditorOrigHex) restoreSingleColor(activeEditorOrigHex); });

editorCopyHexBtn.addEventListener("click", () => {
  const hex = editorHexInput.value;
  if (navigator.clipboard && isValidHex(hex)) {
    navigator.clipboard.writeText(hex).catch(() => {});
    editorCopyHexBtn.textContent = "\u00a1Copiado!";
    setTimeout(() => { editorCopyHexBtn.textContent = "Copiar"; }, 1200);
  }
});

editorCloseBtn.addEventListener("click", closeColorEditor);

resetAllOverridesBtn.addEventListener("click", () => {
  if (colorOverrides.size > 0) pushPosterUndo();
  colorOverrides.clear();
  if (activeEditorOrigHex) syncEditorControls(activeEditorOrigHex, activeEditorOrigHex);
  applyPosterOverridesAndRedraw(false);
});

document.addEventListener("click", (e) => {
  if (colorEditorPopover.style.display !== "block") return;
  if (!colorEditorPopover.contains(e.target) && !e.target.closest(".pantone-card") && !e.target.closest(".pantone-card-action")) {
    closeColorEditor();
  }
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && colorEditorPopover.style.display === "block") closeColorEditor();
});

/* =========================================================================
   13. COMPARADOR, ZOOM, DESCARGA Y BUCLE PRINCIPAL
   ========================================================================= */
function syncOriginalPreviewCanvas() {
  if (!originalCropImageData) return;
  originalPreviewCanvas.width = originalCropImageData.width;
  originalPreviewCanvas.height = originalCropImageData.height;
  origCtx.putImageData(originalCropImageData, 0, 0);
}

function syncCompareSplitUI() {
  originalPane.style.display = isCompareSplit ? "flex" : "none";
  resultPaneLabel.style.display = isCompareSplit ? "inline-block" : "none";
  compareBtn.classList.toggle("comparing", isCompareSplit);
  if (isCompareSplit) syncOriginalPreviewCanvas();
}

function markResultReady() {
  hasResult = true;
  placeholderMsg.style.display = "none";
  canvasStage.style.display = "flex";
  resultCanvas.style.display = "block";
  compareBtn.disabled = false;
  refreshBtn.disabled = false;
  downloadBtn.disabled = false;
  zoomResetBtn.disabled = false;
  syncCompareSplitUI();
}

function renderCurrentMode() {
  if (!loadedImage) return;
  if (outputMode === "poster") renderPosterized();
  else renderPixelPattern();
}

compareBtn.addEventListener("click", () => {
  if (!hasResult) return;
  isCompareSplit = !isCompareSplit;
  syncCompareSplitUI();
  applyCanvasZoom();
});

function syncSliderLabels() {
  valAutoColors.textContent = autoColorsSlider.value;
  valCmykLevels.textContent = cmykLevelsSlider.value;
  valHalftoneSize.textContent = `${halftoneSizeSlider.value} px`;
  valPreBlur.textContent = preBlurSlider.value;
  valDespeckle.textContent = despeckleSlider.value;
  valEdgeSensitivity.textContent = edgeSensitivitySlider.value;
  valEdgeThickness.textContent = `${edgeThicknessSlider.value} px`;
  valEdgeStrength.textContent = `${edgeStrengthSlider.value}%`;
  valBrightness.textContent = adjBrightness.value;
  valContrast.textContent = adjContrast.value;
  valSaturation.textContent = adjSaturation.value;
  valHue.textContent = `${adjHue.value}\u00b0`;
}

var liveUpdateTimer = null;

function scheduleLiveUpdate(onlyEdges = false) {
  syncSliderLabels();
  if (!loadedImage) return;

  clearTimeout(liveUpdateTimer);
  liveUpdateTimer = setTimeout(() => {
    if (onlyEdges && outputMode === "poster" && lastRenderState) {
      applyPosterOverridesAndRedraw(false);
    } else {
      renderCurrentMode();
    }
  }, 100);
}

[
  autoColorsSlider,
  cmykLevelsSlider,
  halftoneSizeSlider,
  preBlurSlider,
  despeckleSlider,
  adjBrightness,
  adjContrast,
  adjSaturation,
  adjHue
].forEach((slider) => {
  slider.addEventListener("input", () => scheduleLiveUpdate(false));
});

[edgeSensitivitySlider, edgeThicknessSlider, edgeStrengthSlider].forEach((slider) => {
  slider.addEventListener("input", () => scheduleLiveUpdate(true));
});

[autoEnhance, resolutionSelect].forEach((el) => {
  el.addEventListener("change", () => {
    if (loadedImage) renderCurrentMode();
  });
});

generateBtn.addEventListener("click", () => {
  if (!loadedImage) {
    alert("Primero sube o arrastra una imagen.");
    return;
  }
  renderCurrentMode();
});

refreshBtn.addEventListener("click", () => {
  if (loadedImage) renderCurrentMode();
});

function applyCanvasZoom() {
  if (!hasResult || !resultCanvas.width || !resultCanvas.height) return;

  const cs = getComputedStyle(canvasContainer);
  const padX = (parseFloat(cs.paddingLeft) || 0) + (parseFloat(cs.paddingRight) || 0);
  const padY = (parseFloat(cs.paddingTop) || 0) + (parseFloat(cs.paddingBottom) || 0);
  const maxW = Math.max(120, canvasContainer.clientWidth - padX);
  const maxH = Math.max(120, canvasContainer.clientHeight - padY);

  const paneLabelH = isCompareSplit ? 18 : 0;
  const availW = isCompareSplit ? Math.max(80, (maxW - 14) / 2) : maxW;
  const availH = Math.max(80, maxH - paneLabelH);

  const fitScale = Math.min(availW / resultCanvas.width, availH / resultCanvas.height);
  const targetW = Math.max(24, Math.round(resultCanvas.width * fitScale * zoomFactor));
  const targetH = Math.max(24, Math.round(resultCanvas.height * fitScale * zoomFactor));

  const stageW = isCompareSplit ? targetW * 2 + 12 : targetW;
  const stageH = targetH + paneLabelH;

  canvasContainer.classList.toggle("zoomed", stageW > maxW + 1 || stageH > maxH + 1);

  resultCanvas.style.maxWidth = "none";
  resultCanvas.style.maxHeight = "none";
  resultCanvas.style.width = `${targetW}px`;
  resultCanvas.style.height = `${targetH}px`;

  if (isCompareSplit) {
    originalPreviewCanvas.style.maxWidth = "none";
    originalPreviewCanvas.style.maxHeight = "none";
    originalPreviewCanvas.style.width = `${targetW}px`;
    originalPreviewCanvas.style.height = `${targetH}px`;
  }

  zoomResetBtn.textContent = `${Math.round(zoomFactor * 100)}%`;
  zoomOutBtn.disabled = zoomFactor <= ZOOM_STEPS[0];
  zoomInBtn.disabled = zoomFactor >= ZOOM_STEPS[ZOOM_STEPS.length - 1];
}

zoomInBtn.addEventListener("click", () => {
  const idx = ZOOM_STEPS.findIndex((z) => z > zoomFactor);
  if (idx !== -1) {
    zoomFactor = ZOOM_STEPS[idx];
    applyCanvasZoom();
  }
});

zoomOutBtn.addEventListener("click", () => {
  const prev = [...ZOOM_STEPS].reverse().find((z) => z < zoomFactor);
  if (prev !== undefined) {
    zoomFactor = prev;
    applyCanvasZoom();
  }
});

zoomResetBtn.addEventListener("click", () => {
  zoomFactor = 1;
  applyCanvasZoom();
});

canvasContainer.addEventListener("wheel", (e) => {
  if (!e.ctrlKey || !hasResult) return;
  e.preventDefault();
  if (e.deltaY < 0) {
    const next = ZOOM_STEPS.find((z) => z > zoomFactor);
    if (next !== undefined) zoomFactor = next;
  } else {
    const prev = [...ZOOM_STEPS].reverse().find((z) => z < zoomFactor);
    if (prev !== undefined) zoomFactor = prev;
  }
  applyCanvasZoom();
}, { passive: false });

window.addEventListener("resize", () => {
  if (hasResult) applyCanvasZoom();
  if (activeEditorOrigHex) closeColorEditor();
});

const iosExportModal = document.getElementById("iosExportModal");
const closeExportModalBtn = document.getElementById("closeExportModalBtn");
const exportPreviewImg = document.getElementById("exportPreviewImg");
const shareExportBtn = document.getElementById("shareExportBtn");
const fallbackDownloadLink = document.getElementById("fallbackDownloadLink");

const isIOSDevice = /iPad|iPhone|iPod/.test(navigator.userAgent) ||
  (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);

let activeExportBlobUrl = null;
let activeExportFile = null;

function closeExportModal() {
  iosExportModal.style.display = "none";
  if (activeExportBlobUrl) {
    URL.revokeObjectURL(activeExportBlobUrl);
    activeExportBlobUrl = null;
  }
  activeExportFile = null;
}

closeExportModalBtn.addEventListener("click", closeExportModal);
iosExportModal.addEventListener("click", (e) => {
  if (e.target === iosExportModal) closeExportModal();
});

shareExportBtn.addEventListener("click", async () => {
  if (!activeExportFile || !navigator.share) return;
  try {
    await navigator.share({
      files: [activeExportFile],
      title: activeExportFile.name
    });
  } catch (err) {
    if (err && err.name !== "AbortError") {
      alert("Tu navegador no permite compartir archivos desde aqu\u00ed. Mant\u00e9n pulsada la imagen de arriba y elige 'Guardar en Fotos'.");
    }
  }
});

function triggerDesktopDownload(url, filename, isBlobUrl) {
  const link = document.createElement("a");
  link.download = filename;
  link.href = url;
  link.style.display = "none";
  document.body.appendChild(link);
  link.click();
  setTimeout(() => {
    link.remove();
    if (isBlobUrl) URL.revokeObjectURL(url);
  }, 8000);
}

downloadBtn.addEventListener("click", () => {
  if (!hasResult) return;
  const filename = outputMode === "pixel"
    ? `patron-plusplus-${gridCols}x${gridRows}.png`
    : `posterizado-${resultCanvas.width}x${resultCanvas.height}.png`;

  const handleReadyBlob = (blob) => {
    if (!blob) {
      const dataUrl = resultCanvas.toDataURL("image/png");
      if (!isIOSDevice) {
        triggerDesktopDownload(dataUrl, filename, false);
        return;
      }
      exportPreviewImg.src = dataUrl;
      fallbackDownloadLink.href = dataUrl;
      fallbackDownloadLink.download = filename;
      shareExportBtn.style.display = "none";
      iosExportModal.style.display = "flex";
      return;
    }

    const blobUrl = URL.createObjectURL(blob);
    if (!isIOSDevice) {
      triggerDesktopDownload(blobUrl, filename, true);
      return;
    }

    if (activeExportBlobUrl) URL.revokeObjectURL(activeExportBlobUrl);
    activeExportBlobUrl = blobUrl;
    activeExportFile = new File([blob], filename, { type: "image/png" });

    exportPreviewImg.src = blobUrl;
    fallbackDownloadLink.href = blobUrl;
    fallbackDownloadLink.download = filename;

    const canShareFiles = !!(
      navigator.share &&
      navigator.canShare &&
      navigator.canShare({ files: [activeExportFile] })
    );
    shareExportBtn.style.display = canShareFiles ? "block" : "none";
    iosExportModal.style.display = "flex";
  };

  if (resultCanvas.toBlob) {
    resultCanvas.toBlob(handleReadyBlob, "image/png");
  } else {
    handleReadyBlob(null);
  }
});

/* Inicializar */
syncSliderLabels();
syncLevelsUI();
updateModeVisibility();
updateFilterVisibility();
renderPalette();
renderSavedPalettes();
drawHistogram();
updateUndoRedoButtons();
