export const priceBookRetail = {
  clear34: 33.42,
  hpb: 30.05,
  snapEdge8ftEach: 15.40,
  evoBeige: 32.31,
  evoGrey: 38.06,
  evoBlack: 42.96,
  evoWhite: 40.29,
  gatorFabricPerSf: 0.275,
  paverGoodPerSf: 7.60,
  paverBetterPerSf: 9.44,
  paverBestPerSf: 19.92,
  // Deck Materials (Avg/Sqft for ballpark)
  deckCompositeEntry: 10.00,
  deckCompositeMid: 14.00,
  deckCompositePremium: 20.00,
  framingPT: 5.00,
  railingAluminumLf: 115,
  railingGlassLf: 250,
  stairFlight: 1200
};

export const DAILY_RATE = 3000;
export const DECK_DAILY_RATE = 1200; // Based on DeckCraft Barrie rates

export interface EstimatorState {
  projectType: string | null;
  // Shared
  size: string | null;
  areaSqFt: number | null;
  // Patio Specific
  zones: string | null;
  features: string[];
  siteConditions: string[];
  accessLevel: string;
  // Deck Specific
  elevation: string | null;
  railingType: string | null;
  stairs: string | null;
  deckMaterial: string | null;
}

export function getAreaSf(state: EstimatorState) {
  const sizeSqFt: Record<string, number> = {
    small: state.projectType === 'deck' ? 144 : 250,
    medium: state.projectType === 'deck' ? 320 : 600,
    large: state.projectType === 'deck' ? 480 : 1000
  };
  
  if (state.areaSqFt && state.areaSqFt > 0) return state.areaSqFt;
  
  const base = sizeSqFt[state.size || 'medium'] || 600;
  
  if (state.projectType === 'deck') return base;

  const zoneMultiplier: Record<string, number> = {
    '1': 1.0,
    '2': 1.2,
    '3': 1.4
  };
  return base * (zoneMultiplier[state.zones || '1'] || 1.0);
}

function calculateDeck(state: EstimatorState, tier: 'good' | 'better' | 'best') {
  const area = getAreaSf(state);
  
  // 1. Materials
  const matPrice = tier === 'good' ? priceBookRetail.deckCompositeEntry : 
                   tier === 'better' ? priceBookRetail.deckCompositeMid : 
                   priceBookRetail.deckCompositePremium;
  
  const deckingCost = area * matPrice * 1.15; // 15% waste for ballpark
  const framingCost = area * priceBookRetail.framingPT;
  
  // Foundation (Helical/Piers avg)
  const footingCount = Math.ceil(area / 60); 
  const foundationCost = footingCount * (tier === 'good' ? 200 : 450);

  // Railing
  let railingCost = 0;
  if (state.railingType !== 'none') {
    const perimeter = Math.sqrt(area) * 4; // Rough square perimeter
    const lf = perimeter * 0.75; // Approx 3 sides
    const rate = state.railingType === 'glass' ? priceBookRetail.railingGlassLf : priceBookRetail.railingAluminumLf;
    railingCost = lf * rate;
  }

  // Stairs
  let stairCost = 0;
  if (state.stairs === 'flight') stairCost = priceBookRetail.stairFlight;
  if (state.stairs === 'wrap') stairCost = priceBookRetail.stairFlight * 2.5;

  const directCosts = deckingCost + framingCost + foundationCost + railingCost + stairCost;
  
  // 2. Labor
  let crewDays = area / 100; // Base 100sqft/day
  if (state.elevation === 'high') crewDays *= 1.3;
  if (state.railingType === 'glass') crewDays += 2;
  
  const laborCost = crewDays * DECK_DAILY_RATE;
  
  const subtotal = (directCosts + laborCost) * 1.25; // OH & Profit

  const roundTo500 = (val: number) => Math.round(val / 500) * 500;
  return {
    min: roundTo500(subtotal * 0.9),
    max: roundTo500(subtotal * 1.1)
  };
}

function calculatePatio(state: EstimatorState, tier: 'good' | 'better' | 'best') {
  // ... existing patio logic ...
  const areaSf = getAreaSf(state);
  const waste = { good: 0.05, better: 0.07, best: 0.10 }[tier];
  const paverPrice = tier === 'good' ? priceBookRetail.paverGoodPerSf : tier === 'better' ? priceBookRetail.paverBetterPerSf : priceBookRetail.paverBestPerSf;
  
  const materialCost = (areaSf * (1 + waste) * paverPrice) + (areaSf * 5); // Simple aggregate/poly/edge calc
  
  let days = (areaSf / (tier === 'good' ? 400 : 250)) + 2; // Simple prep/lay
  if (state.accessLevel === 'tight') days += 1;
  
  const labor = days * DAILY_RATE;
  let subtotal = materialCost + labor;
  if (areaSf < 400) subtotal *= 1.2;

  const roundTo500 = (val: number) => Math.round(val / 500) * 500;
  return {
    min: roundTo500(subtotal * 0.94),
    max: roundTo500(subtotal * 1.06)
  };
}

export function calculateEstimate(state: EstimatorState) {
  if (state.projectType === 'deck') {
    return {
      good: calculateDeck(state, 'good'),
      better: calculateDeck(state, 'better'),
      best: calculateDeck(state, 'best')
    };
  }
  
  return {
    good: calculatePatio(state, 'good'),
    better: calculatePatio(state, 'better'),
    best: calculatePatio(state, 'best')
  };
}
