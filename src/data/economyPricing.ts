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
    id: 'quiet_neighbourhood',
    label: 'Quiet Neighbourhood Shelf',
    multiplier: 0.75,
    minScore: 0,
    description: 'Only a couple of modest starter picks are out early in the night at friendly neighbourhood prices.',
    dillonReaction: 'Not bad at all for a couple of modest early-night picks. Give them an hour and the artisanal markups will probably triple.',
    accentColor: '#6be3b0'
  },
  {
    id: 'midnight_standard',
    label: 'Standard Midnight Shelf',
    multiplier: 1.0,
    minScore: 4,
    description: 'More crates and rare print runs roll out onto the tables at full downtown sticker price.',
    dillonReaction: 'More shelves just opened up, and the sticker prices definitely noticed.',
    accentColor: '#8ad492'
  },
  {
    id: 'artisanal_curated',
    label: 'Artisanal Curated Markup',
    multiplier: 1.25,
    minScore: 11,
    description: 'Rare occult folios and small-batch heirloom greens appear with a proud twenty-five percent boutique surcharge.',
    dillonReaction: 'Every time they roll out another rare crate, the chalk price tags creep up another five dollars.',
    accentColor: '#e8c468'
  },
  {
    id: 'boutique_surge',
    label: 'Boutique Toronno Surge',
    multiplier: 1.5,
    minScore: 22,
    description: 'Word is out that a dedicated collector is browsing the wards. Curated stock expands alongside steep midnight markups.',
    dillonReaction: 'They literally saw my damp coat coming down the block and added a fifty percent "curatorial fee."',
    accentColor: '#e89b5a'
  },
  {
    id: 'peak_gentrification',
    label: 'Peak Toronno Gentrification',
    multiplier: 1.8,
    minScore: 34,
    description: 'Full back-room vaults and ultra-rare artisanal crates are unlocked at wildly extravagant Toronno boutique prices.',
    dillonReaction: 'Peak Toronno gentrification. Every rare shelf is open now, priced like a downtown condo.',
    accentColor: '#e85d68'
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
