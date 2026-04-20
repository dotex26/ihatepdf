import React, { useState, useMemo } from 'react';
import { Search } from 'lucide-react';
import { TOOLS, CATEGORIES } from '../data/tools';
import ToolCard from '../components/ToolCard';
import { useMetadata } from '../hooks/useMetadata';

export default function Home() {
  useMetadata({
    title: 'Ihatepdf',
    description: '210+ Powerful tools to merge, convert, and track everything. No limits.'
  });
  
  const [searchQuery, setSearchQuery] = useState('');

  const filteredTools = useMemo(() => {
    if (!searchQuery) return TOOLS;
    const lower = searchQuery.toLowerCase();
    return TOOLS.filter(t => t.name.toLowerCase().includes(lower) || t.description.toLowerCase().includes(lower));
  }, [searchQuery]);

  return (
    <>
      {/* Immersive Cyber Hero Section */}
      <section className="relative py-24 px-6 text-center overflow-hidden w-full flex flex-col items-center justify-center min-h-[500px]">
        {/* Background Grids and Orbs */}
        <div className="absolute inset-0 bg-grid-pattern opacity-30"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-red-600/20 rounded-full blur-[120px] pointer-events-none"></div>
        <div className="absolute -top-32 -right-32 w-96 h-96 bg-[#00f0ff]/10 rounded-full blur-[100px] pointer-events-none"></div>
        <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-purple-600/10 rounded-full blur-[100px] pointer-events-none"></div>
        
        <div className="relative z-10 w-full max-w-4xl mx-auto flex flex-col items-center">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-slate-300 text-xs font-bold uppercase tracking-widest mb-8 backdrop-blur-md shadow-[0_0_15px_rgba(255,255,255,0.05)]">
            <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse shadow-[0_0_10px_rgba(239,68,68,1)]"></span>
            System Online: 210+ Modules Active
          </div>
          
          <h1 className="text-5xl md:text-7xl font-black text-white mb-6 tracking-tighter leading-tight drop-shadow-2xl">
            Because files should be <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-orange-500 to-red-600 drop-shadow-[0_0_20px_rgba(239,68,68,0.4)] animate-gradient flex-col md:inline-flex">simple.</span>
          </h1>
          
          <p className="text-lg md:text-xl text-slate-400 mb-12 max-w-2xl mx-auto font-medium leading-relaxed">
            Initialize our completely free, hyper-secure suite of file management engines. Everything you need to convert, compress, and restructure your data.
          </p>

          <div className="relative w-full max-w-2xl mx-auto group">
            {/* Glowing effect behind the search bar */}
            <div className="absolute -inset-1 bg-gradient-to-r from-red-600 to-orange-600 rounded-2xl blur opacity-25 group-focus-within:opacity-50 transition duration-1000 group-focus-within:duration-200"></div>
            
            <div className="relative flex items-center bg-[#050505]/80 backdrop-blur-2xl border border-white/20 rounded-2xl px-6 py-4 shadow-2xl transition-all">
              <Search className="w-6 h-6 text-slate-500 group-focus-within:text-red-500 transition-colors duration-300" />
              <input 
                type="text" 
                placeholder="Initialize a module (e.g. 'Merge PDF', 'Convert to MP4')..." 
                className="w-full bg-transparent text-white text-lg outline-none pl-4 placeholder-slate-600 font-medium tracking-wide"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              {searchQuery && (
                <button 
                  onClick={() => setSearchQuery('')}
                  className="text-xs font-bold bg-white/10 hover:bg-white/20 text-white px-3 py-1 rounded-md tracking-wider transition-colors"
                >
                  CLEAR
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Grid Content Area (Negative Margin to pull it up into the gradient) */}
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 relative z-20 pb-24 -mt-10">
        {searchQuery ? (
          <div>
            <h2 className="text-xl font-bold text-white mb-8 border-b border-white/10 pb-4 tracking-wider uppercase">
               Search Sequence Results: <span className="text-red-500">{filteredTools.length}</span> Objects Found
            </h2>
            {filteredTools.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {filteredTools.map(tool => (
                  <ToolCard key={tool.id} {...tool} />
                ))}
              </div>
            ) : (
              <div className="text-center py-32 rounded-3xl border border-white/10 bg-white/5 backdrop-blur-md mt-6">
                 <div className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-6">
                   <Search className="w-10 h-10 text-slate-600" />
                 </div>
                 <h3 className="text-2xl font-bold text-white mb-2">Null Sector</h3>
                 <p className="text-slate-500">No active modules found matching "<span className="text-slate-300">{searchQuery}</span>".</p>
              </div>
            )}
          </div>
        ) : (
          <div className="space-y-24">
            {CATEGORIES.map(cat => {
              const catTools = TOOLS.filter(t => t.categoryId === cat.id);
              if(catTools.length === 0) return null;
              return (
                <div key={cat.id} className="relative scroll-mt-24 pt-6" id={cat.id}>
                  {/* Category Header */}
                  <div className="flex items-center gap-4 mb-8">
                     <h2 className="text-2xl md:text-3xl font-black text-white tracking-tight drop-shadow-lg uppercase">{cat.name}</h2>
                     <div className="h-[1px] flex-1 bg-gradient-to-r from-white/20 to-transparent"></div>
                     <span className="text-sm font-bold text-slate-500 tracking-widest">{catTools.length} MODULES</span>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {catTools.map((tool) => (
                      <ToolCard key={tool.id} {...tool} />
                    ))}
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </>
  );
}
