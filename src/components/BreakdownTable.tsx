import { AmbulanceCostResult, AmbulanceCostInput } from '../logic/ambulanceCostCalculations';

interface BreakdownTableProps {
    result: AmbulanceCostResult;
    inputs: AmbulanceCostInput;
}

export default function BreakdownTable({ result, inputs }: BreakdownTableProps) {
    const formatCurrency = (value: number) => {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
            minimumFractionDigits: 0,
            maximumFractionDigits: 0
        }).format(value);
    };

    const transportLabels = {
        bls: 'BLS (Basic Life Support)',
        als: 'ALS (Advanced Life Support)',
        air: 'Air Ambulance (Helicopter/Fixed-Wing)'
    };

    const regionLabels = {
        low: 'Low-cost area',
        average: 'Average',
        high: 'High-cost area'
    };

    return (
        <div className="card">
            <h2 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: 'var(--space-4)' }}>
                Cost Breakdown
            </h2>
            <table>
                <thead>
                    <tr>
                        <th>Component</th>
                        <th style={{ textAlign: 'right' }}>Estimate</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>Transport Type</td>
                        <td style={{ textAlign: 'right' }}>{transportLabels[inputs.transportType]}</td>
                    </tr>
                    <tr>
                        <td>Region</td>
                        <td style={{ textAlign: 'right' }}>{regionLabels[inputs.region]}</td>
                    </tr>
                    <tr>
                        <td>Distance</td>
                        <td style={{ textAlign: 'right' }}>{inputs.mileage} miles</td>
                    </tr>
                    <tr style={{ borderTop: '2px solid var(--color-border)' }}>
                        <td>Base Pickup Fee</td>
                        <td style={{ textAlign: 'right' }}>{formatCurrency(result.baseFee)}</td>
                    </tr>
                    <tr>
                        <td>Mileage Cost ({inputs.mileage} mi × ${result.perMileRateLow.toFixed(2)}–${result.perMileRateHigh.toFixed(2)}/mi)</td>
                        <td style={{ textAlign: 'right' }}>{formatCurrency(result.mileageCostLow)} – {formatCurrency(result.mileageCostHigh)}</td>
                    </tr>
                    {result.emergencySurcharge > 0 && (
                        <tr>
                            <td>Emergency (911) Surcharge</td>
                            <td style={{ textAlign: 'right' }}>{formatCurrency(result.emergencySurcharge)}</td>
                        </tr>
                    )}
                    {result.afterHoursSurcharge > 0 && (
                        <tr>
                            <td>After-Hours Surcharge</td>
                            <td style={{ textAlign: 'right' }}>{formatCurrency(result.afterHoursSurcharge)}</td>
                        </tr>
                    )}
                    <tr>
                        <td>Regional Adjustment ({inputs.region === 'low' ? '-15%' : inputs.region === 'high' ? '+25%' : '0%'})</td>
                        <td style={{ textAlign: 'right' }}>{formatCurrency(result.regionalAdjustmentLow)} – {formatCurrency(result.regionalAdjustmentHigh)}</td>
                    </tr>
                    <tr style={{
                        fontWeight: 700,
                        fontSize: '1.1rem',
                        color: result.totalCostHigh <= 1500 ? 'var(--color-positive)' : 'var(--color-negative)'
                    }}>
                        <td>Estimated Total</td>
                        <td style={{ textAlign: 'right' }}>{formatCurrency(result.totalCostLow)} – {formatCurrency(result.totalCostHigh)}</td>
                    </tr>
                    <tr style={{ borderTop: '2px solid var(--color-border)' }}>
                        <td colSpan={2} style={{ fontWeight: 600, color: 'var(--color-text-muted)', paddingTop: 'var(--space-4)' }}>
                            Insurance Considerations (informational)
                        </td>
                    </tr>
                    <tr>
                        <td>Medicare Allowable (typical)</td>
                        <td style={{ textAlign: 'right' }}>{formatCurrency(result.medicareAllowable)}</td>
                    </tr>
                    <tr>
                        <td>Insurance Negotiated Rate (typical)</td>
                        <td style={{ textAlign: 'right' }}>{formatCurrency(result.insuranceNegotiatedLow)} – {formatCurrency(result.insuranceNegotiatedHigh)}</td>
                    </tr>
                </tbody>
            </table>
        </div>
    );
}
