import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { SRS_DOCUMENT, ERD_DOCUMENT, API_DOCUMENTATION } from '../../data/srsDocs';
import { FileCode2, Database, Server, Copy, Check, X } from 'lucide-react';

export const DeveloperDocsModal: React.FC = () => {
  const { isDocsOpen, setIsDocsOpen } = useApp();
  const [activeTab, setActiveTab] = useState<'srs' | 'erd' | 'api'>('srs');
  const [copied, setCopied] = useState(false);

  if (!isDocsOpen) return null;

  const activeContent = 
    activeTab === 'srs' ? SRS_DOCUMENT :
    activeTab === 'erd' ? ERD_DOCUMENT : API_DOCUMENTATION;

  const handleCopy = () => {
    navigator.clipboard.writeText(activeContent);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-md flex items-center justify-center p-3 sm:p-5">
      <div className="bg-slate-900 border border-slate-800 text-slate-100 rounded-3xl max-w-4xl w-full h-[85vh] flex flex-col shadow-2xl overflow-hidden">
        
        {/* Modal Header */}
        <div className="p-4 bg-slate-950 border-b border-slate-800 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="p-2 bg-emerald-600/20 text-emerald-400 rounded-xl border border-emerald-500/30">
              <FileCode2 className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-extrabold text-base text-white">Dokumen Developer SIGAP v1.0</h3>
              <p className="text-slate-400 text-xs">SRS Specification, ERD Database Schema & REST API Endpoints</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleCopy}
              className="bg-slate-800 hover:bg-slate-700 text-emerald-400 border border-slate-700 px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
              {copied ? 'Tersalin!' : 'Salin Dokumen'}
            </button>
            <button 
              onClick={() => setIsDocsOpen(false)}
              className="text-slate-400 hover:text-white p-1 rounded-full hover:bg-slate-800 transition"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Tab Buttons */}
        <div className="flex items-center border-b border-slate-800 bg-slate-950/60 px-4 pt-2 text-xs font-bold gap-2 shrink-0">
          <button
            onClick={() => setActiveTab('srs')}
            className={`pb-2.5 px-3 border-b-2 transition ${
              activeTab === 'srs' ? 'border-emerald-500 text-emerald-400' : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            1. Rancangan & SRS v1.0
          </button>

          <button
            onClick={() => setActiveTab('erd')}
            className={`pb-2.5 px-3 border-b-2 transition ${
              activeTab === 'erd' ? 'border-emerald-500 text-emerald-400' : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            2. ERD & Database Schema
          </button>

          <button
            onClick={() => setActiveTab('api')}
            className={`pb-2.5 px-3 border-b-2 transition ${
              activeTab === 'api' ? 'border-emerald-500 text-emerald-400' : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            3. Dokumentasi REST API
          </button>
        </div>

        {/* Document Markdown View */}
        <div className="flex-1 p-6 overflow-y-auto font-mono text-xs leading-relaxed text-slate-300 whitespace-pre-wrap bg-slate-900">
          {activeContent}
        </div>

      </div>
    </div>
  );
};
