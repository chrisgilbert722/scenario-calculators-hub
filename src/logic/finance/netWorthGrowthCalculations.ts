import type { CalculatorResult } from '../../config/calculatorSchema';

const returnRates: Record<string, { low: number; high: number }> = {
    conservative: { low: 0.03, high: 0.05 },
    moderate: { low: 0.05, high: 0.08 },
    aggressive: { low: 0.08, high: 0.12 },
};

export function calculateNetWorthGrowth(values: Record<string, string>): CalculatorResult {
    const assets = parseFloat(values['currentAssets'] ?? '100000');
    const liabilities = parseFloat(values['currentLiabilities'] ?? '30000');
    const monthlySavings = parseFloat(values['monthlySavings'] ?? '1000');
    const rates = returnRates[values['returnRateTier'] ?? 'moderate'] ?? { low: 0.05, high: 0.08 };

    const years = 5;
    const currentNetWorth = assets - liabilities;
    const totalContributions = monthlySavings * 12 * years;

    function simulate(annualRate: number): number {
        let balance = currentNetWorth;
        for (let y = 0; y < years; y++) {
            balance += monthlySavings * 12;
            balance *= (1 + annualRate);
        }
        return Math.round(balance);
    }

    const projLow = simulate(rates.low);
    const projHigh = simulate(rates.high);
    const baseWithContrib = currentNetWorth + totalContributions;
    const growthLow = projLow - baseWithContrib;
    const growthHigh = projHigh - baseWithContrib;

    return {
        low: projLow,
        high: projHigh,
        formattedLow: fmt(projLow),
        formattedHigh: fmt(projHigh),
        resultMap: {
            totalContributions: fmt(totalContributions),
            growthFromReturns: `${fmt(growthLow)} – ${fmt(growthHigh)}`,
            currentNetWorth: fmt(currentNetWorth),
        },
        breakdown: [
            { label: 'Current Net Worth', valueLow: fmt(currentNetWorth), valueHigh: fmt(currentNetWorth) },
            { label: 'Total Contributions (5 yr)', valueLow: fmt(totalContributions), valueHigh: fmt(totalContributions) },
            { label: 'Growth from Returns', valueLow: fmt(growthLow), valueHigh: fmt(growthHigh) },
            { label: 'Projected Net Worth', valueLow: fmt(projLow), valueHigh: fmt(projHigh) },
        ],
    };
}

function fmt(n: number): string {
    return n.toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });
}
