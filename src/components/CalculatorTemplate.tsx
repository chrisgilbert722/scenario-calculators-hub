import { useState } from 'react';
import type { CalculatorConfig } from '../config/calculatorSchema';
import AdContainer from './AdContainer';
import Footer from './Footer';

export default function CalculatorTemplate({ config }: { config: CalculatorConfig }) {
    const [values, setValues] = useState<Record<string, string>>(() => {
        const defaults: Record<string, string> = {};
        for (const input of config.inputs) { defaults[input.key] = input.defaultValue; }
        return defaults;
    });

    const update = (key: string, value: string) => setValues(prev => ({ ...prev, [key]: value }));
    const result = config.calculate(values);

    return (
        <div className="container">
            <div className="header">
                <h1>{config.title}</h1>
                <p className="subtitle">{config.subtitle}</p>
            </div>
            <AdContainer slot="top-banner" format="horizontal" />
            <div className="results-panel">
                <h2>{config.primaryLabel}</h2>
                <div className="hero-number">{result.formattedLow} – {result.formattedHigh}</div>
                <div className="hero-label">Informational estimate — see details below</div>
                <div className="secondary-results">
                    {config.outputs.map(output => (
                        <div key={output.key} className="secondary-stat">
                            <div className="stat-value">{result.resultMap[output.key] ?? '—'}</div>
                            <div className="stat-label">{output.label}</div>
                        </div>
                    ))}
                </div>
            </div>
            <div className="card">
                <div className="input-grid">
                    {config.inputs.map(input => (
                        <div key={input.key} className="input-group">
                            <label>{input.label}</label>
                            {input.type === 'select' && input.options ? (
                                <select value={values[input.key] ?? input.defaultValue} onChange={e => update(input.key, e.target.value)}>
                                    {input.options.map(opt => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
                                </select>
                            ) : (
                                <input type="number" value={values[input.key] ?? input.defaultValue} onChange={e => update(input.key, e.target.value)} />
                            )}
                        </div>
                    ))}
                </div>
            </div>
            {result.breakdown.length > 0 && (
                <div className="card">
                    <h3 style={{ margin: '0 0 1rem' }}>Detailed Breakdown</h3>
                    <table><thead><tr><th>Component</th><th>Low</th><th>High</th></tr></thead>
                        <tbody>{result.breakdown.map(row => (<tr key={row.label}><td>{row.label}</td><td>{row.valueLow}</td><td>{row.valueHigh}</td></tr>))}</tbody>
                    </table>
                </div>
            )}
            <AdContainer slot="mid-content" format="rectangle" />
            <div className="card seo-text">
                <h2>{config.title}</h2>
                <p>{config.content.intro}</p>
                {config.content.breakdown.map((para, i) => <p key={i}>{para}</p>)}
                <h2>Frequently Asked Questions</h2>
                {config.content.faqs.map((faq, i) => (<div key={i}><h3>{faq.question}</h3><p>{faq.answer}</p></div>))}
                <div className="disclaimer"><p><strong>Disclaimer:</strong> {config.content.disclaimer}</p></div>
            </div>
            <Footer />
            <AdContainer slot="sticky-footer" format="horizontal" sticky />
        </div>
    );
}
