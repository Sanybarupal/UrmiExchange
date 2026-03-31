
import React, { useState } from 'react';
import { useMarket } from '../context/MarketContext.tsx';
import { useUser } from '../context/UserContext.tsx';
import { useAuth } from '../context/AuthContext.tsx';
import { 
  ArrowUpRight, 
  ArrowDownRight, 
  TrendingUp, 
  Wallet, 
  Clock, 
  ChevronRight, 
  Eye, 
  EyeOff, 
  Download, 
  Upload, 
  RefreshCw, 
  Zap,
  ShieldCheck,
  CreditCard,
  ArrowRightLeft,
  Users,
  Plus,
  Smartphone,
  Bell,
  Settings as SettingsIcon
} from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import PriceChart from '../components/PriceChart.tsx';

const Dashboard: React.FC = () => {
  const { user } = useAuth();
  const { marketData } = useMarket();
  const { balances, getTotalBalanceInINR, transactions } = useUser();
  const [showBalance, setShowBalance] = useState(true);
  const navigate = useNavigate();

  const marketPrices = marketData.reduce<Record<string, number>>((acc, curr) => ({ ...acc, [curr.symbol]: curr.price }), {});
  const totalValue = getTotalBalanceInINR(marketPrices);
  
  const recentTransactions = transactions.slice(0, 5);

  const quickActions = [
    { label: 'Deposit', icon: <Download size={20} />, path: '/wallet', color: 'bg-brand/10 text-brand-light' },
    { label: 'Withdraw', icon: <Upload size={20} />, path: '/wallet', color: 'bg-brand/10 text-brand-light' },
    { label: 'Buy Crypto', icon: <CreditCard size={20} />, path: '/trade/BTC', color: 'bg-brand/10 text-brand-light' },
    { label: 'P2P Trading', icon: <Users size={20} />, path: '/P2P', color: 'bg-amber-500/10 text-amber-400' },
  ];

  return (
    <div className="space-y-3 pb-8">
      {/* Ticker Bar - KuCoin Style */}
      <div className="flex items-center gap-2 md:gap-3 overflow-x-auto pb-1.5 no-scrollbar border-b border-white/5">
        {marketData.slice(0, 6).map(asset => (
          <div key={asset.id} className="flex items-center gap-2 md:gap-2.5 shrink-0 px-2 md:px-3 py-1 md:py-1.5 bg-[#121212] rounded-lg md:rounded-xl border border-white/5 hover:border-brand/30 transition-all cursor-pointer group">
            <div className="w-4 h-4 md:w-5 md:h-5 rounded-full flex items-center justify-center text-[6px] md:text-[8px] font-bold text-white shadow-lg" style={{ backgroundColor: asset.color }}>
              {asset.symbol.charAt(0)}
            </div>
            <div className="flex flex-col">
              <span className="text-[7px] md:text-[8px] font-bold text-slate-500 uppercase tracking-tighter group-hover:text-brand-light transition-colors">{asset.symbol}/INR</span>
              <div className="flex items-center gap-1">
                <span className="text-[9px] md:text-[10px] font-black text-white">₹{asset.price.toLocaleString('en-IN')}</span>
                <span className={`text-[7px] md:text-[8px] font-bold ${asset.change24h >= 0 ? 'text-brand-light' : 'text-brand'}`}>
                  {asset.change24h >= 0 ? '+' : ''}{asset.change24h.toFixed(2)}%
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Header with User Info */}
      <header className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 md:gap-2.5">
          <div className="w-8 h-8 md:w-10 md:h-10 bg-brand rounded-lg md:rounded-xl flex items-center justify-center text-black font-black text-base md:text-lg shadow-lg shadow-brand/20">
            {user?.name?.charAt(0) || 'T'}
          </div>
          <div>
            <h1 className="text-sm md:text-lg font-bold text-white tracking-tight">
              {user ? `Hi, ${user.name}` : 'Welcome to Urmi'}
            </h1>
            <div className="flex items-center gap-1.5">
              <span className={`w-1 h-1 ${user ? 'bg-brand' : 'bg-slate-500'} rounded-full animate-pulse`}></span>
              <p className="text-[8px] md:text-[9px] font-bold text-slate-500 uppercase tracking-widest">
                {user ? 'Verified Account' : 'Guest Mode'}
              </p>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-1.5 md:gap-2">
          {user ? (
            <>
              <button className="p-1.5 md:p-2 bg-[#121212] border border-white/10 rounded-lg md:rounded-xl text-slate-400 hover:text-brand-light hover:border-brand/30 transition-all">
                <Bell size={16} className="md:w-[18px] md:h-[18px]" />
              </button>
              <button onClick={() => navigate('/wallet')} className="px-3 md:px-5 py-1.5 md:py-2 bg-brand text-black text-[10px] md:text-xs font-bold rounded-lg md:rounded-xl hover:bg-brand-light transition-all shadow-lg shadow-brand/20">
                Deposit
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="px-3 md:px-5 py-1.5 md:py-2 text-white text-[10px] md:text-xs font-bold rounded-lg md:rounded-xl hover:text-brand-light transition-all">
                Log In
              </Link>
              <Link to="/register" className="px-3 md:px-5 py-1.5 md:py-2 bg-brand text-black text-[10px] md:text-xs font-bold rounded-lg md:rounded-xl hover:bg-brand-light transition-all shadow-lg shadow-brand/20">
                Register
              </Link>
            </>
          )}
        </div>
      </header>

      {/* Main Portfolio Card */}
      <div className="bg-[#121212] rounded-2xl p-4 md:p-6 border border-white/10 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-brand/5 rounded-full blur-3xl -mr-48 -mt-48"></div>
        
        <div className="relative z-10 space-y-5">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-slate-500">
                <span className="text-[8px] md:text-[9px] font-bold uppercase tracking-[0.2em]">Total Assets</span>
                {user && (
                  <button onClick={() => setShowBalance(!showBalance)} className="p-1 hover:text-brand-light transition-colors">
                    {showBalance ? <Eye size={12} /> : <EyeOff size={12} />}
                  </button>
                )}
              </div>
              <div className="flex items-baseline gap-2">
                <h2 className="text-2xl md:text-3xl font-black text-white tracking-tight">
                  {!user ? (
                    <Link to="/login" className="text-brand-light hover:text-brand transition-colors">Log in to view balance</Link>
                  ) : showBalance ? (
                    `₹${totalValue.toLocaleString('en-IN', { maximumFractionDigits: 2 })}`
                  ) : (
                    '••••••••'
                  )}
                </h2>
                {user && <span className="text-[10px] md:text-xs font-bold text-slate-500">≈ $ {(totalValue / 83).toFixed(2)}</span>}
              </div>
              {user && (
                <div className="flex items-center gap-1.5 text-[8px] md:text-[9px] font-bold text-brand-light bg-brand/10 w-fit px-2 py-0.5 rounded-lg border border-brand/10">
                  <TrendingUp size={10} />
                  <span>+₹1,240.50 (2.4%) Today</span>
                </div>
              )}
            </div>

            <div className="grid grid-cols-2 lg:flex items-center gap-2">
              <button 
                onClick={() => user ? navigate('/wallet') : navigate('/login')} 
                className="px-3 md:px-6 py-2.5 md:py-3 bg-brand text-black font-bold text-[10px] md:text-xs rounded-xl hover:bg-brand-light transition-all shadow-lg shadow-brand/20 flex items-center justify-center gap-1.5 md:gap-2"
              >
                <Download size={14} className="md:w-4 md:h-4" /> Deposit
              </button>
              <button 
                onClick={() => user ? navigate('/wallet') : navigate('/login')} 
                className="px-3 md:px-6 py-2.5 md:py-3 bg-white/5 text-white font-bold text-[10px] md:text-xs rounded-xl border border-white/10 hover:bg-white/10 transition-all flex items-center justify-center gap-1.5 md:gap-2"
              >
                <Upload size={14} className="md:w-4 md:h-4" /> Withdraw
              </button>
              <button 
                onClick={() => user ? navigate('/Transfer') : navigate('/login')} 
                className="col-span-2 lg:flex-none px-3 md:px-6 py-2.5 md:py-3 bg-white/5 text-white font-bold text-[10px] md:text-xs rounded-xl border border-white/10 hover:bg-white/10 transition-all flex items-center justify-center gap-1.5 md:gap-2"
              >
                <ArrowRightLeft size={14} className="md:w-4 md:h-4" /> Transfer
              </button>
            </div>
          </div>

          {/* Account Type Tabs */}
          <div className="grid grid-cols-2 md:grid-cols-5 gap-2 pt-3 border-t border-white/5">
            {[
              { label: 'Main', value: 0.4 },
              { label: 'Trading', value: 0.3 },
              { label: 'Futures', value: 0.2 },
              { label: 'Margin', value: 0.05 },
              { label: 'Earn', value: 0.05 },
            ].map((acc, i) => (
              <div key={i} className="p-2.5 rounded-xl bg-white/5 hover:bg-brand/5 transition-all group cursor-pointer border border-transparent hover:border-brand/20">
                <p className="text-[8px] font-bold text-slate-500 uppercase tracking-wider mb-0.5 group-hover:text-brand-light">{acc.label}</p>
                <p className="text-[11px] font-black text-white">
                  {user ? `₹${(totalValue * acc.value).toLocaleString('en-IN', { maximumFractionDigits: 0 })}` : '****'}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2">
        {quickActions.map((action, idx) => (
          <button 
            key={idx}
            onClick={() => navigate(action.path)}
            className="flex flex-col items-center gap-2 p-3 bg-[#121212] rounded-2xl border border-white/5 hover:border-brand/30 hover:shadow-xl hover:shadow-brand/5 transition-all group"
          >
            <div className={`p-2.5 rounded-xl ${action.color} group-hover:scale-110 transition-transform`}>
              {action.icon}
            </div>
            <span className="text-[10px] font-bold text-slate-500 group-hover:text-white transition-colors">{action.label}</span>
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-3">
        {/* Market Trends */}
        <div className="lg:col-span-2 space-y-3">
          <div className="bg-[#121212] rounded-xl border border-white/5 shadow-sm overflow-hidden">
            <div className="p-3 border-b border-white/5 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <TrendingUp size={18} className="text-brand-light" />
                <h3 className="text-sm font-bold text-white">Market Trends</h3>
              </div>
              <Link to="/market" className="text-brand-light text-[10px] font-bold hover:underline flex items-center gap-1 uppercase tracking-wider">
                View All <ChevronRight size={12} />
              </Link>
            </div>
            <div className="p-3">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {marketData.slice(0, 2).map(asset => (
                  <div key={asset.id} className="p-3 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 hover:border-brand/20 transition-all">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 rounded-lg flex items-center justify-center text-white font-bold text-xs shadow-lg" style={{ backgroundColor: asset.color }}>
                          {asset.symbol.charAt(0)}
                        </div>
                        <div>
                          <p className="text-xs font-bold text-white">{asset.name}</p>
                          <p className="text-[9px] text-slate-500 font-bold uppercase tracking-tighter">{asset.symbol}/INR</p>
                        </div>
                      </div>
                      <div className={`px-1.5 py-0.5 rounded text-[9px] font-bold flex items-center gap-0.5 ${asset.change24h >= 0 ? 'bg-brand/10 text-brand-light' : 'bg-brand/10 text-brand'}`}>
                        {asset.change24h >= 0 ? <ArrowUpRight size={10} /> : <ArrowDownRight size={10} />}
                        {Math.abs(asset.change24h).toFixed(2)}%
                      </div>
                    </div>
                    <PriceChart data={asset.history} color={asset.color} height={60} />
                    <div className="mt-3 flex justify-between items-end">
                      <p className="text-[9px] text-slate-500 font-bold uppercase tracking-tighter">Last Price</p>
                      <p className="font-black text-white text-base">₹{asset.price.toLocaleString('en-IN')}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Asset List */}
          <div className="bg-[#121212] rounded-xl border border-white/5 shadow-sm overflow-hidden">
            <div className="p-3 border-b border-white/5 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Wallet size={18} className="text-brand-light" />
                <h3 className="text-sm font-bold text-white">Your Assets</h3>
              </div>
              <Link to="/wallet" className="text-brand-light text-[10px] font-bold hover:underline uppercase tracking-wider">
                Wallet
              </Link>
            </div>
            
            {/* Desktop Table View */}
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-white/5 text-slate-500 text-[9px] font-bold uppercase tracking-widest">
                  <tr>
                    <th className="px-5 py-3">Asset</th>
                    <th className="px-5 py-3">Balance</th>
                    <th className="px-5 py-3">Value (INR)</th>
                    <th className="px-5 py-3 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {user ? (
                    (Object.entries(balances) as [string, number][]).map(([symbol, amount]) => {
                      if (amount === 0 && symbol !== 'INR') return null;
                      const price = symbol === 'INR' ? 1 : marketPrices[symbol] || 0;
                      return (
                        <tr key={symbol} className="hover:bg-white/5 transition-colors group">
                          <td className="px-5 py-3">
                            <div className="flex items-center gap-2.5">
                              <div className="w-7 h-7 rounded-lg bg-white/5 flex items-center justify-center font-bold text-slate-500 text-[10px] border border-white/5">
                                {symbol.charAt(0)}
                              </div>
                              <span className="text-xs font-bold text-white group-hover:text-brand-light transition-colors">{symbol}</span>
                            </div>
                          </td>
                          <td className="px-5 py-3">
                            <p className="text-xs font-bold text-white">{amount.toLocaleString()} {symbol}</p>
                          </td>
                          <td className="px-5 py-3">
                            <p className="text-xs font-bold text-white">₹{(amount * price).toLocaleString('en-IN', { maximumFractionDigits: 2 })}</p>
                          </td>
                          <td className="px-5 py-3 text-right">
                            {symbol !== 'INR' ? (
                              <Link to={`/trade/${symbol}`} className="px-3 py-1 bg-brand/10 text-brand-light font-bold text-[10px] rounded-lg hover:bg-brand hover:text-black transition-all">
                                Trade
                              </Link>
                            ) : (
                              <Link to="/wallet" className="px-3 py-1 bg-white/5 text-slate-500 font-bold text-[10px] rounded-lg hover:bg-white/10 transition-all border border-white/5">
                                Deposit
                              </Link>
                            )}
                          </td>
                        </tr>
                      );
                    })
                  ) : null}
                </tbody>
              </table>
            </div>

            {/* Mobile List View */}
            <div className="md:hidden divide-y divide-white/5">
              {user ? (
                (Object.entries(balances) as [string, number][]).map(([symbol, amount]) => {
                  if (amount === 0 && symbol !== 'INR') return null;
                  const price = symbol === 'INR' ? 1 : marketPrices[symbol] || 0;
                  return (
                    <div key={symbol} className="p-4 flex items-center justify-between hover:bg-white/5 transition-colors">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-xl bg-white/5 flex items-center justify-center font-bold text-slate-500 text-xs border border-white/5">
                          {symbol.charAt(0)}
                        </div>
                        <div>
                          <p className="text-xs font-bold text-white">{symbol}</p>
                          <p className="text-[10px] text-slate-500 font-bold">{amount.toLocaleString()} {symbol}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-xs font-bold text-white">₹{(amount * price).toLocaleString('en-IN', { maximumFractionDigits: 0 })}</p>
                        <Link to={symbol !== 'INR' ? `/trade/${symbol}` : '/wallet'} className="text-[10px] font-bold text-brand-light uppercase tracking-wider">
                          {symbol !== 'INR' ? 'Trade' : 'Deposit'}
                        </Link>
                      </div>
                    </div>
                  );
                })
              ) : (
                <div className="px-5 py-12 text-center">
                  <div className="flex flex-col items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-slate-600">
                      <Wallet size={24} />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-white">Your assets will appear here</p>
                      <p className="text-[10px] text-slate-500 font-bold uppercase tracking-tighter mt-1">Log in to view your portfolio</p>
                    </div>
                    <Link to="/login" className="mt-2 px-6 py-2 bg-brand text-black font-bold text-xs rounded-xl hover:bg-brand-light transition-all">
                      Log In
                    </Link>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-3">
          {/* Recent Activity */}
          <div className="bg-[#121212] rounded-xl border border-white/5 shadow-sm p-3">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <Clock size={18} className="text-brand-light" />
                <h3 className="text-sm font-bold text-white">Activity</h3>
              </div>
              <Link to="/orders" className="text-brand-light text-[9px] font-bold hover:underline uppercase tracking-wider">History</Link>
            </div>
            <div className="space-y-3">
              {recentTransactions.length > 0 ? (
                recentTransactions.map(tx => (
                  <div key={tx.id} className="flex gap-3">
                    <div className={`p-2 rounded-lg shrink-0 h-fit ${
                      tx.type === 'BUY' || tx.type === 'DEPOSIT' ? 'bg-brand/10 text-brand-light' : 'bg-brand/10 text-brand'
                    }`}>
                      {tx.type === 'BUY' || tx.type === 'DEPOSIT' ? <Download size={14} /> : <Upload size={14} />}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-bold text-white truncate capitalize">{tx.type} {tx.asset}</p>
                      <p className="text-[9px] text-slate-500 font-bold uppercase tracking-tighter">{new Date(tx.timestamp).toLocaleDateString()}</p>
                    </div>
                    <div className="text-right">
                      <p className={`text-xs font-bold ${
                         tx.type === 'BUY' || tx.type === 'DEPOSIT' ? 'text-brand-light' : 'text-brand'
                      }`}>
                        {tx.type === 'BUY' || tx.type === 'DEPOSIT' ? '+' : '-'}{tx.amount}
                      </p>
                      <span className="text-[8px] px-1 py-0.5 bg-white/5 text-slate-500 rounded font-bold uppercase">Success</span>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-8">
                  <div className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-3">
                    <Clock size={20} className="text-slate-700" />
                  </div>
                  <p className="text-slate-500 text-xs font-bold uppercase tracking-tighter">No activity yet</p>
                </div>
              )}
            </div>
          </div>

          {/* Promotion Card */}
          <div className="bg-brand-gradient p-4 rounded-xl shadow-xl text-white relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-700"></div>
            <div className="relative z-10">
              <div className="w-10 h-10 bg-white/20 backdrop-blur-md rounded-xl flex items-center justify-center mb-4">
                <Zap size={20} className="text-amber-300 fill-amber-300" />
              </div>
              <h3 className="font-bold text-lg mb-1 leading-tight tracking-tight">Earn Passive Income</h3>
              <p className="text-white/80 text-[10px] mb-5 leading-relaxed font-medium">Stake your ETH and earn up to 4.5% APR. Start earning rewards every day.</p>
              <button 
                onClick={() => navigate('/Staking')}
                className="w-full py-2.5 bg-white text-brand font-bold text-xs rounded-xl hover:bg-brand-light transition-all shadow-lg"
              >
                Stake Now
              </button>
            </div>
          </div>

          {/* Support Link */}
          <div className="p-3 bg-[#121212] rounded-xl border border-white/5 flex items-center justify-between group cursor-pointer hover:border-brand/30 transition-all">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-white/5 rounded-xl text-slate-500 group-hover:text-brand-light transition-colors">
                <Smartphone size={18} />
              </div>
              <div>
                <p className="text-xs font-bold text-white">Download App</p>
                <p className="text-[9px] text-slate-500 font-bold uppercase tracking-tighter">Trade on the go</p>
              </div>
            </div>
            <ChevronRight size={16} className="text-slate-700 group-hover:text-brand-light group-hover:translate-x-1 transition-all" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
