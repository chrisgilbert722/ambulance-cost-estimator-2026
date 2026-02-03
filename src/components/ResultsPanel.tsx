import { AmbulanceCostResult } from '../logic/ambulanceCostCalculations';

interface ResultsPanelProps {
    result: AmbulanceCostResult;
}

export default function ResultsPanel({ result }: ResultsPanelProps) {
    const formatCurrency = (value: number) => {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
            minimumFractionDigits: 0,
            maximumFractionDigits: 0
        }).format(value);
    };

    const bgColor = result.totalCostHigh <= 1500 ? 'var(--color-positive)' : 'var(--color-negative)';

    return (
        <div className="results-panel" style={{ background: bgColor }}>
            <h2>Estimated Ambulance Cost</h2>
            <div className="hero-number">
                {formatCurrency(result.totalCostLow)} – {formatCurrency(result.totalCostHigh)}
            </div>
            <div className="hero-label">estimated total cost range</div>
            <div className="secondary-results">
                <div className="secondary-stat">
                    <div className="stat-value">{formatCurrency(result.baseFee)}</div>
                    <div className="stat-label">Base Fee</div>
                </div>
                <div className="secondary-stat">
                    <div className="stat-value">{formatCurrency(result.mileageCostLow)} – {formatCurrency(result.mileageCostHigh)}</div>
                    <div className="stat-label">Mileage Cost</div>
                </div>
                <div className="secondary-stat">
                    <div className="stat-value">{formatCurrency(result.totalSurcharges)}</div>
                    <div className="stat-label">Surcharges</div>
                </div>
            </div>
        </div>
    );
}
