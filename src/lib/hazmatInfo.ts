export interface HazmatClassInfo {
  class: string;
  label: string;
  bgColor: string;
  textColor: string;
  symbol: string;
  description: string;
  examples: string[];
  emergency: string;
}

export const HAZMAT_CLASSES: Record<string, HazmatClassInfo> = {
  "1.1": {
    class: "1.1",
    label: "Explosives — Mass Explosion",
    bgColor: "#f39c12",
    textColor: "#000",
    symbol: "💣",
    description: "Materials that have a mass explosion hazard. A mass explosion is one which affects almost the entire load virtually instantaneously.",
    examples: ["TNT", "Dynamite", "Blasting caps", "Detonators"],
    emergency: "Evacuate the area. Do not use radio equipment near the load. Notify authorities immediately.",
  },
  "2.1": {
    class: "2.1",
    label: "Flammable Gas",
    bgColor: "#e74c3c",
    textColor: "#fff",
    symbol: "🔥",
    description: "A gas that ignites when mixed with air at concentrations between 13% or less, or has a flammable range of at least 12% regardless of the lower limit.",
    examples: ["Propane", "Hydrogen", "Acetylene", "Natural gas"],
    emergency: "Eliminate all ignition sources. Ventilate area. Do not approach with open flame.",
  },
  "2.3": {
    class: "2.3",
    label: "Toxic Gas",
    bgColor: "#ecf0f1",
    textColor: "#2c3e50",
    symbol: "☠️",
    description: "A gas that is known to be toxic or presumed toxic to humans. Poses an inhalation hazard during transport.",
    examples: ["Chlorine", "Ammonia", "Carbon monoxide", "Hydrogen sulfide"],
    emergency: "Wear full protective gear and SCBA. Evacuate downwind area. Avoid breathing vapors.",
  },
  "3": {
    class: "3",
    label: "Flammable Liquid",
    bgColor: "#c0392b",
    textColor: "#fff",
    symbol: "🔥",
    description: "A liquid with a flash point of not more than 60°C (140°F), or any material in a liquid phase with a flash point at or above 37.8°C that is intentionally heated above its flash point.",
    examples: ["Gasoline", "Ethanol", "Acetone", "Paint thinner", "Industrial solvents"],
    emergency: "Keep away from heat and ignition sources. Use foam or dry chemical — not water. Contain spills.",
  },
  "4.1": {
    class: "4.1",
    label: "Flammable Solid",
    bgColor: "#e67e22",
    textColor: "#fff",
    symbol: "🔥",
    description: "Solids that can cause fires through friction, retained heat from manufacturing, or that are readily ignitable. Includes self-reactive materials and wetted explosives.",
    examples: ["Matches", "Nitrocellulose", "Metal powders", "Sulfur"],
    emergency: "Do not use water on metal fires. Use sand or dry chemical. Isolate spill area.",
  },
  "5.1": {
    class: "5.1",
    label: "Oxidizer",
    bgColor: "#f1c40f",
    textColor: "#000",
    symbol: "⚡",
    description: "A material that yields oxygen readily to stimulate the combustion of organic matter. Can dramatically increase the intensity of fires.",
    examples: ["Hydrogen peroxide", "Sodium hypochlorite", "Ammonium nitrate", "Pool chemicals"],
    emergency: "Keep away from flammables. Flush spills with large amounts of water. Avoid contamination.",
  },
  "6.1": {
    class: "6.1",
    label: "Toxic (Poison)",
    bgColor: "#ecf0f1",
    textColor: "#2c3e50",
    symbol: "☠️",
    description: "A material, other than a gas, that is known or presumed to cause death or serious injury to humans when ingested, inhaled, or absorbed through skin contact.",
    examples: ["Pesticides", "Arsenic compounds", "Methanol", "Lead compounds"],
    emergency: "Wear PPE. Contain spill. Avoid skin/eye contact. Do not induce vomiting if ingested.",
  },
  "8": {
    class: "8",
    label: "Corrosive",
    bgColor: "#2c3e50",
    textColor: "#fff",
    symbol: "⚗️",
    description: "A liquid or solid that causes full thickness destruction of human skin at site of contact within 4 hours. Also includes materials that have a severe corrosion rate for steel or aluminum.",
    examples: ["Sulfuric acid", "Hydrochloric acid", "Sodium hydroxide", "Battery fluid"],
    emergency: "Flush affected areas with water for 15+ minutes. Neutralize spills carefully. Wear acid-resistant PPE.",
  },
};
