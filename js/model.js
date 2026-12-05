// Datový model WorldBuild: World -> Layer -> Parameter / Computation.
// Vizuální přehled: structures.html, JSON Schema: schema/world.schema.json

/**
 * Druh vrstvy. Seznam se bude rozšiřovat.
 * @typedef {"terrain" | "climate" | "hydrology" | "biome" | "population" | "custom"} LayerKind
 */

/**
 * Datový typ parametru.
 * @typedef {"number" | "integer" | "boolean" | "string" | "grid"} DataType
 */

/**
 * Vstupní nebo výstupní parametr vrstvy.
 * @typedef {Object} Parameter
 * @property {string} id            Jednoznačný identifikátor v rámci vrstvy.
 * @property {string} name          Zobrazovaný název.
 * @property {DataType} dataType    Datový typ hodnoty.
 * @property {string} [unit]        Jednotka (např. "m", "°C").
 * @property {*} [defaultValue]     Výchozí hodnota.
 * @property {string} [description] Popis.
 */

/**
 * Výpočet vrstvy: jak z inputs vzniknou outputs.
 * @typedef {Object} Computation
 * @property {string} method      Způsob výpočtu (např. "formula", "noise", "script").
 * @property {string} expression  Vzorec / skript / název funkce.
 */

/**
 * Vrstva světa.
 * @typedef {Object} Layer
 * @property {string} id
 * @property {string} name
 * @property {LayerKind} kind
 * @property {Parameter[]} inputs
 * @property {Parameter[]} outputs
 * @property {Computation} computation
 */

/**
 * Svět. Obecné vlastnosti + jedna nebo více vrstev.
 * @typedef {Object} World
 * @property {string} id
 * @property {string} name
 * @property {Layer[]} layers  Alespoň jedna vrstva.
 */

/** @returns {Parameter} */
export function createParameter({ id, name, dataType, unit, defaultValue, description }) {
  return { id, name, dataType, unit, defaultValue, description };
}

/** @returns {Computation} */
export function createComputation({ method, expression }) {
  return { method, expression };
}

/** @returns {Layer} */
export function createLayer({ id, name, kind, inputs = [], outputs = [], computation }) {
  return { id, name, kind, inputs, outputs, computation };
}

/** @returns {World} */
export function createWorld({ id, name, layers }) {
  if (!Array.isArray(layers) || layers.length === 0) {
    throw new Error("World must have at least one layer.");
  }
  return { id, name, layers };
}
