import type { CalculatorConfig } from '../calculatorSchema';
import { calculateSeverance } from '../../logic/legal/severanceCalculations';
import { calculateOvertime } from '../../logic/legal/overtimeCalculations';

export const severancePayEstimator: CalculatorConfig = {
    slug: 'severance-pay-estimator',
    title: 'Severance Pay Estimator',
    subtitle: 'Estimate your potential severance pay range based on salary, tenure, and formula tier for 2026',
    category: 'Legal',
    primaryLabel: 'Estimated Severance Pay Range',
    inputs: [
        { key: 'annualSalary', label: 'Annual Salary ($)', type: 'select', defaultValue: '75000', options: [
            { value: '40000', label: '$40,000' }, { value: '60000', label: '$60,000' }, { value: '75000', label: '$75,000' },
            { value: '100000', label: '$100,000' }, { value: '150000', label: '$150,000' }, { value: '200000', label: '$200,000' },
        ]},
        { key: 'yearsEmployed', label: 'Years Employed', type: 'select', defaultValue: '5', options: [
            { value: '1', label: '1 year' }, { value: '3', label: '3 years' }, { value: '5', label: '5 years' },
            { value: '10', label: '10 years' }, { value: '15', label: '15 years' }, { value: '20', label: '20 years' },
        ]},
        { key: 'formulaTier', label: 'Severance Formula Tier', type: 'select', defaultValue: 'standard', options: [
            { value: 'minimal', label: 'Minimal (0.5–1 wk/yr)' }, { value: 'standard', label: 'Standard (1–2 wk/yr)' },
            { value: 'generous', label: 'Generous (2–4 wk/yr)' }, { value: 'executive', label: 'Executive (3–6 wk/yr)' },
        ]},
        { key: 'state', label: 'State', type: 'select', defaultValue: 'OTHER', options: [
            { value: 'CA', label: 'California' }, { value: 'NY', label: 'New York' }, { value: 'TX', label: 'Texas' },
            { value: 'FL', label: 'Florida' }, { value: 'IL', label: 'Illinois' }, { value: 'WA', label: 'Washington' },
            { value: 'MA', label: 'Massachusetts' }, { value: 'PA', label: 'Pennsylvania' }, { value: 'OTHER', label: 'Other State' },
        ]},
        { key: 'includeBonus', label: 'Include Bonus Adjustment?', type: 'select', defaultValue: 'no', options: [
            { value: 'no', label: 'No' }, { value: 'yes', label: 'Yes (+12%)' },
        ]},
    ],
    calculate: calculateSeverance,
    outputs: [
        { key: 'weeksRange', label: 'Weeks of Severance' },
        { key: 'weeklyRate', label: 'Weekly Pay Rate' },
        { key: 'bonusAdj', label: 'Bonus Adjustment' },
    ],
    content: {
        intro: 'Severance pay is compensation provided by an employer to an employee upon termination of employment. While not legally required in most U.S. states, many companies offer severance as part of separation agreements. The amount typically depends on salary, length of service, and the employer\'s formula tier.',
        breakdown: [
            'Standard severance formulas typically provide 1–2 weeks of pay per year of service. Generous packages may offer 2–4 weeks, while executive-level agreements can reach 3–6 weeks per year of service.',
            'Some employers include a bonus component that increases the base severance by a percentage — typically around 10–15% for those with bonus-eligible compensation structures.',
            'State-level employment regulations can affect severance expectations. Higher cost-of-living states such as California and New York may see slight adjustments reflecting local market norms, though severance is generally governed by individual employment agreements rather than state law.',
        ],
        faqs: [
            { question: 'Is severance pay legally required?', answer: 'In most U.S. states, severance pay is not legally mandated. It is typically offered at the employer\'s discretion or as part of an employment contract or separation agreement.' },
            { question: 'How is severance typically calculated?', answer: 'The most common formula is a certain number of weeks of pay per year of service. The exact number depends on the employer\'s policy, your role level, and negotiation.' },
            { question: 'Is severance pay taxable?', answer: 'Yes, severance pay is generally considered taxable income by the IRS. Consult a tax professional for guidance specific to your situation.' },
            { question: 'Can I negotiate severance?', answer: 'In many cases, yes. Factors that may strengthen your position include tenure, role level, circumstances of departure, and whether a non-compete or release is being requested.' },
            { question: 'Are these estimates guaranteed?', answer: 'No. All figures are informational estimates for educational purposes only. Actual severance depends on employer policy, employment agreements, and individual negotiations.' },
        ],
        disclaimer: 'This estimator provides informational estimates only for educational purposes. This is not legal advice. Actual severance amounts depend on employer policies, employment agreements, and individual circumstances. Consult a qualified employment attorney for specific guidance.',
    },
};

export const overtimeEligibilityChecker: CalculatorConfig = {
    slug: 'overtime-eligibility-checker',
    title: 'Overtime Eligibility Checker',
    subtitle: 'Estimate your likelihood of qualifying for overtime pay under FLSA guidelines for 2026',
    category: 'Legal',
    primaryLabel: 'Estimated Eligibility Likelihood',
    inputs: [
        { key: 'jobRole', label: 'Job Role Category', type: 'select', defaultValue: 'other', options: [
            { value: 'executive', label: 'Executive / Management' }, { value: 'administrative', label: 'Administrative' },
            { value: 'professional', label: 'Professional' }, { value: 'computer', label: 'Computer / IT' },
            { value: 'outside-sales', label: 'Outside Sales' }, { value: 'retail', label: 'Retail' },
            { value: 'manufacturing', label: 'Manufacturing' }, { value: 'food-service', label: 'Food Service' },
            { value: 'healthcare-nonexempt', label: 'Healthcare (Non-Exempt)' }, { value: 'construction', label: 'Construction' },
            { value: 'other', label: 'Other' },
        ]},
        { key: 'payType', label: 'Pay Type', type: 'select', defaultValue: 'hourly', options: [
            { value: 'hourly', label: 'Hourly' }, { value: 'salary', label: 'Salary' },
        ]},
        { key: 'weeklyEarnings', label: 'Weekly Earnings ($)', type: 'select', defaultValue: '1000', options: [
            { value: '500', label: '$500' }, { value: '750', label: '$750' }, { value: '1000', label: '$1,000' },
            { value: '1250', label: '$1,250' }, { value: '1500', label: '$1,500' }, { value: '2000', label: '$2,000' },
        ]},
        { key: 'state', label: 'State', type: 'select', defaultValue: 'OTHER', options: [
            { value: 'CA', label: 'California' }, { value: 'NY', label: 'New York' }, { value: 'WA', label: 'Washington' },
            { value: 'CO', label: 'Colorado' }, { value: 'AK', label: 'Alaska' }, { value: 'NV', label: 'Nevada' },
            { value: 'OTHER', label: 'Other (Federal Rules)' },
        ]},
        { key: 'dutiesTest', label: 'Duties Classification', type: 'select', defaultValue: 'unclear', options: [
            { value: 'non-exempt', label: 'Non-Exempt Duties' }, { value: 'exempt', label: 'Exempt Duties' }, { value: 'unclear', label: 'Unclear / Mixed' },
        ]},
    ],
    calculate: calculateOvertime,
    outputs: [
        { key: 'flsaIndicator', label: 'FLSA Indicator' },
        { key: 'stateNotes', label: 'State Notes' },
        { key: 'effectiveThreshold', label: 'Salary Threshold' },
    ],
    content: {
        intro: 'The Fair Labor Standards Act (FLSA) requires employers to pay overtime (typically 1.5x regular rate) for hours worked over 40 per week, unless the employee qualifies for an exemption. Exemption status depends on salary level, pay type, job duties, and sometimes state-specific rules. This checker provides an informational estimate of eligibility likelihood.',
        breakdown: [
            'The federal salary threshold for overtime exemption is $58,656 annually as of 2026. Employees earning below this threshold on salary are generally eligible for overtime regardless of duties. Some states set higher thresholds.',
            'Hourly workers are almost always eligible for overtime under FLSA. Salaried workers must meet both a salary threshold and a duties test to be classified as exempt.',
            'Job role matters significantly. Executive, administrative, and professional roles are more commonly classified as exempt. Retail, manufacturing, food service, and construction roles are more commonly non-exempt and overtime-eligible.',
        ],
        faqs: [
            { question: 'What is the FLSA overtime threshold?', answer: 'As of 2026, the federal salary threshold is $58,656 per year. Salaried employees earning below this amount are generally eligible for overtime. Some states have higher thresholds.' },
            { question: 'Are hourly workers always eligible?', answer: 'In most cases, hourly workers are non-exempt and eligible for overtime pay. However, certain narrow exemptions may apply in specific industries.' },
            { question: 'What is the duties test?', answer: 'The duties test evaluates whether an employee\'s primary job responsibilities qualify for an exemption category (executive, administrative, professional, etc.). Meeting the salary threshold alone is not sufficient — duties must also qualify.' },
            { question: 'Does my state matter?', answer: 'Yes. Some states like California, New York, and Washington have higher salary thresholds or additional overtime rules such as daily overtime requirements.' },
            { question: 'Is this a legal determination?', answer: 'No. This tool provides informational estimates only. Actual overtime eligibility is a legal determination that depends on specific job duties, employer classification, and applicable laws. Consult an employment attorney for definitive guidance.' },
        ],
        disclaimer: 'This checker provides informational estimates only for educational purposes. This is not legal advice and does not constitute a legal determination of overtime eligibility. Actual eligibility depends on specific job duties, employer classification, and applicable federal and state laws. Consult a qualified employment attorney for specific guidance.',
    },
};

export const legalCalculators = [severancePayEstimator, overtimeEligibilityChecker];
