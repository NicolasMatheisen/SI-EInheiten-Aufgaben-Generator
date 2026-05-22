export const PREFIXES = {

  Y: { name: "yotta", factor: 10 ** 24 },
  Z: { name: "zetta", factor: 10 ** 21 },
  E: { name: "exa", factor: 10 ** 18 },
  P: { name: "peta", factor: 10 ** 15 },
  T: { name: "tera", factor: 10 ** 12 },
  G: { name: "giga", factor: 10 ** 9 },
  M: { name: "mega", factor: 10 ** 6 },
  k: { name: "kilo", factor: 10 ** 3 },
  h: { name: "hecto", factor: 10 ** 2 },
  da: { name: "deka", factor: 10 ** 1 },
  d: { name: "dezi", factor: 10 ** -1 },
  c: { name: "centi", factor: 10 ** -2 },
  m: { name: "milli", factor: 10 ** -3 },
  u: { name: "micro", factor: 10 ** -6, alt: "µ" },
  n: { name: "nano", factor: 10 ** -9 },
  p: { name: "pico", factor: 10 ** -12 },
  f: { name: "femto", factor: 10 ** -15 },
  a: { name: "atto", factor: 10 ** -18 },
  z: { name: "zepto", factor: 10 ** -21 },
  y: { name: "yocto", factor: 10 ** -24 }

};



export const ELECTRICAL_UNITS = {
  A: {
    name: "Ampere",
    symbol: "A",
    quantity: "Stromstärke",
    relation: "1 A = 1 C · s⁻¹",
    prefixes: true,
    aliases: ["A", "amp"]
  },

  C: {
    name: "Coulomb",
    symbol: "C",
    quantity: "elektrische Ladung",
    relation: "1 C = 1 A · s",
    prefixes: false,
    aliases: ["C"]
  },

  V: {
    name: "Volt",
    symbol: "V",
    quantity: "elektrische Spannung",
    relation: "1 V = 1 J / C = 1 W / A",
    prefixes: true,
    aliases: ["V", "volt"]
  },

  Ohm: {
    name: "Ohm",
    symbol: "Ω",
    quantity: "elektrischer Widerstand",
    relation: "1 Ω = 1 V / A",
    prefixes: true,
    aliases: ["Ω", "Ohm", "ohm"]
  },

  S: {
    name: "Siemens",
    symbol: "S",
    quantity: "elektrische Leitfähigkeit / Admittanz",
    relation: "1 S = 1 / Ω",
    prefixes: true,
    aliases: ["S", "siemens"]
  },

  W: {
    name: "Watt",
    symbol: "W",
    quantity: "Wirkleistung",
    relation: "1 W = 1 V · A = 1 J / s",
    prefixes: true,
    aliases: ["W", "watt"]
  },

  VA: {
    name: "Volt‑Ampere",
    symbol: "VA",
    quantity: "Scheinleistung",
    relation: "1 VA = 1 V · 1 A (Scheinleistung)",
    prefixes: true,
    aliases: ["VA"]
  },

  var: {
    name: "var",
    symbol: "var",
    quantity: "Blindleistung",
    relation: "Blindleistungseinheit (reactive power)",
    prefixes: true,
    aliases: ["var"]
  },

  F: {
    name: "Farad",
    symbol: "F",
    quantity: "Kapazität",
    relation: "1 F = 1 C / V",
    prefixes: true,
    aliases: ["F", "farad"]
  },

  H: {
    name: "Henry",
    symbol: "H",
    quantity: "Induktivität",
    relation: "1 H = 1 V · s / A",
    prefixes: true,
    aliases: ["H", "henry"]
  },

  Wb: {
    name: "Weber",
    symbol: "Wb",
    quantity: "magnetischer Fluss",
    relation: "1 Wb = 1 V · s",
    prefixes: true,
    aliases: ["Wb", "weber"]
  },

  T: {
    name: "Tesla",
    symbol: "T",
    quantity: "magnetische Flussdichte",
    relation: "1 T = 1 Wb / m²",
    prefixes: true,
    aliases: ["T", "tesla"]
  },

  Hz: {
    name: "Hertz",
    symbol: "Hz",
    quantity: "Frequenz",
    relation: "1 Hz = 1 / s",
    prefixes: true,
    aliases: ["Hz", "hertz"]
  },

  "Ω·m": {
    name: "Ohm‑Meter",
    symbol: "Ω·m",
    quantity: "spezifischer Widerstand (Resistivität)",
    relation: "Resistivität ρ in Ω·m",
    prefixes: true,
    aliases: ["Ω·m", "Ohm·m"]
  },

  Ah: {
    name: "Amperestunde",
    symbol: "Ah",
    quantity: "Batteriekapazität (Ladung)",
    relation: "1 Ah = 3600 C",
    prefixes: true,
    aliases: ["Ah"]
  },

};



export default { 
    PREFIXES, 
    ELECTRICAL_UNITS 
};
