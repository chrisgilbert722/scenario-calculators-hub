import type { CalculatorResult } from '../../config/calculatorSchema';

const ranges: Record<string, Record<string, [number, number]>> = {
    housing: { low: [600, 1000], moderate: [1000, 1800], average: [1500, 2500], high: [2500, 4000], 'very-high': [4000, 6500] },
    utilities: { low: [150, 250], moderate: [250, 400], average: [350, 550], high: [500, 800] },
    food: { low: [300, 500], moderate: [500, 800], average: [700, 1100], high: [1000, 1600] },
    transport: { low: [100, 300], moderate: [300, 600], average: [500, 900], high: [800, 1400] },
};

function getRange(cat: string, tier: string): [number, number] {
    return ranges[cat]?.[tier] ?? [0, 0];
}

export function calculateAnnualHouseholdCost(values: Record<string, string>): CalculatorResult {
    const cats: { key: string; label: string; field: string }[] = [
        { key: 'housing', label: 'Housing', field: 'housingCost' },
        { key: 'utilities', label: 'Utilities', field: 'utilities' },
        { key: 'food', label: 'Food & Groceries', field: 'food' },
        { key: 'transport', label: 'Transportation', field: 'transport' },
    ];

    let totalLow = 0;
    let totalHigh = 0;
    const breakdown: CalculatorResult['breakdown'] = [];

    for (const cat of cats) {
        const [lo, hi] = getRange(cat.key, values[cat.field] ?? 'moderate');
        totalLow += lo;
        totalHigh += hi;
        breakdown.push({ label: cat.label, valueLow: fmt(lo * 12), valueHigh: fmt(hi * 12) });
    }

    const annualLow = totalLow * 12;
    const annualHigh = totalHigh * 12;

    return {
        low: annualLow,
        high: annualHigh,
        formattedLow: fmt(annualLow),
        formattedHigh: fmt(annualHigh),
        resultMap: {
            monthlyLow: fmt(totalLow),
            monthlyHigh: fmt(totalHigh),
            categories: String(cats.length),
        },
        breakdown,
    };
}

function fmt(n: number): string {
    return n.toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });
}
