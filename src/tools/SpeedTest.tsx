import React, { useState, useRef } from 'react';
import { Activity, Download, Upload, Zap } from 'lucide-react';

export default function SpeedTest() {
  const [running, setRunning] = useState(false);
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState<'idle' | 'ping' | 'download' | 'upload'>('idle');
  const [metrics, setMetrics] = useState({ ping: 0, down: 0, up: 0 });
  const isCanceled = useRef(false);

  const runTest = async () => {
    isCanceled.current = false;
    setRunning(true);
    setProgress(2);
    setMetrics({ ping: 0, down: 0, up: 0 });

    try {
      // 1. PING TEST
      setPhase('ping');
      let pingTotal = 0;
      const pingCount = 5;
      for (let i = 0; i < pingCount; i++) {
        if (isCanceled.current) return;
        const t0 = performance.now();
        await fetch('https://speed.cloudflare.com/__down?bytes=0', { cache: 'no-store' }).catch(() => {});
        const t1 = performance.now();
        pingTotal += (t1 - t0);
        setProgress(2 + (i / pingCount) * 10);
      }
      const finalPing = Math.round(pingTotal / pingCount);
      setMetrics(prev => ({ ...prev, ping: finalPing }));

      // 2. DOWNLOAD TEST
      setPhase('download');
      const downBytes = 25000000; // 25 MB file
      const tDownStart = performance.now();
      
      try {
        const res = await fetch(`https://speed.cloudflare.com/__down?bytes=${downBytes}`, { cache: 'no-store' });
        if (res.body) {
          const reader = res.body.getReader();
          let received = 0;
          
          while (true) {
            if (isCanceled.current) { reader.cancel(); return; }
            const { done, value } = await reader.read();
            if (done) break;
            received += value.length;
            
            const elapsed = (performance.now() - tDownStart) / 1000;
            if (elapsed > 0.1) {
              const speedMbps = ((received * 8) / 1000000) / elapsed;
              setMetrics(prev => ({ ...prev, down: parseFloat(speedMbps.toFixed(1)) }));
              setProgress(12 + (received / downBytes) * 45); // up to 57%
            }
          }
        }
      } catch (e) {
        console.error("Download test failed", e);
      }

      // 3. UPLOAD TEST
      setPhase('upload');
      await new Promise<void>((resolve) => {
        const upBytes = 10000000; // 10 MB payload
        const buffer = new Float32Array(upBytes / 4);
        const blob = new Blob([buffer]);
        
        const xhr = new XMLHttpRequest();
        let tUpStart = performance.now();
        
        xhr.upload.onprogress = (e) => {
          if (isCanceled.current) { xhr.abort(); resolve(); }
          if (e.lengthComputable) {
            const elapsed = (performance.now() - tUpStart) / 1000;
            if (elapsed > 0.1) {
              const speedMbps = ((e.loaded * 8) / 1000000) / elapsed;
              setMetrics(prev => ({ ...prev, up: parseFloat(speedMbps.toFixed(1)) }));
              setProgress(57 + (e.loaded / upBytes) * 43); // up to 100%
            }
          }
        };

        xhr.onload = () => resolve();
        xhr.onerror = () => resolve();
        xhr.open('POST', 'https://speed.cloudflare.com/__up');
        xhr.setRequestHeader('Content-Type', 'application/octet-stream');
        xhr.send(blob);
      });
      
    } catch (err) {
      console.error(err);
    }

    if (!isCanceled.current) {
      setPhase('idle');
      setRunning(false);
      setProgress(100);
    }
  };

  // stop test on unmount
  React.useEffect(() => {
    return () => { isCanceled.current = true; };
  }, []);

  return (
    <div className="relative z-10 w-full p-4 flex flex-col items-center">
      
      {/* Big Circular Dial */}
      <div className="relative w-64 h-64 flex items-center justify-center mb-12">
        <svg className="absolute inset-0 w-full h-full -rotate-90">
          <circle cx="128" cy="128" r="120" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="8" />
          <circle 
            cx="128" cy="128" r="120" 
            fill="none" 
            stroke="url(#gradient)" 
            strokeWidth="8" 
            strokeDasharray="753" 
            strokeDashoffset={753 - (753 * progress) / 100} 
            className="transition-all duration-700 ease-out"
          />
          <defs>
            <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#ef4444" />
              <stop offset="100%" stopColor="#f97316" />
            </linearGradient>
          </defs>
        </svg>

        <div className="text-center transition-all">
          {running ? (
            <div className="flex flex-col items-center">
              <div className="text-5xl font-black text-white drop-shadow-md">
                {Math.round(progress)}<span className="text-2xl text-slate-400">%</span>
              </div>
              <div className="text-xs font-bold text-red-500 uppercase tracking-widest mt-2 animate-pulse">
                {phase === 'ping' && 'Tracing Route...'}
                {phase === 'download' && 'Testing Download...'}
                {phase === 'upload' && 'Testing Upload...'}
              </div>
            </div>
          ) : (
            <button 
              onClick={runTest}
              className="w-28 h-28 bg-gradient-to-tr from-red-600 to-orange-500 rounded-full flex flex-col items-center justify-center text-white hover:scale-110 transition-transform shadow-[0_0_30px_rgba(239,68,68,0.5)] group no-invert"
            >
              <Zap className="w-10 h-10 mb-1 group-hover:scale-125 transition-transform" />
              <span className="font-bold uppercase tracking-wider text-sm mt-1">Test</span>
            </button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6 w-full max-w-2xl">
        <div className="bg-[#0a0a0a] border border-white/10 p-6 rounded-2xl flex flex-col items-center justify-center relative overflow-hidden group">
          <div className="absolute top-0 w-full h-1 bg-blue-500/50"></div>
          <Activity className="w-6 h-6 text-blue-500 mb-2" />
          <div className="text-sm font-bold text-slate-500 uppercase tracking-widest mb-1">Ping</div>
          <div className="text-3xl font-black text-white">{metrics.ping || '--'} <span className="text-sm font-bold text-slate-600">ms</span></div>
        </div>

        <div className="bg-[#0a0a0a] border border-white/10 p-6 rounded-2xl flex flex-col items-center justify-center relative overflow-hidden group">
          <div className="absolute top-0 w-full h-1 bg-emerald-500/50"></div>
          <Download className="w-6 h-6 text-emerald-500 mb-2" />
          <div className="text-sm font-bold text-slate-500 uppercase tracking-widest mb-1">Download</div>
          <div className="text-3xl font-black text-white">{metrics.down || '--'} <span className="text-sm font-bold text-slate-600">Mbps</span></div>
        </div>

        <div className="bg-[#0a0a0a] border border-white/10 p-6 rounded-2xl flex flex-col items-center justify-center relative overflow-hidden group">
          <div className="absolute top-0 w-full h-1 bg-purple-500/50"></div>
          <Upload className="w-6 h-6 text-purple-500 mb-2" />
          <div className="text-sm font-bold text-slate-500 uppercase tracking-widest mb-1">Upload</div>
          <div className="text-3xl font-black text-white">{metrics.up || '--'} <span className="text-sm font-bold text-slate-600">Mbps</span></div>
        </div>
      </div>
      
    </div>
  );
}
