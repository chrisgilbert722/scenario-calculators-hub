import CalculatorTemplate from '../../components/CalculatorTemplate';
import { costOfDelayedRetirementCalculator } from '../../config/calculators/finance';

export default function CostOfDelayedRetirementCalculatorPage() {
    return <CalculatorTemplate config={costOfDelayedRetirementCalculator} />;
}
