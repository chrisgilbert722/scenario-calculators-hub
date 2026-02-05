import CalculatorTemplate from '../../components/CalculatorTemplate';
import { monthlyBudgetCalculator } from '../../config/calculators/finance';

export default function MonthlyBudgetCalculatorPage() {
    return <CalculatorTemplate config={monthlyBudgetCalculator} />;
}
