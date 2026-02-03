import { AmbulanceCostInput } from '../logic/ambulanceCostCalculations';

interface InputCardProps {
    inputs: AmbulanceCostInput;
    onInputChange: (newInputs: Partial<AmbulanceCostInput>) => void;
}

export default function InputCard({ inputs, onInputChange }: InputCardProps) {
    return (
        <div className="card">
            <div className="input-group">
                <label htmlFor="transportType">Transport Type</label>
                <select
                    id="transportType"
                    value={inputs.transportType}
                    onChange={(e) => onInputChange({ transportType: e.target.value as AmbulanceCostInput['transportType'] })}
                >
                    <option value="bls">BLS (Basic Life Support)</option>
                    <option value="als">ALS (Advanced Life Support)</option>
                    <option value="air">Air Ambulance (Helicopter/Fixed-Wing)</option>
                </select>
            </div>

            <div className="input-group">
                <label htmlFor="basePickupFee">Base Pickup Fee ($)</label>
                <input
                    type="number"
                    id="basePickupFee"
                    value={inputs.basePickupFee || ''}
                    onChange={(e) => onInputChange({ basePickupFee: Number(e.target.value) || 0 })}
                    placeholder="Leave blank for typical defaults"
                    min="0"
                />
            </div>

            <div className="input-group">
                <label htmlFor="mileage">Mileage (miles)</label>
                <input
                    type="number"
                    id="mileage"
                    value={inputs.mileage || ''}
                    onChange={(e) => onInputChange({ mileage: Number(e.target.value) || 0 })}
                    placeholder="Distance traveled"
                    min="0"
                />
            </div>

            <div className="input-group">
                <label htmlFor="perMileRate">Per-Mile Rate ($)</label>
                <input
                    type="number"
                    id="perMileRate"
                    value={inputs.perMileRate || ''}
                    onChange={(e) => onInputChange({ perMileRate: Number(e.target.value) || 0 })}
                    placeholder="Leave blank for typical defaults"
                    min="0"
                    step="0.01"
                />
            </div>

            <div className="input-group">
                <label htmlFor="region">Region Cost Tier</label>
                <select
                    id="region"
                    value={inputs.region}
                    onChange={(e) => onInputChange({ region: e.target.value as AmbulanceCostInput['region'] })}
                >
                    <option value="low">Low-cost area (rural, lower cost of living)</option>
                    <option value="average">Average (suburban, typical metro)</option>
                    <option value="high">High-cost area (major metro, high cost of living)</option>
                </select>
            </div>

            <div className="input-group">
                <label>Surcharges</label>
                <div className="checkbox-group">
                    <div className="checkbox-item">
                        <input
                            type="checkbox"
                            id="emergencySurcharge"
                            checked={inputs.emergencySurcharge}
                            onChange={(e) => onInputChange({ emergencySurcharge: e.target.checked })}
                        />
                        <label htmlFor="emergencySurcharge">Emergency (911) Surcharge</label>
                    </div>
                    <div className="checkbox-item">
                        <input
                            type="checkbox"
                            id="afterHoursSurcharge"
                            checked={inputs.afterHoursSurcharge}
                            onChange={(e) => onInputChange({ afterHoursSurcharge: e.target.checked })}
                        />
                        <label htmlFor="afterHoursSurcharge">After-Hours Surcharge</label>
                    </div>
                </div>
            </div>
        </div>
    );
}
