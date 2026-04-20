import React, { useState } from 'react';
import { UploadCloud, CheckCircle2, ChevronRight, Loader2 } from 'lucide-react';

export default function ResumeScorer() {
  const [scanning, setScanning] = useState(false);
  const [results, setResults] = useState<any>(null);

  const handleUpload = () => {
    setScanning(true);
    
    // Simulate AI parsing
    setTimeout(() => {
      setResults({
        score: 84,
        strengths: [
          "Strong action verbs used in experience section.",
          "Clear, predictable formatting for ATS parsers.",
          "Good keyword density for 'React' and 'TypeScript'."
        ],
        weaknesses: [
          "Missing quantifiable impact metrics (e.g. '% improved').",
          "Contact information lacks LinkedIn URL.",
          "Education section placed incorrectly for senior roles."
        ]
      });
      setScanning(false);
    }, 4000);
  };

  return (
    <div className="relative z-10 w-full">
      
      {!scanning && !results && (
         <div className="flex flex-col items-center text-center p-4">
            <div className="w-24 h-24 bg-red-500/10 border border-red-500/20 border-dashed rounded-full flex items-center justify-center mb-8 animate-[pulse_3s_ease-in-out_infinite]">
               <UploadCloud className="w-10 h-10 text-red-500" />
            </div>
            
            <h2 className="text-2xl font-black text-white mb-4 tracking-wider uppercase">Initialize ATS Scraper</h2>
            <p className="text-slate-400 max-w-md mx-auto mb-10 text-lg">
              Upload your PDF resume. Our proprietary GenAI engine will parse it against common ATS rulesets.
            </p>
            
            <button 
              onClick={handleUpload}
              className="relative overflow-hidden bg-white text-black px-10 py-5 rounded-2xl text-lg font-black tracking-widest uppercase hover:bg-slate-200 transition-all shadow-[0_0_20px_rgba(255,255,255,0.3)] hover:shadow-[0_0_30px_rgba(255,255,255,0.5)] group/btn"
            >
               <span className="relative z-10">Select PDF File</span>
               <div className="absolute inset-0 bg-gradient-to-r from-transparent via-red-500/20 to-transparent -translate-x-full group-hover/btn:translate-x-full transition-transform duration-1000"></div>
            </button>
         </div>
      )}

      {scanning && (
         <div className="flex flex-col items-center text-center p-12">
            <Loader2 className="w-16 h-16 text-red-500 animate-spin mb-8" />
            <div className="text-xl font-bold text-white uppercase tracking-widest mb-2">Extracting NLP Tokens...</div>
            <div className="text-sm font-medium text-slate-500">Cross-referencing 50,000+ technical job descriptions.</div>
         </div>
      )}

      {results && !scanning && (
        <div className="space-y-8 w-full text-left">
          <div className="bg-[#0a0a0a] border border-red-500/30 p-8 rounded-3xl flex items-center gap-8 shadow-[0_0_30px_rgba(239,68,68,0.1)]">
            <div className="text-8xl font-black text-transparent bg-clip-text bg-gradient-to-b from-red-400 to-red-600 drop-shadow-[0_0_20px_rgba(239,68,68,0.4)]">
              {results.score}
            </div>
            <div>
              <div className="text-sm font-bold text-red-500 uppercase tracking-widest mb-2">ATS Match Score</div>
              <p className="text-slate-300 font-medium">Your resume passes the initial screening block, but requires optimization for top-tier tech roles. See diagnostics below.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
            <div className="bg-emerald-500/5 border border-emerald-500/20 p-6 rounded-2xl">
              <h3 className="text-emerald-400 font-bold uppercase tracking-widest mb-4 flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5" /> Optimized Elements
              </h3>
              <ul className="space-y-4">
                {results.strengths.map((s: string, i: number) => (
                  <li key={i} className="flex items-start gap-3">
                    <ChevronRight className="w-4 h-4 text-emerald-500 shrink-0 mt-1" />
                    <span className="text-slate-300 text-sm">{s}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-red-500/5 border border-red-500/20 p-6 rounded-2xl">
              <h3 className="text-red-400 font-bold uppercase tracking-widest mb-4 flex items-center gap-2">
                <Activity className="w-5 h-5" /> Detected Vulnerabilities
              </h3>
              <ul className="space-y-4">
                {results.weaknesses.map((s: string, i: number) => (
                  <li key={i} className="flex items-start gap-3">
                    <ChevronRight className="w-4 h-4 text-red-500 shrink-0 mt-1" />
                    <span className="text-slate-300 text-sm">{s}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          
          <div className="flex justify-center mt-8">
            <button 
              onClick={() => setResults(null)}
              className="text-slate-400 hover:text-white transition-colors uppercase tracking-widest text-xs font-bold border-b border-transparent hover:border-white pb-1"
            >
              Analyze another file
            </button>
          </div>
        </div>
      )}

    </div>
  );
}
