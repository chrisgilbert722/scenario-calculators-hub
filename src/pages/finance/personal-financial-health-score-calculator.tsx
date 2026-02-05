import CalculatorTemplate from '../../components/CalculatorTemplate';
import { personalFinancialHealthScoreCalculator } from '../../config/calculators/finance';

export default function PersonalFinancialHealthScoreCalculatorPage() {
    return <CalculatorTemplate config={personalFinancialHealthScoreCalculator} />;
}
