import { Link } from 'react-router-dom';
import { financeCalculators } from '../config/calculators/finance';
import { legalCalculators } from '../config/calculators/legal';
import { healthcareCalculators } from '../config/calculators/healthcare';
import Footer from '../components/Footer';

const categories = [
    { name: 'Finance', prefix: 'finance', calculators: financeCalculators },
    { name: 'Legal', prefix: 'legal', calculators: legalCalculators },
    { name: 'Healthcare', prefix: 'healthcare', calculators: healthcareCalculators },
];

export default function IndexPage() {
    return (
        <div className="container">
            <div className="header">
                <h1>Scenario Calculators Hub</h1>
                <p className="subtitle">Free informational estimators for budgeting, legal, and healthcare planning — 2026</p>
            </div>
            {categories.map(cat => (
                <div key={cat.name} className="card">
                    <h3 style={{ margin: '0 0 1rem' }}>{cat.name}</h3>
                    <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                        {cat.calculators.map(calc => (
                            <li key={calc.slug} style={{ marginBottom: '0.75rem' }}>
                                <Link to={`/${cat.prefix}/${calc.slug}`} style={{ color: '#3b82f6', textDecoration: 'none', fontWeight: 500 }}>
                                    {calc.title}
                                </Link>
                                <div style={{ fontSize: '0.85rem', color: '#64748b' }}>{calc.subtitle}</div>
                            </li>
                        ))}
                    </ul>
                </div>
            ))}
            <Footer />
        </div>
    );
}
