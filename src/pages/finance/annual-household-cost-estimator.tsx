import CalculatorTemplate from '../../components/CalculatorTemplate';
import { annualHouseholdCostEstimator } from '../../config/calculators/finance';

export default function AnnualHouseholdCostEstimatorPage() {
    return <CalculatorTemplate config={annualHouseholdCostEstimator} />;
}
