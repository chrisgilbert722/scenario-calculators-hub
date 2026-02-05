import type { CalculatorResult } from '../../config/calculatorSchema';

const emergencyRanges: Record<string, { low: number; high: number }> = {
    minor: { low: 500, high: 2000 },
    moderate: { low: 2000, high: 5000 },
    major: { low: 5000, high: 15000 },
    severe: { low: 10000, high: 30000 },
    catastrophic: { low: 25000, high: 75000 },
};

export function calculateEmergencyCoverage(values: Record<string, string>): CalculatorResult {
    const costRange = emergencyRanges[values['emergencyCost'] ?? 'moderate'] ?? { low: 2000, high: 5000 };
    const savings = parseFloat(values['availableSavings'] ?? '5000');

    const gapLow = costRange.low - savings;
    const gapHigh = costRange.high - savings;
    const coveragePctLow = costRange.high > 0 ? Math.round((savings / costRange.high) * 100) : 100;
    const coveragePctHigh = costRange.low > 0 ? Math.min(100, Math.round((savings / costRange.low) * 100)) : 100;
    const monthsOfExpLow = Math.round(savings / (costRange.high / 3) * 10) / 10;
    const monthsOfExpHigh = costRange.low > 0 ? Math.round(savings / (costRange.low / 3) * 10) / 10 : 99;

    return {
        low: gapLow,
        high: gapHigh,
        formattedLow: fmt(gapLow),
        formattedHigh: fmt(gapHigh),
        resultMap: {
            coveragePct: `${coveragePctLow}% – ${coveragePctHigh}%`,
            monthsCovered: `${monthsOfExpLow} – ${monthsOfExpHigh} mo`,
            savings: fmt(savings),
        },
        breakdown: [
            { label: 'Emergency Cost (Low)', valueLow: fmt(costRange.low), valueHigh: fmt(costRange.low) },
            { label: 'Emergency Cost (High)', valueLow: fmt(costRange.high), valueHigh: fmt(costRange.high) },
            { label: 'Available Savings', valueLow: fmt(savings), valueHigh: fmt(savings) },
            { label: 'Gap / Surplus (Low)', valueLow: fmt(gapLow), valueHigh: fmt(gapLow) },
            { label: 'Gap / Surplus (High)', valueLow: fmt(gapHigh), valueHigh: fmt(gapHigh) },
            { label: 'Coverage %', valueLow: `${coveragePctLow}%`, valueHigh: `${coveragePctHigh}%` },
        ],
    };
}

function fmt(n: number): string {
    return n.toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });
}
