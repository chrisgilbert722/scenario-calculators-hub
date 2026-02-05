import CalculatorTemplate from '../../components/CalculatorTemplate';
import { costOfInflationImpactCalculator } from '../../config/calculators/finance';

export default function CostOfInflationImpactCalculatorPage() {
    return <CalculatorTemplate config={costOfInflationImpactCalculator} />;
}
