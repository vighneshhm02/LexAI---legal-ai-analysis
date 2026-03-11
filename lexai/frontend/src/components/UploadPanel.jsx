import { UploadCloud, FileText } from 'lucide-react';

export default function UploadPanel({ onFileSelect, uploading, progress }) {
  const handleDrop = (event) => {
    event.preventDefault();
    if (uploading) return;
    const file = event.dataTransfer.files?.[0];
    if (file) onFileSelect(file);
  };

  const handleBrowse = (event) => {
    const file = event.target.files?.[0];
    if (file) onFileSelect(file);
  };

  return (
    <div className="glass p-4 space-y-4">
      <div>
        <h2 className="text-lg font-semibold">Upload Document</h2>
        <p className="text-sm text-slate-400">PDF or DOCX legal files</p>
      </div>

      <label
        onDragOver={(event) => event.preventDefault()}
        onDrop={handleDrop}
        className="flex flex-col items-center justify-center h-40 border-2 border-dashed border-slate-700 rounded-xl cursor-pointer hover:border-primary transition-smooth"
      >
        <UploadCloud className="w-10 h-10 text-primary mb-2" />
        <span className="text-sm text-slate-300">Drag & drop or click to upload</span>
        <span className="text-xs text-slate-500 mt-1">Max recommended size: 25MB</span>
        <input
          type="file"
          accept=".pdf,.docx"
          className="hidden"
          onChange={handleBrowse}
          disabled={uploading}
        />
      </label>

      {uploading && (
        <div className="space-y-2">
          <div className="w-full bg-slate-800 rounded-full h-2 overflow-hidden">
            <div className="h-2 bg-primary transition-smooth" style={{ width: `${progress}%` }} />
          </div>
          <p className="text-xs text-slate-400">Processing... {progress}%</p>
        </div>
      )}

      <div className="text-xs text-slate-400 flex items-center gap-2">
        <FileText className="w-4 h-4" />
        OCR is not included; files need selectable text.
      </div>
    </div>
  );
}
