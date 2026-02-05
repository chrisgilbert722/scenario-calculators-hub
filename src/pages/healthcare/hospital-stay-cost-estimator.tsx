import CalculatorTemplate from '../../components/CalculatorTemplate';
import { hospitalStayCostEstimator } from '../../config/calculators/healthcare';

export default function HospitalStayCostEstimatorPage() {
    return <CalculatorTemplate config={hospitalStayCostEstimator} />;
}
