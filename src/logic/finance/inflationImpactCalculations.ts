import type { CalculatorResult } from '../../config/calculatorSchema';

const inflationRanges: Record<string, { low: number; high: number }> = {
    low: { low: 0.02, high: 0.03 },
    moderate: { low: 0.03, high: 0.05 },
    average: { low: 0.04, high: 0.06 },
    high: { low: 0.06, high: 0.09 },
    'very-high': { low: 0.08, high: 0.12 },
};

export function calculateInflationImpact(values: Record<string, string>): CalculatorResult {
    const monthly = parseFloat(values['monthlyExpenses'] ?? '4000');
    const rates = inflationRanges[values['inflationRate'] ?? 'moderate'] ?? { low: 0.03, high: 0.05 };
    const years = parseFloat(values['timeHorizon'] ?? '5');

    const currentAnnual = monthly * 12;
    const futureAnnualLow = Math.round(currentAnnual * Math.pow(1 + rates.low, years));
    const futureAnnualHigh = Math.round(currentAnnual * Math.pow(1 + rates.high, years));
    const erosionLow = futureAnnualLow - currentAnnual;
    const erosionHigh = futureAnnualHigh - currentAnnual;
    const futureMonthlyLow = Math.round(monthly * Math.pow(1 + rates.low, years));
    const futureMonthlyHigh = Math.round(monthly * Math.pow(1 + rates.high, years));

    let cumulativeLow = 0;
    let cumulativeHigh = 0;
    const breakdown: CalculatorResult['breakdown'] = [];
    for (let y = 1; y <= years; y++) {
        const annLow = Math.round(currentAnnual * Math.pow(1 + rates.low, y));
        const annHigh = Math.round(currentAnnual * Math.pow(1 + rates.high, y));
        cumulativeLow += annLow - currentAnnual;
        cumulativeHigh += annHigh - currentAnnual;
        breakdown.push({ label: `Year ${y}`, valueLow: fmt(annLow), valueHigh: fmt(annHigh) });
    }

    return {
        low: erosionLow,
        high: erosionHigh,
        formattedLow: fmt(erosionLow),
        formattedHigh: fmt(erosionHigh),
        resultMap: {
            futureMonthly: `${fmt(futureMonthlyLow)} – ${fmt(futureMonthlyHigh)}`,
            cumulativeExtra: `${fmt(cumulativeLow)} – ${fmt(cumulativeHigh)}`,
            currentAnnual: fmt(currentAnnual),
        },
        breakdown,
    };
}

function fmt(n: number): string {
    return n.toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });
}
