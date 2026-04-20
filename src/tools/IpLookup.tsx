import React, { useState, useEffect } from 'react';
import { Network, MapPin, Server, Activity } from 'lucide-react';

export default function IpLookup() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('https://ipapi.co/json/')
      .then(r => r.json())
      .then(d => {
        setData(d);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="relative z-10 flex flex-col items-center justify-center py-20 w-full animate-pulse">
        <Activity className="w-12 h-12 text-red-500 mb-6 animate-[spin_3s_linear_infinite]" />
        <h2 className="text-xl font-black text-white px-6 uppercase tracking-widest text-center">Tracing Handshake...</h2>
      </div>
    );
  }

  if (!data || data.error) {
    return (
      <div className="relative z-10 flex flex-col items-center justify-center py-20 w-full">
        <h2 className="text-xl font-bold text-red-500 mb-2">Network Error</h2>
        <p className="text-slate-400">Could not resolve your local IP matrix. Disable adblockers.</p>
      </div>
    );
  }

  return (
    <div className="relative z-10 w-full p-4">
      <div className="text-center mb-12">
        <h2 className="text-sm font-bold text-slate-500 uppercase tracking-[0.2em] mb-4">Your Active Node IP</h2>
        <div className="text-5xl md:text-7xl font-black text-white tracking-widest drop-shadow-[0_0_15px_rgba(255,255,255,0.4)]">
          {data.ip}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-[#0a0a0a] border border-white/10 p-6 rounded-2xl flex items-center gap-4 hover:border-white/30 transition-colors">
          <div className="w-12 h-12 bg-blue-500/10 text-blue-400 rounded-xl flex items-center justify-center shrink-0">
            <MapPin className="w-6 h-6" />
          </div>
          <div>
            <div className="text-xs font-bold text-slate-500 uppercase tracking-widest">Location Vector</div>
            <div className="text-lg font-bold text-white">{data.city}, {data.region}</div>
            <div className="text-sm text-slate-400">{data.country_name}</div>
          </div>
        </div>

        <div className="bg-[#0a0a0a] border border-white/10 p-6 rounded-2xl flex items-center gap-4 hover:border-white/30 transition-colors">
          <div className="w-12 h-12 bg-emerald-500/10 text-emerald-400 rounded-xl flex items-center justify-center shrink-0">
            <Network className="w-6 h-6" />
          </div>
          <div>
            <div className="text-xs font-bold text-slate-500 uppercase tracking-widest">Network Protocol</div>
            <div className="text-lg font-bold text-white tracking-wide">{data.version}</div>
            <div className="text-sm text-slate-400">Timezone: {data.timezone}</div>
          </div>
        </div>

        <div className="bg-[#0a0a0a] border border-white/10 p-6 rounded-2xl flex md:col-span-2 items-center gap-4 hover:border-white/30 transition-colors">
          <div className="w-12 h-12 bg-orange-500/10 text-orange-400 rounded-xl flex items-center justify-center shrink-0">
            <Server className="w-6 h-6" />
          </div>
          <div>
            <div className="text-xs font-bold text-slate-500 uppercase tracking-widest">ISP & Router Host</div>
            <div className="text-lg font-bold text-white">{data.org}</div>
            <div className="text-sm text-slate-400">ASN: {data.asn}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
