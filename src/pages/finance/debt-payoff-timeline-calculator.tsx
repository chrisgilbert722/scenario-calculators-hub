import CalculatorTemplate from '../../components/CalculatorTemplate';
import { debtPayoffTimelineCalculator } from '../../config/calculators/finance';

export default function DebtPayoffTimelineCalculatorPage() {
    return <CalculatorTemplate config={debtPayoffTimelineCalculator} />;
}
