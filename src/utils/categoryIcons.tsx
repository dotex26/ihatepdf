import {
  FileText,
  Image as ImageIcon,
  Music,
  Video,
  Code,
  DollarSign,
  Activity,
  Heart,
  Globe,
  PenTool,
  Wrench,
  Search,
  MoreHorizontal,
  Zap
} from 'lucide-react';
import React from 'react';

export const getCategoryIcon = (categoryName: string): React.FC<{ className?: string }> => {
  switch (categoryName.toLowerCase()) {
    case 'core': return Zap;
    case 'pdf': return FileText;
    case 'image': return ImageIcon;
    case 'audio': return Music;
    case 'video': return Video;
    case 'developer': return Code;
    case 'finance': return DollarSign;
    case 'fitness': return Activity;
    case 'lifestyle': return Heart;
    case 'network': return Globe;
    case 'writing': return PenTool;
    case 'utility': return Wrench;
    case 'seo': return Search;
    default: return MoreHorizontal;
  }
};

export const getCategoryColor = (categoryName: string): string => {
  switch (categoryName.toLowerCase()) {
    case 'core': return 'bg-orange-500';
    case 'pdf': return 'bg-red-500';
    case 'finance': 
    case 'fitness': return 'bg-emerald-500';
    case 'audio':
    case 'video':
    case 'network': return 'bg-blue-500';
    case 'developer':
    case 'seo': return 'bg-yellow-500';
    case 'image':
    case 'lifestyle': return 'bg-fuchsia-500';
    case 'writing':
    case 'utility': return 'bg-indigo-500';
    default: return 'bg-slate-500';
  }
};

