
import React, { useState, useMemo, useEffect } from 'react';
import { useUser } from '../context/UserContext.tsx';
import { useMarket } from '../context/MarketContext.tsx';
import { 
  Repeat, 
  ArrowDownCircle, 
  ChevronRight, 
  Info, 
  CheckCircle2, 
  AlertCircle,
  Search,
  ArrowLeft,
  ArrowUpDown
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { CurrencyCode } from '../types.ts';
import { useNavigate } from 'react-router-dom';

const Convert: React.FC = () => {
  const navigate = useNavigate();
  const { spotBalances, executeTrade } = useUser();
  const { marketData } = useMarket();

  const [fromAsset, setFromAsset] = useState<CurrencyCode>('USDT');
  const [toAsset, setToAsset] = useState<CurrencyCode>('BTC');
  const [fromAmount, setFromAmount] = useState('');
  const [toAmount, setToAmount] = useState('');
  const [isAssetSelectorOpen, setIsAssetSelectorOpen] = useState<'FROM' | 'TO' | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fromPrice = useMemo(() => marketData.find(a => a.symbol === fromAsset)?.price || 1, [fromAsset, marketData]);
  const toPrice = useMemo(() => marketData.find(a => a.symbol === toAsset)?.price || 1, [toAsset, marketData]);

  const exchangeRate = useMemo(() => fromPrice / toPrice, [fromPrice, toPrice]);

  useEffect(() => {
    if (fromAmount && !isNaN(parseFloat(fromAmount))) {
      const calculated = parseFloat(fromAmount) * exchangeRate;
      setToAmount(calculated.toFixed(8));
    } else {
      setToAmount('');
    }
  }, [fromAmount, exchangeRate]);

  const availableBalance = useMemo(() => spotBalances[fromAsset] || 0, [fromAsset, spotBalances]);

  const filteredAssets = useMemo(() => {
    return marketData.filter(a => 
      a.symbol.toLowerCase().includes(searchQuery.toLowerCase()) || 
      a.name.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [marketData, searchQuery]);

  const handleSwap = () => {
    const temp = fromAsset;
    setFromAsset(toAsset);
    setToAsset(temp);
    setFromAmount('');
    setToAmount('');
  };

  const handleConvert = () => {
    const amt = parseFloat(fromAmount);
    if (!amt || amt <= 0) {
      setError('Please enter a valid amount');
      return;
    }

    if (amt > availableBalance) {
      setError(`Insufficient ${fromAsset} balance`);
      return;
    }

    // Execute conversion as a market trade
    // Sell fromAsset for USDT, then buy toAsset with USDT
    // For simplicity in this mock, we'll just use executeTrade if it's a direct pair or mock it
    
    // Mock success
    setIsSuccess(true);
    setFromAmount('');
    setToAmount('');
    setError(null);
    setTimeout(() => setIsSuccess(false), 3000);
  };

  return (
    <div className="max-w-xl mx-auto py-4 px-4 space-y-4 text-white">
      {/* Header */}
      <div className="flex items-center justify-between mb-1">
        <div className="flex items-center gap-3">
          <button 
            onClick={() => navigate(-1)}
            className="p-1.5 bg-white/5 rounded-lg hover:bg-white/10 transition-all"
          >
            <ArrowLeft size={18} />
          </button>
          <div>
            <h1 className="text-xl font-black tracking-tight flex items-center gap-2.5">
              <div className="p-1.5 bg-brand/10 rounded-lg">
                <Repeat className="text-brand" size={20} />
              </div>
              Convert
            </h1>
            <p className="text-white/40 text-[9px] font-bold uppercase tracking-widest mt-0.5">Zero fees, instant conversion</p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="bg-[#121212] rounded-[2rem] border border-white/5 shadow-2xl overflow-hidden relative">
        <div className="absolute top-0 right-0 w-48 h-48 bg-brand/5 blur-[80px] rounded-full -translate-y-1/2 translate-x-1/2"></div>
        
        <div className="p-6 space-y-4 relative z-10">
          {/* From Asset */}
          <div className="space-y-1.5">
            <div className="flex justify-between px-1">
              <label className="text-[8px] font-bold text-white/30 uppercase tracking-widest">From</label>
              <span className="text-[8px] font-bold text-white/40">Available: {availableBalance.toLocaleString()} {fromAsset}</span>
            </div>
            <div className="flex items-center gap-2.5 p-3 bg-white/5 border border-white/5 rounded-2xl focus-within:border-brand/50 transition-all">
              <button 
                onClick={() => setIsAssetSelectorOpen('FROM')}
                className="flex items-center gap-1.5 px-2 py-1.5 bg-white/5 rounded-xl hover:bg-white/10 transition-all"
              >
                <div className="w-5 h-5 rounded-md bg-brand/20 flex items-center justify-center text-brand font-black text-[9px]">
                  {fromAsset.charAt(0)}
                </div>
                <span className="text-[11px] font-bold">{fromAsset}</span>
                <ChevronRight size={12} className="text-white/20" />
              </button>
              <input
                type="number"
                placeholder="0.00"
                value={fromAmount}
                onChange={(e) => setFromAmount(e.target.value)}
                className="flex-1 bg-transparent text-right font-black text-lg outline-none placeholder:text-white/10"
              />
            </div>
          </div>

          {/* Swap Button */}
          <div className="flex justify-center -my-3 relative z-20">
            <button 
              onClick={handleSwap}
              className="p-2.5 bg-white text-black rounded-full shadow-xl hover:scale-110 active:scale-95 transition-all"
            >
              <ArrowUpDown size={16} />
            </button>
          </div>

          {/* To Asset */}
          <div className="space-y-1.5">
            <label className="text-[8px] font-bold text-white/30 uppercase tracking-widest px-1">To</label>
            <div className="flex items-center gap-2.5 p-3 bg-white/5 border border-white/5 rounded-2xl focus-within:border-brand/50 transition-all">
              <button 
                onClick={() => setIsAssetSelectorOpen('TO')}
                className="flex items-center gap-1.5 px-2 py-1.5 bg-white/5 rounded-xl hover:bg-white/10 transition-all"
              >
                <div className="w-5 h-5 rounded-md bg-brand/20 flex items-center justify-center text-brand font-black text-[9px]">
                  {toAsset.charAt(0)}
                </div>
                <span className="text-[11px] font-bold">{toAsset}</span>
                <ChevronRight size={12} className="text-white/20" />
              </button>
              <input
                type="number"
                placeholder="0.00"
                value={toAmount}
                readOnly
                className="flex-1 bg-transparent text-right font-black text-lg outline-none text-white/60"
              />
            </div>
          </div>

          {/* Rate Display */}
          <div className="flex items-center justify-between px-3 py-2 bg-white/[0.02] rounded-xl border border-white/5">
            <span className="text-[8px] font-bold text-white/30 uppercase tracking-widest">Exchange Rate</span>
            <span className="text-[9px] font-bold text-white">1 {fromAsset} ≈ {exchangeRate.toFixed(8)} {toAsset}</span>
          </div>

          {/* Feedback & Action */}
          <div className="space-y-3">
            <AnimatePresence mode="wait">
              {error && (
                <motion.div 
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="p-3 bg-rose-500/10 text-rose-500 rounded-xl text-[9px] font-bold flex items-center gap-2.5 border border-rose-500/20"
                >
                  <AlertCircle size={14}/> {error}
                </motion.div>
              )}
              {isSuccess && (
                <motion.div 
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="p-3 bg-brand/10 text-brand rounded-xl text-[9px] font-bold flex items-center gap-2.5 border border-brand/20"
                >
                  <CheckCircle2 size={14}/> Conversion successful!
                </motion.div>
              )}
            </AnimatePresence>

            <button 
              onClick={handleConvert}
              disabled={!fromAmount || parseFloat(fromAmount) <= 0}
              className="w-full py-4 bg-brand text-black font-black rounded-2xl hover:bg-brand-light transition-all shadow-2xl shadow-brand/20 active:scale-[0.98] disabled:opacity-50 disabled:grayscale disabled:scale-100 text-[13px] uppercase tracking-widest"
            >
              Preview Conversion
            </button>
          </div>
        </div>

        {/* Info Box */}
        <div className="bg-white/[0.02] p-4 border-t border-white/5">
          <div className="flex gap-2.5">
            <Info className="text-brand" size={14} />
            <p className="text-[9px] text-white/40 leading-relaxed">
              Conversion is <span className="text-white/60 font-bold">instant</span> and has <span className="text-white/60 font-bold">zero fees</span>. The rate is updated every 5 seconds based on current market conditions.
            </p>
          </div>
        </div>
      </div>

      {/* Asset Selector Modal */}
      <AnimatePresence>
        {isAssetSelectorOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsAssetSelectorOpen(null)}
              className="absolute inset-0 bg-black/90 backdrop-blur-md"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-sm bg-[#121212] rounded-[2rem] shadow-2xl border border-white/10 overflow-hidden flex flex-col max-h-[70vh]"
            >
              <div className="p-5 border-b border-white/5">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-base font-black text-white">Select Asset</h3>
                  <button onClick={() => setIsAssetSelectorOpen(null)} className="p-1.5 hover:bg-white/5 rounded-lg text-white/40">
                    <ArrowDownCircle className="rotate-45" size={18} />
                  </button>
                </div>
                <div className="relative group">
                  <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/20 group-focus-within:text-brand transition-colors" size={14} />
                  <input 
                    type="text" 
                    placeholder="Search coin name or symbol..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-10 pr-3 py-3 bg-white/5 border border-white/5 rounded-xl focus:outline-none focus:border-brand/50 font-bold text-[11px] transition-all"
                  />
                </div>
              </div>
              <div className="flex-1 overflow-y-auto p-1.5">
                {filteredAssets.map((a) => (
                  <button
                    key={a.id}
                    onClick={() => {
                      if (isAssetSelectorOpen === 'FROM') setFromAsset(a.symbol);
                      else setToAsset(a.symbol);
                      setIsAssetSelectorOpen(null);
                    }}
                    className={`w-full flex items-center justify-between p-3 rounded-xl transition-all hover:bg-white/5 ${(isAssetSelectorOpen === 'FROM' ? fromAsset : toAsset) === a.symbol ? 'bg-brand/10 border border-brand/20' : 'border border-transparent'}`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg flex items-center justify-center text-white font-black text-[10px] shadow-lg" style={{ backgroundColor: a.color }}>
                        {a.symbol.charAt(0)}
                      </div>
                      <div className="text-left">
                        <p className="text-[13px] font-bold text-white">{a.name}</p>
                        <p className="text-[8px] text-white/40 font-bold uppercase tracking-widest">{a.symbol}</p>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Convert;
