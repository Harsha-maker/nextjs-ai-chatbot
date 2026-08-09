'use client';

import { HomeIcon, LineChartIcon } from './icons';
import type { ScoredMarket } from '@/lib/ai/tools/find-real-estate-deals';

interface FindRealEstateDealsOutput {
  generatedAt: string;
  criteria: {
    country: string | null;
    maxPricePerSqm: number | null;
    minPopulationGrowthPct: number | null;
    minRentalYieldPct: number | null;
  };
  matchCount: number;
  usedFallback: boolean;
  markets: ScoredMarket[];
  disclaimer: string;
}

const currency = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'EUR',
  maximumFractionDigits: 0,
});

function ScoreBar({ label, value }: { label: string; value: number }) {
  return (
    <div className="flex flex-col gap-1 min-w-20">
      <div className="flex items-center justify-between text-[10px] text-muted-foreground uppercase tracking-wide">
        <span>{label}</span>
        <span>{value}</span>
      </div>
      <div className="h-1.5 w-full rounded-full bg-muted overflow-hidden">
        <div
          className="h-full rounded-full bg-primary"
          style={{ width: `${Math.max(4, value)}%` }}
        />
      </div>
    </div>
  );
}

export function RealEstateDeals({
  result,
}: {
  result?: FindRealEstateDealsOutput;
}) {
  if (!result) {
    return (
      <div className="flex flex-col gap-4 rounded-2xl p-4 max-w-screen-toast-mobile w-full skeleton bg-muted">
        <div className="flex items-center gap-2">
          <HomeIcon size={18} />
          <div className="h-4 w-40 rounded bg-foreground/10" />
        </div>
        {Array.from({ length: 3 }).map((_, i) => (
          // biome-ignore lint/suspicious/noArrayIndexKey: static skeleton rows
          <div key={i} className="h-16 w-full rounded-xl bg-foreground/5" />
        ))}
      </div>
    );
  }

  const { markets, criteria, disclaimer, usedFallback } = result;

  return (
    <div className="flex flex-col gap-3 rounded-2xl border p-4 max-w-screen-sm w-full bg-background">
      <div className="flex items-center gap-2">
        <LineChartIcon size={18} />
        <div className="text-sm font-medium">
          Top European real estate opportunities
        </div>
      </div>

      {(criteria.country ||
        criteria.maxPricePerSqm ||
        criteria.minPopulationGrowthPct ||
        criteria.minRentalYieldPct) && (
        <div className="text-xs text-muted-foreground">
          Filters:{' '}
          {[
            criteria.country && `country = ${criteria.country}`,
            criteria.maxPricePerSqm &&
              `max price = ${currency.format(criteria.maxPricePerSqm)}/m²`,
            criteria.minPopulationGrowthPct &&
              `min pop. growth = ${criteria.minPopulationGrowthPct}%`,
            criteria.minRentalYieldPct &&
              `min yield = ${criteria.minRentalYieldPct}%`,
          ]
            .filter(Boolean)
            .join(' · ')}
          {usedFallback && ' — no exact matches, showing best markets overall'}
        </div>
      )}

      <div className="flex flex-col gap-2">
        {markets.map((market, index) => (
          <div
            key={`${market.city}-${market.country}`}
            className="flex flex-col gap-3 rounded-xl border p-3"
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                <div className="text-sm font-semibold">
                  #{index + 1} {market.city}, {market.country}
                </div>
                <div className="text-xs text-muted-foreground mt-0.5">
                  {market.notes}
                </div>
              </div>
              <div className="flex flex-col items-end shrink-0">
                <div className="text-lg font-bold leading-none">
                  {market.dealScore}
                </div>
                <div className="text-[10px] text-muted-foreground uppercase tracking-wide">
                  deal score
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-xs text-muted-foreground">
              <div>
                Pop. growth:{' '}
                <span className="text-foreground">
                  {market.populationGrowthPct}%/yr
                </span>
              </div>
              <div>
                Net migration:{' '}
                <span className="text-foreground">
                  {market.netMigrationPer1000}/1,000
                </span>
              </div>
              <div>
                Price/m²:{' '}
                <span className="text-foreground">
                  {currency.format(market.pricePerSqm)}
                </span>
              </div>
              <div>
                Price growth:{' '}
                <span className="text-foreground">
                  {market.priceGrowthYoyPct}% YoY
                </span>
              </div>
              <div>
                Rental yield:{' '}
                <span className="text-foreground">
                  {market.rentalYieldPct}%
                </span>
              </div>
              <div>
                Vacancy:{' '}
                <span className="text-foreground">{market.vacancyPct}%</span>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-1">
              <ScoreBar label="Growth" value={market.growthScore} />
              <ScoreBar
                label="Affordability"
                value={market.affordabilityScore}
              />
              <ScoreBar label="Yield" value={market.yieldScore} />
              <ScoreBar label="Tightness" value={market.tightnessScore} />
            </div>
          </div>
        ))}
      </div>

      <div className="text-[11px] text-muted-foreground border-t pt-2">
        {disclaimer}
      </div>
    </div>
  );
}
