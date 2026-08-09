import { tool } from 'ai';
import { z } from 'zod';
import { EUROPE_MARKET_DATA, type MarketDatum } from './real-estate-data';

export interface ScoredMarket extends MarketDatum {
  /** 0-100 composite score: higher = stronger growth-driven deal opportunity */
  dealScore: number;
  growthScore: number;
  affordabilityScore: number;
  yieldScore: number;
  tightnessScore: number;
}

function normalize(value: number, min: number, max: number) {
  if (max === min) return 50;
  const pct = ((value - min) / (max - min)) * 100;
  return Math.max(0, Math.min(100, pct));
}

export function scoreMarkets(markets: MarketDatum[]): ScoredMarket[] {
  const growthValues = markets.map(
    (m) => m.populationGrowthPct + m.netMigrationPer1000 / 10,
  );
  const priceValues = markets.map((m) => m.pricePerSqm);
  const yieldValues = markets.map((m) => m.rentalYieldPct);
  const tightnessValues = markets.map((m) => m.newSupplyPer1000 - m.vacancyPct);

  const growthMin = Math.min(...growthValues);
  const growthMax = Math.max(...growthValues);
  const priceMin = Math.min(...priceValues);
  const priceMax = Math.max(...priceValues);
  const yieldMin = Math.min(...yieldValues);
  const yieldMax = Math.max(...yieldValues);
  const tightnessMin = Math.min(...tightnessValues);
  const tightnessMax = Math.max(...tightnessValues);

  return markets.map((market, i) => {
    const growthScore = normalize(growthValues[i], growthMin, growthMax);
    // Cheaper relative price per sqm = higher affordability score
    const affordabilityScore =
      100 - normalize(priceValues[i], priceMin, priceMax);
    const yieldScore = normalize(yieldValues[i], yieldMin, yieldMax);
    // Low vacancy + supply struggling to keep up with growth = tighter market
    const tightnessScore =
      100 - normalize(tightnessValues[i], tightnessMin, tightnessMax);

    const dealScore =
      growthScore * 0.35 +
      affordabilityScore * 0.25 +
      yieldScore * 0.2 +
      tightnessScore * 0.2;

    return {
      ...market,
      dealScore: Math.round(dealScore * 10) / 10,
      growthScore: Math.round(growthScore),
      affordabilityScore: Math.round(affordabilityScore),
      yieldScore: Math.round(yieldScore),
      tightnessScore: Math.round(tightnessScore),
    };
  });
}

export const findRealEstateDeals = tool({
  description:
    'Screen European real estate markets for good deal opportunities in cities/regions ' +
    'where population is growing and housing demand is outpacing supply. Ranks markets ' +
    'using a composite score based on population growth & net migration, price affordability, ' +
    'rental yield, and market tightness (low vacancy / constrained new supply). Uses a curated ' +
    'reference dataset (not live listings) — good for identifying which markets to research further.',
  inputSchema: z.object({
    country: z
      .string()
      .optional()
      .describe(
        'Optional country name to filter results to, e.g. "Poland". Omit to search all of Europe.',
      ),
    maxPricePerSqm: z
      .number()
      .optional()
      .describe('Optional maximum average price per square meter in EUR.'),
    minPopulationGrowthPct: z
      .number()
      .optional()
      .describe(
        'Optional minimum average annual population growth percentage.',
      ),
    minRentalYieldPct: z
      .number()
      .optional()
      .describe('Optional minimum gross rental yield percentage.'),
    limit: z
      .number()
      .int()
      .min(1)
      .max(20)
      .optional()
      .describe('Maximum number of markets to return, default 8.'),
  }),
  execute: async ({
    country,
    maxPricePerSqm,
    minPopulationGrowthPct,
    minRentalYieldPct,
    limit = 8,
  }) => {
    const filtered = EUROPE_MARKET_DATA.filter((market) => {
      if (
        country &&
        market.country.toLowerCase() !== country.toLowerCase().trim()
      ) {
        return false;
      }
      if (maxPricePerSqm !== undefined && market.pricePerSqm > maxPricePerSqm) {
        return false;
      }
      if (
        minPopulationGrowthPct !== undefined &&
        market.populationGrowthPct < minPopulationGrowthPct
      ) {
        return false;
      }
      if (
        minRentalYieldPct !== undefined &&
        market.rentalYieldPct < minRentalYieldPct
      ) {
        return false;
      }
      return true;
    });

    const pool = filtered.length > 0 ? filtered : EUROPE_MARKET_DATA;
    const scored = scoreMarkets(pool)
      .sort((a, b) => b.dealScore - a.dealScore)
      .slice(0, limit);

    return {
      generatedAt: new Date().toISOString(),
      criteria: {
        country: country ?? null,
        maxPricePerSqm: maxPricePerSqm ?? null,
        minPopulationGrowthPct: minPopulationGrowthPct ?? null,
        minRentalYieldPct: minRentalYieldPct ?? null,
      },
      matchCount: filtered.length,
      usedFallback: filtered.length === 0,
      markets: scored,
      disclaimer:
        'Reference dataset with approximate figures for research/screening purposes only. ' +
        'Verify against live sources (Eurostat, national land registries, local listings) before ' +
        'making any investment decision. Not financial advice.',
    };
  },
});
