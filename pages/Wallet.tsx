
import React, { useState, useMemo } from 'react';
import { useUser } from '../context/UserContext.tsx';
import { useMarket } from '../context/MarketContext.tsx';
import { useAuth } from '../context/AuthContext.tsx';
import { 
  Wallet as WalletIcon, 
  ArrowUpCircle, 
  ArrowDownCircle, 
  History, 
  AlertCircle, 
  Eye, 
  EyeOff, 
  ArrowRightLeft, 
  Plus, 
  Minus,
  Search,
  Filter,
  Download,
  ExternalLink,
  X,
  CheckCircle2
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { AccountType, CurrencyCode } from '../types.ts';
import { useNavigate } from 'react-router-dom';

const Wallet: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { balances, spotBalances, fundingBalances, depositINR, withdrawINR, transactions, transferBetweenAccounts } = useUser();
  const { marketData } = useMarket();
  const [inrAmount, setInrAmount] = useState<string>('');
  const [error, setError] = useState<string | null>(null);
  const [showBalance, setShowBalance] = useState(true);
  const [activeTab, setActiveTab] = useState<'OVERVIEW' | 'SPOT' | 'FUNDING'>('OVERVIEW');
  const [historyTab, setHistoryTab] = useState<'ALL' | 'DEPOSIT' | 'WITHDRAW' | 'TRADE' | 'TRANSFER'>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  
  // Transfer State
  const [isTransferOpen, setIsTransferOpen] = useState(false);
  const [transferAsset, setTransferAsset] = useState<CurrencyCode>('USDT');
  const [transferAmount, setTransferAmount] = useState('');
  const [transferFrom, setTransferFrom] = useState<AccountType>('SPOT');
  const [transferTo, setTransferTo] = useState<AccountType>('FUNDING');
  const [transferSuccess, setTransferSuccess] = useState(false);

  const handleDeposit = () => {
    const amt = parseFloat(inrAmount);
    if (!amt || amt <= 0) {
      setError('Please enter a valid amount');
      return;
    }
    depositINR(amt);
    setInrAmount('');
    setError(null);
  };

  const handleWithdraw = () => {
    const amt = parseFloat(inrAmount);
    if (!amt || amt <= 0) {
      setError('Please enter a valid amount');
      return;
    }
    const success = withdrawINR(amt);
    if (!success) {
      setError('Insufficient INR balance in Spot Wallet');
      return;
    }
    setInrAmount('');
    setError(null);
  };

  const handleTransfer = () => {
    const amt = parseFloat(transferAmount);
    if (!amt || amt <= 0) {
      setError('Please enter a valid amount');
      return;
    }
    const success = transferBetweenAccounts(transferAsset, amt, transferFrom, transferTo);
    if (success) {
      setTransferSuccess(true);
      setTimeout(() => {
        setTransferSuccess(false);
        setIsTransferOpen(false);
        setTransferAmount('');
      }, 2000);
    } else {
      setError(`Insufficient ${transferAsset} in ${transferFrom} account`);
    }
  };

  const marketPrices = useMemo(() => 
    marketData.reduce<Record<string, number>>((acc, curr) => ({ ...acc, [curr.symbol]: curr.price }), {}),
  [marketData]);

  const calculateTotalUSD = (walletBalances: typeof balances) => {
    return Object.entries(walletBalances).reduce((acc, [symbol, amount]) => {
      if (symbol === 'INR') return acc + (amount / 83);
      const price = marketPrices[symbol] || 0;
      return acc + (amount * price);
    }, 0);
  };

  const totalBalanceUSD = calculateTotalUSD(balances);
  const spotBalanceUSD = calculateTotalUSD(spotBalances);
  const fundingBalanceUSD = calculateTotalUSD(fundingBalances);

  const currentBalances = activeTab === 'OVERVIEW' ? balances : activeTab === 'SPOT' ? spotBalances : fundingBalances;
  const currentTotalUSD = activeTab === 'OVERVIEW' ? totalBalanceUSD : activeTab === 'SPOT' ? spotBalanceUSD : fundingBalanceUSD;

  const filteredTransactions = transactions.filter(tx => {
    const matchesTab = historyTab === 'ALL' || tx.type === historyTab;
    const matchesSearch = tx.asset.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         tx.type.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesTab && matchesSearch;
  });

  return (
    <div className="space-y-3 pb-8 text-white">
      {/* Wallet Header */}
      <div className="bg-[#121212] rounded-2xl md:rounded-3xl p-4 md:p-6 text-white relative overflow-hidden shadow-2xl border border-white/5">
        <div className="absolute top-0 right-0 w-64 md:w-96 h-64 md:h-96 bg-brand/5 blur-[80px] md:blur-[120px] rounded-full -translate-y-1/2 translate-x-1/2"></div>
        <div className="absolute bottom-0 left-0 w-48 md:w-64 h-48 md:h-64 bg-brand/5 blur-[70px] md:blur-[100px] rounded-full translate-y-1/2 -translate-x-1/2"></div>
        
        <div className="relative z-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-white/40">
              <WalletIcon size={12} className="md:w-3.5 md:h-3.5" />
              <span className="text-[8px] md:text-[9px] font-bold uppercase tracking-widest">Total Estimated Balance</span>
              <button onClick={() => setShowBalance(!showBalance)} className="hover:text-white transition-colors">
                {showBalance ? <Eye size={12} className="md:w-3.5 md:h-3.5" /> : <EyeOff size={12} className="md:w-3.5 md:h-3.5" />}
              </button>
            </div>
            <div className="flex items-baseline gap-1.5">
              <h2 className="text-2xl md:text-4xl font-black tracking-tight">
                {showBalance ? `${totalBalanceUSD.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}` : '••••••••'}
              </h2>
              <span className="text-sm md:text-base text-white/30 font-bold">USD</span>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <p className="text-brand-light font-bold text-[9px] md:text-[10px] flex items-center gap-1">
                <ArrowUpCircle size={10} className="md:w-3 md:h-3" />
                +$1,240.50 (5.2%) <span className="text-white/20 text-[8px] md:text-[9px] font-medium">Today</span>
              </p>
              {user?.walletAddress && (
                <div className="px-2 py-0.5 bg-white/5 rounded-full border border-white/5 flex items-center gap-1">
                  <div className="w-1 h-1 bg-brand rounded-full"></div>
                  <span className="text-[7px] md:text-[8px] font-bold text-white/40">DApp: {user.walletAddress.substring(0, 6)}...{user.walletAddress.substring(user.walletAddress.length - 4)}</span>
                </div>
              )}
            </div>
          </div>

          <div className="grid grid-cols-3 md:flex md:flex-wrap gap-2">
            <button 
              onClick={() => navigate('/Deposit')}
              className="flex flex-col md:flex-row items-center justify-center gap-1 md:gap-1.5 px-3 md:px-4 py-2.5 md:py-2 bg-brand hover:bg-brand-light text-black font-bold rounded-xl md:rounded-lg transition-all shadow-lg shadow-brand/20 active:scale-95 text-[9px] md:text-[10px]"
            >
              <Plus size={14} className="md:w-4 md:h-4" /> Deposit
            </button>
            <button 
              onClick={() => navigate('/Withdraw')}
              className="flex flex-col md:flex-row items-center justify-center gap-1 md:gap-1.5 px-3 md:px-4 py-2.5 md:py-2 bg-white/5 hover:bg-white/10 text-white font-bold rounded-xl md:rounded-lg transition-all active:scale-95 text-[9px] md:text-[10px] border border-white/5"
            >
              <Minus size={14} className="md:w-4 md:h-4" /> Withdraw
            </button>
            <button 
              onClick={() => navigate('/Transfer')}
              className="flex flex-col md:flex-row items-center justify-center gap-1 md:gap-1.5 px-3 md:px-4 py-2.5 md:py-2 bg-white/5 hover:bg-white/10 text-white font-bold rounded-xl md:rounded-lg transition-all active:scale-95 text-[9px] md:text-[10px] border border-white/5"
            >
              <ArrowRightLeft size={14} className="md:w-4 md:h-4" /> Transfer
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-3">
        {/* Left Column: Assets */}
        <div className="xl:col-span-8 space-y-3">
          <div className="bg-[#121212] rounded-2xl border border-white/5 shadow-sm overflow-hidden">
            <div className="p-4 border-b border-white/5 flex flex-col md:flex-row md:items-center justify-between gap-3">
              <div className="flex items-center gap-1.5 p-0.5 bg-white/5 rounded-lg w-fit">
                {(['OVERVIEW', 'SPOT', 'FUNDING'] as const).map(tab => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`px-3 py-1.5 rounded-md text-[9px] font-bold transition-all ${
                      activeTab === tab ? 'bg-white text-black shadow-sm' : 'text-white/40 hover:text-white/60'
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>
              <div className="flex items-center gap-3">
                <div className="text-right hidden md:block">
                  <p className="text-[8px] font-bold text-white/30 uppercase tracking-widest">{activeTab} Balance</p>
                  <p className="text-[11px] font-bold text-white">${currentTotalUSD.toLocaleString('en-US', { minimumFractionDigits: 2 })}</p>
                </div>
                <div className="relative group">
                  <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 text-white/30 group-focus-within:text-brand transition-colors" size={12} />
                  <input 
                    type="text" 
                    placeholder="Search assets..." 
                    className="pl-8 pr-3 py-1.5 bg-white/5 border border-white/5 rounded-md text-[9px] focus:outline-none focus:border-brand/50 transition-all w-full md:w-36"
                  />
                </div>
              </div>
            </div>

            {/* Desktop Table View */}
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="text-[8px] font-bold text-white/30 uppercase tracking-widest border-b border-white/5">
                    <th className="px-4 py-3">Asset</th>
                    <th className="px-4 py-3">Balance</th>
                    <th className="px-4 py-3">Value (USD)</th>
                    <th className="px-4 py-3 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {Object.entries(currentBalances).map(([symbol, amount], i) => {
                    const asset = marketData.find(a => a.symbol === symbol);
                    const valueUSD = symbol === 'INR' ? amount / 83 : amount * (asset?.price || 0);
                    
                    return (
                      <motion.tr 
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.05 }}
                        key={symbol} 
                        className="hover:bg-white/[0.02] transition-colors group"
                      >
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-2">
                            <div className="w-7 h-7 rounded-md flex items-center justify-center text-white font-bold text-[10px] shadow-lg" style={{ backgroundColor: asset?.color || '#6366f1' }}>
                              {symbol.charAt(0)}
                            </div>
                            <div>
                              <p className="text-[11px] font-bold text-white">{symbol === 'INR' ? 'Indian Rupee' : asset?.name || symbol}</p>
                              <p className="text-[8px] text-white/40 font-bold uppercase tracking-wider">{symbol}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-4 py-3">
                          <p className="text-[11px] font-bold text-white">{amount.toLocaleString()} {symbol}</p>
                          <p className="text-[8px] text-white/30 font-medium">Available</p>
                        </td>
                        <td className="px-4 py-3">
                          <p className="text-[11px] font-bold text-white">${valueUSD.toLocaleString('en-US', { minimumFractionDigits: 2 })}</p>
                          <p className="text-[8px] text-brand font-bold">+2.4%</p>
                        </td>
                        <td className="px-4 py-3 text-right">
                          <div className="flex items-center justify-end gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
                            <button 
                              onClick={() => navigate(`/Deposit?asset=${symbol}`)}
                              className="p-1 text-white/40 hover:text-brand hover:bg-brand/10 rounded-md transition-all" 
                              title="Deposit"
                            >
                              <ArrowUpCircle size={14} />
                            </button>
                            <button 
                              onClick={() => navigate(`/Withdraw?asset=${symbol}`)}
                              className="p-1 text-white/40 hover:text-brand hover:bg-brand/10 rounded-md transition-all" 
                              title="Withdraw"
                            >
                              <ArrowDownCircle size={14} />
                            </button>
                            <button 
                              onClick={() => {
                                navigate(`/Transfer?asset=${symbol}`);
                              }}
                              className="p-1 text-white/40 hover:text-brand hover:bg-brand/10 rounded-md transition-all" 
                              title="Transfer"
                            >
                              <ArrowRightLeft size={14} />
                            </button>
                          </div>
                        </td>
                      </motion.tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Mobile List View */}
            <div className="md:hidden divide-y divide-white/5">
              {Object.entries(currentBalances).map(([symbol, amount], i) => {
                const asset = marketData.find(a => a.symbol === symbol);
                const valueUSD = symbol === 'INR' ? amount / 83 : amount * (asset?.price || 0);
                
                return (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                    key={symbol}
                    className="p-4 flex items-center justify-between active:bg-white/5 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl flex items-center justify-center text-white font-bold text-xs shadow-lg" style={{ backgroundColor: asset?.color || '#6366f1' }}>
                        {symbol.charAt(0)}
                      </div>
                      <div>
                        <div className="flex items-center gap-1.5">
                          <p className="text-xs font-bold text-white">{symbol}</p>
                          <span className="text-[8px] px-1.5 py-0.5 bg-white/5 rounded-md text-white/40 font-bold uppercase tracking-wider">
                            {symbol === 'INR' ? 'FIAT' : 'CRYPTO'}
                          </span>
                        </div>
                        <p className="text-[10px] font-bold text-white/40">{symbol === 'INR' ? 'Indian Rupee' : asset?.name || symbol}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-xs font-black text-white">{amount.toLocaleString()} {symbol}</p>
                      <p className="text-[10px] font-bold text-white/30">${valueUSD.toLocaleString('en-US', { minimumFractionDigits: 2 })}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Column: Quick Deposit & History */}
        <div className="xl:col-span-4 space-y-3">
          <div className="bg-[#121212] rounded-2xl border border-white/5 shadow-sm p-4">
            <h3 className="font-bold text-white text-[13px] mb-3 flex items-center gap-1.5">
              <Plus className="text-brand" size={16} />
              Quick Deposit
            </h3>
            <div className="space-y-2.5">
              <div className="space-y-1">
                <label className="text-[8px] font-bold text-white/30 uppercase tracking-widest ml-1">Amount (INR)</label>
                <div className="relative group">
                  <input
                    type="number"
                    placeholder="Enter Amount"
                    value={inrAmount}
                    onChange={(e) => setInrAmount(e.target.value)}
                    className="w-full px-3 py-2 bg-white/5 border border-white/5 rounded-lg focus:outline-none focus:border-brand/50 font-bold text-[11px] transition-all"
                  />
                  <span className="absolute right-3 top-1/2 -translate-y-1/2 font-bold text-white/30 text-[9px]">INR</span>
                </div>
              </div>
              {error && !isTransferOpen && (
                <div className="p-2 bg-rose-500/10 text-rose-500 rounded-md text-[8px] font-bold flex items-center gap-1.5 border border-rose-500/20">
                  <AlertCircle size={10}/> {error}
                </div>
              )}
              <div className="grid grid-cols-2 gap-2">
                <button 
                  onClick={handleDeposit}
                  className="py-2 bg-brand text-black font-bold rounded-lg hover:bg-brand-light transition-all shadow-lg shadow-brand/20 active:scale-95 text-[9px] uppercase tracking-widest"
                >
                  Deposit
                </button>
                <button 
                  onClick={handleWithdraw}
                  className="py-2 bg-white/5 text-white border border-white/10 font-bold rounded-lg hover:bg-white/10 transition-all active:scale-95 text-[9px] uppercase tracking-widest"
                >
                  Withdraw
                </button>
              </div>
            </div>
          </div>

          <div className="bg-[#121212] rounded-2xl border border-white/5 shadow-sm overflow-hidden flex flex-col h-[400px]">
            <div className="p-4 border-b border-white/5 flex items-center justify-between">
              <h3 className="font-bold text-white text-[13px] flex items-center gap-1.5">
                <History size={16} className="text-brand" />
                Recent History
              </h3>
              <div className="flex items-center gap-1">
                <button className="p-1 text-white/30 hover:text-brand transition-colors">
                  <Filter size={14} />
                </button>
                <button className="p-1 text-white/30 hover:text-brand transition-colors">
                  <Download size={14} />
                </button>
              </div>
            </div>
            
            <div className="px-4 py-2">
              <div className="relative">
                <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 text-white/30" size={10} />
                <input 
                  type="text" 
                  placeholder="Search history..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-7 pr-3 py-1.5 bg-white/5 border border-white/5 rounded-md text-[8px] outline-none focus:border-brand/50 transition-all"
                />
              </div>
            </div>

            <div className="flex p-0.5 bg-white/5 mx-4 rounded-md">
              {(['ALL', 'DEPOSIT', 'WITHDRAW', 'TRADE', 'TRANSFER'] as const).map(tab => (
                <button
                  key={tab}
                  onClick={() => setHistoryTab(tab)}
                  className={`flex-1 py-1 rounded-md text-[6px] font-bold transition-all ${
                    historyTab === tab ? 'bg-white text-black shadow-sm' : 'text-white/30'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            <div className="flex-1 overflow-y-auto p-3 space-y-1">
              {filteredTransactions.length > 0 ? (
                filteredTransactions.map((tx, i) => (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                    key={tx.id} 
                    className="p-2 rounded-lg hover:bg-white/[0.02] transition-all group flex items-center justify-between border border-transparent hover:border-white/5"
                  >
                    <div className="flex items-center gap-2">
                      <div className={`p-1.5 rounded-md ${
                        tx.type === 'DEPOSIT' || tx.type === 'BUY' ? 'bg-brand/10 text-brand' : 
                        tx.type === 'TRANSFER' ? 'bg-indigo-500/10 text-indigo-500' : 'bg-rose-500/10 text-rose-500'
                      }`}>
                        {tx.type === 'DEPOSIT' || tx.type === 'BUY' ? <ArrowUpCircle size={14} /> : 
                         tx.type === 'TRANSFER' ? <ArrowRightLeft size={14} /> : <ArrowDownCircle size={14} />}
                      </div>
                      <div>
                        <p className="text-[9px] font-bold text-white capitalize">
                          {tx.type === 'TRANSFER' ? `Transfer ${tx.fromAccount} → ${tx.toAccount}` : `${tx.type} ${tx.asset}`}
                        </p>
                        <p className="text-[7px] text-white/30 font-medium">{new Date(tx.timestamp).toLocaleDateString()}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className={`text-[9px] font-bold ${
                        tx.type === 'DEPOSIT' || tx.type === 'BUY' ? 'text-brand' : 
                        tx.type === 'TRANSFER' ? 'text-indigo-500' : 'text-rose-500'
                      }`}>
                        {tx.type === 'DEPOSIT' || tx.type === 'BUY' ? '+' : 
                         tx.type === 'TRANSFER' ? '' : '-'}{tx.amount.toLocaleString()} {tx.asset}
                      </p>
                      <button className="text-[7px] text-brand font-bold flex items-center gap-0.5 ml-auto mt-0.5 opacity-0 group-hover:opacity-100 transition-opacity">
                        Details <ExternalLink size={7} />
                      </button>
                    </div>
                  </motion.div>
                ))
              ) : (
                <div className="h-full flex flex-col items-center justify-center text-center p-4">
                  <div className="w-8 h-8 bg-white/5 rounded-full flex items-center justify-center mb-2">
                    <History className="text-white/20" size={16} />
                  </div>
                  <p className="text-white/30 text-[9px] font-bold">No transactions found</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Transfer Modal */}
      <AnimatePresence>
        {isTransferOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-3">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsTransferOpen(false)}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-sm bg-[#121212] rounded-3xl shadow-2xl overflow-hidden border border-white/10"
            >
              <div className="p-4 border-b border-white/5 flex items-center justify-between">
                <h3 className="text-base font-bold text-white">Transfer Assets</h3>
                <button onClick={() => setIsTransferOpen(false)} className="p-1.5 hover:bg-white/5 rounded-lg transition-colors">
                  <X size={16} className="text-white/40" />
                </button>
              </div>

              <div className="p-4 space-y-4">
                {transferSuccess ? (
                  <div className="py-6 text-center space-y-2">
                    <div className="w-12 h-12 bg-brand/10 text-brand rounded-full flex items-center justify-center mx-auto">
                      <CheckCircle2 size={32} />
                    </div>
                    <h4 className="text-base font-bold text-white">Transfer Successful</h4>
                    <p className="text-white/40 text-[10px]">Your assets have been moved successfully.</p>
                  </div>
                ) : (
                  <>
                    <div className="flex items-center gap-3 p-3 bg-white/5 rounded-xl relative border border-white/5">
                      <div className="flex-1 space-y-0.5">
                        <p className="text-[8px] font-bold text-white/30 uppercase tracking-widest">From</p>
                        <select 
                          value={transferFrom}
                          onChange={(e) => {
                            const val = e.target.value as AccountType;
                            setTransferFrom(val);
                            setTransferTo(val === 'SPOT' ? 'FUNDING' : 'SPOT');
                          }}
                          className="w-full bg-transparent font-bold text-white outline-none cursor-pointer text-[11px]"
                        >
                          <option value="SPOT" className="bg-[#121212]">Spot Wallet</option>
                          <option value="FUNDING" className="bg-[#121212]">Funding Account</option>
                        </select>
                      </div>
                      <div className="absolute left-1/2 -translate-x-1/2 z-10">
                        <button 
                          onClick={() => {
                            setTransferFrom(transferTo);
                            setTransferTo(transferFrom);
                          }}
                          className="p-1 bg-white text-black rounded-full shadow-sm hover:scale-110 transition-all"
                        >
                          <ArrowRightLeft size={12} className="rotate-90" />
                        </button>
                      </div>
                      <div className="flex-1 space-y-0.5 text-right">
                        <p className="text-[8px] font-bold text-white/30 uppercase tracking-widest">To</p>
                        <select 
                          value={transferTo}
                          onChange={(e) => {
                            const val = e.target.value as AccountType;
                            setTransferTo(val);
                            setTransferFrom(val === 'SPOT' ? 'FUNDING' : 'SPOT');
                          }}
                          className="w-full bg-transparent font-bold text-white outline-none cursor-pointer text-right text-[11px]"
                        >
                          <option value="FUNDING" className="bg-[#121212]">Funding Account</option>
                          <option value="SPOT" className="bg-[#121212]">Spot Wallet</option>
                        </select>
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label className="text-[8px] font-bold text-white/30 uppercase tracking-widest ml-1">Asset</label>
                      <select 
                        value={transferAsset}
                        onChange={(e) => setTransferAsset(e.target.value as CurrencyCode)}
                        className="w-full px-3 py-2 bg-white/5 border border-white/5 rounded-lg focus:border-brand/50 outline-none font-bold text-[11px] transition-all appearance-none"
                      >
                        {Object.keys(balances).map(symbol => (
                          <option key={symbol} value={symbol} className="bg-[#121212]">{symbol}</option>
                        ))}
                      </select>
                    </div>

                    <div className="space-y-1">
                      <div className="flex justify-between px-1">
                        <label className="text-[8px] font-bold text-white/30 uppercase tracking-widest">Amount</label>
                        <span className="text-[8px] font-bold text-brand">
                          Available: {(transferFrom === 'SPOT' ? spotBalances[transferAsset] : fundingBalances[transferAsset]).toLocaleString()} {transferAsset}
                        </span>
                      </div>
                      <div className="relative group">
                        <input
                          type="number"
                          placeholder="0.00"
                          value={transferAmount}
                          onChange={(e) => setTransferAmount(e.target.value)}
                          className="w-full px-3 py-2 bg-white/5 border border-white/5 rounded-lg focus:border-brand/50 outline-none font-bold text-[11px] transition-all"
                        />
                        <button 
                          onClick={() => setTransferAmount((transferFrom === 'SPOT' ? spotBalances[transferAsset] : fundingBalances[transferAsset]).toString())}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-brand font-bold text-[9px] hover:underline uppercase tracking-widest"
                        >
                          MAX
                        </button>
                      </div>
                    </div>

                    {error && isTransferOpen && (
                      <div className="p-2 bg-rose-500/10 text-rose-500 rounded-md text-[8px] font-bold flex items-center gap-1.5 border border-rose-500/20">
                        <AlertCircle size={10}/> {error}
                      </div>
                    )}

                    <button 
                      onClick={handleTransfer}
                      className="w-full py-3 bg-brand text-black font-bold rounded-lg hover:bg-brand-light transition-all shadow-xl shadow-brand/20 active:scale-95 text-[11px] uppercase tracking-widest"
                    >
                      Confirm Transfer
                    </button>
                  </>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Wallet;
