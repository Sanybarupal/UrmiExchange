
import React, { useState, useMemo } from 'react';
import { useUser } from '../context/UserContext.tsx';
import { useMarket } from '../context/MarketContext.tsx';
import { 
  Plus, 
  ArrowUpCircle, 
  ChevronRight, 
  Copy, 
  QrCode, 
  Info, 
  CheckCircle2, 
  AlertCircle,
  Search,
  ArrowLeft
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { CurrencyCode } from '../types.ts';
import { useNavigate } from 'react-router-dom';

const Deposit: React.FC = () => {
  const navigate = useNavigate();
  const { depositINR } = useUser();
  const { marketData } = useMarket();

  const [depositType, setDepositType] = useState<'CRYPTO' | 'INR'>('CRYPTO');
  const [asset, setAsset] = useState<CurrencyCode>('USDT');
  const [inrAmount, setInrAmount] = useState('');
  const [isAssetSelectorOpen, setIsAssetSelectorOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isCopied, setIsCopied] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const filteredAssets = useMemo(() => {
    return marketData.filter(a => 
      a.symbol.toLowerCase().includes(searchQuery.toLowerCase()) || 
      a.name.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [marketData, searchQuery]);

  const depositAddress = useMemo(() => {
    // Mock address generation based on asset
    const prefixes: Record<string, string> = {
      'BTC': 'bc1q',
      'ETH': '0x',
      'USDT': '0x',
      'SOL': 'sol',
      'BNB': '0x'
    };
    const prefix = prefixes[asset] || '0x';
    const randomHex = Array.from({ length: 32 }, () => Math.floor(Math.random() * 16).toString(16)).join('');
    return `${prefix}${randomHex}`;
  }, [asset]);

  const handleCopy = () => {
    navigator.clipboard.writeText(depositAddress);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  const handleINRDeposit = () => {
    const amt = parseFloat(inrAmount);
    if (!amt || amt <= 0) {
      setError('Please enter a valid amount');
      return;
    }
    depositINR(amt);
    setIsSuccess(true);
    setInrAmount('');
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
                <Plus className="text-brand" size={20} />
              </div>
              Deposit
            </h1>
            <p className="text-white/40 text-[9px] font-bold uppercase tracking-widest mt-0.5">Add funds to your account</p>
          </div>
        </div>
      </div>

      {/* Deposit Type Selector */}
      <div className="flex p-1 bg-[#121212] rounded-xl border border-white/5">
        <button
          onClick={() => setDepositType('CRYPTO')}
          className={`flex-1 py-2 rounded-lg text-[9px] font-black uppercase tracking-widest transition-all ${
            depositType === 'CRYPTO' ? 'bg-white text-black shadow-lg' : 'text-white/40 hover:text-white/60'
          }`}
        >
          Crypto
        </button>
        <button
          onClick={() => setDepositType('INR')}
          className={`flex-1 py-2 rounded-lg text-[9px] font-black uppercase tracking-widest transition-all ${
            depositType === 'INR' ? 'bg-white text-black shadow-lg' : 'text-white/40 hover:text-white/60'
          }`}
        >
          INR
        </button>
      </div>

      {/* Main Content */}
      <div className="bg-[#121212] rounded-[2rem] border border-white/5 shadow-2xl overflow-hidden relative">
        <div className="absolute top-0 right-0 w-48 h-48 bg-brand/5 blur-[80px] rounded-full -translate-y-1/2 translate-x-1/2"></div>
        
        <div className="p-6 space-y-6 relative z-10">
          {depositType === 'CRYPTO' ? (
            <>
              {/* Asset Selector */}
              <div className="space-y-1.5">
                <label className="text-[8px] font-bold text-white/30 uppercase tracking-widest ml-1">Select Asset</label>
                <button 
                  onClick={() => setIsAssetSelectorOpen(true)}
                  className="w-full flex items-center justify-between p-3.5 bg-white/5 border border-white/5 rounded-2xl hover:bg-white/10 transition-all group"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-brand/20 flex items-center justify-center text-brand font-black text-[10px]">
                      {asset.charAt(0)}
                    </div>
                    <div className="text-left">
                      <p className="text-[13px] font-bold text-white">{asset}</p>
                      <p className="text-[8px] text-white/40 font-bold uppercase tracking-widest">Network: {asset === 'BTC' ? 'Bitcoin' : 'ERC20'}</p>
                    </div>
                  </div>
                  <ChevronRight className="text-white/20 group-hover:text-white/60 transition-colors" size={16} />
                </button>
              </div>

              {/* Address Display */}
              <div className="space-y-3">
                <div className="flex flex-col items-center justify-center p-4 bg-white/5 rounded-2xl border border-white/5 space-y-3">
                  <div className="p-3 bg-white rounded-xl">
                    <QrCode size={100} className="text-black" />
                  </div>
                  <div className="w-full space-y-1.5">
                    <p className="text-[8px] font-bold text-white/30 uppercase tracking-widest text-center">{asset} Address</p>
                    <div className="flex items-center gap-2 p-3 bg-black/40 rounded-xl border border-white/5">
                      <p className="flex-1 text-[9px] font-mono text-white/80 break-all leading-relaxed">
                        {depositAddress}
                      </p>
                      <button 
                        onClick={handleCopy}
                        className="p-1.5 bg-white/5 hover:bg-white/10 rounded-lg transition-all text-brand"
                      >
                        {isCopied ? <CheckCircle2 size={14} /> : <Copy size={14} />}
                      </button>
                    </div>
                  </div>
                </div>

                <div className="p-3 bg-brand/5 rounded-xl border border-brand/10 flex gap-2.5">
                  <Info className="text-brand shrink-0" size={14} />
                  <p className="text-[9px] text-white/40 leading-relaxed">
                    Send only <span className="text-white/60 font-bold">{asset}</span> to this address. Sending any other asset may result in loss.
                  </p>
                </div>
              </div>
            </>
          ) : (
            <>
              {/* INR Deposit Form */}
              <div className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-[8px] font-bold text-white/30 uppercase tracking-widest ml-1">Amount (INR)</label>
                  <div className="relative group">
                    <input
                      type="number"
                      placeholder="Enter Amount"
                      value={inrAmount}
                      onChange={(e) => setInrAmount(e.target.value)}
                      className="w-full px-4 py-4 bg-white/5 border border-white/5 rounded-2xl focus:outline-none focus:border-brand/50 font-black text-lg transition-all placeholder:text-white/10"
                    />
                    <div className="absolute right-4 top-1/2 -translate-y-1/2">
                      <span className="font-black text-white/20 text-xs">INR</span>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2">
                  {['1000', '5000', '10000'].map(val => (
                    <button 
                      key={val}
                      onClick={() => setInrAmount(val)}
                      className="py-2.5 bg-white/5 border border-white/5 rounded-xl text-[9px] font-bold hover:bg-white/10 transition-all"
                    >
                      ₹{parseInt(val).toLocaleString()}
                    </button>
                  ))}
                </div>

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
                        <CheckCircle2 size={14}/> Deposit of ₹{parseFloat(inrAmount).toLocaleString()} successful!
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <button 
                    onClick={handleINRDeposit}
                    disabled={!inrAmount || parseFloat(inrAmount) <= 0}
                    className="w-full py-4 bg-brand text-black font-black rounded-2xl hover:bg-brand-light transition-all shadow-2xl shadow-brand/20 active:scale-[0.98] disabled:opacity-50 disabled:grayscale disabled:scale-100 text-[13px] uppercase tracking-widest"
                  >
                    Confirm Deposit
                  </button>
                </div>
              </div>

              <div className="bg-white/[0.02] p-4 rounded-2xl border border-white/5 space-y-3">
                <h4 className="text-[9px] font-bold text-white uppercase tracking-widest">Payment Methods</h4>
                <div className="space-y-2">
                  {['UPI (Instant)', 'Bank Transfer', 'Card'].map(method => (
                    <div key={method} className="flex items-center justify-between p-2.5 bg-white/5 rounded-xl border border-white/5">
                      <span className="text-[9px] font-bold text-white/60">{method}</span>
                      <div className="w-3.5 h-3.5 rounded-full border-2 border-brand flex items-center justify-center">
                        <div className="w-1.5 h-1.5 rounded-full bg-brand"></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}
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
                    <Plus className="rotate-45" size={18} />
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
                      setAsset(a.symbol);
                      setIsAssetSelectorOpen(false);
                    }}
                    className={`w-full flex items-center justify-between p-3 rounded-xl transition-all hover:bg-white/5 ${asset === a.symbol ? 'bg-brand/10 border border-brand/20' : 'border border-transparent'}`}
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

export default Deposit;
