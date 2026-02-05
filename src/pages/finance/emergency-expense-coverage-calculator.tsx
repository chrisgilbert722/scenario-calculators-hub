import CalculatorTemplate from '../../components/CalculatorTemplate';
import { emergencyExpenseCoverageCalculator } from '../../config/calculators/finance';

export default function EmergencyExpenseCoverageCalculatorPage() {
    return <CalculatorTemplate config={emergencyExpenseCoverageCalculator} />;
}
