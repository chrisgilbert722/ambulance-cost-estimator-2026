export interface AmbulanceCostInput {
    transportType: 'bls' | 'als' | 'air';
    basePickupFee: number;
    mileage: number;
    perMileRate: number;
    emergencySurcharge: boolean;
    afterHoursSurcharge: boolean;
    region: 'low' | 'average' | 'high';
}

export interface AmbulanceCostResult {
    totalCostLow: number;
    totalCostHigh: number;
    baseFee: number;
    mileageCostLow: number;
    mileageCostHigh: number;
    perMileRateLow: number;
    perMileRateHigh: number;
    emergencySurcharge: number;
    afterHoursSurcharge: number;
    totalSurcharges: number;
    regionalAdjustmentLow: number;
    regionalAdjustmentHigh: number;
    medicareAllowable: number;
    insuranceNegotiatedLow: number;
    insuranceNegotiatedHigh: number;
}

export const defaultValues: AmbulanceCostInput = {
    transportType: 'als',
    basePickupFee: 0,
    mileage: 10,
    perMileRate: 0,
    emergencySurcharge: true,
    afterHoursSurcharge: false,
    region: 'average'
};

export function calculateAmbulanceCost(input: AmbulanceCostInput): AmbulanceCostResult {
    // Default base fees by transport type (low-high range midpoint used for base)
    const defaultBaseFees = {
        bls: { low: 400, high: 1200 },
        als: { low: 800, high: 2000 },
        air: { low: 12000, high: 50000 }
    };

    // Default per-mile rates by transport type
    const defaultPerMileRates = {
        bls: { low: 10, high: 18 },
        als: { low: 15, high: 25 },
        air: { low: 150, high: 350 }
    };

    // Emergency surcharge amounts
    const emergencySurcharges = {
        bls: 150,
        als: 250,
        air: 1000
    };

    // After-hours surcharge (percentage of base)
    const afterHoursMultiplier = 0.25;

    // Regional multipliers
    const regionMultipliers = {
        low: 0.85,
        average: 1.0,
        high: 1.25
    };

    // Determine base fee
    const baseFee = input.basePickupFee > 0
        ? input.basePickupFee
        : (defaultBaseFees[input.transportType].low + defaultBaseFees[input.transportType].high) / 2;

    // Determine per-mile rates
    const perMileRateLow = input.perMileRate > 0
        ? input.perMileRate
        : defaultPerMileRates[input.transportType].low;
    const perMileRateHigh = input.perMileRate > 0
        ? input.perMileRate
        : defaultPerMileRates[input.transportType].high;

    // Calculate mileage costs
    const mileageCostLow = input.mileage * perMileRateLow;
    const mileageCostHigh = input.mileage * perMileRateHigh;

    // Calculate surcharges
    const emergencySurcharge = input.emergencySurcharge ? emergencySurcharges[input.transportType] : 0;
    const afterHoursSurcharge = input.afterHoursSurcharge ? Math.round(baseFee * afterHoursMultiplier) : 0;
    const totalSurcharges = emergencySurcharge + afterHoursSurcharge;

    // Calculate subtotals before regional adjustment
    const subtotalLow = baseFee + mileageCostLow + totalSurcharges;
    const subtotalHigh = baseFee + mileageCostHigh + totalSurcharges;

    // Apply regional multiplier
    const regionMultiplier = regionMultipliers[input.region];
    const adjustedTotalLow = subtotalLow * regionMultiplier;
    const adjustedTotalHigh = subtotalHigh * regionMultiplier;

    // Calculate regional adjustment amounts for display
    const regionalAdjustmentLow = adjustedTotalLow - subtotalLow;
    const regionalAdjustmentHigh = adjustedTotalHigh - subtotalHigh;

    // Calculate comparison values
    // Medicare typically pays ~80% of their approved amount, which is lower than billed charges
    const medicareAllowable = Math.round((adjustedTotalLow + adjustedTotalHigh) / 2 * 0.45);

    // Insurance negotiated rates are typically 50-70% of billed charges
    const insuranceNegotiatedLow = Math.round(adjustedTotalLow * 0.50);
    const insuranceNegotiatedHigh = Math.round(adjustedTotalHigh * 0.70);

    return {
        totalCostLow: Math.round(adjustedTotalLow),
        totalCostHigh: Math.round(adjustedTotalHigh),
        baseFee: Math.round(baseFee),
        mileageCostLow: Math.round(mileageCostLow),
        mileageCostHigh: Math.round(mileageCostHigh),
        perMileRateLow,
        perMileRateHigh,
        emergencySurcharge,
        afterHoursSurcharge,
        totalSurcharges,
        regionalAdjustmentLow: Math.round(regionalAdjustmentLow),
        regionalAdjustmentHigh: Math.round(regionalAdjustmentHigh),
        medicareAllowable,
        insuranceNegotiatedLow,
        insuranceNegotiatedHigh
    };
}
