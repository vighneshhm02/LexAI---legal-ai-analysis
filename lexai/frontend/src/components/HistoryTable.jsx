export default function HistoryTable({ items, onSelect }) {
  return (
    <div className="glass p-4 space-y-3">
      <h3 className="text-lg font-semibold">Recent Uploads</h3>
      <div className="space-y-2 max-h-72 overflow-y-auto pr-1">
        {items.length === 0 && <p className="text-sm text-slate-400">No uploads yet.</p>}
        {items.map((item) => (
          <button
            key={item.doc_id}
            onClick={() => onSelect(item)}
            className="w-full text-left bg-slate-900 hover:bg-slate-800 border border-slate-800 rounded-lg p-3 transition-smooth"
          >
            <p className="text-sm font-medium truncate">{item.filename}</p>
            <p className="text-xs text-slate-400">{item.page_count} pages • {item.word_count} words</p>
          </button>
        ))}
      </div>
    </div>
  );
}
