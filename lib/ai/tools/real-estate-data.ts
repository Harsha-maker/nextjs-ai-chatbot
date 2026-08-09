// Curated snapshot of European metro/regional real estate + demographic
// indicators. This is illustrative reference data (not a live feed) used to
// screen markets where population growth is outpacing housing supply.
// Figures are approximate, order-of-magnitude estimates for demonstration
// purposes and should be verified against live sources (Eurostat, national
// land registries, Numbeo, etc.) before making any investment decision.

export interface MarketDatum {
  city: string;
  country: string;
  /** Average annual population growth rate over the last 5 years, in % */
  populationGrowthPct: number;
  /** Net migration per 1,000 residents per year (proxy for demand inflow) */
  netMigrationPer1000: number;
  /** Average asking price per square meter, in EUR */
  pricePerSqm: number;
  /** Year-over-year change in price per sqm, in % */
  priceGrowthYoyPct: number;
  /** Gross residential rental yield, in % */
  rentalYieldPct: number;
  /** New housing permits/completions per 1,000 residents per year (supply proxy) */
  newSupplyPer1000: number;
  /** Vacancy rate, in % (lower = tighter market = more demand pressure) */
  vacancyPct: number;
  notes: string;
}

export const EUROPE_MARKET_DATA: MarketDatum[] = [
  {
    city: 'Warsaw',
    country: 'Poland',
    populationGrowthPct: 1.8,
    netMigrationPer1000: 14,
    pricePerSqm: 3600,
    priceGrowthYoyPct: 12,
    rentalYieldPct: 5.8,
    newSupplyPer1000: 4.2,
    vacancyPct: 2.1,
    notes:
      'Strong tech/services job growth and large inflow of Ukrainian and regional migrants; construction lagging demand.',
  },
  {
    city: 'Krakow',
    country: 'Poland',
    populationGrowthPct: 1.5,
    netMigrationPer1000: 12,
    pricePerSqm: 3300,
    priceGrowthYoyPct: 10,
    rentalYieldPct: 6.0,
    newSupplyPer1000: 4.0,
    vacancyPct: 2.3,
    notes:
      'Major IT/BPO hub with large student population driving rental demand.',
  },
  {
    city: 'Wroclaw',
    country: 'Poland',
    populationGrowthPct: 1.6,
    netMigrationPer1000: 13,
    pricePerSqm: 3100,
    priceGrowthYoyPct: 9,
    rentalYieldPct: 6.1,
    newSupplyPer1000: 4.5,
    vacancyPct: 2.5,
    notes:
      'Fast-growing manufacturing and R&D center attracting young professionals.',
  },
  {
    city: 'Tirana',
    country: 'Albania',
    populationGrowthPct: 2.1,
    netMigrationPer1000: 9,
    pricePerSqm: 1600,
    priceGrowthYoyPct: 15,
    rentalYieldPct: 6.5,
    newSupplyPer1000: 6.0,
    vacancyPct: 4.0,
    notes:
      'Rapid urbanization from internal migration and tourism-linked demand; still low entry price.',
  },
  {
    city: 'Belgrade',
    country: 'Serbia',
    populationGrowthPct: 1.2,
    netMigrationPer1000: 10,
    pricePerSqm: 2600,
    priceGrowthYoyPct: 11,
    rentalYieldPct: 6.3,
    newSupplyPer1000: 3.8,
    vacancyPct: 2.8,
    notes:
      'IT/outsourcing boom and relocation inflow (including remote workers) pushing rents up.',
  },
  {
    city: 'Lisbon',
    country: 'Portugal',
    populationGrowthPct: 1.1,
    netMigrationPer1000: 11,
    pricePerSqm: 5200,
    priceGrowthYoyPct: 7,
    rentalYieldPct: 4.8,
    newSupplyPer1000: 1.8,
    vacancyPct: 1.6,
    notes:
      'Persistent foreign demand and remote-worker inflow against constrained new supply.',
  },
  {
    city: 'Porto',
    country: 'Portugal',
    populationGrowthPct: 0.9,
    netMigrationPer1000: 9,
    pricePerSqm: 3600,
    priceGrowthYoyPct: 8,
    rentalYieldPct: 5.5,
    newSupplyPer1000: 2.2,
    vacancyPct: 1.9,
    notes:
      'Cheaper alternative to Lisbon capturing overflow demand from students and remote workers.',
  },
  {
    city: 'Valencia',
    country: 'Spain',
    populationGrowthPct: 1.3,
    netMigrationPer1000: 12,
    pricePerSqm: 2600,
    priceGrowthYoyPct: 10,
    rentalYieldPct: 5.4,
    newSupplyPer1000: 2.6,
    vacancyPct: 2.0,
    notes:
      'Growing digital-nomad and domestic relocation hub with prices still below Madrid/Barcelona.',
  },
  {
    city: 'Malaga',
    country: 'Spain',
    populationGrowthPct: 1.4,
    netMigrationPer1000: 13,
    pricePerSqm: 3400,
    priceGrowthYoyPct: 11,
    rentalYieldPct: 5.1,
    newSupplyPer1000: 2.4,
    vacancyPct: 1.7,
    notes:
      'Tech-hub push ("Malaga Valley") plus lifestyle migration; tight coastal supply.',
  },
  {
    city: 'Tallinn',
    country: 'Estonia',
    populationGrowthPct: 1.0,
    netMigrationPer1000: 8,
    pricePerSqm: 3000,
    priceGrowthYoyPct: 6,
    rentalYieldPct: 5.6,
    newSupplyPer1000: 3.4,
    vacancyPct: 2.6,
    notes: 'Digital-first economy attracting startups and skilled migrants.',
  },
  {
    city: 'Vilnius',
    country: 'Lithuania',
    populationGrowthPct: 1.2,
    netMigrationPer1000: 9,
    pricePerSqm: 2500,
    priceGrowthYoyPct: 9,
    rentalYieldPct: 5.9,
    newSupplyPer1000: 3.6,
    vacancyPct: 2.4,
    notes:
      'Fintech and shared-services growth drawing young professionals from the region.',
  },
  {
    city: 'Bucharest',
    country: 'Romania',
    populationGrowthPct: 0.8,
    netMigrationPer1000: 7,
    pricePerSqm: 1700,
    priceGrowthYoyPct: 8,
    rentalYieldPct: 6.4,
    newSupplyPer1000: 3.0,
    vacancyPct: 2.9,
    notes: 'Large IT workforce and low entry prices relative to income growth.',
  },
  {
    city: 'Dublin',
    country: 'Ireland',
    populationGrowthPct: 1.5,
    netMigrationPer1000: 15,
    pricePerSqm: 5400,
    priceGrowthYoyPct: 5,
    rentalYieldPct: 5.2,
    newSupplyPer1000: 1.5,
    vacancyPct: 0.9,
    notes:
      'Severe structural undersupply against strong multinational-led migration; very tight vacancy.',
  },
  {
    city: 'Utrecht',
    country: 'Netherlands',
    populationGrowthPct: 1.0,
    netMigrationPer1000: 8,
    pricePerSqm: 5300,
    priceGrowthYoyPct: 6,
    rentalYieldPct: 4.2,
    newSupplyPer1000: 1.6,
    vacancyPct: 1.0,
    notes:
      'Chronic Dutch housing shortage; strong university and employment draw.',
  },
  {
    city: 'Poznan',
    country: 'Poland',
    populationGrowthPct: 1.1,
    netMigrationPer1000: 9,
    pricePerSqm: 2900,
    priceGrowthYoyPct: 8,
    rentalYieldPct: 5.9,
    newSupplyPer1000: 3.9,
    vacancyPct: 2.7,
    notes: 'Logistics and manufacturing hub with steady population inflow.',
  },
  {
    city: 'Sofia',
    country: 'Bulgaria',
    populationGrowthPct: 0.7,
    netMigrationPer1000: 6,
    pricePerSqm: 1500,
    priceGrowthYoyPct: 9,
    rentalYieldPct: 6.6,
    newSupplyPer1000: 3.2,
    vacancyPct: 3.1,
    notes: 'Cheapest EU capital by price/sqm with rising IT-sector wages.',
  },
];
