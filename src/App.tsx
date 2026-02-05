import { BrowserRouter, Routes, Route } from 'react-router-dom';
import IndexPage from './pages/index';
// Finance routes
import CostOfInflationImpactCalculatorPage from './pages/finance/cost-of-inflation-impact-calculator';
import NetWorthGrowthCalculatorPage from './pages/finance/net-worth-growth-calculator';
import MonthlyCashFlowCalculatorPage from './pages/finance/monthly-cash-flow-calculator';
import AnnualHouseholdCostEstimatorPage from './pages/finance/annual-household-cost-estimator';
import SubscriptionInflationImpactCalculatorPage from './pages/finance/subscription-inflation-impact-calculator';
import SavingsGoalTimelineCalculatorPage from './pages/finance/savings-goal-timeline-calculator';
import EmergencyExpenseCoverageCalculatorPage from './pages/finance/emergency-expense-coverage-calculator';
import DebtPayoffTimelineCalculatorPage from './pages/finance/debt-payoff-timeline-calculator';
import CostOfDelayedRetirementCalculatorPage from './pages/finance/cost-of-delayed-retirement-calculator';
import PersonalFinancialHealthScoreCalculatorPage from './pages/finance/personal-financial-health-score-calculator';
import MonthlyBudgetCalculatorPage from './pages/finance/monthly-budget-calculator';
// Legal routes
import SeverancePayEstimatorPage from './pages/legal/severance-pay-estimator';
import OvertimeEligibilityCheckerPage from './pages/legal/overtime-eligibility-checker';
// Healthcare routes
import HospitalStayCostEstimatorPage from './pages/healthcare/hospital-stay-cost-estimator';

export default function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<IndexPage />} />
                {/* Finance */}
                <Route path="/finance/cost-of-inflation-impact-calculator" element={<CostOfInflationImpactCalculatorPage />} />
                <Route path="/finance/net-worth-growth-calculator" element={<NetWorthGrowthCalculatorPage />} />
                <Route path="/finance/monthly-cash-flow-calculator" element={<MonthlyCashFlowCalculatorPage />} />
                <Route path="/finance/annual-household-cost-estimator" element={<AnnualHouseholdCostEstimatorPage />} />
                <Route path="/finance/subscription-inflation-impact-calculator" element={<SubscriptionInflationImpactCalculatorPage />} />
                <Route path="/finance/savings-goal-timeline-calculator" element={<SavingsGoalTimelineCalculatorPage />} />
                <Route path="/finance/emergency-expense-coverage-calculator" element={<EmergencyExpenseCoverageCalculatorPage />} />
                <Route path="/finance/debt-payoff-timeline-calculator" element={<DebtPayoffTimelineCalculatorPage />} />
                <Route path="/finance/cost-of-delayed-retirement-calculator" element={<CostOfDelayedRetirementCalculatorPage />} />
                <Route path="/finance/personal-financial-health-score-calculator" element={<PersonalFinancialHealthScoreCalculatorPage />} />
                <Route path="/finance/monthly-budget-calculator" element={<MonthlyBudgetCalculatorPage />} />
                {/* Legal */}
                <Route path="/legal/severance-pay-estimator" element={<SeverancePayEstimatorPage />} />
                <Route path="/legal/overtime-eligibility-checker" element={<OvertimeEligibilityCheckerPage />} />
                {/* Healthcare */}
                <Route path="/healthcare/hospital-stay-cost-estimator" element={<HospitalStayCostEstimatorPage />} />
            </Routes>
        </BrowserRouter>
    );
}
