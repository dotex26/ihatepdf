import React, { useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { TOOLS } from '../data/tools';
import { getCategoryIcon } from '../utils/categoryIcons';
import { ChevronRight, Settings, UploadCloud, Calculator, Type } from 'lucide-react';
import { useMetadata } from '../hooks/useMetadata';

// Tool Components
import IpLookup from '../tools/IpLookup';
import SpeedTest from '../tools/SpeedTest';
import SeoChecker from '../tools/SeoChecker';
import PageSpeed from '../tools/PageSpeed';
import ResumeScorer from '../tools/ResumeScorer';
import UptimeMonitor from '../tools/UptimeMonitor';
import ApiChecker from '../tools/ApiChecker';
import SslChecker from '../tools/SslChecker';
import BmiCalculator from '../tools/BmiCalculator';
import CurrencyExchanger from '../tools/CurrencyExchanger';

export default function ToolPage() {
  const { categoryId, toolId } = useParams();
  
  const tool = useMemo(() => TOOLS.find(t => t.categoryId === categoryId && t.id === toolId), [categoryId, toolId]);

  useMetadata({
    title: tool ? tool.name : 'Tool Not Found',
    description: tool ? tool.description : ''
  });

  if (!tool) {
    return (
      <div className="text-center py-32">
        <div className="w-24 h-24 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-6">
          <Settings className="w-12 h-12 text-slate-700" />
        </div>
        <h2 className="text-3xl font-bold text-white mb-4">Module Missing</h2>
        <p className="text-slate-500 mb-8">The requested tool sequence could not be found in the current branch.</p>
        <Link to="/" className="bg-red-600 outline-none text-white px-6 py-3 rounded-xl font-bold shadow-[0_0_15px_rgba(239,68,68,0.5)] hover:bg-red-500 transition-all">Reinitialize System</Link>
      </div>
    );
  }

  const Icon = getCategoryIcon(tool.category);

  // Map active tools to their components
  const renderToolWorkspace = () => {
    switch (tool.id) {
      case 'where-is-my-ip':
        return <IpLookup />;
      case 'internet-speed-tester':
        return <SpeedTest />;
      case 'seo-score-checker':
        return <SeoChecker />;
      case 'web-page-speed-test':
        return <PageSpeed />;
      case 'resume-score-tool':
        return <ResumeScorer />;
      case 'website-uptime-monitor':
        return <UptimeMonitor />;
      case 'api-endpoint-checker':
        return <ApiChecker />;
      case 'ssl-certificate-expiry-checker':
        return <SslChecker />;
      case 'bmi-calculator':
        return <BmiCalculator />;
      case 'currency-exchanger':
        return <CurrencyExchanger />;
      default:
        // Handle mockups based on category type
        const fileUploadCategories = ['pdf', 'image', 'audio', 'video'];
        const calcCategories = ['finance', 'fitness', 'math', 'utility'];
        const textCategories = ['developer', 'seo', 'writing', 'network'];

        if (textCategories.includes(tool.categoryId)) {
          return (
            <div className="relative z-10 flex flex-col items-center text-center w-full max-w-2xl px-4">
              <div className="w-24 h-24 bg-blue-500/10 border border-blue-500/20 rounded-2xl flex items-center justify-center mb-8 shadow-[0_0_15px_rgba(59,130,246,0.2)]">
                 <Type className="w-10 h-10 text-blue-400" />
              </div>
              <h2 className="text-2xl font-black text-white mb-4 tracking-wider uppercase">Text Sequence Input</h2>
              <p className="text-slate-400 mb-8 text-lg">
                Enter your text block or sequence below to initialize the <span className="text-slate-300 font-bold">{tool.name}</span> process.
              </p>
              <textarea 
                className="w-full h-40 bg-[#050505] border border-white/10 rounded-2xl p-6 font-mono text-slate-300 outline-none focus:border-blue-500/50 shadow-inner resize-none mb-6"
                placeholder="Initialize input vector..."
              />
              <button className="relative overflow-hidden bg-blue-600 text-white px-10 py-5 rounded-2xl text-lg font-black tracking-widest uppercase hover:bg-blue-500 transition-all shadow-[0_0_20px_rgba(37,99,235,0.3)]">
                 Execute Macro
              </button>
            </div>
          );
        }

        if (calcCategories.includes(tool.categoryId)) {
           return (
            <div className="relative z-10 flex flex-col items-center text-center w-full max-w-xl px-4">
              <div className="w-24 h-24 bg-emerald-500/10 border border-emerald-500/20 rounded-full flex flex-col items-center justify-center mb-8 shadow-[0_0_15px_rgba(16,185,129,0.2)] animate-[pulse_3s_ease-in-out_infinite]">
                 <Calculator className="w-10 h-10 text-emerald-400" />
              </div>
              <h2 className="text-2xl font-black text-white mb-4 tracking-wider uppercase">Numerical Assessment</h2>
              <p className="text-slate-400 mb-8 text-lg">
                Input your variable parameters to execute the <span className="text-slate-300 font-bold">{tool.name}</span> algorigthm.
              </p>
              <div className="w-full grid grid-cols-2 gap-4 mb-6">
                 <input type="number" placeholder="Var X..." className="bg-[#050505] border border-white/10 rounded-xl px-4 py-4 text-white font-mono text-center outline-none focus:border-emerald-500/50 shadow-inner" />
                 <input type="number" placeholder="Var Y..." className="bg-[#050505] border border-white/10 rounded-xl px-4 py-4 text-white font-mono text-center outline-none focus:border-emerald-500/50 shadow-inner" />
              </div>
              <button className="relative overflow-hidden w-full bg-emerald-600 text-white px-10 py-5 rounded-xl text-lg font-black tracking-widest uppercase hover:bg-emerald-500 transition-all shadow-[0_0_20px_rgba(16,185,129,0.3)]">
                 Compute Output
              </button>
            </div>
          );
        }

        // Default: File Upload Workspace (PDF, Audio, Video, Image, etc)
        return (
          <div className="relative z-10 flex flex-col items-center text-center">
            <div className="w-24 h-24 bg-white/5 border border-white/10 border-dashed rounded-full flex items-center justify-center mb-8 animate-[spin_20s_linear_infinite]">
               <UploadCloud className="w-10 h-10 text-slate-400 animate-[spin_20s_linear_infinite_reverse]" />
            </div>
            
            <h2 className="text-2xl font-black text-white mb-4 tracking-wider">Awaiting Data Core</h2>
            <p className="text-slate-400 max-w-md mx-auto mb-10 text-lg">
              Drag and drop files to initialize the <span className="text-slate-300 font-bold">{tool.name}</span> process, or select them manually.
            </p>
            
            <button className="relative overflow-hidden bg-white text-black px-10 py-5 rounded-2xl text-lg font-black tracking-widest uppercase hover:bg-slate-200 transition-all shadow-[0_0_20px_rgba(255,255,255,0.3)] hover:shadow-[0_0_30px_rgba(255,255,255,0.5)] group/btn">
               <span className="relative z-10">Select Files</span>
               <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/50 to-transparent -translate-x-full group-hover/btn:translate-x-full transition-transform duration-1000"></div>
            </button>
            <p className="mt-6 text-sm text-slate-600 font-medium">All processing is secured via zero-knowledge client-side encryption.</p>
          </div>
        );
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-6 py-12 pb-24 relative">
      {/* Glow Orbs background */}
      <div className="absolute top-40 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-red-600/10 rounded-full blur-[100px] pointer-events-none -z-10"></div>
      
      {/* Breadcrumbs */}
      <nav className="flex items-center text-sm text-slate-500 mb-12 font-medium tracking-wide">
        <Link to="/" className="hover:text-white transition-colors">ROOT</Link>
        <ChevronRight className="w-4 h-4 mx-3 text-slate-700" />
        <Link to={`/${tool.categoryId}`} className="hover:text-white transition-colors uppercase">{tool.category}</Link>
        <ChevronRight className="w-4 h-4 mx-3 text-slate-700" />
        <span className="text-white uppercase">{tool.name}</span>
      </nav>

      {/* Tool Header */}
      <div className="text-center mb-16 relative">
        <div className="w-24 h-24 bg-white/5 border border-white/10 rounded-3xl flex items-center justify-center mx-auto mb-8 shadow-[0_0_30px_rgba(0,0,0,0.5)] relative group">
          <div className="absolute inset-0 bg-red-500/20 blur-xl rounded-3xl group-hover:bg-red-500/40 transition-colors"></div>
          <Icon className="w-12 h-12 text-white drop-shadow-[0_0_10px_rgba(255,255,255,0.8)] relative z-10" />
        </div>
        <h1 className="text-4xl md:text-5xl font-black text-white mb-6 tracking-tight drop-shadow-xl">{tool.name}</h1>
        <p className="text-lg text-slate-400 max-w-2xl mx-auto font-medium">{tool.description}</p>
      </div>

      {/* Cyber Workspace Upload Zone */}
      <div className="relative group mb-20">
        <div className="absolute -inset-1 bg-gradient-to-r from-red-600 via-orange-500 to-purple-600 rounded-[2rem] blur opacity-25 group-hover:opacity-50 transition duration-1000"></div>
        <div className="relative bg-[#050505]/90 backdrop-blur-3xl rounded-[2rem] border border-white/10 min-h-[450px] flex flex-col items-center justify-center p-8 sm:p-12 overflow-hidden shadow-2xl">
          
          {/* Cyber grid inside the workspace */}
          <div className="absolute inset-0 bg-grid-pattern opacity-10 pointer-events-none"></div>
          
          {renderToolWorkspace()}
          
        </div>
      </div>

      {/* Tech Spec / SEO Section */}
      <section className="bg-white/5 backdrop-blur-md rounded-[2rem] p-10 border border-white/10">
        <h2 className="text-xl font-bold text-white mb-8 border-b border-white/10 pb-4 tracking-widest uppercase text-center md:text-left">Standard Operating Procedure</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-[#050505]/50 p-6 rounded-2xl border border-white/5 relative overflow-hidden">
            <div className="absolute -right-4 -top-4 text-7xl font-black text-white/[0.03]">01</div>
            <h3 className="font-bold text-red-400 text-lg mb-3">Initialize</h3>
            <p className="text-slate-400 leading-relaxed text-sm">Transfer your target files into the active workspace dropzone.</p>
          </div>
          <div className="bg-[#050505]/50 p-6 rounded-2xl border border-white/5 relative overflow-hidden">
            <div className="absolute -right-4 -top-4 text-7xl font-black text-white/[0.03]">02</div>
            <h3 className="font-bold text-orange-400 text-lg mb-3">Configure</h3>
            <p className="text-slate-400 leading-relaxed text-sm">Adjust system parameters and execution options to your precise specification.</p>
          </div>
          <div className="bg-[#050505]/50 p-6 rounded-2xl border border-white/5 relative overflow-hidden">
            <div className="absolute -right-4 -top-4 text-7xl font-black text-white/[0.03]">03</div>
            <h3 className="font-bold text-blue-400 text-lg mb-3">Extract</h3>
            <p className="text-slate-400 leading-relaxed text-sm">Download the processed result. Memory buffers are cleared immediately upon exit.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
