import CalculatorTemplate from '../../components/CalculatorTemplate';
import { overtimeEligibilityChecker } from '../../config/calculators/legal';

export default function OvertimeEligibilityCheckerPage() {
    return <CalculatorTemplate config={overtimeEligibilityChecker} />;
}
