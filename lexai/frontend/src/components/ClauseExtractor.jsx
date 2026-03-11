const clauseMeta = [
  { key: 'payment_terms', label: 'Payment Terms' },
  { key: 'termination', label: 'Termination Clauses' },
  { key: 'liability', label: 'Liability Limitations' },
  { key: 'confidentiality', label: 'Confidentiality Terms' },
  { key: 'governing_law', label: 'Governing Law' }
];

export default function ClauseExtractor({ clauses }) {
  return (
    <div className="glass p-4 space-y-3">
      <h3 className="text-lg font-semibold">Key Clause Extraction</h3>
      <div className="grid gap-3 md:grid-cols-2">
        {clauseMeta.map((item) => (
          <div key={item.key} className="bg-slate-900 border border-slate-800 rounded-xl p-3 transition-smooth hover:border-safe">
            <p className="text-xs text-safe font-medium mb-1">{item.label}</p>
            <p className="text-sm text-slate-200 leading-relaxed">{clauses?.[item.key] || 'Not available yet.'}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
