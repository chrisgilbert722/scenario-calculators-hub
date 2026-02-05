import type { CalculatorResult } from '../../config/calculatorSchema';

const formulaTiers: Record<string, [number, number]> = {
    standard: [1, 2],
    generous: [2, 4],
    executive: [3, 6],
    minimal: [0.5, 1],
};

const stateMultipliers: Record<string, number> = {
    CA: 1.05, NY: 1.05, MA: 1.03, IL: 1.02, WA: 1.03,
    NJ: 1.02, CT: 1.02, CO: 1.01, TX: 1.0, FL: 1.0,
    PA: 1.0, OH: 1.0, GA: 1.0, NC: 1.0, MI: 1.0, OTHER: 1.0,
};

export function calculateSeverance(values: Record<string, string>): CalculatorResult {
    const salary = parseFloat(values['annualSalary'] ?? '75000');
    const yearsEmployed = parseFloat(values['yearsEmployed'] ?? '5');
    const tier = formulaTiers[values['formulaTier'] ?? 'standard'] ?? [1, 2];
    const stateMult = stateMultipliers[values['state'] ?? 'OTHER'] ?? 1.0;
    const includeBonus = values['includeBonus'] === 'yes';

    const weeklyPay = salary / 52;
    const bonusMult = includeBonus ? 1.12 : 1.0;
    const weeksLow = tier[0] * yearsEmployed;
    const weeksHigh = tier[1] * yearsEmployed;

    const sevLow = Math.round(weeklyPay * weeksLow * bonusMult * stateMult);
    const sevHigh = Math.round(weeklyPay * weeksHigh * bonusMult * stateMult);

    return {
        low: sevLow,
        high: sevHigh,
        formattedLow: fmt(sevLow),
        formattedHigh: fmt(sevHigh),
        resultMap: {
            weeksRange: `${weeksLow} – ${weeksHigh} weeks`,
            weeklyRate: fmt(Math.round(weeklyPay)),
            bonusAdj: includeBonus ? '+12%' : 'None',
        },
        breakdown: [
            { label: 'Annual Salary', valueLow: fmt(salary), valueHigh: fmt(salary) },
            { label: 'Weekly Pay Rate', valueLow: fmt(Math.round(weeklyPay)), valueHigh: fmt(Math.round(weeklyPay)) },
            { label: 'Years of Employment', valueLow: String(yearsEmployed), valueHigh: String(yearsEmployed) },
            { label: 'Weeks per Year of Service', valueLow: String(tier[0]), valueHigh: String(tier[1]) },
            { label: 'Total Weeks of Severance', valueLow: String(weeksLow), valueHigh: String(weeksHigh) },
            { label: 'Bonus Adjustment', valueLow: includeBonus ? '+12%' : 'None', valueHigh: includeBonus ? '+12%' : 'None' },
            { label: 'State Adjustment', valueLow: `×${stateMult.toFixed(2)}`, valueHigh: `×${stateMult.toFixed(2)}` },
        ],
    };
}

function fmt(n: number): string {
    return n.toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });
}
