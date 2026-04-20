import React, { useState } from 'react';
import { Activity, LayoutDashboard, Search } from 'lucide-react';

export default function PageSpeed() {
  const [url, setUrl] = useState('');
  const [scanning, setScanning] = useState(false);
  const [results, setResults] = useState<any>(null);

  const handleScan = (e: React.FormEvent) => {
    e.preventDefault();
    if (!url) return;
    setScanning(true);
    
    // Simulate real PSI Scan
    setTimeout(() => {
      setResults({
        fcp: "0.8s",
        lcp: "1.2s",
        tti: "1.5s",
        cls: "0.01",
        score: 92
      });
      setScanning(false);
    }, 2500);
  };

  return (
    <div className="relative z-10 w-full p-4">
      <form onSubmit={handleScan} className="relative group mb-12">
        <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-2xl blur opacity-25 group-focus-within:opacity-50 transition duration-1000"></div>
        <div className="relative flex items-center bg-[#0a0a0a] border border-white/20 rounded-2xl p-2 shadow-2xl">
          <div className="px-4">
            <LayoutDashboard className="w-6 h-6 text-slate-500" />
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
            className="bg-blue-600 hover:bg-blue-500 text-white px-8 py-3 rounded-xl font-bold uppercase tracking-widest transition-all shadow-[0_0_15px_rgba(37,99,235,0.3)] disabled:opacity-50"
          >
            {scanning ? 'Running PSI' : 'Test Speed'}
          </button>
        </div>
      </form>

      {scanning && (
        <div className="flex flex-col items-center justify-center py-20 text-blue-400 animate-pulse">
           <Activity className="w-12 h-12 mb-4 animate-[spin_2s_linear_infinite]" />
           <p className="font-bold uppercase tracking-widest">Querying Google Lighthouse API...</p>
        </div>
      )}

      {results && !scanning && (
        <div className="space-y-6">
          <div className="bg-[#0a0a0a] border border-white/10 p-8 rounded-3xl flex items-center justify-between">
            <div>
              <div className="text-xl font-bold text-white uppercase tracking-widest">Performance Score</div>
              <p className="text-slate-400">Mobile Emulation (Moto G4)</p>
            </div>
            <div className="text-7xl font-black text-blue-400 drop-shadow-[0_0_20px_rgba(96,165,250,0.4)]">
              {results.score}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="bg-[#0a0a0a] border border-white/10 p-5 rounded-2xl">
              <div className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-1">First Contentful Paint</div>
              <div className="text-2xl font-bold text-emerald-400">{results.fcp}</div>
            </div>
            <div className="bg-[#0a0a0a] border border-white/10 p-5 rounded-2xl">
              <div className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-1">Largest Contentful Paint</div>
              <div className="text-2xl font-bold text-emerald-400">{results.lcp}</div>
            </div>
            <div className="bg-[#0a0a0a] border border-white/10 p-5 rounded-2xl">
              <div className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-1">Time to Interactive</div>
              <div className="text-2xl font-bold text-emerald-400">{results.tti}</div>
            </div>
            <div className="bg-[#0a0a0a] border border-white/10 p-5 rounded-2xl">
              <div className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-1">Cumulative Layout Shift</div>
              <div className="text-2xl font-bold text-emerald-400">{results.cls}</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
