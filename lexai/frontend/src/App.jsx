import { useEffect, useMemo, useState } from 'react';
import { Moon, Sun, AlertTriangle } from 'lucide-react';
import UploadPanel from './components/UploadPanel';
import SummaryCard from './components/SummaryCard';
import ClauseExtractor from './components/ClauseExtractor';
import RiskMeter from './components/RiskMeter';
import ChatInterface from './components/ChatInterface';
import HistoryTable from './components/HistoryTable';

const API_BASE = 'http://localhost:8000';

function highlightRiskyText(rawText, riskySentences) {
  if (!rawText) return '';
  let html = rawText;
  (riskySentences || []).forEach((sentence) => {
    if (!sentence || sentence.length < 12) return;
    const safe = sentence.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    html = html.replace(new RegExp(safe, 'gi'), `<mark class="bg-danger/30 text-red-200 px-1 rounded">${sentence}</mark>`);
  });
  return html;
}

export default function App() {
  const [dark, setDark] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [docId, setDocId] = useState('');
  const [rawText, setRawText] = useState('');
  const [meta, setMeta] = useState(null);
  const [analysis, setAnalysis] = useState(null);
  const [history, setHistory] = useState([]);
  const [error, setError] = useState('');
  const [analyzing, setAnalyzing] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
  }, [dark]);

  const fetchHistory = async () => {
    try {
      const response = await fetch(`${API_BASE}/history`);
      const data = await response.json();
      setHistory(data.items || []);
    } catch {
      setHistory([]);
    }
  };

  useEffect(() => {
    fetchHistory();
  }, []);

  const handleUpload = async (file) => {
    setError('');
    const ext = file.name.toLowerCase();
    if (!ext.endsWith('.pdf') && !ext.endsWith('.docx')) {
      setError('Unsupported file type. Use PDF or DOCX.');
      return;
    }

    setUploading(true);
    setProgress(10);
    setAnalysis(null);

    const formData = new FormData();
    formData.append('file', file);

    const progressTimer = setInterval(() => {
      setProgress((prev) => (prev >= 90 ? prev : prev + 10));
    }, 300);

    try {
      const uploadResponse = await fetch(`${API_BASE}/upload`, { method: 'POST', body: formData });
      const uploadData = await uploadResponse.json();
      if (!uploadResponse.ok) throw new Error(uploadData.detail || 'Upload failed');

      setDocId(uploadData.doc_id);
      setRawText(uploadData.raw_text);
      setMeta({ page_count: uploadData.page_count, word_count: uploadData.word_count });
      setProgress(100);

      setAnalyzing(true);
      const analyzeResponse = await fetch(`${API_BASE}/analyze/${uploadData.doc_id}`, { method: 'POST' });
      const analyzeData = await analyzeResponse.json();
      if (!analyzeResponse.ok) throw new Error(analyzeData.detail || 'Analysis failed');
      setAnalysis(analyzeData);
      fetchHistory();
    } catch (uploadError) {
      setError(uploadError.message || 'Something went wrong.');
    } finally {
      clearInterval(progressTimer);
      setUploading(false);
      setAnalyzing(false);
      setTimeout(() => setProgress(0), 600);
    }
  };

  const askQuestion = async (question) => {
    try {
      const response = await fetch(`${API_BASE}/chat/${docId}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question })
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.detail || 'Chat failed');
      return data;
    } catch (chatError) {
      return { error: chatError.message };
    }
  };

  const riskyPreview = useMemo(() => highlightRiskyText(rawText, analysis?.risky_sentences), [rawText, analysis]);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <header className="border-b border-slate-800 px-4 py-3 flex items-center justify-between sticky top-0 bg-slate-950/90 backdrop-blur z-40">
        <div>
          <h1 className="text-xl font-bold">LexAI</h1>
          <p className="text-xs text-slate-400">Legal Document Summarizer & Q&A Platform</p>
        </div>
        <button
          onClick={() => setDark((prev) => !prev)}
          className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 transition-smooth"
          aria-label="Toggle dark mode"
        >
          {dark ? <Sun size={18} /> : <Moon size={18} />}
        </button>
      </header>

      <main className="p-4 grid gap-4 xl:grid-cols-[280px,1fr,360px]">
        <aside className="space-y-4">
          <UploadPanel onFileSelect={handleUpload} uploading={uploading || analyzing} progress={progress} />
          <HistoryTable
            items={history}
            onSelect={(item) => {
              setDocId(item.doc_id);
              setMeta({ page_count: item.page_count, word_count: item.word_count });
            }}
          />
        </aside>

        <section className="space-y-4">
          {error && (
            <div className="glass p-3 border border-danger text-red-200 flex items-center gap-2">
              <AlertTriangle className="w-4 h-4" /> {error}
            </div>
          )}

          <SummaryCard analysis={analysis} />
          <ClauseExtractor clauses={analysis?.clauses} />
          <RiskMeter score={analysis?.risk_score || 0} explanation={analysis?.risk_explanation} />

          <div className="glass p-4 space-y-2">
            <h3 className="text-lg font-semibold">Document Preview</h3>
            {meta && <p className="text-xs text-slate-400">{meta.page_count} pages • {meta.word_count} words</p>}
            <div className="max-h-80 overflow-y-auto bg-slate-900 border border-slate-800 rounded-lg p-3 text-sm leading-relaxed whitespace-pre-wrap">
              {rawText ? (
                <div dangerouslySetInnerHTML={{ __html: riskyPreview }} />
              ) : (
                <span className="text-slate-400">Extracted raw text will appear here after upload.</span>
              )}
            </div>
          </div>
        </section>

        <section className="min-h-[500px]">
          <ChatInterface docId={docId} onAsk={askQuestion} loading={uploading || analyzing} />
        </section>
      </main>
    </div>
  );
}
