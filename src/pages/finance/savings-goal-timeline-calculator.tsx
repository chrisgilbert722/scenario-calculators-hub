import CalculatorTemplate from '../../components/CalculatorTemplate';
import { savingsGoalTimelineCalculator } from '../../config/calculators/finance';

export default function SavingsGoalTimelineCalculatorPage() {
    return <CalculatorTemplate config={savingsGoalTimelineCalculator} />;
}
