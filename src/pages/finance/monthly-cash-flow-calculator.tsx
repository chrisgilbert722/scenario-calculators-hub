import CalculatorTemplate from '../../components/CalculatorTemplate';
import { monthlyCashFlowCalculator } from '../../config/calculators/finance';

export default function MonthlyCashFlowCalculatorPage() {
    return <CalculatorTemplate config={monthlyCashFlowCalculator} />;
}
