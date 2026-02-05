import type { CalculatorResult } from '../../config/calculatorSchema';

const increaseRanges: Record<string, { low: number; high: number }> = {
    low: { low: 0.02, high: 0.04 },
    moderate: { low: 0.04, high: 0.08 },
    average: { low: 0.06, high: 0.10 },
    high: { low: 0.08, high: 0.14 },
    'very-high': { low: 0.12, high: 0.18 },
};

export function calculateSubscriptionInflation(values: Record<string, string>): CalculatorResult {
    const monthly = parseFloat(values['monthlySubscriptions'] ?? '100');
    const rates = increaseRanges[values['annualIncrease'] ?? 'moderate'] ?? { low: 0.04, high: 0.08 };
    const years = parseFloat(values['timeHorizon'] ?? '5');

    let totalLow = 0;
    let totalHigh = 0;
    const breakdown: CalculatorResult['breakdown'] = [];

    for (let y = 1; y <= years; y++) {
        const yLow = Math.round(monthly * Math.pow(1 + rates.low, y) * 12);
        const yHigh = Math.round(monthly * Math.pow(1 + rates.high, y) * 12);
        totalLow += yLow;
        totalHigh += yHigh;
        breakdown.push({ label: `Year ${y}`, valueLow: fmt(yLow), valueHigh: fmt(yHigh) });
    }

    const baseCost = monthly * 12 * years;
    const impactLow = totalLow - baseCost;
    const impactHigh = totalHigh - baseCost;
    const endMonthlyLow = Math.round(monthly * Math.pow(1 + rates.low, years));
    const endMonthlyHigh = Math.round(monthly * Math.pow(1 + rates.high, years));

    return {
        low: totalLow,
        high: totalHigh,
        formattedLow: fmt(totalLow),
        formattedHigh: fmt(totalHigh),
        resultMap: {
            inflationImpact: `${fmt(impactLow)} – ${fmt(impactHigh)}`,
            endMonthly: `${fmt(endMonthlyLow)} – ${fmt(endMonthlyHigh)}`,
            baseCost: fmt(baseCost),
        },
        breakdown,
    };
}

function fmt(n: number): string {
    return n.toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });
}
