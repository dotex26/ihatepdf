import React from 'react';
import { Link } from 'react-router-dom';
import { Zap, CheckCircle2, Server, Hexagon } from 'lucide-react';
import { useMetadata } from '../hooks/useMetadata';

export default function PremiumPage() {
  useMetadata({
    title: 'Premium Upgrade - Ihatepdf',
    description: 'Upgrade your terminal to unlock unlimited processing, AI generation, and heavy workloads.'
  });

  return (
    <div className="py-12 px-6 max-w-7xl mx-auto w-full relative z-10">
      {/* Background Ambience */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-red-600/10 rounded-full blur-[150px] pointer-events-none -z-10"></div>
      
      <div className="text-center mb-20">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-red-500/10 border border-red-500/20 text-red-500 rounded-full text-xs font-bold uppercase tracking-widest mb-6">
          <Zap className="w-4 h-4" /> System Scaling
        </div>
        <h1 className="text-4xl md:text-6xl font-black text-white uppercase tracking-tight mb-6">
          Unlock Maximum <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-orange-500 drop-shadow-[0_0_15px_rgba(239,68,68,0.5)]">Throughput</span>
        </h1>
        <p className="text-lg text-slate-400 max-w-2xl mx-auto">
          Need to process massive gigabyte files, access the AI subroutines, or use API nodes? Upgrade your access level below.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
        
        {/* Free Tier */}
        <div className="relative group bg-white/[0.02] border border-white/10 rounded-3xl p-8 hover:bg-white/[0.04] transition-all duration-300 flex flex-col h-full">
          <h3 className="text-xl font-bold text-white mb-2">Standard Node</h3>
          <p className="text-slate-400 text-sm mb-6 h-10">For quick, casual processing.</p>
          <div className="mb-8">
            <span className="text-4xl font-black text-white">$0</span>
            <span className="text-slate-500">/ forever</span>
          </div>
          <ul className="space-y-4 mb-8 flex-1">
            <li className="flex items-start gap-3 text-slate-300 text-sm font-medium">
              <CheckCircle2 className="w-5 h-5 text-slate-500 shrink-0 no-invert" /> Access to 210+ core tools
            </li>
            <li className="flex items-start gap-3 text-slate-300 text-sm font-medium">
              <CheckCircle2 className="w-5 h-5 text-slate-500 shrink-0 no-invert" /> Up to 50MB per file
            </li>
            <li className="flex items-start gap-3 text-slate-300 text-sm font-medium">
              <CheckCircle2 className="w-5 h-5 text-slate-500 shrink-0 no-invert" /> Basic priority queue
            </li>
          </ul>
          <button className="w-full py-4 text-center border-2 border-white/10 text-white font-bold rounded-xl hover:bg-white/5 transition-all outline-none uppercase tracking-widest text-sm">
            Current Tier
          </button>
        </div>

        {/* Premium Pro Tier - THE GLOWING ONE */}
        <div className="relative group bg-[#050505]/80 backdrop-blur-3xl border border-red-500/50 rounded-3xl p-8 hover:shadow-[0_0_40px_rgba(239,68,68,0.3)] transition-all duration-500 flex flex-col h-full transform lg:-translate-y-4 shadow-2xl">
          <div className="absolute top-0 right-8 transform -translate-y-1/2">
            <div className="bg-gradient-to-r from-red-600 to-orange-500 text-white text-xs font-black uppercase tracking-widest px-4 py-1.5 rounded-full shadow-[0_0_15px_rgba(239,68,68,0.6)]">
              Most Selected
            </div>
          </div>
          <div className="absolute inset-0 bg-gradient-to-br from-red-600/5 to-transparent rounded-3xl pointer-events-none"></div>
          
          <h3 className="text-xl font-bold text-red-500 mb-2 drop-shadow-[0_0_8px_rgba(239,68,68,0.5)]">Hyper Node</h3>
          <p className="text-slate-400 text-sm mb-6 h-10">Unrestricted system bandwidth for professionals.</p>
          <div className="mb-8">
            <span className="text-5xl font-black text-white">$12</span>
            <span className="text-slate-500">/ month</span>
          </div>
          <ul className="space-y-4 mb-8 flex-1 relative z-10">
            <li className="flex items-start gap-3 text-white text-sm font-medium">
              <CheckCircle2 className="w-5 h-5 text-red-500 shrink-0 drop-shadow-[0_0_5px_rgba(239,68,68,1)] no-invert" /> Unlimited processing sizes
            </li>
            <li className="flex items-start gap-3 text-white text-sm font-medium">
              <CheckCircle2 className="w-5 h-5 text-red-500 shrink-0 drop-shadow-[0_0_5px_rgba(239,68,68,1)] no-invert" /> AI / Deep Learning Subroutines
            </li>
            <li className="flex items-start gap-3 text-white text-sm font-medium">
              <CheckCircle2 className="w-5 h-5 text-red-500 shrink-0 drop-shadow-[0_0_5px_rgba(239,68,68,1)] no-invert" /> Direct Terminal API Access
            </li>
            <li className="flex items-start gap-3 text-white text-sm font-medium">
              <CheckCircle2 className="w-5 h-5 text-red-500 shrink-0 drop-shadow-[0_0_5px_rgba(239,68,68,1)] no-invert" /> Bypass queuing engines
            </li>
          </ul>
          <button className="relative overflow-hidden w-full bg-white text-black font-black uppercase tracking-widest py-4 rounded-xl hover:bg-slate-200 transition-all shadow-[0_0_20px_rgba(255,255,255,0.2)] hover:shadow-[0_0_30px_rgba(255,255,255,0.4)] z-10">
            <span className="relative z-10">Initialize Upgrade</span>
          </button>
        </div>

        {/* Enterprise Tier */}
        <div className="relative group bg-white/[0.02] border border-white/10 rounded-3xl p-8 hover:bg-white/[0.04] transition-all duration-300 flex flex-col h-full">
          <h3 className="text-xl font-bold text-blue-400 mb-2">Dedicated Server</h3>
          <p className="text-slate-400 text-sm mb-6 h-10">Raw computational power for teams.</p>
          <div className="mb-8">
            <span className="text-4xl font-black text-white">$49</span>
            <span className="text-slate-500">/ month</span>
          </div>
          <ul className="space-y-4 mb-8 flex-1">
            <li className="flex items-start gap-3 text-slate-300 text-sm font-medium">
              <CheckCircle2 className="w-5 h-5 text-blue-400 shrink-0 no-invert" /> Everything in Hyper Node
            </li>
            <li className="flex items-start gap-3 text-slate-300 text-sm font-medium">
              <CheckCircle2 className="w-5 h-5 text-blue-400 shrink-0 no-invert" /> Dedicated AWS instance
            </li>
            <li className="flex items-start gap-3 text-slate-300 text-sm font-medium">
              <CheckCircle2 className="w-5 h-5 text-blue-400 shrink-0 no-invert" /> Unlimited Team Accounts
            </li>
            <li className="flex items-start gap-3 text-slate-300 text-sm font-medium">
              <CheckCircle2 className="w-5 h-5 text-blue-400 shrink-0 no-invert" /> 24/7 Security Protocols
            </li>
          </ul>
          <button className="w-full py-4 text-center border-2 border-white/10 text-white font-bold rounded-xl hover:bg-white/5 transition-all outline-none uppercase tracking-widest text-sm">
            Contact Support
          </button>
        </div>

      </div>

      <div className="mt-24 text-center border-t border-white/10 pt-16 max-w-4xl mx-auto flex flex-col items-center">
        <Server className="w-12 h-12 text-slate-700 mb-6" />
        <h3 className="text-2xl font-bold text-white mb-4">Are my files kept secure?</h3>
        <p className="text-slate-400 font-medium">All data execution is handled purely via encrypted channels. No server logs your files. Upgrading simply dedicates more raw RAM and hardware threads to your specific browser connection to make processing heavy files possible instantly.</p>
      </div>

    </div>
  );
}
