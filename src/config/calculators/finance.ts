import type { CalculatorConfig } from '../calculatorSchema';
import { calculateMonthlyBudget } from '../../logic/finance/monthlyBudgetCalculations';
import { calculateNetWorthGrowth } from '../../logic/finance/netWorthGrowthCalculations';
import { calculateInflationImpact } from '../../logic/finance/inflationImpactCalculations';
import { calculateMonthlyCashFlow } from '../../logic/finance/monthlyCashFlowCalculations';
import { calculateAnnualHouseholdCost } from '../../logic/finance/annualHouseholdCostCalculations';
import { calculateSubscriptionInflation } from '../../logic/finance/subscriptionInflationCalculations';
import { calculateSavingsGoal } from '../../logic/finance/savingsGoalCalculations';
import { calculateEmergencyCoverage } from '../../logic/finance/emergencyCoverageCalculations';
import { calculateDebtPayoff } from '../../logic/finance/debtPayoffCalculations';
import { calculateDelayedRetirement } from '../../logic/finance/delayedRetirementCalculations';
import { calculateFinancialHealth } from '../../logic/finance/financialHealthCalculations';

export const costOfInflationImpactCalculator: CalculatorConfig = {
    slug: 'cost-of-inflation-impact-calculator',
    title: 'Cost of Inflation Impact Calculator',
    subtitle: 'Estimate how inflation erodes your purchasing power over time for 2026',
    category: 'Finance',
    primaryLabel: 'Estimated Purchasing Power Erosion',
    inputs: [
        { key: 'monthlyExpenses', label: 'Current Monthly Expenses ($)', type: 'select', defaultValue: '4000', options: [
            { value: '2000', label: '$2,000' }, { value: '3000', label: '$3,000' }, { value: '4000', label: '$4,000' },
            { value: '5000', label: '$5,000' }, { value: '7000', label: '$7,000' }, { value: '10000', label: '$10,000' },
        ]},
        { key: 'inflationRate', label: 'Inflation Rate Range', type: 'select', defaultValue: 'moderate', options: [
            { value: 'low', label: 'Low (2–3%)' }, { value: 'moderate', label: 'Moderate (3–5%)' },
            { value: 'average', label: 'Average (4–6%)' }, { value: 'high', label: 'High (6–9%)' }, { value: 'very-high', label: 'Very High (8–12%)' },
        ]},
        { key: 'timeHorizon', label: 'Time Horizon (Years)', type: 'select', defaultValue: '5', options: [
            { value: '1', label: '1 Year' }, { value: '3', label: '3 Years' }, { value: '5', label: '5 Years' },
            { value: '10', label: '10 Years' }, { value: '15', label: '15 Years' }, { value: '20', label: '20 Years' },
        ]},
    ],
    calculate: calculateInflationImpact,
    outputs: [
        { key: 'futureMonthly', label: 'Future Monthly Cost' },
        { key: 'cumulativeExtra', label: 'Cumulative Extra Cost' },
        { key: 'currentAnnual', label: 'Current Annual' },
    ],
    content: {
        intro: 'Inflation silently erodes purchasing power over time. What costs $100 today may cost $130 or more in just a few years depending on inflation rates. This calculator helps you estimate how inflation will affect your household expenses over your selected time horizon.',
        breakdown: [
            'Inflation compounds annually, meaning each year\'s price increase builds on the previous year\'s higher base. Even moderate inflation of 3–5% can significantly increase living costs over a decade.',
            'Central banks typically target inflation around 2%, but actual rates fluctuate based on economic conditions, monetary policy, and global factors.',
        ],
        faqs: [
            { question: 'How does inflation affect my budget?', answer: 'Inflation means you need more dollars to buy the same goods and services. If your income doesn\'t keep pace with inflation, your real purchasing power declines.' },
            { question: 'What is a typical inflation rate?', answer: 'Historical averages in the US range from 2–4% annually, though rates have varied significantly. This calculator uses ranges to account for uncertainty.' },
            { question: 'Are these estimates guaranteed?', answer: 'No. All figures are informational estimates for educational purposes. Actual inflation depends on economic conditions beyond anyone\'s control.' },
        ],
        disclaimer: 'This calculator provides informational estimates only for educational purposes. Actual inflation rates are unpredictable and vary by region, goods, and economic conditions. This is not financial advice.',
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
        intro: 'Net worth — the difference between what you own and what you owe — is a foundational measure of financial health. This calculator projects your net worth over a 5-year period using informational return assumptions.',
        breakdown: [
            'Net worth growth comes from two sources: new savings contributions and investment returns on your existing balance.',
            'Conservative return assumptions (3–5%) reflect low-risk portfolios. Moderate assumptions (5–8%) reflect diversified portfolios. Aggressive assumptions (8–12%) reflect equity-heavy portfolios.',
        ],
        faqs: [
            { question: 'What is net worth?', answer: 'Net worth is the total value of your assets minus your liabilities. It provides a snapshot of your overall financial position.' },
            { question: 'Are these projections guaranteed?', answer: 'No. All projections are informational estimates. Actual returns vary significantly based on market conditions.' },
        ],
        disclaimer: 'This calculator provides informational estimates only. Projected returns are hypothetical and not guaranteed. This is not financial or investment advice.',
    },
};

export const monthlyCashFlowCalculator: CalculatorConfig = {
    slug: 'monthly-cash-flow-calculator',
    title: 'Monthly Cash Flow Calculator',
    subtitle: 'Estimate your monthly cash surplus or deficit for 2026',
    category: 'Finance',
    primaryLabel: 'Estimated Monthly Cash Flow',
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
            { value: 'low', label: 'Low (10–20% of income)' }, { value: 'moderate', label: 'Moderate (20–35%)' },
            { value: 'high', label: 'High (35–50%)' }, { value: 'very-high', label: 'Very High (45–65%)' },
        ]},
    ],
    calculate: calculateMonthlyCashFlow,
    outputs: [
        { key: 'totalExpenses', label: 'Total Expenses' },
        { key: 'annualSurplus', label: 'Annual Cash Flow' },
        { key: 'variableRange', label: 'Variable Expenses' },
    ],
    content: {
        intro: 'Cash flow is the lifeblood of personal finance. Understanding your monthly surplus or deficit helps you plan savings, manage debt, and prepare for expenses.',
        breakdown: [
            'Positive cash flow means income exceeds expenses — the surplus can go toward savings, investments, or debt payoff.',
            'Negative cash flow indicates spending exceeds income, requiring adjustments to avoid debt accumulation.',
        ],
        faqs: [
            { question: 'What is cash flow?', answer: 'Cash flow is the difference between money coming in (income) and money going out (expenses) over a period.' },
            { question: 'How do I improve cash flow?', answer: 'Either increase income or reduce expenses — often variable expenses are the easiest to adjust.' },
        ],
        disclaimer: 'This calculator provides informational estimates only. Actual cash flow depends on individual circumstances and spending patterns. This is not financial advice.',
    },
};

export const annualHouseholdCostEstimator: CalculatorConfig = {
    slug: 'annual-household-cost-estimator',
    title: 'Annual Household Cost Estimator',
    subtitle: 'Estimate your total annual household expenses across major categories for 2026',
    category: 'Finance',
    primaryLabel: 'Estimated Annual Household Cost',
    inputs: [
        { key: 'housingCost', label: 'Housing Costs', type: 'select', defaultValue: 'average', options: [
            { value: 'low', label: 'Low ($600–$1,000/mo)' }, { value: 'moderate', label: 'Moderate ($1,000–$1,800/mo)' },
            { value: 'average', label: 'Average ($1,500–$2,500/mo)' }, { value: 'high', label: 'High ($2,500–$4,000/mo)' },
            { value: 'very-high', label: 'Very High ($4,000–$6,500/mo)' },
        ]},
        { key: 'utilities', label: 'Utilities', type: 'select', defaultValue: 'moderate', options: [
            { value: 'low', label: 'Low ($150–$250/mo)' }, { value: 'moderate', label: 'Moderate ($250–$400/mo)' },
            { value: 'average', label: 'Average ($350–$550/mo)' }, { value: 'high', label: 'High ($500–$800/mo)' },
        ]},
        { key: 'food', label: 'Food & Groceries', type: 'select', defaultValue: 'moderate', options: [
            { value: 'low', label: 'Low ($300–$500/mo)' }, { value: 'moderate', label: 'Moderate ($500–$800/mo)' },
            { value: 'average', label: 'Average ($700–$1,100/mo)' }, { value: 'high', label: 'High ($1,000–$1,600/mo)' },
        ]},
        { key: 'transport', label: 'Transportation', type: 'select', defaultValue: 'moderate', options: [
            { value: 'low', label: 'Low ($100–$300/mo)' }, { value: 'moderate', label: 'Moderate ($300–$600/mo)' },
            { value: 'average', label: 'Average ($500–$900/mo)' }, { value: 'high', label: 'High ($800–$1,400/mo)' },
        ]},
    ],
    calculate: calculateAnnualHouseholdCost,
    outputs: [
        { key: 'monthlyLow', label: 'Monthly (Low)' },
        { key: 'monthlyHigh', label: 'Monthly (High)' },
        { key: 'categories', label: 'Categories' },
    ],
    content: {
        intro: 'Annual household costs encompass all major recurring expenses — housing, utilities, food, and transportation. Understanding the full picture helps with budgeting and financial planning.',
        breakdown: [
            'Housing typically represents the largest share of household spending. Utilities, food, and transportation each add significantly to the total.',
            'Costs vary widely by location, household size, and lifestyle choices.',
        ],
        faqs: [
            { question: 'What counts as housing costs?', answer: 'Rent or mortgage payments, property taxes, insurance, and HOA fees if applicable.' },
            { question: 'Are these estimates accurate for my area?', answer: 'These are informational national ranges. Your actual costs depend on your specific location and circumstances.' },
        ],
        disclaimer: 'This estimator provides informational estimates only for educational purposes. Actual costs vary significantly by location, household size, and lifestyle. This is not financial advice.',
    },
};

export const subscriptionInflationImpactCalculator: CalculatorConfig = {
    slug: 'subscription-inflation-impact-calculator',
    title: 'Subscription Inflation Impact Calculator',
    subtitle: 'Estimate how subscription price increases affect your budget over time for 2026',
    category: 'Finance',
    primaryLabel: 'Estimated Total Subscription Cost',
    inputs: [
        { key: 'monthlySubscriptions', label: 'Monthly Subscriptions ($)', type: 'select', defaultValue: '100', options: [
            { value: '50', label: '$50' }, { value: '100', label: '$100' }, { value: '150', label: '$150' },
            { value: '200', label: '$200' }, { value: '300', label: '$300' }, { value: '500', label: '$500' },
        ]},
        { key: 'annualIncrease', label: 'Annual Price Increase', type: 'select', defaultValue: 'moderate', options: [
            { value: 'low', label: 'Low (2–4%)' }, { value: 'moderate', label: 'Moderate (4–8%)' },
            { value: 'average', label: 'Average (6–10%)' }, { value: 'high', label: 'High (8–14%)' }, { value: 'very-high', label: 'Very High (12–18%)' },
        ]},
        { key: 'timeHorizon', label: 'Time Horizon (Years)', type: 'select', defaultValue: '5', options: [
            { value: '1', label: '1 Year' }, { value: '3', label: '3 Years' }, { value: '5', label: '5 Years' }, { value: '10', label: '10 Years' },
        ]},
    ],
    calculate: calculateSubscriptionInflation,
    outputs: [
        { key: 'inflationImpact', label: 'Inflation Impact' },
        { key: 'endMonthly', label: 'Monthly at End' },
        { key: 'baseCost', label: 'Base Cost (No Increase)' },
    ],
    content: {
        intro: 'Subscription services regularly increase prices. What seems like a small annual increase compounds over time, potentially adding hundreds or thousands to your annual spending.',
        breakdown: [
            'Streaming, software, and other subscription services typically raise prices 4–12% annually.',
            'A $100/month subscription increasing 8% yearly costs over $1,400/month after 5 years.',
        ],
        faqs: [
            { question: 'How often do subscriptions increase prices?', answer: 'Most major subscription services increase prices annually or every 1–2 years.' },
            { question: 'Can I prevent price increases?', answer: 'Some services offer locked rates for annual prepayment. Otherwise, price increases are generally unavoidable.' },
        ],
        disclaimer: 'This calculator provides informational estimates only. Actual subscription costs depend on individual service providers and their pricing decisions. This is not financial advice.',
    },
};

export const savingsGoalTimelineCalculator: CalculatorConfig = {
    slug: 'savings-goal-timeline-calculator',
    title: 'Savings Goal Timeline Calculator',
    subtitle: 'Estimate how long it will take to reach your savings goal for 2026',
    category: 'Finance',
    primaryLabel: 'Estimated Time to Goal',
    inputs: [
        { key: 'goalAmount', label: 'Goal Amount ($)', type: 'select', defaultValue: '20000', options: [
            { value: '5000', label: '$5,000' }, { value: '10000', label: '$10,000' }, { value: '20000', label: '$20,000' },
            { value: '50000', label: '$50,000' }, { value: '100000', label: '$100,000' }, { value: '250000', label: '$250,000' },
        ]},
        { key: 'currentSavings', label: 'Current Savings ($)', type: 'select', defaultValue: '2000', options: [
            { value: '0', label: '$0' }, { value: '1000', label: '$1,000' }, { value: '2000', label: '$2,000' },
            { value: '5000', label: '$5,000' }, { value: '10000', label: '$10,000' }, { value: '25000', label: '$25,000' },
        ]},
        { key: 'monthlyContribution', label: 'Monthly Contribution ($)', type: 'select', defaultValue: '500', options: [
            { value: '100', label: '$100' }, { value: '250', label: '$250' }, { value: '500', label: '$500' },
            { value: '1000', label: '$1,000' }, { value: '2000', label: '$2,000' }, { value: '3000', label: '$3,000' },
        ]},
        { key: 'returnRate', label: 'Expected Return Rate', type: 'select', defaultValue: 'low', options: [
            { value: 'none', label: 'None (0%)' }, { value: 'low', label: 'Low (2–4%)' },
            { value: 'moderate', label: 'Moderate (4–7%)' }, { value: 'high', label: 'High (6–10%)' },
        ]},
    ],
    calculate: calculateSavingsGoal,
    outputs: [
        { key: 'monthsRange', label: 'Months to Goal' },
        { key: 'totalContrib', label: 'Total Contributions' },
        { key: 'remaining', label: 'Remaining Needed' },
    ],
    content: {
        intro: 'Whether saving for a down payment, emergency fund, or major purchase, knowing your timeline helps you plan. This calculator estimates how long it will take to reach your goal based on your contributions and expected returns.',
        breakdown: [
            'Consistent monthly contributions are the foundation of reaching savings goals.',
            'Investment returns can accelerate your timeline, but come with risk and variability.',
        ],
        faqs: [
            { question: 'Should I assume investment returns?', answer: 'For short-term goals (under 3 years), conservative or no-return assumptions are safer. For longer-term goals, moderate returns may be reasonable.' },
            { question: 'What if I can\'t contribute the full amount each month?', answer: 'Even smaller consistent contributions add up. The key is consistency over time.' },
        ],
        disclaimer: 'This calculator provides informational estimates only. Actual timelines depend on contribution consistency and investment performance. This is not financial advice.',
    },
};

export const emergencyExpenseCoverageCalculator: CalculatorConfig = {
    slug: 'emergency-expense-coverage-calculator',
    title: 'Emergency Expense Coverage Calculator',
    subtitle: 'Estimate if your savings can cover emergency expenses for 2026',
    category: 'Finance',
    primaryLabel: 'Estimated Coverage Gap/Surplus',
    inputs: [
        { key: 'emergencyCost', label: 'Emergency Cost Level', type: 'select', defaultValue: 'moderate', options: [
            { value: 'minor', label: 'Minor ($500–$2,000)' }, { value: 'moderate', label: 'Moderate ($2,000–$5,000)' },
            { value: 'major', label: 'Major ($5,000–$15,000)' }, { value: 'severe', label: 'Severe ($10,000–$30,000)' },
            { value: 'catastrophic', label: 'Catastrophic ($25,000–$75,000)' },
        ]},
        { key: 'availableSavings', label: 'Available Savings ($)', type: 'select', defaultValue: '5000', options: [
            { value: '1000', label: '$1,000' }, { value: '2500', label: '$2,500' }, { value: '5000', label: '$5,000' },
            { value: '10000', label: '$10,000' }, { value: '25000', label: '$25,000' }, { value: '50000', label: '$50,000' },
        ]},
    ],
    calculate: calculateEmergencyCoverage,
    outputs: [
        { key: 'coveragePct', label: 'Coverage %' },
        { key: 'monthsCovered', label: 'Months Covered' },
        { key: 'savings', label: 'Your Savings' },
    ],
    content: {
        intro: 'Emergencies happen — car repairs, medical bills, job loss. Knowing whether your savings can cover unexpected expenses helps you prepare and plan.',
        breakdown: [
            'Financial guidance typically recommends 3–6 months of expenses in an emergency fund.',
            'Negative gaps indicate a need to build more savings before a potential emergency.',
        ],
        faqs: [
            { question: 'How much emergency savings do I need?', answer: 'A common guideline is 3–6 months of essential expenses, though the right amount depends on your job stability, health, and other factors.' },
            { question: 'What counts as an emergency?', answer: 'Unexpected necessary expenses like medical bills, car repairs, home repairs, or job loss — not planned expenses or discretionary purchases.' },
        ],
        disclaimer: 'This calculator provides informational estimates only. Actual emergency costs vary widely. This is not financial advice.',
    },
};

export const debtPayoffTimelineCalculator: CalculatorConfig = {
    slug: 'debt-payoff-timeline-calculator',
    title: 'Debt Payoff Timeline Calculator',
    subtitle: 'Estimate how long it will take to pay off your debt for 2026',
    category: 'Finance',
    primaryLabel: 'Estimated Debt-Free Timeline',
    inputs: [
        { key: 'totalDebt', label: 'Total Debt ($)', type: 'select', defaultValue: '10000', options: [
            { value: '2500', label: '$2,500' }, { value: '5000', label: '$5,000' }, { value: '10000', label: '$10,000' },
            { value: '25000', label: '$25,000' }, { value: '50000', label: '$50,000' }, { value: '100000', label: '$100,000' },
        ]},
        { key: 'monthlyPayment', label: 'Monthly Payment ($)', type: 'select', defaultValue: '500', options: [
            { value: '100', label: '$100' }, { value: '250', label: '$250' }, { value: '500', label: '$500' },
            { value: '1000', label: '$1,000' }, { value: '2000', label: '$2,000' }, { value: '3000', label: '$3,000' },
        ]},
        { key: 'interestRate', label: 'Interest Rate Range', type: 'select', defaultValue: 'moderate', options: [
            { value: 'low', label: 'Low (4–8%)' }, { value: 'moderate', label: 'Moderate (8–14%)' },
            { value: 'high', label: 'High (14–22%)' }, { value: 'very-high', label: 'Very High (20–30%)' },
        ]},
    ],
    calculate: calculateDebtPayoff,
    outputs: [
        { key: 'monthsRange', label: 'Months to Payoff' },
        { key: 'totalPaid', label: 'Total Amount Paid' },
        { key: 'interestPaid', label: 'Total Interest Paid' },
    ],
    content: {
        intro: 'Debt payoff timelines depend on your balance, payment amount, and interest rate. Understanding the true cost of debt — including total interest — helps motivate faster payoff strategies.',
        breakdown: [
            'Higher interest rates dramatically increase both the timeline and total cost of debt.',
            'Paying even a little extra each month can significantly reduce your payoff time and total interest.',
        ],
        faqs: [
            { question: 'Should I pay minimums or more?', answer: 'Paying more than the minimum accelerates payoff and reduces total interest. Even small extra amounts help.' },
            { question: 'Which debt should I pay first?', answer: 'The avalanche method (highest interest first) saves the most money. The snowball method (smallest balance first) provides psychological wins.' },
        ],
        disclaimer: 'This calculator provides informational estimates only. Actual payoff timelines depend on interest rate changes, payment consistency, and other factors. This is not financial advice.',
    },
};

export const costOfDelayedRetirementCalculator: CalculatorConfig = {
    slug: 'cost-of-delayed-retirement-calculator',
    title: 'Cost of Delayed Retirement Calculator',
    subtitle: 'Estimate the opportunity cost of delaying retirement for 2026',
    category: 'Finance',
    primaryLabel: 'Estimated Opportunity Cost',
    inputs: [
        { key: 'plannedRetirementAge', label: 'Planned Retirement Age', type: 'select', defaultValue: '65', options: [
            { value: '55', label: '55' }, { value: '60', label: '60' }, { value: '62', label: '62' },
            { value: '65', label: '65' }, { value: '67', label: '67' }, { value: '70', label: '70' },
        ]},
        { key: 'delayedYears', label: 'Years Delayed', type: 'select', defaultValue: '3', options: [
            { value: '1', label: '1 Year' }, { value: '2', label: '2 Years' }, { value: '3', label: '3 Years' },
            { value: '5', label: '5 Years' }, { value: '7', label: '7 Years' }, { value: '10', label: '10 Years' },
        ]},
        { key: 'monthlyIncomeNeed', label: 'Monthly Retirement Income Need', type: 'select', defaultValue: 'moderate', options: [
            { value: 'low', label: 'Low ($2,500–$3,500)' }, { value: 'moderate', label: 'Moderate ($3,500–$5,000)' },
            { value: 'average', label: 'Average ($5,000–$7,500)' }, { value: 'high', label: 'High ($7,500–$12,000)' },
            { value: 'very-high', label: 'Very High ($10,000–$18,000)' },
        ]},
    ],
    calculate: calculateDelayedRetirement,
    outputs: [
        { key: 'actualRetireAge', label: 'Actual Retirement Age' },
        { key: 'lostMonths', label: 'Lost Retirement Months' },
        { key: 'monthlyIncome', label: 'Monthly Income Need' },
    ],
    content: {
        intro: 'Delaying retirement means trading retirement months for continued work. While there can be financial benefits, understanding the opportunity cost helps you make informed decisions.',
        breakdown: [
            'Each year of delayed retirement is a year of retirement income you don\'t receive — even if you\'re earning a salary.',
            'Delayed retirement may increase Social Security benefits but reduces total retirement years.',
        ],
        faqs: [
            { question: 'Is delaying retirement always bad?', answer: 'Not necessarily. Delaying can increase savings, Social Security benefits, and reduce portfolio withdrawal years. But it also reduces retirement years.' },
            { question: 'What about health considerations?', answer: 'Health and longevity expectations should factor into retirement timing decisions. This calculator focuses on financial opportunity cost only.' },
        ],
        disclaimer: 'This calculator provides informational estimates only. Retirement planning involves many personal factors. This is not financial or retirement advice.',
    },
};

export const personalFinancialHealthScoreCalculator: CalculatorConfig = {
    slug: 'personal-financial-health-score-calculator',
    title: 'Personal Financial Health Score Calculator',
    subtitle: 'Estimate your overall financial health score for 2026',
    category: 'Finance',
    primaryLabel: 'Estimated Financial Health Score',
    inputs: [
        { key: 'income', label: 'Monthly Income Level', type: 'select', defaultValue: 'moderate', options: [
            { value: 'low', label: 'Low (~$3,000)' }, { value: 'moderate', label: 'Moderate (~$5,000)' },
            { value: 'average', label: 'Average (~$7,000)' }, { value: 'high', label: 'High (~$10,000)' },
            { value: 'very-high', label: 'Very High (~$15,000)' },
        ]},
        { key: 'expenses', label: 'Expense Ratio (% of Income)', type: 'select', defaultValue: 'moderate', options: [
            { value: 'low', label: 'Low (40–55%)' }, { value: 'moderate', label: 'Moderate (55–70%)' },
            { value: 'high', label: 'High (70–85%)' }, { value: 'very-high', label: 'Very High (80–95%)' },
        ]},
        { key: 'savingsRate', label: 'Savings Rate (% of Income)', type: 'select', defaultValue: 'moderate', options: [
            { value: 'none', label: 'None (0–2%)' }, { value: 'low', label: 'Low (2–8%)' },
            { value: 'moderate', label: 'Moderate (8–15%)' }, { value: 'high', label: 'High (15–25%)' },
            { value: 'very-high', label: 'Very High (25–40%)' },
        ]},
        { key: 'debtLevel', label: 'Debt-to-Income Level', type: 'select', defaultValue: 'moderate', options: [
            { value: 'none', label: 'None (0–5%)' }, { value: 'low', label: 'Low (5–15%)' },
            { value: 'moderate', label: 'Moderate (15–30%)' }, { value: 'high', label: 'High (30–50%)' },
            { value: 'very-high', label: 'Very High (45–70%)' },
        ]},
    ],
    calculate: calculateFinancialHealth,
    outputs: [
        { key: 'ratingLabel', label: 'Rating' },
        { key: 'expenseRatio', label: 'Expense Ratio' },
        { key: 'savingsRate', label: 'Savings Rate' },
    ],
    content: {
        intro: 'Financial health encompasses multiple factors — income stability, expense management, savings rate, and debt levels. This score provides a simplified assessment based on key indicators.',
        breakdown: [
            'Lower expense ratios, higher savings rates, and lower debt levels all contribute to better financial health.',
            'The score is a simplified indicator — actual financial health involves many personal factors.',
        ],
        faqs: [
            { question: 'What is a good financial health score?', answer: '60+ is generally considered good, 80+ excellent. Below 40 indicates areas that may need attention.' },
            { question: 'How can I improve my score?', answer: 'Reduce expenses, increase savings rate, and pay down debt. Even small improvements in each area compound.' },
        ],
        disclaimer: 'This calculator provides a simplified informational score for educational purposes only. Actual financial health depends on many factors not captured here. This is not financial advice.',
    },
};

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
        intro: 'A monthly budget helps you track income against expenses and savings goals. This calculator provides informational estimates based on common budgeting frameworks.',
        breakdown: [
            'Popular budgeting frameworks suggest allocating roughly 50% to needs, 30% to wants, and 20% to savings.',
            'Adjusting variable expenses is often the easiest way to improve your monthly balance.',
        ],
        faqs: [
            { question: 'How much should I save each month?', answer: 'Financial guidelines generally suggest saving at least 10–20% of gross income.' },
            { question: 'What counts as a fixed vs variable expense?', answer: 'Fixed expenses are recurring costs that stay constant. Variable expenses fluctuate and include groceries, dining, and entertainment.' },
        ],
        disclaimer: 'This calculator provides informational estimates only for educational purposes. This is not financial advice.',
    },
};

export const financeCalculators = [
    costOfInflationImpactCalculator,
    netWorthGrowthCalculator,
    monthlyCashFlowCalculator,
    annualHouseholdCostEstimator,
    subscriptionInflationImpactCalculator,
    savingsGoalTimelineCalculator,
    emergencyExpenseCoverageCalculator,
    debtPayoffTimelineCalculator,
    costOfDelayedRetirementCalculator,
    personalFinancialHealthScoreCalculator,
    monthlyBudgetCalculator,
];
