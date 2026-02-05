import type { CalculatorResult } from '../../config/calculatorSchema';

const interestRanges: Record<string, { low: number; high: number }> = {
    low: { low: 0.04, high: 0.08 },
    moderate: { low: 0.08, high: 0.14 },
    high: { low: 0.14, high: 0.22 },
    'very-high': { low: 0.20, high: 0.30 },
};

export function calculateDebtPayoff(values: Record<string, string>): CalculatorResult {
    const debt = parseFloat(values['totalDebt'] ?? '10000');
    const payment = parseFloat(values['monthlyPayment'] ?? '500');
    const rates = interestRanges[values['interestRate'] ?? 'moderate'] ?? { low: 0.08, high: 0.14 };

    function monthsToPayoff(apr: number): { months: number; totalPaid: number; interestPaid: number } {
        if (payment <= 0) return { months: 9999, totalPaid: 0, interestPaid: 0 };
        const monthlyRate = apr / 12;
        let balance = debt;
        let months = 0;
        let totalPaid = 0;
        while (balance > 0 && months < 600) {
            const interest = balance * monthlyRate;
            const principal = Math.min(balance, payment - interest);
            if (principal <= 0) return { months: 9999, totalPaid: 0, interestPaid: 0 };
            balance -= principal;
            totalPaid += payment;
            months++;
        }
        return { months, totalPaid: Math.round(totalPaid), interestPaid: Math.round(totalPaid - debt) };
    }

    const lowResult = monthsToPayoff(rates.low);
    const highResult = monthsToPayoff(rates.high);
    const yearsLow = Math.round(lowResult.months / 12 * 10) / 10;
    const yearsHigh = Math.round(highResult.months / 12 * 10) / 10;

    return {
        low: lowResult.months,
        high: highResult.months,
        formattedLow: `${yearsLow} yr`,
        formattedHigh: `${yearsHigh} yr`,
        resultMap: {
            monthsRange: `${lowResult.months} – ${highResult.months} mo`,
            totalPaid: `${fmt(lowResult.totalPaid)} – ${fmt(highResult.totalPaid)}`,
            interestPaid: `${fmt(lowResult.interestPaid)} – ${fmt(highResult.interestPaid)}`,
        },
        breakdown: [
            { label: 'Total Debt', valueLow: fmt(debt), valueHigh: fmt(debt) },
            { label: 'Monthly Payment', valueLow: fmt(payment), valueHigh: fmt(payment) },
            { label: 'Interest Rate', valueLow: `${(rates.low * 100).toFixed(0)}%`, valueHigh: `${(rates.high * 100).toFixed(0)}%` },
            { label: 'Months to Payoff', valueLow: String(lowResult.months), valueHigh: String(highResult.months) },
            { label: 'Total Interest Paid', valueLow: fmt(lowResult.interestPaid), valueHigh: fmt(highResult.interestPaid) },
            { label: 'Total Amount Paid', valueLow: fmt(lowResult.totalPaid), valueHigh: fmt(highResult.totalPaid) },
        ],
    };
}

function fmt(n: number): string {
    return n.toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });
}
