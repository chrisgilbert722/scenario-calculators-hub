import CalculatorTemplate from '../../components/CalculatorTemplate';
import { severancePayEstimator } from '../../config/calculators/legal';

export default function SeverancePayEstimatorPage() {
    return <CalculatorTemplate config={severancePayEstimator} />;
}
