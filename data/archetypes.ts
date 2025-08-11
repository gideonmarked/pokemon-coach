export type Archetype = {
  name: string;
  requiredCore: string[]; // names
  flexTypes: string[];    // e.g., ["Trainer","Energy","Pokémon"]
  flexCount: number;
  format: "standard" | "expanded" | "casual";
};

export const ARCHETYPES: Archetype[] = [
  {
    name: "Lightning Box",
    requiredCore: ["Miraidon ex", "Electric Generator", "Flaaffy", "Basic Lightning Energy"],
    flexTypes: ["Trainer", "Energy", "Pokémon"],
    flexCount: 12,
    format: "casual"
  },
  {
    name: "Lost Box",
    requiredCore: ["Comfey", "Colress's Experiment", "Sableye", "Cramorant"],
    flexTypes: ["Trainer", "Pokémon", "Energy"],
    flexCount: 14,
    format: "casual"
  },
  {
    name: "Charizard ex",
    requiredCore: ["Charizard ex", "Charmander", "Charmeleon", "Arven"],
    flexTypes: ["Trainer", "Pokémon", "Energy"],
    flexCount: 12,
    format: "casual"
  },
  {
    name: "Ancient Box",
    requiredCore: ["Roaring Moon ex", "Professor Sada's Vitality", "Ancient Booster Energy Capsule"],
    flexTypes: ["Pokémon", "Trainer", "Energy"],
    flexCount: 12,
    format: "casual"
  },
  {
    name: "Gardevoir ex",
    requiredCore: ["Gardevoir ex", "Ralts", "Kirlia", "Refinement Kirlia"],
    flexTypes: ["Trainer", "Pokémon", "Energy"],
    flexCount: 12,
    format: "casual"
  },
  {
    name: "Rapid Strike Box",
    requiredCore: ["Rapid Strike Urshifu VMAX", "Octillery", "Rapid Strike Energy"],
    flexTypes: ["Trainer", "Pokémon", "Energy"],
    flexCount: 12,
    format: "casual"
  },
  {
    name: "Stall / Control",
    requiredCore: ["Eiscue", "Yveltal", "Eldegoss", "Crushing Hammer"],
    flexTypes: ["Trainer", "Pokémon", "Energy"],
    flexCount: 14,
    format: "casual"
  }
];
