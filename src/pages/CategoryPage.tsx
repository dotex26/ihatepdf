import React, { useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { CATEGORIES, TOOLS } from '../data/tools';
import ToolCard from '../components/ToolCard';
import { getCategoryIcon } from '../utils/categoryIcons';
import { ChevronRight } from 'lucide-react';
import { useMetadata } from '../hooks/useMetadata';

export default function CategoryPage() {
  const { categoryId } = useParams();
  
  const category = useMemo(() => CATEGORIES.find(c => c.id === categoryId), [categoryId]);
  const categoryTools = useMemo(() => TOOLS.filter(t => t.categoryId === categoryId), [categoryId]);

  useMetadata({
    title: category ? `${category.name} Tools` : 'Category Not Found',
    description: category ? `Explore all ${categoryTools.length} ${category.name.toLowerCase()} utilities. Zero cost.` : ''
  });

  if (!category) {
    return (
      <div className="text-center py-32">
        <h2 className="text-3xl font-bold text-white mb-4">Class Not Found</h2>
        <p className="text-slate-500 mb-8">The requested tool category could not be found.</p>
        <Link to="/" className="bg-red-600 outline-none text-white px-6 py-3 rounded-xl font-bold hover:bg-red-500">Return to Grid</Link>
      </div>
    );
  }

  const Icon = getCategoryIcon(category.name);

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 pb-24 relative">
      <div className="absolute top-20 right-0 w-[500px] h-[500px] bg-red-600/10 rounded-full blur-[100px] pointer-events-none -z-10"></div>

      {/* Breadcrumbs */}
      <nav className="flex items-center text-sm text-slate-500 mb-12 font-medium tracking-wide">
        <Link to="/" className="hover:text-white transition-colors">ROOT</Link>
        <ChevronRight className="w-4 h-4 mx-3 text-slate-700" />
        <span className="text-white uppercase">{category.name}</span>
      </nav>

      {/* Futuristic Header */}
      <div className="relative group overflow-hidden mb-12 bg-white/[0.02] backdrop-blur-md p-8 sm:p-12 rounded-[2rem] border border-white/10 shadow-2xl flex flex-col sm:flex-row items-center sm:items-start gap-8 z-10">
        <div className="absolute inset-0 bg-gradient-to-r from-red-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-1000"></div>
        <div className="relative z-10 w-24 h-24 bg-black border border-white/20 rounded-3xl flex items-center justify-center shadow-[0_0_20px_rgba(0,0,0,0.8)]">
          <Icon className="w-12 h-12 text-white drop-shadow-[0_0_10px_rgba(255,255,255,0.5)]" />
        </div>
        <div className="relative z-10 text-center sm:text-left flex-1">
          <div className="inline-block px-3 py-1 bg-white/5 border border-white/10 rounded-max text-xs font-bold uppercase tracking-widest text-slate-400 mb-4">
            Directory classification
          </div>
          <h1 className="text-4xl md:text-5xl font-black text-white uppercase tracking-tight mb-4">{category.name} <span className="text-red-500">Matrix</span></h1>
          <p className="text-slate-400 text-lg">Initialize any of the {categoryTools.length} connected {category.name.toLowerCase()} modules below.</p>
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10">
        {categoryTools.map(tool => (
          <ToolCard key={tool.id} id={tool.id} categoryId={tool.categoryId} category={tool.category} name={tool.name} description={tool.description} />
        ))}
      </div>
    </div>
  );
}
