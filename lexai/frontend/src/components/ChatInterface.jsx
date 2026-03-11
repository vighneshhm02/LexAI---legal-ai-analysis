import { useState } from 'react';

export default function ChatInterface({ docId, onAsk, loading }) {
  const [question, setQuestion] = useState('');
  const [messages, setMessages] = useState([]);

  const askQuestion = async () => {
    if (!question.trim() || !docId || loading) return;
    const current = question.trim();
    setQuestion('');
    setMessages((prev) => [...prev, { role: 'user', text: current }]);

    const result = await onAsk(current);
    if (result?.error) {
      setMessages((prev) => [...prev, { role: 'assistant', text: `Error: ${result.error}` }]);
      return;
    }

    setMessages((prev) => [
      ...prev,
      {
        role: 'assistant',
        text: `${result.answer}\n\nConfidence: ${result.confidence}%`,
        sources: result.source_sentences || []
      }
    ]);
  };

  return (
    <div className="glass p-4 h-full flex flex-col">
      <h3 className="text-lg font-semibold mb-3">Document Q&A</h3>
      <div className="flex-1 overflow-y-auto space-y-3 pr-1">
        {messages.length === 0 && <p className="text-sm text-slate-400">Ask questions about the uploaded document.</p>}
        {messages.map((message, index) => (
          <div key={index} className={`rounded-lg p-3 text-sm ${message.role === 'user' ? 'bg-primary/30' : 'bg-slate-800'}`}>
            <p className="whitespace-pre-wrap">{message.text}</p>
            {message.sources?.length > 0 && (
              <div className="mt-2 border-t border-slate-700 pt-2">
                <p className="text-xs text-slate-400 mb-1">Sources:</p>
                {message.sources.map((source, sourceIndex) => (
                  <p key={sourceIndex} className="text-xs text-slate-300 mb-1">• {source}</p>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="mt-3 flex gap-2">
        <input
          className="flex-1 bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-primary"
          value={question}
          onChange={(event) => setQuestion(event.target.value)}
          placeholder={docId ? 'Ask a legal question...' : 'Upload and analyze a document first'}
          disabled={!docId || loading}
          onKeyDown={(event) => event.key === 'Enter' && askQuestion()}
        />
        <button
          onClick={askQuestion}
          className="px-4 py-2 bg-primary rounded-lg hover:bg-indigo-500 transition-smooth text-sm"
          disabled={!docId || loading}
        >
          Ask
        </button>
      </div>
    </div>
  );
}
