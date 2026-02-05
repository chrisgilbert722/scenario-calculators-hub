import type { CalculatorResult } from '../../config/calculatorSchema';

const incomeRanges: Record<string, number> = { low: 3000, moderate: 5000, average: 7000, high: 10000, 'very-high': 15000 };
const expenseRanges: Record<string, { low: number; high: number }> = {
    low: { low: 0.40, high: 0.55 },
    moderate: { low: 0.55, high: 0.70 },
    high: { low: 0.70, high: 0.85 },
    'very-high': { low: 0.80, high: 0.95 },
};
const savingsRanges: Record<string, { low: number; high: number }> = {
    none: { low: 0, high: 0.02 },
    low: { low: 0.02, high: 0.08 },
    moderate: { low: 0.08, high: 0.15 },
    high: { low: 0.15, high: 0.25 },
    'very-high': { low: 0.25, high: 0.40 },
};
const debtLevels: Record<string, { low: number; high: number }> = {
    none: { low: 0, high: 5 },
    low: { low: 5, high: 15 },
    moderate: { low: 15, high: 30 },
    high: { low: 30, high: 50 },
    'very-high': { low: 45, high: 70 },
};

export function calculateFinancialHealth(values: Record<string, string>): CalculatorResult {
    const _income = incomeRanges[values['income'] ?? 'moderate'] ?? 5000; void _income;
    const expRange = expenseRanges[values['expenses'] ?? 'moderate'] ?? { low: 0.55, high: 0.70 };
    const savRange = savingsRanges[values['savingsRate'] ?? 'moderate'] ?? { low: 0.08, high: 0.15 };
    const debtRange = debtLevels[values['debtLevel'] ?? 'moderate'] ?? { low: 15, high: 30 };

    // Score: 0-100 based on inverse expense ratio, savings rate, inverse debt
    const expScoreLow = Math.max(0, (1 - expRange.high) * 30);
    const expScoreHigh = Math.max(0, (1 - expRange.low) * 30);
    const savScoreLow = savRange.low * 200;
    const savScoreHigh = Math.min(35, savRange.high * 200);
    const debtScoreLow = Math.max(0, 35 - debtRange.high);
    const debtScoreHigh = Math.max(0, 35 - debtRange.low);

    const scoreLow = Math.round(expScoreLow + savScoreLow + debtScoreLow);
    const scoreHigh = Math.round(expScoreHigh + savScoreHigh + debtScoreHigh);
    const bounded = (n: number) => Math.max(0, Math.min(100, n));

    const ratingLow = bounded(scoreLow);
    const ratingHigh = bounded(scoreHigh);

    function label(score: number): string {
        if (score >= 80) return 'Excellent';
        if (score >= 60) return 'Good';
        if (score >= 40) return 'Fair';
        if (score >= 20) return 'Needs Improvement';
        return 'Critical';
    }

    return {
        low: ratingLow,
        high: ratingHigh,
        formattedLow: `${ratingLow}/100`,
        formattedHigh: `${ratingHigh}/100`,
        resultMap: {
            ratingLabel: `${label(ratingLow)} – ${label(ratingHigh)}`,
            expenseRatio: `${Math.round(expRange.low * 100)}% – ${Math.round(expRange.high * 100)}%`,
            savingsRate: `${Math.round(savRange.low * 100)}% – ${Math.round(savRange.high * 100)}%`,
        },
        breakdown: [
            { label: 'Expense Ratio Score', valueLow: String(Math.round(expScoreLow)), valueHigh: String(Math.round(expScoreHigh)) },
            { label: 'Savings Rate Score', valueLow: String(Math.round(savScoreLow)), valueHigh: String(Math.round(savScoreHigh)) },
            { label: 'Debt Level Score', valueLow: String(Math.round(debtScoreLow)), valueHigh: String(Math.round(debtScoreHigh)) },
            { label: 'Total Health Score', valueLow: String(ratingLow), valueHigh: String(ratingHigh) },
            { label: 'Rating', valueLow: label(ratingLow), valueHigh: label(ratingHigh) },
        ],
    };
}
