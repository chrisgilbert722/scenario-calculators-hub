import CalculatorTemplate from '../../components/CalculatorTemplate';
import { subscriptionInflationImpactCalculator } from '../../config/calculators/finance';

export default function SubscriptionInflationImpactCalculatorPage() {
    return <CalculatorTemplate config={subscriptionInflationImpactCalculator} />;
}
