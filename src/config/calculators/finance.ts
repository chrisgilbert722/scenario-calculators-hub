import type { CalculatorConfig } from '../calculatorSchema';
import { calculateMonthlyBudget } from '../../logic/finance/monthlyBudgetCalculations';
import { calculateNetWorthGrowth } from '../../logic/finance/netWorthGrowthCalculations';

export const monthlyBudgetCalculator: CalculatorConfig = {
    slug: 'monthly-budget-calculator',
    title: 'Monthly Budget Calculator',
    subtitle: 'Estimate your monthly budget balance and discretionary spending for 2026',
    category: 'Finance',
    primaryLabel: 'Estimated Monthly Budget Balance',
    inputs: [
        { key: 'monthlyIncome', label: 'Monthly Income ($)', type: 'select', defaultValue: '5000', options: [
            { value: '3000', label: '$3,000' }, { value: '4000', label: '$4,000' }, { value: '5000', label: '$5,000' },
            { value: '7000', label: '$7,000' }, { value: '10000', label: '$10,000' }, { value: '15000', label: '$15,000' },
        ]},
        { key: 'fixedExpenses', label: 'Fixed Expenses ($)', type: 'select', defaultValue: '2000', options: [
            { value: '1000', label: '$1,000' }, { value: '1500', label: '$1,500' }, { value: '2000', label: '$2,000' },
            { value: '2500', label: '$2,500' }, { value: '3000', label: '$3,000' }, { value: '4000', label: '$4,000' },
        ]},
        { key: 'variableExpenses', label: 'Variable Expense Level', type: 'select', defaultValue: 'moderate', options: [
            { value: 'low', label: 'Low (15–25% of income)' }, { value: 'moderate', label: 'Moderate (25–40%)' }, { value: 'high', label: 'High (40–55%)' },
        ]},
        { key: 'savingsTarget', label: 'Savings Target', type: 'select', defaultValue: 'moderate', options: [
            { value: 'minimal', label: 'Minimal (5–10%)' }, { value: 'moderate', label: 'Moderate (10–20%)' }, { value: 'aggressive', label: 'Aggressive (20–30%)' },
        ]},
    ],
    calculate: calculateMonthlyBudget,
    outputs: [
        { key: 'totalExpenses', label: 'Total Expenses' },
        { key: 'discretionary', label: 'Discretionary' },
        { key: 'savingsRange', label: 'Savings Allocation' },
    ],
    content: {
        intro: 'A monthly budget helps you track income against expenses and savings goals. By categorizing spending into fixed and variable expenses, you can identify areas to optimize and ensure you are living within your means. This calculator provides informational estimates based on common budgeting frameworks.',
        breakdown: [
            'Popular budgeting frameworks suggest allocating roughly 50% to needs, 30% to wants, and 20% to savings. However, the right balance depends on your income level, financial goals, and local cost of living.',
            'Fixed expenses include rent or mortgage, insurance, loan payments, and other recurring obligations. Variable expenses cover groceries, dining, entertainment, transportation, and personal spending. Adjusting variable expenses is often the easiest way to improve your monthly balance.',
            'Savings targets vary by financial stage. Those building an emergency fund may prioritize higher savings rates, while those paying down debt might allocate more toward loan payments. The key is consistency and tracking over time.',
        ],
        faqs: [
            { question: 'How much should I save each month?', answer: 'Financial guidelines generally suggest saving at least 10–20% of gross income. The ideal rate depends on your goals, existing debt, and emergency fund status. Start where you can and increase over time.' },
            { question: 'What counts as a fixed vs variable expense?', answer: 'Fixed expenses are recurring costs that stay relatively constant each month, such as rent, mortgage, insurance, and loan payments. Variable expenses fluctuate and include groceries, dining, entertainment, and personal spending.' },
            { question: 'What if my expenses exceed my income?', answer: 'If estimated expenses exceed income, the balance will be negative. This indicates a need to reduce variable spending, increase income, or reassess fixed obligations. A negative balance is a planning signal, not a prediction.' },
            { question: 'Are these estimates guaranteed?', answer: 'No. All figures are informational estimates for educational planning purposes only. Actual spending depends on individual circumstances, location, and personal choices.' },
        ],
        disclaimer: 'This calculator provides informational estimates only for educational purposes. This is not financial advice or a guarantee of budget outcomes. Actual expenses vary based on personal circumstances, location, and spending habits.',
    },
};

export const netWorthGrowthCalculator: CalculatorConfig = {
    slug: 'net-worth-growth-calculator',
    title: 'Net Worth Growth Calculator',
    subtitle: 'Project your net worth growth over 5 years based on savings and return assumptions for 2026',
    category: 'Finance',
    primaryLabel: 'Projected Net Worth (5 Years)',
    inputs: [
        { key: 'currentAssets', label: 'Current Total Assets ($)', type: 'select', defaultValue: '100000', options: [
            { value: '25000', label: '$25,000' }, { value: '50000', label: '$50,000' }, { value: '100000', label: '$100,000' },
            { value: '250000', label: '$250,000' }, { value: '500000', label: '$500,000' }, { value: '1000000', label: '$1,000,000' },
        ]},
        { key: 'currentLiabilities', label: 'Current Total Liabilities ($)', type: 'select', defaultValue: '30000', options: [
            { value: '0', label: '$0' }, { value: '10000', label: '$10,000' }, { value: '30000', label: '$30,000' },
            { value: '50000', label: '$50,000' }, { value: '100000', label: '$100,000' }, { value: '200000', label: '$200,000' },
        ]},
        { key: 'monthlySavings', label: 'Monthly Savings ($)', type: 'select', defaultValue: '1000', options: [
            { value: '250', label: '$250' }, { value: '500', label: '$500' }, { value: '1000', label: '$1,000' },
            { value: '2000', label: '$2,000' }, { value: '3000', label: '$3,000' }, { value: '5000', label: '$5,000' },
        ]},
        { key: 'returnRateTier', label: 'Expected Return Rate', type: 'select', defaultValue: 'moderate', options: [
            { value: 'conservative', label: 'Conservative (3–5%)' }, { value: 'moderate', label: 'Moderate (5–8%)' }, { value: 'aggressive', label: 'Aggressive (8–12%)' },
        ]},
    ],
    calculate: calculateNetWorthGrowth,
    outputs: [
        { key: 'totalContributions', label: 'Total Contributions' },
        { key: 'growthFromReturns', label: 'Growth from Returns' },
        { key: 'currentNetWorth', label: 'Current Net Worth' },
    ],
    content: {
        intro: 'Net worth — the difference between what you own and what you owe — is a foundational measure of financial health. Tracking how it grows over time helps you understand whether your savings and investment strategies are working. This calculator projects your net worth over a 5-year period using informational return assumptions.',
        breakdown: [
            'Net worth growth comes from two sources: new savings contributions and investment returns on your existing balance. Over time, compounding returns can significantly accelerate growth, especially at higher return rates.',
            'Conservative return assumptions (3–5%) reflect low-risk portfolios such as bonds and savings accounts. Moderate assumptions (5–8%) reflect diversified portfolios. Aggressive assumptions (8–12%) reflect equity-heavy portfolios with higher volatility.',
            'Reducing liabilities has the same mathematical effect on net worth as increasing assets. Paying down debt while simultaneously saving creates a compounding positive effect on your overall financial position.',
        ],
        faqs: [
            { question: 'What is net worth?', answer: 'Net worth is the total value of your assets (savings, investments, property) minus your liabilities (debts, loans, mortgages). It provides a snapshot of your overall financial position.' },
            { question: 'How often should I recalculate net worth?', answer: 'Reviewing net worth quarterly or annually helps track progress. Major life events like buying a home, receiving an inheritance, or paying off debt are also good times to reassess.' },
            { question: 'Are these projections guaranteed?', answer: 'No. All projections are informational estimates based on assumed constant return rates. Actual returns vary significantly year to year and depend on market conditions, asset allocation, and individual circumstances.' },
            { question: 'Does this account for inflation?', answer: 'These projections show nominal values and do not adjust for inflation. Real purchasing power growth will typically be lower than the nominal figures shown.' },
        ],
        disclaimer: 'This calculator provides informational estimates only for educational purposes. Projected returns are hypothetical and not guaranteed. Actual investment performance varies based on market conditions, fees, and individual circumstances. This is not financial or investment advice.',
    },
};

export const financeCalculators = [monthlyBudgetCalculator, netWorthGrowthCalculator];
