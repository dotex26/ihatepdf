import React, { useState, useEffect } from 'react';
import { ArrowRightLeft, DollarSign } from 'lucide-react';

export default function CurrencyExchanger() {
  const [amount, setAmount] = useState<string>('100');
  const [fromCurrency, setFromCurrency] = useState('USD');
  const [toCurrency, setToCurrency] = useState('EUR');
  
  const [rate, setRate] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);

  // Hardcoded mock rates against USD for instant display simulation
  const mockRates: Record<string, number> = {
    USD: 1,
    EUR: 0.92,
    GBP: 0.79,
    JPY: 151.3,
    AUD: 1.53,
    CAD: 1.36,
    CHF: 0.90,
    CNY: 7.23,
    INR: 83.3,
    MXN: 16.5,
  };

  const currencies = Object.keys(mockRates);

  useEffect(() => {
    convert();
  }, [fromCurrency, toCurrency, amount]);

  const convert = () => {
    setLoading(true);
    // Simulate API fetch delay
    setTimeout(() => {
      const fromRate = mockRates[fromCurrency];
      const toRate = mockRates[toCurrency];
      
      if (fromRate && toRate) {
        // formula: (amount / fromRate) * toRate
        const ratio = toRate / fromRate;
        setRate(ratio);
      }
      setLoading(false);
    }, 500);
  };

  const swapCurrencies = () => {
    setFromCurrency(toCurrency);
    setToCurrency(fromCurrency);
  };

  return (
    <div className="relative z-10 w-full max-w-2xl px-4 text-left">
      <div className="bg-[#050505] border border-white/10 rounded-3xl p-8 shadow-2xl relative overflow-hidden">
        
        {/* Money background icon */}
        <DollarSign className="absolute -right-10 -bottom-10 w-64 h-64 text-white/[0.02] pointer-events-none" />

        <div className="grid grid-cols-1 md:grid-cols-[1fr,auto,1fr] gap-6 items-end mb-8 relative z-10">
          
          <div>
            <label className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2 block">Amount</label>
            <div className="relative">
              <input 
                type="number" 
                value={amount} 
                onChange={(e) => setAmount(e.target.value)}
                className="w-full bg-[#0a0a0a] border border-white/10 rounded-xl px-4 py-4 text-white font-mono text-2xl outline-none focus:border-emerald-500/50 shadow-inner"
              />
              <select 
                value={fromCurrency}
                onChange={(e) => setFromCurrency(e.target.value)}
                className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/10 border-none rounded-lg px-3 py-1.5 text-white font-bold cursor-pointer outline-none appearance-none"
              >
                {currencies.map(c => <option key={c} value={c} className="text-black">{c}</option>)}
              </select>
            </div>
          </div>

          <button 
            onClick={swapCurrencies}
            className="w-12 h-12 mb-2 bg-emerald-500/20 hover:bg-emerald-500/40 text-emerald-400 rounded-full flex items-center justify-center transition-all border border-emerald-500/30 shrink-0"
          >
            <ArrowRightLeft className="w-5 h-5" />
          </button>

          <div>
            <label className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2 block">Converted To</label>
            <div className="relative">
              <div className="w-full bg-[#0a0a0a] border border-emerald-500/30 rounded-xl px-4 py-4 text-emerald-400 font-mono text-2xl shadow-inner flex items-center">
                 {loading ? <span className="animate-pulse">...</span> : <span>{rate && amount ? (parseFloat(amount) * rate).toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2}) : '0.00'}</span>}
              </div>
              <select 
                value={toCurrency}
                onChange={(e) => setToCurrency(e.target.value)}
                className="absolute right-2 top-1/2 -translate-y-1/2 bg-emerald-500 text-white border-none rounded-lg px-3 py-1.5 font-bold cursor-pointer outline-none appearance-none shadow-[0_0_10px_rgba(16,185,129,0.3)]"
              >
                {currencies.map(c => <option key={c} value={c} className="text-black">{c}</option>)}
              </select>
            </div>
          </div>

        </div>

        {rate && (
          <div className="flex flex-col items-center justify-center pt-6 border-t border-white/10 relative z-10">
             <div className="text-sm font-medium text-slate-500 uppercase tracking-widest mb-2">Live Market Rate</div>
             <div className="text-xl font-bold text-white">
               1 {fromCurrency} = <span className="text-emerald-400">{rate.toFixed(4)}</span> {toCurrency}
             </div>
             <div className="text-xs text-slate-600 mt-4">Rates are simulated based on standard market pairs.</div>
          </div>
        )}

      </div>
    </div>
  );
}
