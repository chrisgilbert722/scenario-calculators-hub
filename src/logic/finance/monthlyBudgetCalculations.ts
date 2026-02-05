import type { CalculatorResult } from '../../config/calculatorSchema';

const variableRanges: Record<string, { low: number; high: number }> = {
    low: { low: 0.15, high: 0.25 },
    moderate: { low: 0.25, high: 0.40 },
    high: { low: 0.40, high: 0.55 },
};

const savingsRates: Record<string, { low: number; high: number }> = {
    minimal: { low: 0.05, high: 0.10 },
    moderate: { low: 0.10, high: 0.20 },
    aggressive: { low: 0.20, high: 0.30 },
};

export function calculateMonthlyBudget(values: Record<string, string>): CalculatorResult {
    const income = parseFloat(values['monthlyIncome'] ?? '5000');
    const fixed = parseFloat(values['fixedExpenses'] ?? '2000');
    const varRange = variableRanges[values['variableExpenses'] ?? 'moderate'] ?? { low: 0.25, high: 0.40 };
    const savRange = savingsRates[values['savingsTarget'] ?? 'moderate'] ?? { low: 0.10, high: 0.20 };

    const variableLow = Math.round(income * varRange.low);
    const variableHigh = Math.round(income * varRange.high);
    const savingsLow = Math.round(income * savRange.low);
    const savingsHigh = Math.round(income * savRange.high);

    const totalExpLow = fixed + variableLow + savingsLow;
    const totalExpHigh = fixed + variableHigh + savingsHigh;
    const balanceLow = income - totalExpHigh;
    const balanceHigh = income - totalExpLow;
    const discretionaryLow = Math.max(0, balanceLow);
    const discretionaryHigh = Math.max(0, balanceHigh);

    return {
        low: balanceLow,
        high: balanceHigh,
        formattedLow: fmt(balanceLow),
        formattedHigh: fmt(balanceHigh),
        resultMap: {
            totalExpenses: `${fmt(totalExpLow)} – ${fmt(totalExpHigh)}`,
            discretionary: `${fmt(discretionaryLow)} – ${fmt(discretionaryHigh)}`,
            savingsRange: `${fmt(savingsLow)} – ${fmt(savingsHigh)}`,
        },
        breakdown: [
            { label: 'Fixed Expenses', valueLow: fmt(fixed), valueHigh: fmt(fixed) },
            { label: 'Variable Expenses', valueLow: fmt(variableLow), valueHigh: fmt(variableHigh) },
            { label: 'Savings Allocation', valueLow: fmt(savingsLow), valueHigh: fmt(savingsHigh) },
            { label: 'Total Expenses', valueLow: fmt(totalExpLow), valueHigh: fmt(totalExpHigh) },
            { label: 'Remaining Balance', valueLow: fmt(balanceLow), valueHigh: fmt(balanceHigh) },
        ],
    };
}

function fmt(n: number): string {
    return n.toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });
}
