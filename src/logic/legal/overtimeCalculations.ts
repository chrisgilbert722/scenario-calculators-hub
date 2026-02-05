import type { CalculatorResult } from '../../config/calculatorSchema';

const FEDERAL_SALARY_THRESHOLD = 58656;

const stateThresholds: Record<string, { threshold: number; note: string }> = {
    CA: { threshold: 66560, note: 'California may require daily overtime after 8 hours and has a higher salary threshold' },
    NY: { threshold: 62400, note: 'New York has higher salary thresholds for certain industries' },
    WA: { threshold: 69500, note: 'Washington has tiered salary thresholds based on employer size' },
    CO: { threshold: 57500, note: 'Colorado has specific overtime rules for certain job types' },
    AK: { threshold: 58656, note: 'Alaska may require daily overtime after 8 hours' },
    NV: { threshold: 58656, note: 'Nevada may require daily overtime after 8 hours depending on wage level' },
};

const roleWeights: Record<string, number> = {
    executive: 25, administrative: 20, professional: 20, computer: 15,
    'outside-sales': 30, retail: -15, manufacturing: -20, 'food-service': -20,
    'healthcare-nonexempt': -15, construction: -20, other: 0,
};

export function calculateOvertime(values: Record<string, string>): CalculatorResult {
    const weeklyEarnings = parseFloat(values['weeklyEarnings'] ?? '1000');
    const annualized = weeklyEarnings * 52;
    const stateKey = values['state'] ?? 'OTHER';
    const stateInfo = stateThresholds[stateKey];
    const effectiveThreshold = stateInfo ? Math.max(FEDERAL_SALARY_THRESHOLD, stateInfo.threshold) : FEDERAL_SALARY_THRESHOLD;
    const payType = values['payType'] ?? 'hourly';
    const jobRole = values['jobRole'] ?? 'other';
    const dutiesTest = values['dutiesTest'] ?? 'unclear';

    let baseLow = 40;
    let baseHigh = 70;

    if (payType === 'hourly') { baseLow += 25; baseHigh += 20; }
    else if (payType === 'salary' && annualized < effectiveThreshold) { baseLow += 15; baseHigh += 15; }
    else if (payType === 'salary' && annualized >= effectiveThreshold) { baseLow -= 20; baseHigh -= 15; }

    const roleWeight = roleWeights[jobRole] ?? 0;
    baseLow -= roleWeight;
    baseHigh -= roleWeight;

    if (dutiesTest === 'non-exempt') { baseLow += 15; baseHigh += 10; }
    else if (dutiesTest === 'exempt') { baseLow -= 20; baseHigh -= 15; }

    baseLow = Math.max(0, Math.min(100, baseLow));
    baseHigh = Math.max(0, Math.min(100, baseHigh));
    if (baseLow > baseHigh) baseLow = baseHigh;

    const avg = (baseLow + baseHigh) / 2;
    const indicator = avg >= 60 ? 'Likely Non-Exempt (Eligible)' : avg >= 35 ? 'Uncertain — Review Duties' : 'Likely Exempt (Not Eligible)';
    const stateNotes = stateInfo ? stateInfo.note : 'This state generally follows federal FLSA overtime rules';

    return {
        low: baseLow,
        high: baseHigh,
        formattedLow: `${baseLow}%`,
        formattedHigh: `${baseHigh}%`,
        resultMap: {
            flsaIndicator: indicator,
            stateNotes: stateNotes,
            effectiveThreshold: fmt(effectiveThreshold),
        },
        breakdown: [
            { label: 'Pay Type', valueLow: payType, valueHigh: payType },
            { label: 'Annualized Earnings', valueLow: fmt(annualized), valueHigh: fmt(annualized) },
            { label: 'Federal Threshold (2026)', valueLow: fmt(FEDERAL_SALARY_THRESHOLD), valueHigh: fmt(FEDERAL_SALARY_THRESHOLD) },
            { label: 'Effective Threshold', valueLow: fmt(effectiveThreshold), valueHigh: fmt(effectiveThreshold) },
            { label: 'Below Threshold?', valueLow: annualized < effectiveThreshold ? 'Yes' : 'No', valueHigh: annualized < effectiveThreshold ? 'Yes' : 'No' },
            { label: 'FLSA Indicator', valueLow: indicator, valueHigh: indicator },
        ],
    };
}

function fmt(n: number): string {
    return n.toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });
}
