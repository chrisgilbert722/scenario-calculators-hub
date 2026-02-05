import CalculatorTemplate from '../../components/CalculatorTemplate';
import { netWorthGrowthCalculator } from '../../config/calculators/finance';

export default function NetWorthGrowthCalculatorPage() {
    return <CalculatorTemplate config={netWorthGrowthCalculator} />;
}
