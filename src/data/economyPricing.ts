import type { SaveState } from '../types/game';

export interface EconomyProgressSnapshot {
  boundCards: number;
  wardsDiscovered: number;
  booksOwned: number;
  produceOwned?: number;
}

export type EconomyProgressInput = number | EconomyProgressSnapshot;

export interface EconomyTier {
  id: string;
  label: string;
  multiplier: number;
  minScore: number;
  description: string;
  dillonReaction: string;
  accentColor: string;
}

export interface DynamicPriceQuote {
  dollarCost: number;
  dollarDisplay: string;
  baseDollar: number;
  chickenCost: number;
  baseChicken: number;
  multiplier: number;
  tierLabel: string;
  discountPercent: number;
}

export const ECONOMY_TIERS: readonly EconomyTier[] = [
  {
    id: 'peak_inflation',
    label: 'Peak Toronno Inflation',
    multiplier: 1.75,
    minScore: 0,
    description: 'Early night markup hits hard until shopkeepers know your face. Earn poultry or run midnight errands to get started.',
    dillonReaction: 'Toronno inflation is unbelievable tonight. I have to haul half a crate of street poultry just to afford one paperback.',
    accentColor: '#e85d68'
  },
  {
    id: 'late_night_markdown',
    label: 'Late-Night Markdown',
    multiplier: 1.40,
    minScore: 3,
    description: 'Clerks recognize your wet boots from a couple wards over and trim the steepest surcharges.',
    dillonReaction: 'Still pricey, though at least the sticker shock no longer makes my knees buckle.',
    accentColor: '#e89b5a'
  },
  {
    id: 'midnight_regular',
    label: 'Midnight Regular Rate',
    multiplier: 1.15,
    minScore: 10,
    description: 'Word travels fast along Queen and Spadina. Regulars get close to the honest shelf price.',
    dillonReaction: 'Now we are talking. Walking six wards in red puddles finally earned a civilized price tag.',
    accentColor: '#e8c468'
  },
  {
    id: 'night_regular_discount',
    label: 'Toronno Night-Regular Discount',
    multiplier: 0.90,
    minScore: 20,
    description: 'Known across the midnight avenues. Clerks quietly knock ten percent off the cover price.',
    dillonReaction: 'They actually knocked money off the cover price for me. Maybe Toronno has a soft spot under the wet brick.',
    accentColor: '#8ad492'
  },
  {
    id: 'arcane_patron',
    label: 'Arcane Patron Discount',
    multiplier: 0.70,
    minScore: 34,
    description: 'Every bookseller and grocer in Toronno keeps a warm mug ready and gives you the deep patron discount.',
    dillonReaction: 'Thirty percent off across the whole city. At these prices I might finally clear out every midnight print run.',
    accentColor: '#6be3b0'
  }
];

export function computeEconomyProgress(
  state: Pick<SaveState, 'collectedCardIds' | 'discoveredDistrictIds' | 'ownedBookIds' | 'ownedProduceIds'>
): number {
  const boundCards = state.collectedCardIds?.length ?? 0;
  const wardsDiscovered = state.discoveredDistrictIds?.length ?? 1;
  const booksOwned = state.ownedBookIds?.length ?? 0;
  const produceOwned = state.ownedProduceIds?.length ?? 0;
  return normalizeEconomyProgress({
    boundCards,
    wardsDiscovered,
    booksOwned,
    produceOwned
  });
}

export function normalizeEconomyProgress(progress: EconomyProgressInput): number {
  if (typeof progress === 'number') {
    return Number.isFinite(progress) ? Math.max(0, progress) : 0;
  }
  const boundCards = Math.max(0, progress.boundCards || 0);
  const extraWards = Math.max(0, (progress.wardsDiscovered || 1) - 1);
  const booksOwned = Math.max(0, progress.booksOwned || 0);
  const produceOwned = Math.max(0, progress.produceOwned || 0);
  return Number((boundCards * 1.2 + extraWards * 0.5 + booksOwned * 1.2 + produceOwned * 0.5).toFixed(2));
}

export function getEconomyTier(progress: EconomyProgressInput): EconomyTier {
  const score = normalizeEconomyProgress(progress);
  let matched = ECONOMY_TIERS[0];
  for (const tier of ECONOMY_TIERS) {
    if (score >= tier.minScore) {
      matched = tier;
    }
  }
  return matched;
}

export function getEconomyTierLabel(progress: EconomyProgressInput): string {
  return getEconomyTier(progress).label;
}

export function parseBaseDollar(priceOrString: number | string, fallback = 20): number {
  if (typeof priceOrString === 'number') {
    return Number.isFinite(priceOrString) && priceOrString > 0 ? priceOrString : fallback;
  }
  const parsed = parseFloat(priceOrString.replace(/[^0-9.]/g, ''));
  return Number.isFinite(parsed) && parsed > 0 ? parsed : fallback;
}

export function formatDollarDisplay(amount: number): string {
  const safe = Math.max(1, Math.round(amount));
  return `$${safe}.00`;
}

export function getDynamicBookPrice(
  baseDollar: number | string,
  baseChicken: number,
  progress: EconomyProgressInput
): DynamicPriceQuote {
  const tier = getEconomyTier(progress);
  const safeBaseDollar = parseBaseDollar(baseDollar, 20);
  const safeBaseChicken = Math.max(1, Math.floor(Number.isFinite(baseChicken) ? baseChicken : 1));
  const dollarCost = Math.max(5, Math.round(safeBaseDollar * tier.multiplier));

  // Early book poultry barter tops out at 2 so a fresh player selling 1 poultry from a 3-piece errand can still barter.
  let chickenCost: number;
  if (tier.multiplier >= 1.6) {
    chickenCost = Math.max(1, Math.min(2, Math.ceil(safeBaseChicken * 1.25)));
  } else if (tier.multiplier >= 1.05) {
    chickenCost = safeBaseChicken;
  } else {
    chickenCost = Math.max(1, Math.floor(safeBaseChicken * tier.multiplier));
  }

  return {
    dollarCost,
    dollarDisplay: formatDollarDisplay(dollarCost),
    baseDollar: safeBaseDollar,
    chickenCost,
    baseChicken: safeBaseChicken,
    multiplier: tier.multiplier,
    tierLabel: tier.label,
    discountPercent: Math.round((1 - tier.multiplier) * 100)
  };
}

export function getDynamicProducePrice(
  baseDollar: number | string,
  baseChicken: number,
  progress: EconomyProgressInput
): DynamicPriceQuote {
  const tier = getEconomyTier(progress);
  const safeBaseDollar = parseBaseDollar(baseDollar, 22);
  const safeBaseChicken = Math.max(1, Math.floor(Number.isFinite(baseChicken) ? baseChicken : 1));
  const dollarCost = Math.max(5, Math.round(safeBaseDollar * tier.multiplier));

  let chickenCost: number;
  if (tier.multiplier >= 1.6) {
    chickenCost = Math.max(1, Math.min(4, Math.ceil(safeBaseChicken * 1.35)));
  } else if (tier.multiplier >= 1.25) {
    chickenCost = Math.max(1, Math.round(safeBaseChicken * 1.15));
  } else if (tier.multiplier >= 1.05) {
    chickenCost = safeBaseChicken;
  } else {
    chickenCost = Math.max(1, Math.floor(safeBaseChicken * tier.multiplier));
  }

  return {
    dollarCost,
    dollarDisplay: formatDollarDisplay(dollarCost),
    baseDollar: safeBaseDollar,
    chickenCost,
    baseChicken: safeBaseChicken,
    multiplier: tier.multiplier,
    tierLabel: tier.label,
    discountPercent: Math.round((1 - tier.multiplier) * 100)
  };
}
