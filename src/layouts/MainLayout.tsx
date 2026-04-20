import React, { useEffect, useState } from 'react';
import { Outlet, NavLink, Link } from 'react-router-dom';
import { Menu, X, Github, Heart, Sun, Moon } from 'lucide-react';
import { CATEGORIES } from '../data/tools';
import clsx from 'clsx';

export default function MainLayout() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [theme, setTheme] = useState('dark');
  
  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.remove('light-theme-override');
    } else {
      document.documentElement.classList.add('light-theme-override');
    }
  }, [theme]);

  const toggleTheme = () => setTheme(prev => prev === 'dark' ? 'light' : 'dark');

  return (
    <div className="font-sans text-slate-300 bg-[#050505] min-h-screen flex flex-col items-center selection:bg-red-500/30">
      {/* Sleek Floating Navbar */}
      <header className="w-full max-w-7xl mx-auto mt-0 sm:mt-6 sm:rounded-2xl border-b sm:border border-white/10 bg-[#0a0a0a]/80 backdrop-blur-xl flex items-center justify-between px-6 py-4 sticky top-0 sm:top-6 z-50 shadow-[0_0_40px_rgba(0,0,0,0.8)]">
        <div className="flex items-center gap-8">
          <div className="flex items-center gap-4">
            <button className="lg:hidden text-slate-400 hover:text-white transition-colors" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
            <Link to="/" className="flex items-center gap-2 font-heading font-black text-2xl tracking-tighter text-white">
              <div className="w-8 h-8 bg-white text-black flex items-center justify-center rounded-lg">I</div>
              <span>hate<span className="text-red-500 drop-shadow-[0_0_10px_rgba(239,68,68,0.8)]">PDF</span></span>
            </Link>
          </div>

          <div className="hidden lg:flex items-center gap-6 text-sm font-semibold text-slate-400">
            {CATEGORIES.slice(0, 5).map(cat => (
              <NavLink
                key={cat.id}
                to={`/${cat.id}`}
                className={({ isActive }) => clsx("hover:text-white transition-all duration-300", isActive && "text-red-500 drop-shadow-[0_0_8px_rgba(239,68,68,0.5)]")}
              >
                {cat.name}
              </NavLink>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-4 sm:gap-6">
          <button 
            onClick={toggleTheme}
            className="w-10 h-10 flex items-center justify-center rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 hover:border-white/30 text-slate-400 hover:text-white transition-all no-invert"
          >
            {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </button>
          
          <Link to="/login" className="text-sm font-bold text-slate-400 hidden sm:block hover:text-white transition-colors tracking-wide">Login</Link>
          <Link to="/premium" className="relative group overflow-hidden bg-red-600/90 text-white px-5 py-2.5 rounded-xl text-sm font-bold shadow-[0_0_20px_rgba(239,68,68,0.3)] hover:shadow-[0_0_30px_rgba(239,68,68,0.6)] transition-all no-invert">
            <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-in-out"></div>
            <span className="relative z-10 uppercase tracking-widest text-xs">Premium access</span>
          </Link>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 w-full max-w-7xl mx-auto relative px-4 sm:px-6">
        <Outlet />
      </main>

      {/* Deep Dark Footer */}
      <footer className="w-full bg-[#030303] text-slate-500 py-16 px-6 border-t border-white/5 mt-20">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-12">
           <div>
             <h4 className="text-white font-bold mb-6 uppercase text-xs tracking-[0.2em]">Core Engines</h4>
             <ul className="text-sm space-y-4 font-medium">
               <li><Link to="/pdf/merge-pdf" className="hover:text-red-400 transition-colors">Merge Protocol</Link></li>
               <li><Link to="/pdf/split-pdf" className="hover:text-red-400 transition-colors">Split Engine</Link></li>
               <li><Link to="/pdf/compress-pdf" className="hover:text-red-400 transition-colors">Compression Matrix</Link></li>
               <li><Link to="/pdf/pdf-to-word" className="hover:text-red-400 transition-colors">Word Converter</Link></li>
             </ul>
           </div>
           <div>
             <h4 className="text-white font-bold mb-6 uppercase text-xs tracking-[0.2em]">Toolkits</h4>
             <ul className="text-sm space-y-4 font-medium">
               <li><Link to="/finance" className="hover:text-white transition-colors">Financial Suite</Link></li>
               <li><Link to="/image" className="hover:text-white transition-colors">Vision Processing</Link></li>
               <li><Link to="/developer" className="hover:text-white transition-colors">Dev Terminals</Link></li>
               <li><Link to="/video" className="hover:text-white transition-colors">Video Systems</Link></li>
             </ul>
           </div>
           <div>
             <h4 className="text-white font-bold mb-6 uppercase text-xs tracking-[0.2em]">Grid Control</h4>
             <ul className="text-sm space-y-4 font-medium">
               <li><Link to="/" className="hover:text-white transition-colors">Documentation</Link></li>
               <li><Link to="/" className="hover:text-white transition-colors">API Access</Link></li>
               <li><Link to="/" className="hover:text-white transition-colors">System Status</Link></li>
               <li><Link to="/" className="hover:text-white transition-colors">Terminal Help</Link></li>
             </ul>
           </div>
           <div>
             <h4 className="text-white font-bold mb-6 uppercase text-xs tracking-[0.2em]">Legals</h4>
             <ul className="text-sm space-y-4 font-medium">
               <li><Link to="/" className="hover:text-white transition-colors">Terms of Use</Link></li>
               <li><Link to="/" className="hover:text-white transition-colors">Privacy Shield</Link></li>
               <li><Link to="/" className="hover:text-white transition-colors">Nodes Catalog</Link></li>
             </ul>
           </div>
        </div>
        <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-white/5 text-sm text-center flex flex-col items-center">
          <div className="w-12 h-1 bg-red-500 rounded-full mb-8 shadow-[0_0_10px_rgba(239,68,68,0.8)]"></div>
          
          <div className="flex items-center gap-6 mb-8">
            <a 
              href="https://github.com/dotex26" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-6 py-2.5 bg-[#0a0a0a] border border-white/10 rounded-full text-slate-300 hover:text-white hover:border-white/30 transition-all shadow-sm"
            >
              <Github className="w-4 h-4" />
              <span className="font-bold tracking-wide">Developer Profile</span>
            </a>
            
            <a 
              href="https://github.com/sponsors/dotex26" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-6 py-2.5 bg-red-500/10 border border-red-500/20 text-red-400 hover:text-red-300 hover:bg-red-500/20 rounded-full transition-all shadow-[0_0_15px_rgba(239,68,68,0.1)] group"
            >
              <Heart className="w-4 h-4 group-hover:scale-110 transition-transform" />
              <span className="font-bold tracking-wide">Sponsor System</span>
            </a>
          </div>

          <p className="text-slate-600 font-medium tracking-wide">© 2026 Ihatepdf Central Network. Built by dotex26. All systems operational.</p>
        </div>
      </footer>

      {/* Mobile drawer */}
      {mobileMenuOpen && (
         <div className="lg:hidden fixed inset-0 z-[60] bg-[#050505]/95 backdrop-blur-2xl px-6 pt-24 overflow-y-auto pb-24">
           <button className="absolute top-6 right-6 text-white bg-white/10 p-2 rounded-full" onClick={() => setMobileMenuOpen(false)}>
             <X className="w-6 h-6" />
           </button>
           <h2 className="text-xs font-bold text-red-500 uppercase tracking-[0.2em] mb-6">System Directories</h2>
           <div className="flex flex-col gap-2">
             {CATEGORIES.map(cat => {
               return (
                 <NavLink
                   key={cat.id}
                   to={`/${cat.id}`}
                   onClick={() => setMobileMenuOpen(false)}
                   className={({ isActive }) => clsx("flex items-center p-4 rounded-xl font-bold text-lg border border-transparent transition-all", isActive ? "bg-white/10 text-white border-white/20 shadow-[0_0_15px_rgba(255,255,255,0.1)]" : "text-slate-400 hover:bg-white/5 hover:text-white")}
                 >
                   {cat.name}
                 </NavLink>
               );
             })}
           </div>
         </div>
      )}
    </div>
  );
}
