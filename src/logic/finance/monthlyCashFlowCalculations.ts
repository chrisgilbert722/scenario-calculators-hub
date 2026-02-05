import type { CalculatorResult } from '../../config/calculatorSchema';

const variableRanges: Record<string, { low: number; high: number }> = {
    low: { low: 0.10, high: 0.20 },
    moderate: { low: 0.20, high: 0.35 },
    high: { low: 0.35, high: 0.50 },
    'very-high': { low: 0.45, high: 0.65 },
};

export function calculateMonthlyCashFlow(values: Record<string, string>): CalculatorResult {
    const income = parseFloat(values['monthlyIncome'] ?? '5000');
    const fixed = parseFloat(values['fixedExpenses'] ?? '2000');
    const varRange = variableRanges[values['variableExpenses'] ?? 'moderate'] ?? { low: 0.20, high: 0.35 };

    const varLow = Math.round(income * varRange.low);
    const varHigh = Math.round(income * varRange.high);
    const totalExpLow = fixed + varLow;
    const totalExpHigh = fixed + varHigh;
    const surplusLow = income - totalExpHigh;
    const surplusHigh = income - totalExpLow;
    const annualSurplusLow = surplusLow * 12;
    const annualSurplusHigh = surplusHigh * 12;

    return {
        low: surplusLow,
        high: surplusHigh,
        formattedLow: fmt(surplusLow),
        formattedHigh: fmt(surplusHigh),
        resultMap: {
            totalExpenses: `${fmt(totalExpLow)} – ${fmt(totalExpHigh)}`,
            annualSurplus: `${fmt(annualSurplusLow)} – ${fmt(annualSurplusHigh)}`,
            variableRange: `${fmt(varLow)} – ${fmt(varHigh)}`,
        },
        breakdown: [
            { label: 'Monthly Income', valueLow: fmt(income), valueHigh: fmt(income) },
            { label: 'Fixed Expenses', valueLow: fmt(fixed), valueHigh: fmt(fixed) },
            { label: 'Variable Expenses', valueLow: fmt(varLow), valueHigh: fmt(varHigh) },
            { label: 'Total Expenses', valueLow: fmt(totalExpLow), valueHigh: fmt(totalExpHigh) },
            { label: 'Monthly Cash Flow', valueLow: fmt(surplusLow), valueHigh: fmt(surplusHigh) },
            { label: 'Annual Cash Flow', valueLow: fmt(annualSurplusLow), valueHigh: fmt(annualSurplusHigh) },
        ],
    };
}

function fmt(n: number): string {
    return n.toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });
}
