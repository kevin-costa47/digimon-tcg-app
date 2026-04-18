export interface IDigimonCard {
  alt_effect: string;
  artist: string | null;
  attribute: string;
  color: string;
  color2: string | null;
  color3: string | null;
  color4: string | null;
  date_added: string;
  digi_type: string;
  digi_type2: string | null;
  digi_type3: string | null;
  digi_type4: string | null;
  dp: number;
  evolution_color: string | null;
  evolution_cost: number;
  evolution_level: string | null;
  form: string | null;
  id: string;
  level: number;
  link_dp: number | null;
  link_requirements: string;
  main_effect: string;
  name: string;
  play_cost: number;
  pretty_url: string;
  rarity: string;
  series: string;
  set_name: string[];
  source_effect: string;
  stage: string | null;
  tcgplayer_id: number;
  tcgplayer_name: string;
  type: string;
  xros_req: string;
  [key: string]: string | number | string[] | null;
}

export interface DigimonCardSearchQuery {
  // General Search
  n?: string; // Supports "e:term" for exclusion
  desc?: string; // Searches Source, Main, and Alt Effects
  card?: string; // Supports comma-separated values (e.g., "BT4-016,BT1-001")
  artist?: string;

  // Categorical Filters
  color?: string;
  type?: string;
  attribute?: string;
  digitype?: string; // e.g., "Wizard", "Dragon"
  stage?: string;

  // Technical Stats
  level?: number;
  playcost?: number;
  dp?: number; // Power
  evocost?: number;
  evocolor?:
    | "Black"
    | "Blue"
    | "Colorless"
    | "Green"
    | "Purple"
    | "Red"
    | "White"
    | "Yellow";

  // Set & Series
  pack?: string; // e.g., "BT-04: Booster Great Legend"
  series?:
    | "Digimon Card Game"
    | "Digimon Digi-Battle Card Game"
    | "Digimon Collectible Card Game";

  // Results & Sorting
  sort?:
    | "name"
    | "power"
    | "code"
    | "color"
    | "random"
    | "level"
    | "playcost"
    | "type"
    | "new"
    | "views";
  sortdirection?: "asc" | "desc";
  limit?: number; // Result pagination/limit
}
