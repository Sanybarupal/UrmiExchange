
import React, { useState, useMemo } from 'react';
import { useUser } from '../context/UserContext.tsx';
import { useMarket } from '../context/MarketContext.tsx';
import { 
  Minus, 
  ArrowDownCircle, 
  ChevronRight, 
  Info, 
  CheckCircle2, 
  AlertCircle,
  Search,
  ArrowLeft,
  Wallet
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { CurrencyCode } from '../types.ts';
import { useNavigate, useSearchParams } from 'react-router-dom';

const Withdraw: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { spotBalances, withdrawINR } = useUser();
  const { marketData } = useMarket();

  const [withdrawType, setWithdrawType] = useState<'CRYPTO' | 'INR'>('CRYPTO');
  const [asset, setAsset] = useState<CurrencyCode>(searchParams.get('asset') || 'USDT');
  const [amount, setAmount] = useState('');
  const [address, setAddress] = useState('');
  const [isAssetSelectorOpen, setIsAssetSelectorOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const availableBalance = useMemo(() => {
    return spotBalances[asset] || 0;
  }, [asset, spotBalances]);

  const filteredAssets = useMemo(() => {
    return marketData.filter(a => 
      a.symbol.toLowerCase().includes(searchQuery.toLowerCase()) || 
      a.name.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [marketData, searchQuery]);

  const handleWithdraw = () => {
    const amt = parseFloat(amount);
    if (!amt || amt <= 0) {
      setError('Please enter a valid amount');
      return;
    }

    if (amt > availableBalance) {
      setError(`Insufficient ${asset} balance in Spot Wallet`);
      return;
    }

    if (withdrawType === 'CRYPTO' && !address) {
      setError('Please enter a valid withdrawal address');
      return;
    }

    if (withdrawType === 'INR') {
      const success = withdrawINR(amt);
      if (!success) {
        setError('Withdrawal failed. Please check your balance.');
        return;
      }
    }

    // Mock crypto withdrawal success
    setIsSuccess(true);
    setAmount('');
    setAddress('');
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
              <div className="p-1.5 bg-rose-500/10 rounded-lg">
                <Minus className="text-rose-500" size={20} />
              </div>
              Withdraw
            </h1>
            <p className="text-white/40 text-[9px] font-bold uppercase tracking-widest mt-0.5">Remove funds from your account</p>
          </div>
        </div>
      </div>

      {/* Withdraw Type Selector */}
      <div className="flex p-1 bg-[#121212] rounded-xl border border-white/5">
        <button
          onClick={() => setWithdrawType('CRYPTO')}
          className={`flex-1 py-2 rounded-lg text-[9px] font-black uppercase tracking-widest transition-all ${
            withdrawType === 'CRYPTO' ? 'bg-white text-black shadow-lg' : 'text-white/40 hover:text-white/60'
          }`}
        >
          Crypto
        </button>
        <button
          onClick={() => setWithdrawType('INR')}
          className={`flex-1 py-2 rounded-lg text-[9px] font-black uppercase tracking-widest transition-all ${
            withdrawType === 'INR' ? 'bg-white text-black shadow-lg' : 'text-white/40 hover:text-white/60'
          }`}
        >
          INR
        </button>
      </div>

      {/* Main Content */}
      <div className="bg-[#121212] rounded-[2rem] border border-white/5 shadow-2xl overflow-hidden relative">
        <div className="absolute top-0 right-0 w-48 h-48 bg-rose-500/5 blur-[80px] rounded-full -translate-y-1/2 translate-x-1/2"></div>
        
        <div className="p-6 space-y-6 relative z-10">
          {/* Asset Selector */}
          <div className="space-y-1.5">
            <label className="text-[8px] font-bold text-white/30 uppercase tracking-widest ml-1">Select Asset</label>
            <button 
              onClick={() => setIsAssetSelectorOpen(true)}
              className="w-full flex items-center justify-between p-3.5 bg-white/5 border border-white/5 rounded-2xl hover:bg-white/10 transition-all group"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-rose-500/20 flex items-center justify-center text-rose-500 font-black text-[10px]">
                  {asset.charAt(0)}
                </div>
                <div className="text-left">
                  <p className="text-[13px] font-bold text-white">{asset}</p>
                  <p className="text-[8px] text-white/40 font-bold uppercase tracking-widest">Available: {availableBalance.toLocaleString()} {asset}</p>
                </div>
              </div>
              <ChevronRight className="text-white/20 group-hover:text-white/60 transition-colors" size={16} />
            </button>
          </div>

          {withdrawType === 'CRYPTO' && (
            <div className="space-y-1.5">
              <label className="text-[8px] font-bold text-white/30 uppercase tracking-widest ml-1">Withdrawal Address</label>
              <div className="relative group">
                <input
                  type="text"
                  placeholder={`Enter ${asset} address`}
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="w-full px-4 py-4 bg-white/5 border border-white/5 rounded-2xl focus:outline-none focus:border-rose-500/50 font-bold text-[10px] transition-all placeholder:text-white/10"
                />
                <div className="absolute right-4 top-1/2 -translate-y-1/2">
                  <Wallet className="text-white/20" size={16} />
                </div>
              </div>
            </div>
          )}

          {/* Amount Input */}
          <div className="space-y-1.5">
            <div className="flex justify-between px-1">
              <label className="text-[8px] font-bold text-white/30 uppercase tracking-widest">Amount</label>
              <button 
                onClick={() => setAmount(availableBalance.toString())}
                className="text-[8px] font-bold text-rose-500 hover:underline uppercase tracking-widest"
              >
                Max
              </button>
            </div>
            <div className="relative group">
              <input
                type="number"
                placeholder="0.00"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="w-full px-4 py-4 bg-white/5 border border-white/5 rounded-2xl focus:outline-none focus:border-rose-500/50 font-black text-lg transition-all placeholder:text-white/10"
              />
              <div className="absolute right-4 top-1/2 -translate-y-1/2">
                <span className="font-black text-white/20 text-xs">{asset}</span>
              </div>
            </div>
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
                  <CheckCircle2 size={14}/> Withdrawal request submitted!
                </motion.div>
              )}
            </AnimatePresence>

            <button 
              onClick={handleWithdraw}
              disabled={!amount || parseFloat(amount) <= 0}
              className="w-full py-4 bg-rose-500 text-white font-black rounded-2xl hover:bg-rose-400 transition-all shadow-2xl shadow-rose-500/20 active:scale-[0.98] disabled:opacity-50 disabled:grayscale disabled:scale-100 text-[13px] uppercase tracking-widest"
            >
              Confirm Withdrawal
            </button>
          </div>
        </div>

        {/* Info Box */}
        <div className="bg-white/[0.02] p-4 border-t border-white/5">
          <div className="flex gap-2.5">
            <Info className="text-rose-500 shrink-0" size={14} />
            <p className="text-[9px] text-white/40 leading-relaxed">
              Withdrawals are processed within <span className="text-white/60 font-bold">10-30m</span>. Ensure the destination address is correct. Once submitted, withdrawals cannot be canceled.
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
              onClick={() => setIsAssetSelectorOpen(false)}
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
                  <button onClick={() => setIsAssetSelectorOpen(false)} className="p-1.5 hover:bg-white/5 rounded-lg text-white/40">
                    <Minus className="rotate-45" size={18} />
                  </button>
                </div>
                <div className="relative group">
                  <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/20 group-focus-within:text-rose-500 transition-colors" size={14} />
                  <input 
                    type="text" 
                    placeholder="Search coin name or symbol..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-10 pr-3 py-3 bg-white/5 border border-white/5 rounded-xl focus:outline-none focus:border-rose-500/50 font-bold text-[11px] transition-all"
                  />
                </div>
              </div>
              <div className="flex-1 overflow-y-auto p-1.5">
                {filteredAssets.map((a) => (
                  <button
                    key={a.id}
                    onClick={() => {
                      setAsset(a.symbol);
                      setIsAssetSelectorOpen(false);
                    }}
                    className={`w-full flex items-center justify-between p-3 rounded-xl transition-all hover:bg-white/5 ${asset === a.symbol ? 'bg-rose-500/10 border border-rose-500/20' : 'border border-transparent'}`}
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
                    <div className="text-right">
                      <p className="text-[11px] font-bold text-white">{(spotBalances[a.symbol] || 0).toLocaleString()}</p>
                      <p className="text-[8px] text-white/30 font-bold uppercase tracking-widest">Available</p>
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

export default Withdraw;
