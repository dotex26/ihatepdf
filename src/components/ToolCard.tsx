import React from 'react';
import { Link } from 'react-router-dom';
import { Star } from 'lucide-react';
import { useFavorites } from '../hooks/useFavorites';
import { getCategoryIcon, getCategoryColor } from '../utils/categoryIcons';
import clsx from 'clsx';
import { twMerge } from 'tailwind-merge';
import { ToolItem } from '../data/tools';

export interface ToolCardProps extends ToolItem {
  className?: string;
  key?: React.Key;
}

export default function ToolCard({ id, categoryId, category, name, description, className }: ToolCardProps) {
  const Icon = getCategoryIcon(category);
  const colorClass = getCategoryColor(category);

  return (
    <Link to={`/${categoryId}/${id}`} className={twMerge("relative group bg-white/[0.02] hover:bg-white/[0.04] border border-white/5 hover:border-red-500/50 rounded-2xl p-5 transition-all duration-500 backdrop-blur-sm overflow-hidden flex flex-col h-full", className)}>
      {/* Background glow orb that follows hover optionally, centered here */}
      <div className="absolute inset-0 bg-gradient-to-br from-red-500/0 via-transparent to-red-500/0 group-hover:from-red-500/10 group-hover:to-orange-500/5 opacity-0 group-hover:opacity-100 transition-all duration-700"></div>
      
      <div className="relative z-10 flex items-start">
        <div className={`flex-shrink-0 w-12 h-12 rounded-xl ${colorClass.replace('bg-', 'bg-').replace('500', '500/20')} border border-white/10 flex items-center justify-center text-white mr-4 group-hover:scale-110 transition-transform duration-500 shadow-[0_0_15px_rgba(0,0,0,0.5)] group-hover:shadow-[0_0_20px_rgba(239,68,68,0.4)]`}>
          <Icon className="w-6 h-6 drop-shadow-[0_0_8px_rgba(255,255,255,0.8)] opacity-80 group-hover:opacity-100 transition-opacity" />
        </div>
        
        <div className="flex-1 min-w-0 pt-1">
          <h3 className="text-base font-heading font-bold text-white truncate group-hover:text-red-400 group-hover:drop-shadow-[0_0_8px_rgba(239,68,68,0.8)] transition-all duration-300 tracking-wide">
            {name}
          </h3>
          <p className="text-sm font-medium text-slate-400/80 line-clamp-2 mt-1.5 leading-relaxed group-hover:text-slate-300 transition-colors">
            {description}
          </p>
        </div>
      </div>
      
      {/* Cool tech line at the bottom */}
      <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-gradient-to-r from-red-500 to-orange-500 group-hover:w-full transition-all duration-500 ease-out"></div>
    </Link>
  );
}
