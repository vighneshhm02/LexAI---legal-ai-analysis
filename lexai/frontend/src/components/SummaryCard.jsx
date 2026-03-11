import { useMemo, useState } from 'react';
import jsPDF from 'jspdf';

const levels = [
  { key: 'summary_brief', label: 'Brief' },
  { key: 'summary_detailed', label: 'Detailed' },
  { key: 'summary_expert', label: 'Expert' }
];

export default function SummaryCard({ analysis }) {
  const [active, setActive] = useState('summary_brief');

  const summaryText = useMemo(() => analysis?.[active] || '', [analysis, active]);

  const downloadPdf = () => {
    if (!analysis) return;
    const doc = new jsPDF();
    doc.setFontSize(16);
    doc.text('LexAI Summary Report', 14, 18);
    doc.setFontSize(11);
    const body = [
      `Brief Summary:\n${analysis.summary_brief}`,
      `Detailed Summary:\n${analysis.summary_detailed}`,
      `Expert Summary:\n${analysis.summary_expert}`,
      `Risk Score: ${analysis.risk_score}%`,
      `Risk Explanation:\n${analysis.risk_explanation}`
    ].join('\n\n');
    const wrapped = doc.splitTextToSize(body, 180);
    doc.text(wrapped, 14, 30);
    doc.save('lexai_summary_report.pdf');
  };

  return (
    <div className="glass p-4 space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold">AI Summary</h3>
        <button
          onClick={downloadPdf}
          className="px-3 py-1.5 bg-primary hover:bg-indigo-500 rounded-lg text-sm transition-smooth"
          disabled={!analysis}
        >
          Download PDF
        </button>
      </div>

      <div className="flex gap-2">
        {levels.map((item) => (
          <button
            key={item.key}
            onClick={() => setActive(item.key)}
            className={`px-3 py-1.5 rounded-lg text-sm transition-smooth ${
              active === item.key ? 'bg-primary text-white' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      <p className="text-sm text-slate-200 leading-relaxed min-h-24">
        {summaryText || 'Run analysis to generate plain-English summaries.'}
      </p>
    </div>
  );
}
