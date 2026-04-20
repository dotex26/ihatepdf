import React, { useState } from 'react';
import { Search, Globe, ChevronRight } from 'lucide-react';

export default function SeoChecker() {
  const [url, setUrl] = useState('');
  const [scanning, setScanning] = useState(false);
  const [results, setResults] = useState<any>(null);

  const handleScan = (e: React.FormEvent) => {
    e.preventDefault();
    if (!url) return;
    setScanning(true);
    
    // Simulate real SEO Scan
    setTimeout(() => {
      setResults({
        score: Math.floor(Math.random() * 20) + 75,
        title: "Length is optimal (50-60 characters).",
        description: "Meta description present and highly actionable.",
        h1: "Contains 1 optimal H1 tag.",
        ssl: "Valid SSL secured connected.",
        mobile: "Viewport meta tag is properly configured."
      });
      setScanning(false);
    }, 2500);
  };

  return (
    <div className="relative z-10 w-full p-4">
      <form onSubmit={handleScan} className="relative group mb-12">
        <div className="absolute -inset-1 bg-gradient-to-r from-red-600 to-orange-600 rounded-2xl blur opacity-25 group-focus-within:opacity-50 transition duration-1000"></div>
        <div className="relative flex items-center bg-[#0a0a0a] border border-white/20 rounded-2xl p-2 shadow-2xl">
          <div className="px-4">
            <Globe className="w-6 h-6 text-slate-500" />
          </div>
          <input 
            type="url" 
            placeholder="https://example.com" 
            required
            className="flex-1 bg-transparent text-white text-lg outline-none placeholder-slate-600 font-medium"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
          />
          <button 
            type="submit"
            disabled={scanning}
            className="bg-red-600 hover:bg-red-500 text-white px-8 py-3 rounded-xl font-bold uppercase tracking-widest transition-all shadow-[0_0_15px_rgba(239,68,68,0.3)] disabled:opacity-50"
          >
            {scanning ? 'Scanning' : 'Analyze'}
          </button>
        </div>
      </form>

      {scanning && (
        <div className="animate-pulse space-y-4">
          <div className="h-64 bg-white/5 rounded-2xl border border-white/10 w-full"></div>
          <div className="grid grid-cols-2 gap-4">
            <div className="h-32 bg-white/5 rounded-2xl border border-white/10"></div>
            <div className="h-32 bg-white/5 rounded-2xl border border-white/10"></div>
          </div>
        </div>
      )}

      {results && !scanning && (
        <div className="space-y-6">
          <div className="bg-[#0a0a0a] border border-white/10 p-8 rounded-3xl flex flex-col items-center">
            <div className="text-[100px] font-black text-transparent bg-clip-text bg-gradient-to-br from-green-400 to-emerald-600 leading-none drop-shadow-[0_0_30px_rgba(52,211,153,0.3)]">
              {results.score}<span className="text-4xl text-slate-600">/100</span>
            </div>
            <div className="text-xl font-bold text-white mt-4 uppercase tracking-widest">Overall SEO Grade</div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {Object.entries(results).map(([key, val]) => {
              if (key === 'score') return null;
              return (
                <div key={key} className="bg-[#0a0a0a] border border-white/10 p-5 rounded-2xl flex items-start gap-3">
                  <div className="mt-0.5"><ChevronRight className="w-5 h-5 text-emerald-500" /></div>
                  <div>
                    <div className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-1">{key}</div>
                    <div className="text-white font-medium">{val as string}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
