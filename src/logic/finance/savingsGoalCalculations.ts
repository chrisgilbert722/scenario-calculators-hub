import type { CalculatorResult } from '../../config/calculatorSchema';

const returnRanges: Record<string, { low: number; high: number }> = {
    none: { low: 0, high: 0 },
    low: { low: 0.02, high: 0.04 },
    moderate: { low: 0.04, high: 0.07 },
    high: { low: 0.06, high: 0.10 },
};

export function calculateSavingsGoal(values: Record<string, string>): CalculatorResult {
    const goal = parseFloat(values['goalAmount'] ?? '20000');
    const current = parseFloat(values['currentSavings'] ?? '2000');
    const monthly = parseFloat(values['monthlyContribution'] ?? '500');
    const rates = returnRanges[values['returnRate'] ?? 'low'] ?? { low: 0.02, high: 0.04 };

    function monthsToGoal(annualRate: number): number {
        const remaining = goal - current;
        if (remaining <= 0) return 0;
        if (monthly <= 0) return 9999;
        const monthlyRate = annualRate / 12;
        if (monthlyRate === 0) return Math.ceil(remaining / monthly);
        const months = Math.log((remaining * monthlyRate / monthly) + 1) / Math.log(1 + monthlyRate);
        return Math.ceil(months);
    }

    const monthsHigh = monthsToGoal(rates.low);
    const monthsLow = monthsToGoal(rates.high);
    const yearsLow = Math.round(monthsLow / 12 * 10) / 10;
    const yearsHigh = Math.round(monthsHigh / 12 * 10) / 10;
    const totalContribLow = monthly * monthsLow;
    const totalContribHigh = monthly * monthsHigh;
    const remaining = Math.max(0, goal - current);

    const breakdown: CalculatorResult['breakdown'] = [
        { label: 'Goal Amount', valueLow: fmt(goal), valueHigh: fmt(goal) },
        { label: 'Current Savings', valueLow: fmt(current), valueHigh: fmt(current) },
        { label: 'Remaining Needed', valueLow: fmt(remaining), valueHigh: fmt(remaining) },
        { label: 'Monthly Contribution', valueLow: fmt(monthly), valueHigh: fmt(monthly) },
        { label: 'Months to Goal', valueLow: String(monthsLow), valueHigh: String(monthsHigh) },
        { label: 'Total Contributions', valueLow: fmt(totalContribLow), valueHigh: fmt(totalContribHigh) },
    ];

    return {
        low: monthsLow,
        high: monthsHigh,
        formattedLow: `${yearsLow} yr`,
        formattedHigh: `${yearsHigh} yr`,
        resultMap: {
            monthsRange: `${monthsLow} – ${monthsHigh} months`,
            totalContrib: `${fmt(totalContribLow)} – ${fmt(totalContribHigh)}`,
            remaining: fmt(remaining),
        },
        breakdown,
    };
}

function fmt(n: number): string {
    return n.toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });
}
