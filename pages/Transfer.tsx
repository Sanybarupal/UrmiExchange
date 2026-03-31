
import React, { useState, useMemo } from 'react';
import { useUser } from '../context/UserContext.tsx';
import { useMarket } from '../context/MarketContext.tsx';
import { 
  ArrowRightLeft, 
  ArrowUpCircle, 
  ArrowDownCircle, 
  CheckCircle2, 
  AlertCircle, 
  ChevronRight,
  Search,
  History,
  Info
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { AccountType, CurrencyCode } from '../types.ts';
import { useNavigate, useSearchParams } from 'react-router-dom';

const Transfer: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { spotBalances, fundingBalances, transferBetweenAccounts, transactions } = useUser();
  const { marketData } = useMarket();

  const initialAsset = (searchParams.get('asset') as CurrencyCode) || 'USDT';
  const [asset, setAsset] = useState<CurrencyCode>(initialAsset);

  React.useEffect(() => {
    const assetParam = searchParams.get('asset') as CurrencyCode;
    if (assetParam) {
      setAsset(assetParam);
    }
  }, [searchParams]);

  const [fromAccount, setFromAccount] = useState<AccountType>('SPOT');
  const [toAccount, setToAccount] = useState<AccountType>('FUNDING');
  const [amount, setAmount] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isAssetSelectorOpen, setIsAssetSelectorOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const availableBalance = useMemo(() => {
    return fromAccount === 'SPOT' ? spotBalances[asset] || 0 : fundingBalances[asset] || 0;
  }, [fromAccount, asset, spotBalances, fundingBalances]);

  const filteredAssets = useMemo(() => {
    return marketData.filter(a => 
      a.symbol.toLowerCase().includes(searchQuery.toLowerCase()) || 
      a.name.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [marketData, searchQuery]);

  const handleSwapAccounts = () => {
    setFromAccount(toAccount);
    setToAccount(fromAccount);
  };

  const handleTransfer = () => {
    const amt = parseFloat(amount);
    if (!amt || amt <= 0) {
      setError('Please enter a valid amount');
      return;
    }

    if (amt > availableBalance) {
      setError(`Insufficient ${asset} balance in ${fromAccount} account`);
      return;
    }

    const success = transferBetweenAccounts(asset, amt, fromAccount, toAccount);
    if (success) {
      setIsSuccess(true);
      setAmount('');
      setError(null);
      setTimeout(() => setIsSuccess(false), 3000);
    } else {
      setError('Transfer failed. Please try again.');
    }
  };

  const transferHistory = useMemo(() => {
    return transactions
      .filter(tx => tx.type === 'TRANSFER')
      .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
      .slice(0, 5);
  }, [transactions]);

  return (
    <div className="max-w-xl mx-auto py-4 px-4 space-y-4 text-white">
      {/* Header */}
      <div className="flex items-center justify-between mb-1">
        <div>
          <h1 className="text-xl font-black tracking-tight flex items-center gap-2.5">
            <div className="p-1.5 bg-brand/10 rounded-lg">
              <ArrowRightLeft className="text-brand" size={20} />
            </div>
            Transfer
          </h1>
          <p className="text-white/40 text-[9px] font-bold uppercase tracking-widest mt-0.5">Internal Asset Movement</p>
        </div>
        <button 
          onClick={() => navigate('/wallet')}
          className="text-[9px] font-bold text-brand hover:text-brand-light flex items-center gap-1 uppercase tracking-widest"
        >
          Wallet <ChevronRight size={12} />
        </button>
      </div>

      {/* Main Transfer Card */}
      <div className="bg-[#121212] rounded-[2rem] border border-white/5 shadow-2xl overflow-hidden relative">
        <div className="absolute top-0 right-0 w-48 h-48 bg-brand/5 blur-[80px] rounded-full -translate-y-1/2 translate-x-1/2"></div>
        
        <div className="p-6 space-y-6 relative z-10">
          {/* Account Selector */}
          <div className="relative flex flex-col gap-2">
            <div className="flex items-center gap-3 p-4 bg-white/5 rounded-2xl border border-white/5 relative">
              <div className="flex-1 space-y-1">
                <p className="text-[8px] font-bold text-white/30 uppercase tracking-widest ml-1">From</p>
                <div className="flex items-center gap-1.5">
                  <div className="w-1.5 h-1.5 rounded-full bg-brand"></div>
                  <select 
                    value={fromAccount}
                    onChange={(e) => {
                      const val = e.target.value as AccountType;
                      setFromAccount(val);
                      setToAccount(val === 'SPOT' ? 'FUNDING' : 'SPOT');
                    }}
                    className="bg-transparent font-bold text-white outline-none cursor-pointer text-[13px] w-full appearance-none"
                  >
                    <option value="SPOT" className="bg-[#121212]">Spot Wallet</option>
                    <option value="FUNDING" className="bg-[#121212]">Funding Account</option>
                  </select>
                </div>
              </div>

              <div className="absolute left-1/2 -translate-x-1/2 z-20">
                <button 
                  onClick={handleSwapAccounts}
                  className="p-2 bg-white text-black rounded-full shadow-xl hover:scale-110 active:scale-95 transition-all"
                >
                  <ArrowRightLeft size={14} className="rotate-90" />
                </button>
              </div>

              <div className="flex-1 space-y-1 text-right">
                <p className="text-[8px] font-bold text-white/30 uppercase tracking-widest mr-1">To</p>
                <div className="flex items-center justify-end gap-1.5">
                  <select 
                    value={toAccount}
                    onChange={(e) => {
                      const val = e.target.value as AccountType;
                      setToAccount(val);
                      setFromAccount(val === 'SPOT' ? 'FUNDING' : 'SPOT');
                    }}
                    className="bg-transparent font-bold text-white outline-none cursor-pointer text-[13px] text-right w-full appearance-none"
                  >
                    <option value="FUNDING" className="bg-[#121212]">Funding Account</option>
                    <option value="SPOT" className="bg-[#121212]">Spot Wallet</option>
                  </select>
                  <div className="w-1.5 h-1.5 rounded-full bg-indigo-500"></div>
                </div>
              </div>
            </div>
          </div>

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
                  <p className="text-[8px] text-white/40 font-bold uppercase tracking-widest">Available: {availableBalance.toLocaleString()} {asset}</p>
                </div>
              </div>
              <ChevronRight className="text-white/20 group-hover:text-white/60 transition-colors" size={16} />
            </button>
          </div>

          {/* Amount Input */}
          <div className="space-y-1.5">
            <div className="flex justify-between px-1">
              <label className="text-[8px] font-bold text-white/30 uppercase tracking-widest">Amount</label>
              <button 
                onClick={() => setAmount(availableBalance.toString())}
                className="text-[8px] font-bold text-brand hover:underline uppercase tracking-widest"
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
                className="w-full px-4 py-4 bg-white/5 border border-white/5 rounded-2xl focus:outline-none focus:border-brand/50 font-black text-lg transition-all placeholder:text-white/10"
              />
              <div className="absolute right-4 top-1/2 -translate-y-1/2 flex items-center gap-2">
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
                  <CheckCircle2 size={14}/> Transfer completed!
                </motion.div>
              )}
            </AnimatePresence>

            <button 
              onClick={handleTransfer}
              disabled={!amount || parseFloat(amount) <= 0}
              className="w-full py-4 bg-brand text-black font-black rounded-2xl hover:bg-brand-light transition-all shadow-2xl shadow-brand/20 active:scale-[0.98] disabled:opacity-50 disabled:grayscale disabled:scale-100 text-[13px] uppercase tracking-widest"
            >
              Confirm Transfer
            </button>
          </div>
        </div>

        {/* Info Box */}
        <div className="bg-white/[0.02] p-4 border-t border-white/5">
          <div className="flex gap-2.5">
            <Info className="text-brand shrink-0" size={14} />
            <p className="text-[9px] text-white/40 leading-relaxed">
              Internal transfers are <span className="text-white/60 font-bold">instant</span> and <span className="text-white/60 font-bold">free</span>. Ensure you have sufficient balance in the source account.
            </p>
          </div>
        </div>
      </div>

      {/* Recent Transfers */}
      <div className="space-y-3">
        <h3 className="text-[9px] font-bold text-white/30 uppercase tracking-widest ml-1 flex items-center gap-2">
          <History size={12} /> Recent Transfers
        </h3>
        <div className="space-y-1.5">
          {transferHistory.length > 0 ? (
            transferHistory.map((tx, i) => (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                key={tx.id}
                className="bg-[#121212] p-3 rounded-xl border border-white/5 flex items-center justify-between hover:bg-white/[0.02] transition-all"
              >
                <div className="flex items-center gap-2.5">
                  <div className="p-1.5 bg-indigo-500/10 text-indigo-500 rounded-lg">
                    <ArrowRightLeft size={14} />
                  </div>
                  <div>
                    <p className="text-[11px] font-bold text-white">
                      {tx.fromAccount} <ChevronRight size={8} className="inline mx-0.5 opacity-30" /> {tx.toAccount}
                    </p>
                    <p className="text-[8px] text-white/30 font-bold uppercase tracking-widest">{new Date(tx.timestamp).toLocaleString()}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-[11px] font-bold text-white">{tx.amount.toLocaleString()} {tx.asset}</p>
                  <p className="text-[8px] text-brand font-bold uppercase tracking-widest">Completed</p>
                </div>
              </motion.div>
            ))
          ) : (
            <div className="p-6 text-center bg-[#121212] rounded-2xl border border-white/5">
              <p className="text-white/20 text-[9px] font-bold uppercase tracking-widest">No recent transfers</p>
            </div>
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
                    <div className="text-right">
                      <p className="text-[11px] font-bold text-white">{(fromAccount === 'SPOT' ? spotBalances[a.symbol] || 0 : fundingBalances[a.symbol] || 0).toLocaleString()}</p>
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

export default Transfer;
