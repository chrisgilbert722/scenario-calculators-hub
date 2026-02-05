import type { CalculatorResult } from '../../config/calculatorSchema';

const incomeRanges: Record<string, { low: number; high: number }> = {
    low: { low: 2500, high: 3500 },
    moderate: { low: 3500, high: 5000 },
    average: { low: 5000, high: 7500 },
    high: { low: 7500, high: 12000 },
    'very-high': { low: 10000, high: 18000 },
};

export function calculateDelayedRetirement(values: Record<string, string>): CalculatorResult {
    const plannedAge = parseFloat(values['plannedRetirementAge'] ?? '65');
    const delayYears = parseFloat(values['delayedYears'] ?? '3');
    const incomeRange = incomeRanges[values['monthlyIncomeNeed'] ?? 'moderate'] ?? { low: 3500, high: 5000 };

    const actualRetireAge = plannedAge + delayYears;
    const lostMonths = delayYears * 12;
    const opportunityCostLow = lostMonths * incomeRange.low;
    const opportunityCostHigh = lostMonths * incomeRange.high;
    const annualIncomeLow = incomeRange.low * 12;
    const annualIncomeHigh = incomeRange.high * 12;

    const breakdown: CalculatorResult['breakdown'] = [];
    for (let y = 1; y <= delayYears; y++) {
        breakdown.push({ label: `Year ${y} Delayed`, valueLow: fmt(annualIncomeLow), valueHigh: fmt(annualIncomeHigh) });
    }
    breakdown.push({ label: 'Total Opportunity Cost', valueLow: fmt(opportunityCostLow), valueHigh: fmt(opportunityCostHigh) });

    return {
        low: opportunityCostLow,
        high: opportunityCostHigh,
        formattedLow: fmt(opportunityCostLow),
        formattedHigh: fmt(opportunityCostHigh),
        resultMap: {
            actualRetireAge: String(actualRetireAge),
            lostMonths: `${lostMonths} months`,
            monthlyIncome: `${fmt(incomeRange.low)} – ${fmt(incomeRange.high)}`,
        },
        breakdown,
    };
}

function fmt(n: number): string {
    return n.toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });
}
