import React, { useState } from 'react';
import { Network, Send, KeySquare, Code2, AlertTriangle } from 'lucide-react';

export default function ApiChecker() {
  const [method, setMethod] = useState('GET');
  const [url, setUrl] = useState('');
  const [headers, setHeaders] = useState('{\n  "Content-Type": "application/json"\n}');
  const [body, setBody] = useState('');
  
  const [status, setStatus] = useState<'idle' | 'fetching' | 'success' | 'error'>('idle');
  const [response, setResponse] = useState<any>(null);

  const testApi = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!url) return;
    setStatus('fetching');
    setResponse(null);

    try {
      let parsedHeaders = {};
      try {
        if (headers.trim()) parsedHeaders = JSON.parse(headers);
      } catch(e) {
        throw new Error("Invalid Auth Headers JSON format.");
      }

      const fetchOptions: any = {
        method,
        headers: parsedHeaders,
      };

      if (method !== 'GET' && method !== 'HEAD' && body.trim()) {
        fetchOptions.body = body;
      }

      const t0 = performance.now();
      const res = await fetch(url, fetchOptions);
      const t1 = performance.now();

      let data;
      const contentType = res.headers.get('content-type');
      if (contentType && contentType.includes('application/json')) {
        data = await res.json();
      } else {
        data = await res.text();
      }

      // Format response headers natively
      const resHeaders: Record<string, string> = {};
      res.headers.forEach((val, key) => { resHeaders[key] = val; });

      setResponse({
        ok: res.ok,
        status: res.status,
        statusText: res.statusText,
        time: Math.round(t1 - t0),
        headers: resHeaders,
        data: data
      });
      setStatus('success');

    } catch (err: any) {
      setResponse({
        ok: false,
        status: 0,
        statusText: 'CLIENT_FETCH_ERROR_OR_CORS',
        data: err.message + "\n\n(Note: Browsers block API requests across domains via CORS if the server doesn't send Access-Control-Allow-Origin headers.)"
      });
      setStatus('error');
    }
  };

  return (
    <div className="relative z-10 w-full p-4 text-left">
      <form onSubmit={testApi} className="space-y-6">
        
        <div className="flex flex-col md:flex-row items-center gap-4">
          <select 
            className="w-full md:w-32 bg-[#0a0a0a] border border-white/20 rounded-xl px-4 py-3 text-white font-black tracking-widest outline-none focus:border-red-500/50 cursor-pointer"
            value={method}
            onChange={e => setMethod(e.target.value)}
          >
            <option>GET</option>
            <option>POST</option>
            <option>PUT</option>
            <option>PATCH</option>
            <option>DELETE</option>
          </select>
          
          <div className="relative flex-1 w-full bg-[#0a0a0a] border border-white/20 rounded-xl flex items-center shadow-lg focus-within:border-red-500/50 transition-colors">
            <div className="pl-4">
              <Network className="w-5 h-5 text-slate-500" />
            </div>
            <input 
              type="url" 
              placeholder="https://api.github.com/users/dotex26" 
              required
              className="w-full bg-transparent text-white py-3 px-4 outline-none placeholder-slate-600 font-mono text-sm"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
            />
          </div>
          
          <button 
            type="submit"
            disabled={status === 'fetching'}
            className="w-full md:w-auto bg-red-600 hover:bg-red-500 text-white px-8 py-3 rounded-xl font-bold uppercase tracking-widest transition-all shadow-[0_0_15px_rgba(239,68,68,0.3)] disabled:opacity-50 flex items-center justify-center gap-2 no-invert"
          >
            <Send className="w-4 h-4" />
            {status === 'fetching' ? 'Dialing' : 'Send'}
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="flex items-center gap-2 text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">
              <KeySquare className="w-4 h-4" /> Headers (JSON)
            </label>
            <textarea 
              className="w-full h-32 bg-[#050505] border border-white/10 rounded-xl p-4 font-mono text-emerald-400 text-sm outline-none focus:border-white/30 resize-none shadow-inner"
              value={headers}
              onChange={e => setHeaders(e.target.value)}
              spellCheck="false"
            />
          </div>
          <div className={`transition-opacity ${(method === 'GET' || method === 'HEAD') ? 'opacity-50 pointer-events-none' : 'opacity-100'}`}>
            <label className="flex items-center gap-2 text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">
              <Code2 className="w-4 h-4" /> Payload Body
            </label>
            <textarea 
              className="w-full h-32 bg-[#050505] border border-white/10 rounded-xl p-4 font-mono text-blue-400 text-sm outline-none focus:border-white/30 resize-none shadow-inner"
              value={body}
              placeholder={'{\n  "key": "value"\n}'}
              onChange={e => setBody(e.target.value)}
              spellCheck="false"
            />
          </div>
        </div>

      </form>

      {status === 'fetching' && (
        <div className="w-full mt-12 bg-[#0a0a0a] border border-white/10 rounded-2xl p-8 flex flex-col items-center justify-center animate-pulse">
           <div className="w-12 h-1 bg-red-500 rounded-full mb-6"></div>
           <p className="font-mono text-slate-400 text-sm">Waiting for TCP Handshake...</p>
        </div>
      )}

      {response && (
        <div className="mt-12 space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <h3 className="text-lg font-black text-white uppercase tracking-widest">Server Response</h3>
            <div className="flex items-center gap-4 text-sm font-mono font-bold">
              <span className={response.ok ? 'text-emerald-500 drop-shadow-[0_0_5px_rgba(16,185,129,0.8)]' : 'text-red-500 drop-shadow-[0_0_5px_rgba(239,68,68,0.8)]'}>
                STATUS: {response.status} {response.statusText}
              </span>
              <span className="text-slate-500">TIME: {response.time}ms</span>
            </div>
          </div>

          {!response.ok && response.status === 0 && (
             <div className="bg-orange-500/10 border border-orange-500/20 text-orange-400 p-4 rounded-xl flex items-start gap-4">
               <AlertTriangle className="w-5 h-5 shrink-0 mt-0.5" />
               <p className="text-sm font-medium">Warning: The request failed at the client network level. This typically means the target API aggressively blocks cross-origin requests (CORS), or your adblocker intercepted the handshake.</p>
             </div>
          )}

          <div className="relative group">
            <div className="absolute inset-0 bg-white/5 rounded-2xl"></div>
            <pre className="relative w-full max-h-[500px] overflow-auto p-6 font-mono text-sm text-slate-300 scrollbar-thin scrollbar-thumb-white/10 scrollbar-track-transparent">
              {typeof response.data === 'object' 
                ? JSON.stringify(response.data, null, 2) 
                : response.data}
            </pre>
          </div>
        </div>
      )}
    </div>
  );
}
