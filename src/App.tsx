import { BrowserRouter, Routes, Route } from 'react-router-dom';
import IndexPage from './pages/index';
import MonthlyBudgetCalculatorPage from './pages/finance/monthly-budget-calculator';
import NetWorthGrowthCalculatorPage from './pages/finance/net-worth-growth-calculator';
import SeverancePayEstimatorPage from './pages/legal/severance-pay-estimator';
import OvertimeEligibilityCheckerPage from './pages/legal/overtime-eligibility-checker';
import HospitalStayCostEstimatorPage from './pages/healthcare/hospital-stay-cost-estimator';

export default function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<IndexPage />} />
                <Route path="/finance/monthly-budget-calculator" element={<MonthlyBudgetCalculatorPage />} />
                <Route path="/finance/net-worth-growth-calculator" element={<NetWorthGrowthCalculatorPage />} />
                <Route path="/legal/severance-pay-estimator" element={<SeverancePayEstimatorPage />} />
                <Route path="/legal/overtime-eligibility-checker" element={<OvertimeEligibilityCheckerPage />} />
                <Route path="/healthcare/hospital-stay-cost-estimator" element={<HospitalStayCostEstimatorPage />} />
            </Routes>
        </BrowserRouter>
    );
}
