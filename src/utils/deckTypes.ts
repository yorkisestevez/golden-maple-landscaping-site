export type DeckType = 'Attached' | 'Freestanding' | 'Floating' | 'Add-on';
export type Municipality = 'Toronto' | 'Barrie' | 'Simcoe County' | 'Burlington-Oakville' | 'Rural-Other';
export type SiteType = 'Standard' | 'Waterfront-Lakefront' | 'Hillside' | 'Urban Tight' | 'Island-Ferry';
export type SoilCondition = 'Unknown' | 'Sandy' | 'Clay' | 'Shallow Bedrock' | 'Fill';
export type BuildSeason = 'Spring-Summer' | 'Fall' | 'Winter';
export type IntendedLoad = 'Standard' | 'Heavy';
export type DeckShape = 'Rectangle' | 'L-Shape' | 'Multi-corner' | 'Curved';
export type BoardPattern = 'Straight' | 'Diagonal' | 'Picture Frame' | 'Herringbone';
export type RailingType = 'None' | 'Wood Picket' | 'Aluminum' | 'Cable' | 'Glass Panels' | 'Trex Select' | 'Trex Transcend' | 'Fortress AL13' | 'TT Classic' | 'TT Impression';
export type StairType = 'Straight' | 'Winder' | 'Landing';

export type FoundationType = 'Concrete Piers' | 'Helical Piles' | 'Deck Blocks';

export interface LightingProduct {
  id: string;
  name: string;
  category: 'Transformer' | 'Recessed' | 'Surface' | 'Bollard' | 'Accessory';
  cost: number;
  laborCost: number;
  description?: string;
}

export const INLITE_PRODUCTS: LightingProduct[] = [
  { id: 'hub50', name: 'HUB-50', category: 'Transformer', cost: 265, laborCost: 150, description: '50W Standard Transformer' },
  { id: 'hub100', name: 'HUB-100', category: 'Transformer', cost: 315, laborCost: 150, description: '100W Standard Transformer' },
  { id: 'smart_hub150', name: 'SMART HUB-150', category: 'Transformer', cost: 645, laborCost: 185, description: '150W Bluetooth Smart Transformer' },
  { id: 'puck', name: 'PUCK (Dark)', category: 'Recessed', cost: 55, laborCost: 55, description: '22mm Recessed Deck Light' },
  { id: 'fusion', name: 'FUSION', category: 'Recessed', cost: 65, laborCost: 55, description: '60mm Integrated Deck Light' },
  { id: 'hyve', name: 'HYVE', category: 'Recessed', cost: 58, laborCost: 55, description: 'Subtle 60mm Recessed Light' },
  { id: 'evo_hyde', name: 'EVO HYDE', category: 'Surface', cost: 145, laborCost: 65, description: 'Linear Under-cap Light' },
  { id: 'wedge', name: 'WEDGE', category: 'Surface', cost: 75, laborCost: 65, description: 'Surface Mounted Wall/Stair Light' },
  { id: 'blink', name: 'BLINK', category: 'Surface', cost: 85, laborCost: 65, description: 'Compact Surface Light' },
  { id: 'ace', name: 'ACE Bollard', category: 'Bollard', cost: 185, laborCost: 75, description: 'Directional Path Light' },
  { id: 'liv', name: 'LIV Bollard', category: 'Bollard', cost: 165, laborCost: 75, description: '360 Degree Path Light' },
  { id: 'scope', name: 'SCOPE Spotlight', category: 'Bollard', cost: 125, laborCost: 75, description: 'Accent Spotlight' },
  { id: 'smart_move', name: 'SMART MOVE', category: 'Accessory', cost: 125, laborCost: 45, description: 'Wireless Motion Sensor' },
  { id: 'smart_bridge', name: 'SMART BRIDGE', category: 'Accessory', cost: 245, laborCost: 85, description: 'Wi-Fi Bridge for Remote Control' },
  { id: 'smart_extender', name: 'SMART EXTENDER', category: 'Accessory', cost: 95, laborCost: 25, description: 'Bluetooth Range Extender' },
  { id: 'cable_14_2', name: '14/2 Cable (100ft)', category: 'Accessory', cost: 185, laborCost: 0, description: 'Standard Low Voltage Cable' },
  { id: 'cable_12_2', name: '12/2 Cable (100ft)', category: 'Accessory', cost: 245, laborCost: 0, description: 'Heavy Duty Low Voltage Cable' },
];

export interface DeckData {
  deckType: DeckType;
  municipality: Municipality;
  siteType: SiteType;
  soilCondition: SoilCondition;
  buildSeason: BuildSeason;
  intendedLoad: IntendedLoad;
  foundation: FoundationType;
  width: number;
  length: number;
  height: number;
  cutoutWidth: number;
  cutoutLength: number;
  width2: number;
  length2: number;
  height2: number;
  cutoutWidth2: number;
  cutoutLength2: number;
  shape: DeckShape;
  levels: number;
  pattern: BoardPattern;
  deckingMaterial: string;
  framingSize: '2x8' | '2x10' | '2x12';
  boardWidth: 5.5 | 3.5;
  joistSpacing: 12 | 16;
  fasteningSystem: 'Face' | 'Hidden';
  pictureFrameRows: 0 | 1 | 2;
  hasInlay: boolean;
  inlayLf: number;
  railingType: RailingType;
  railingLf: number;
  stairFlights: number;
  stairWidth: number;
  stairType: StairType;
  lightingSystem: {
    selectedItems: { productId: string; qty: number }[];
    wireDistance: number;
  };
  benchLf: number;
  privacySqft: number;
  hasDrainage: boolean;
  hasDemo: boolean;
  pergolaSqft: number;
}

export const MATERIAL_TIERS = [
  { id: 'pine', name: 'PT Pine 5/4×6', costPerSqft: 3.25, isComposite: false },
  { id: 'cedar', name: 'Western Red Cedar 5/4×6', costPerSqft: 6.50, isComposite: false },
  { id: 'trex_enhance', name: 'Trex Enhance', costPerSqft: 9.84, isComposite: true },
  { id: 'trex_select', name: 'Trex Select', costPerSqft: 13.07, isComposite: true },
  { id: 'trex_transcend', name: 'Trex Transcend', costPerSqft: 20.34, isComposite: true },
  { id: 'deck_vista', name: 'Deckorators Vista', costPerSqft: 14.00, isComposite: true },
  { id: 'tt_terrain', name: 'TimberTech Terrain', costPerSqft: 11.50, isComposite: true },
  { id: 'tt_vintage', name: 'TimberTech Vintage (PVC)', costPerSqft: 23.00, isComposite: true },
];

export const WASTE_FACTORS: Record<BoardPattern, number> = {
  'Straight': 1.10,
  'Diagonal': 1.18,
  'Picture Frame': 1.22,
  'Herringbone': 1.25,
};

export const CREW_DAY_RATES: Record<Municipality, number> = {
  'Toronto': 1350,
  'Barrie': 1180,
  'Simcoe County': 1220,
  'Burlington-Oakville': 1220,
  'Rural-Other': 1220,
};

export const PERMIT_FEES: Record<Municipality, number> = {
  'Toronto': 215,
  'Barrie': 225,
  'Simcoe County': 200,
  'Burlington-Oakville': 280,
  'Rural-Other': 175,
};

export const RAILING_COSTS: Record<string, any> = {
  'Wood Picket': { material: 35, install: 45, spacing: 6, postCost: 45 },
  'Aluminum': { material: 60, install: 55, spacing: 6, postCost: 95 },
  'Cable': { material: 90, install: 90, spacing: 4, postCost: 120 },
  'Glass Panels': { material: 160, install: 95, spacing: 3, postCost: 150 },
  'Trex Select': { material: 40, install: 55, spacing: 8, postCost: 95 },
  'Trex Transcend': { material: 75, install: 65, spacing: 8, postCost: 145 },
};

export const STAIR_TREAD_COSTS: Record<string, number> = {
  'pine': 24,
  'cedar': 40,
  'composite': 85,
};

export const LABOR_RATES_2026 = {
  construction: {
    standardDeckingBase: 30,
    standardDeckingMax: 45,
    structuralTieIn: 850,
    specialtyFramingSingle: 15,
    specialtyFramingDouble: 25,
  }
};
