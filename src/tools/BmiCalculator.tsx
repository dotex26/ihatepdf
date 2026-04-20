import React, { useState } from 'react';
import { Calculator, Activity, ArrowRight } from 'lucide-react';

export default function BmiCalculator() {
  const [heightMode, setHeightMode] = useState<'cm' | 'ft'>('cm');
  const [weightMode, setWeightMode] = useState<'kg' | 'lbs'>('kg');
  
  const [heightCm, setHeightCm] = useState<string>('');
  const [heightFt, setHeightFt] = useState<string>('');
  const [heightIn, setHeightIn] = useState<string>('');
  const [weight, setWeight] = useState<string>('');
  const [bmi, setBmi] = useState<number | null>(null);

  const calculateBMI = (e: React.FormEvent) => {
    e.preventDefault();
    let finalHeightMeters = 0;
    let finalWeightKg = 0;

    if (heightMode === 'cm') {
      finalHeightMeters = parseFloat(heightCm) / 100;
    } else {
      const totalInches = (parseFloat(heightFt || '0') * 12) + parseFloat(heightIn || '0');
      finalHeightMeters = totalInches * 0.0254;
    }

    if (weightMode === 'kg') {
      finalWeightKg = parseFloat(weight);
    } else {
      finalWeightKg = parseFloat(weight) * 0.453592;
    }

    if (finalHeightMeters > 0 && finalWeightKg > 0) {
      const calculatedBmi = finalWeightKg / (finalHeightMeters * finalHeightMeters);
      setBmi(parseFloat(calculatedBmi.toFixed(1)));
    } else {
      setBmi(null);
    }
  };

  const getBmiCategory = (value: number) => {
    if (value < 18.5) return { label: 'Underweight', color: 'text-blue-400', bg: 'bg-blue-500/20', border: 'border-blue-500/30' };
    if (value >= 18.5 && value < 25) return { label: 'Normal / Optimal', color: 'text-emerald-400', bg: 'bg-emerald-500/20', border: 'border-emerald-500/30' };
    if (value >= 25 && value < 30) return { label: 'Overweight', color: 'text-orange-400', bg: 'bg-orange-500/20', border: 'border-orange-500/30' };
    return { label: 'Obese', color: 'text-red-400', bg: 'bg-red-500/20', border: 'border-red-500/30' };
  };

  return (
    <div className="relative z-10 w-full max-w-2xl px-4 text-left">
      <div className="bg-[#050505] border border-white/10 rounded-3xl p-8 shadow-2xl">
        <form onSubmit={calculateBMI} className="space-y-8">
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Height Section */}
            <div>
               <div className="flex items-center justify-between mb-4">
                 <label className="text-sm font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2"><ArrowRight className="w-4 h-4 text-emerald-500"/> Height</label>
                 <div className="flex bg-[#0a0a0a] rounded-lg border border-white/10 overflow-hidden">
                    <button type="button" onClick={() => setHeightMode('cm')} className={`px-3 py-1 text-xs font-bold transition-colors ${heightMode === 'cm' ? 'bg-emerald-500 text-white' : 'text-slate-500 hover:text-white'}`}>CM</button>
                    <button type="button" onClick={() => setHeightMode('ft')} className={`px-3 py-1 text-xs font-bold transition-colors ${heightMode === 'ft' ? 'bg-emerald-500 text-white' : 'text-slate-500 hover:text-white'}`}>FT/IN</button>
                 </div>
               </div>

               {heightMode === 'cm' ? (
                 <div className="relative">
                   <input 
                     type="number" step="any" min="0" required value={heightCm} onChange={e => setHeightCm(e.target.value)}
                     className="w-full bg-[#0a0a0a] border border-white/10 rounded-xl px-4 py-4 text-white font-mono text-xl outline-none focus:border-emerald-500/50 shadow-inner"
                     placeholder="175"
                   />
                   <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-600 font-bold">cm</span>
                 </div>
               ) : (
                 <div className="flex gap-4">
                   <div className="relative flex-1">
                     <input 
                       type="number" step="any" min="0" required value={heightFt} onChange={e => setHeightFt(e.target.value)}
                       className="w-full bg-[#0a0a0a] border border-white/10 rounded-xl px-4 py-4 text-white font-mono text-xl outline-none focus:border-emerald-500/50 shadow-inner"
                       placeholder="5"
                     />
                     <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-600 font-bold">ft</span>
                   </div>
                   <div className="relative flex-1">
                     <input 
                       type="number" step="any" min="0" required value={heightIn} onChange={e => setHeightIn(e.target.value)}
                       className="w-full bg-[#0a0a0a] border border-white/10 rounded-xl px-4 py-4 text-white font-mono text-xl outline-none focus:border-emerald-500/50 shadow-inner"
                       placeholder="9"
                     />
                     <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-600 font-bold">in</span>
                   </div>
                 </div>
               )}
            </div>

            {/* Weight Section */}
            <div>
               <div className="flex items-center justify-between mb-4">
                 <label className="text-sm font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2"><Activity className="w-4 h-4 text-emerald-500"/> Weight</label>
                 <div className="flex bg-[#0a0a0a] rounded-lg border border-white/10 overflow-hidden">
                    <button type="button" onClick={() => setWeightMode('kg')} className={`px-3 py-1 text-xs font-bold transition-colors ${weightMode === 'kg' ? 'bg-emerald-500 text-white' : 'text-slate-500 hover:text-white'}`}>KG</button>
                    <button type="button" onClick={() => setWeightMode('lbs')} className={`px-3 py-1 text-xs font-bold transition-colors ${weightMode === 'lbs' ? 'bg-emerald-500 text-white' : 'text-slate-500 hover:text-white'}`}>LBS</button>
                 </div>
               </div>

               <div className="relative">
                 <input 
                   type="number" step="any" min="0" required value={weight} onChange={e => setWeight(e.target.value)}
                   className="w-full bg-[#0a0a0a] border border-white/10 rounded-xl px-4 py-4 text-white font-mono text-xl outline-none focus:border-emerald-500/50 shadow-inner"
                   placeholder={weightMode === 'kg' ? '70' : '155'}
                 />
                 <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-600 font-bold uppercase">{weightMode}</span>
               </div>
            </div>
          </div>

          <button type="submit" className="w-full bg-emerald-600 hover:bg-emerald-500 text-white px-8 py-4 rounded-xl font-black uppercase tracking-widest transition-all shadow-[0_0_15px_rgba(16,185,129,0.3)] no-invert">
            Compute Body Mass Index
          </button>
        </form>

        {bmi !== null && (
          <div className="mt-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
             <div className={`border ${getBmiCategory(bmi).border} ${getBmiCategory(bmi).bg} rounded-2xl p-8 flex flex-col md:flex-row items-center justify-between gap-6`}>
                <div className="text-center md:text-left">
                  <div className="text-6xl font-black text-white drop-shadow-md">{bmi}</div>
                  <div className="mt-2 text-sm font-bold text-slate-300 uppercase tracking-widest">Calculated BMI Score</div>
                </div>
                <div className="text-center md:text-right">
                  <div className={`text-3xl font-black uppercase tracking-widest ${getBmiCategory(bmi).color}`}>
                    {getBmiCategory(bmi).label}
                  </div>
                  <div className="mt-2 text-sm font-bold text-slate-400">
                    Optimal range is 18.5 - 24.9
                  </div>
                </div>
             </div>
          </div>
        )}

      </div>
    </div>
  );
}
