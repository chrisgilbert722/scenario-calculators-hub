import type { CalculatorResult } from '../../config/calculatorSchema';

const roomRates: Record<string, { low: number; high: number }> = {
    shared: { low: 1800, high: 2800 },
    private: { low: 2800, high: 4500 },
    icu: { low: 5500, high: 10000 },
};

const geoMultipliers: Record<string, number> = { low: 0.78, average: 1.0, high: 1.35 };

const insuranceMultipliers: Record<string, { low: number; high: number }> = {
    insured: { low: 0.15, high: 0.35 },
    uninsured: { low: 1.0, high: 1.0 },
    high_deductible: { low: 0.30, high: 0.60 },
};

export function calculateHospitalStay(values: Record<string, string>): CalculatorResult {
    const days = Math.max(1, parseFloat(values['lengthOfStay'] ?? '3'));
    const rate = roomRates[values['roomType'] ?? 'shared'] ?? { low: 1800, high: 2800 };
    const admMult = values['admissionType'] === 'emergency' ? 1.35 : 1.0;
    const geo = geoMultipliers[values['geoCostTier'] ?? 'average'] ?? 1.0;
    const ins = insuranceMultipliers[values['insuranceStatus'] ?? 'insured'] ?? { low: 0.15, high: 0.35 };

    let roomLow = rate.low * days;
    let roomHigh = rate.high * days;
    let physLow = 800 * days;
    let physHigh = 1500 * days;
    let medsLow = 400 * days;
    let medsHigh = 900 * days;
    let ancLow = 300 + 200 * days;
    let ancHigh = 800 + 400 * days;

    roomLow = Math.round(roomLow * geo * admMult);
    roomHigh = Math.round(roomHigh * geo * admMult);
    physLow = Math.round(physLow * geo);
    physHigh = Math.round(physHigh * geo);
    medsLow = Math.round(medsLow * geo);
    medsHigh = Math.round(medsHigh * geo);
    ancLow = Math.round(ancLow * geo);
    ancHigh = Math.round(ancHigh * geo);

    const grossLow = roomLow + physLow + medsLow + ancLow;
    const grossHigh = roomHigh + physHigh + medsHigh + ancHigh;
    const totalLow = Math.round(grossLow * ins.low);
    const totalHigh = Math.round(grossHigh * ins.high);

    return {
        low: totalLow,
        high: totalHigh,
        formattedLow: fmt(totalLow),
        formattedHigh: fmt(totalHigh),
        resultMap: {
            roomBoard: `${fmt(Math.round(roomLow * ins.low))} – ${fmt(Math.round(roomHigh * ins.high))}`,
            physician: `${fmt(Math.round(physLow * ins.low))} – ${fmt(Math.round(physHigh * ins.high))}`,
            avgCost: fmt(Math.round((totalLow + totalHigh) / 2)),
        },
        breakdown: [
            { label: 'Room & Board', valueLow: fmt(Math.round(roomLow * ins.low)), valueHigh: fmt(Math.round(roomHigh * ins.high)) },
            { label: 'Physician Services', valueLow: fmt(Math.round(physLow * ins.low)), valueHigh: fmt(Math.round(physHigh * ins.high)) },
            { label: 'Medications & Supplies', valueLow: fmt(Math.round(medsLow * ins.low)), valueHigh: fmt(Math.round(medsHigh * ins.high)) },
            { label: 'Ancillary Services', valueLow: fmt(Math.round(ancLow * ins.low)), valueHigh: fmt(Math.round(ancHigh * ins.high)) },
            { label: 'Total Out-of-Pocket', valueLow: fmt(totalLow), valueHigh: fmt(totalHigh) },
        ],
    };
}

function fmt(n: number): string {
    return n.toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });
}
