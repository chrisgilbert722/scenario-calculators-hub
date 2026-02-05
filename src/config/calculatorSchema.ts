export interface InputConfig {
    key: string;
    label: string;
    type: 'select' | 'number';
    options?: { value: string; label: string }[];
    defaultValue: string;
}

export interface OutputConfig {
    key: string;
    label: string;
}

export interface FAQ {
    question: string;
    answer: string;
}

export interface CalculatorResult {
    low: number;
    high: number;
    formattedLow: string;
    formattedHigh: string;
    resultMap: Record<string, string>;
    breakdown: { label: string; valueLow: string; valueHigh: string }[];
}

export interface CalculatorConfig {
    slug: string;
    title: string;
    subtitle: string;
    category: string;
    primaryLabel: string;
    inputs: InputConfig[];
    calculate: (values: Record<string, string>) => CalculatorResult;
    outputs: OutputConfig[];
    content: {
        intro: string;
        breakdown: string[];
        faqs: FAQ[];
        disclaimer: string;
    };
}
