import type { CalculatorConfig } from '../calculatorSchema';
import { calculateHospitalStay } from '../../logic/healthcare/hospitalStayCalculations';

export const hospitalStayCostEstimator: CalculatorConfig = {
    slug: 'hospital-stay-cost-estimator',
    title: 'Hospital Stay Cost Estimator',
    subtitle: 'Estimate out-of-pocket hospital stay costs based on room type, length, and insurance for 2026',
    category: 'Healthcare',
    primaryLabel: 'Estimated Out-of-Pocket Cost',
    inputs: [
        { key: 'lengthOfStay', label: 'Length of Stay (Days)', type: 'select', defaultValue: '3', options: [
            { value: '1', label: '1 day' }, { value: '2', label: '2 days' }, { value: '3', label: '3 days' },
            { value: '5', label: '5 days' }, { value: '7', label: '7 days' }, { value: '10', label: '10 days' },
        ]},
        { key: 'roomType', label: 'Room Type', type: 'select', defaultValue: 'shared', options: [
            { value: 'shared', label: 'Shared Room' }, { value: 'private', label: 'Private Room' }, { value: 'icu', label: 'ICU' },
        ]},
        { key: 'admissionType', label: 'Admission Type', type: 'select', defaultValue: 'planned', options: [
            { value: 'planned', label: 'Planned' }, { value: 'emergency', label: 'Emergency (+35%)' },
        ]},
        { key: 'geoCostTier', label: 'Geographic Cost Tier', type: 'select', defaultValue: 'average', options: [
            { value: 'low', label: 'Low Cost Area' }, { value: 'average', label: 'Average Cost Area' }, { value: 'high', label: 'High Cost Area' },
        ]},
        { key: 'insuranceStatus', label: 'Insurance Status', type: 'select', defaultValue: 'insured', options: [
            { value: 'insured', label: 'Insured (Standard)' }, { value: 'high_deductible', label: 'High Deductible Plan' }, { value: 'uninsured', label: 'Uninsured' },
        ]},
    ],
    calculate: calculateHospitalStay,
    outputs: [
        { key: 'roomBoard', label: 'Room & Board' },
        { key: 'physician', label: 'Physician Services' },
        { key: 'avgCost', label: 'Average Estimate' },
    ],
    content: {
        intro: 'Hospital stays are among the most significant healthcare expenses a person can face. Costs depend on the type of room, length of stay, whether the admission is planned or emergency, geographic location, and insurance coverage. This estimator helps you understand the potential out-of-pocket cost range for informational planning purposes.',
        breakdown: [
            'Room and board charges represent the largest component of hospital costs, ranging from $1,800–$2,800 per day for shared rooms to $5,500–$10,000 per day for ICU stays. Emergency admissions typically carry a 35% surcharge over planned admissions.',
            'Physician services, medications, supplies, and ancillary services (labs, imaging, therapy) each add to the daily cost. These charges accumulate with each day of stay.',
            'Insurance dramatically affects out-of-pocket costs. Standard insured patients may pay 15–35% of gross charges, high-deductible plan holders 30–60%, while uninsured patients face the full charge amount. Geographic cost tiers reflect regional variation in hospital pricing.',
        ],
        faqs: [
            { question: 'How much does a hospital stay cost per day?', answer: 'Daily costs vary widely. Shared rooms may range from $1,800–$2,800/day, private rooms $2,800–$4,500/day, and ICU stays $5,500–$10,000/day before insurance adjustments. These are informational estimates reflecting general national ranges.' },
            { question: 'Does insurance cover hospital stays?', answer: 'Most health insurance plans cover hospital stays after deductibles, copays, and coinsurance are applied. The amount you pay depends on your specific plan structure, network status of the hospital, and type of admission.' },
            { question: 'Why are emergency admissions more expensive?', answer: 'Emergency admissions typically involve additional triage, stabilization, and urgent diagnostic procedures that increase the overall cost compared to planned admissions.' },
            { question: 'Does location affect hospital costs?', answer: 'Yes. Hospital costs vary significantly by region. High-cost metro areas can see charges 35% or more above national averages, while lower-cost areas may be 20% below.' },
            { question: 'Are these estimates guaranteed?', answer: 'No. All figures are informational estimates for educational purposes only. Actual hospital costs depend on the specific facility, procedures performed, complications, insurance plan details, and many other factors.' },
        ],
        disclaimer: 'This estimator provides informational estimates only for educational purposes. Actual hospital costs vary significantly based on facility, procedures, complications, insurance plan details, and individual circumstances. This is not medical or financial advice. Contact your healthcare provider and insurance company for specific cost estimates.',
    },
};

export const healthcareCalculators = [hospitalStayCostEstimator];
