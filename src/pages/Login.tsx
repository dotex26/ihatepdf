import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, Lock, ArrowRight, ShieldCheck, Github } from 'lucide-react';
import { useMetadata } from '../hooks/useMetadata';

export default function Login() {
  useMetadata({
    title: 'Login - Ihatepdf Central Network',
    description: 'Authenticate to access your premium modules and storage nodes.'
  });

  const [isHovered, setIsHovered] = useState(false);

  return (
    <div className="min-h-[80vh] flex items-center justify-center relative px-6 z-10 w-full py-12">
      {/* Background ambient light */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-red-600/10 rounded-full blur-[120px] pointer-events-none -z-10"></div>
      
      <div className="w-full max-w-md relative group">
        <div className="absolute -inset-1 bg-gradient-to-r from-red-600 to-orange-600 rounded-3xl blur opacity-25 group-hover:opacity-40 transition duration-1000"></div>
        <div className="relative bg-[#050505]/95 backdrop-blur-3xl border border-white/10 rounded-3xl p-8 shadow-2xl">
          
          <div className="text-center mb-10">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-white/5 border border-white/10 rounded-2xl mb-6 shadow-[0_0_15px_rgba(255,255,255,0.05)] text-red-500">
               <ShieldCheck className="w-8 h-8" />
            </div>
            <h1 className="text-3xl font-black text-white uppercase tracking-tight mb-2">System Login</h1>
            <p className="text-slate-400 text-sm">Authenticate identity to access your private modules.</p>
          </div>

          <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
            <div className="space-y-4">
              <div className="relative group/input">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Mail className="h-5 w-5 text-slate-500 group-focus-within/input:text-red-500 transition-colors" />
                </div>
                <input 
                  type="email" 
                  placeholder="Email Address" 
                  className="w-full bg-[#0a0a0a] border border-white/10 focus:border-red-500/50 rounded-xl py-3.5 pl-12 pr-4 text-white outline-none focus:ring-4 focus:ring-red-500/10 transition-all font-medium placeholder-slate-600"
                />
              </div>

              <div className="relative group/input">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Lock className="h-5 w-5 text-slate-500 group-focus-within/input:text-red-500 transition-colors" />
                </div>
                <input 
                  type="password" 
                  placeholder="Password Array" 
                  className="w-full bg-[#0a0a0a] border border-white/10 focus:border-red-500/50 rounded-xl py-3.5 pl-12 pr-4 text-white outline-none focus:ring-4 focus:ring-red-500/10 transition-all font-medium placeholder-slate-600"
                />
              </div>
            </div>

            <div className="flex items-center justify-between text-sm font-medium">
              <label className="flex items-center gap-2 text-slate-400 cursor-pointer hover:text-white transition-colors">
                <input type="checkbox" className="w-4 h-4 rounded border-white/20 bg-transparent text-red-500 focus:ring-red-500/50 focus:ring-2" />
                Remember Node
              </label>
              <Link to="#" className="text-red-400 hover:text-red-300 transition-colors">Forgot Hash?</Link>
            </div>

            <button 
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
              className="w-full bg-white text-black font-black uppercase tracking-widest py-4 rounded-xl hover:bg-slate-200 transition-all shadow-[0_0_20px_rgba(255,255,255,0.2)] hover:shadow-[0_0_30px_rgba(255,255,255,0.4)] flex items-center justify-center gap-3 relative overflow-hidden group/btn"
            >
               <span className="relative z-10 flex items-center gap-2">
                 Initialize Session
                 <ArrowRight className={`w-5 h-5 transition-transform duration-300 ${isHovered ? 'translate-x-1' : ''}`} />
               </span>
               <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/50 to-transparent -translate-x-full group-hover/btn:translate-x-full transition-transform duration-1000"></div>
            </button>
            
            <div className="relative flex items-center py-2">
              <div className="flex-grow border-t border-white/10"></div>
              <span className="flex-shrink-0 mx-4 text-slate-500 text-xs font-bold uppercase tracking-widest">Or Auth With</span>
              <div className="flex-grow border-t border-white/10"></div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <button className="flex items-center justify-center gap-2 py-3 bg-[#0a0a0a] border border-white/10 rounded-xl hover:bg-white/5 text-white font-bold text-sm transition-all">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/><path d="M1 1h22v22H1z" fill="none"/></svg>
                Google
              </button>
              <button className="flex items-center justify-center gap-2 py-3 bg-[#0a0a0a] border border-white/10 rounded-xl hover:bg-white/5 text-white font-bold text-sm transition-all">
                <Github className="w-5 h-5" />
                GitHub
              </button>
            </div>
            
          </form>
          
          <div className="mt-8 text-center text-sm font-medium text-slate-500">
            Don't have a node id? <Link to="#" className="text-white hover:underline">Create Account</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
