
import React, { useState, useEffect, useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useMarket } from '../context/MarketContext.tsx';
import { useUser } from '../context/UserContext.tsx';
import { useAuth } from '../context/AuthContext.tsx';
import PriceChart from '../components/PriceChart.tsx';
import { 
  ArrowUpRight, 
  ArrowDownRight, 
  AlertCircle, 
  CheckCircle2, 
  Info, 
  History, 
  Settings2, 
  ChevronDown,
  Maximize2,
  MousePointer2,
  Pencil,
  Type,
  Trash2,
  Search,
  Filter
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const Trade: React.FC = () => {
  const { coin } = useParams<{ coin: string }>();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { marketData, getAssetBySymbol } = useMarket();
  const { balances, executeTrade, orders } = useUser();

  const asset = getAssetBySymbol(coin || 'BTC');
  const [tradeType, setTradeType] = useState<'BUY' | 'SELL'>('BUY');
  const [orderType, setOrderType] = useState<'LIMIT' | 'MARKET' | 'STOP LIMIT'>('LIMIT');
  const [amount, setAmount] = useState<string>('');
  const [price, setPrice] = useState<string>('');
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error', message: string } | null>(null);
  const [percent, setPercent] = useState(0);

  useEffect(() => {
    if (!asset) navigate('/market');
    else setPrice(asset.price.toString());
  }, [asset, navigate]);

  if (!asset) return null;

  const handleTrade = (e: React.FormEvent) => {
    e.preventDefault();
    const numAmount = parseFloat(amount);
    if (isNaN(numAmount) || numAmount <= 0) {
      setFeedback({ type: 'error', message: 'Enter a valid amount' });
      return;
    }

    const tradePrice = orderType === 'MARKET' ? asset.price : parseFloat(price);
    const result = executeTrade(tradeType, asset.symbol, numAmount, tradePrice);
    
    if (result.success) {
      setFeedback({ type: 'success', message: result.message });
      setAmount('');
      setPercent(0);
      setTimeout(() => setFeedback(null), 3000);
    } else {
      setFeedback({ type: 'error', message: result.message });
      setTimeout(() => setFeedback(null), 3000);
    }
  };

  const totalCost = parseFloat(amount || '0') * (orderType === 'MARKET' ? asset.price : parseFloat(price || '0'));

  // Simulated Order Book Data - Memoized to prevent jitter
  const sellOrders = useMemo(() => Array.from({ length: 12 }, (_, i) => ({
    price: asset.price * (1 + (i + 1) * 0.0002),
    amount: Math.random() * 5 + 0.1,
    total: Math.random() * 100000 + 5000
  })).reverse(), [asset.price]);

  const buyOrders = useMemo(() => Array.from({ length: 12 }, (_, i) => ({
    price: asset.price * (1 - (i + 1) * 0.0002),
    amount: Math.random() * 5 + 0.1,
    total: Math.random() * 100000 + 5000
  })), [asset.price]);

  const [bookTab, setBookTab] = useState<'BOOK' | 'TRADES'>('BOOK');
  const [mobileTab, setMobileTab] = useState<'CHART' | 'BOOK' | 'TRADE' | 'ORDERS'>('CHART');

  return (
    <div className="flex flex-col gap-2 md:gap-3 pb-20 md:pb-8 text-white">
      {/* Asset Info Bar */}
      <div className="bg-[#121212] p-3 md:p-4 rounded-xl border border-white/5 shadow-sm flex items-center justify-between overflow-x-auto no-scrollbar">
        <div className="flex items-center gap-4 md:gap-8 min-w-max">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 md:w-10 md:h-10 rounded-lg flex items-center justify-center text-white font-bold text-xs shadow-lg" style={{ backgroundColor: asset.color }}>
              {asset.symbol.charAt(0)}
            </div>
            <div className="flex flex-col">
              <div className="flex items-center gap-1">
                <h1 className="text-xs md:text-sm font-black tracking-tight">{asset.symbol}/USDT</h1>
                <ChevronDown size={10} className="text-white/40" />
              </div>
              <p className="text-[8px] md:text-[9px] font-bold text-white/30 uppercase tracking-widest">{asset.name}</p>
            </div>
          </div>
          
          <div className="flex items-center gap-6 md:gap-10">
            <div className="flex flex-col">
              <p className={`text-sm md:text-base font-black tracking-tighter ${asset.change24h >= 0 ? 'text-brand' : 'text-brand'}`}>
                ${asset.price.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </p>
              <p className="text-[8px] md:text-[9px] font-bold text-white/30 uppercase tracking-widest">Mark Price</p>
            </div>
            
            <div className="flex items-center gap-4 md:gap-8">
              <div>
                <p className="text-[7px] md:text-[8px] text-white/40 font-bold uppercase tracking-widest mb-0.5">24h Change</p>
                <p className={`text-[9px] md:text-[10px] font-black ${asset.change24h >= 0 ? 'text-brand' : 'text-brand'}`}>
                  {asset.change24h >= 0 ? '+' : ''}{asset.change24h.toFixed(2)}%
                </p>
              </div>
              <div className="hidden sm:block">
                <p className="text-[7px] md:text-[8px] text-white/40 font-bold uppercase tracking-widest mb-0.5">24h High</p>
                <p className="text-[9px] md:text-[10px] font-black text-white">${(asset.price * 1.05).toFixed(2)}</p>
              </div>
              <div className="hidden sm:block">
                <p className="text-[7px] md:text-[8px] text-white/40 font-bold uppercase tracking-widest mb-0.5">24h Low</p>
                <p className="text-[9px] md:text-[10px] font-black text-white">${(asset.price * 0.95).toFixed(2)}</p>
              </div>
              <div className="hidden lg:block">
                <p className="text-[7px] md:text-[8px] text-white/40 font-bold uppercase tracking-widest mb-0.5">24h Volume({asset.symbol})</p>
                <p className="text-[9px] md:text-[10px] font-black text-white">{(1240.5).toLocaleString()}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Tab Navigation */}
      <div className="lg:hidden flex p-1 bg-white/5 rounded-xl border border-white/5">
        {(['CHART', 'BOOK', 'TRADE', 'ORDERS'] as const).map(tab => (
          <button
            key={tab}
            onClick={() => setMobileTab(tab)}
            className={`flex-1 py-2 rounded-lg text-[10px] font-bold transition-all ${
              mobileTab === tab ? 'bg-brand text-black shadow-lg' : 'text-white/40'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Left Column: Trade Form */}
        <div className={`lg:col-span-3 space-y-3 ${mobileTab !== 'TRADE' ? 'hidden lg:block' : 'block'}`}>
          <div className="bg-[#121212] rounded-xl border border-white/5 shadow-sm overflow-hidden">
            <div className="flex p-0.5 bg-white/5 m-3 rounded-lg">
              <button 
                onClick={() => setTradeType('BUY')}
                className={`flex-1 py-1.5 font-bold text-[10px] rounded-md transition-all ${
                  tradeType === 'BUY' ? 'bg-brand text-black shadow-md' : 'text-white/40 hover:text-white/60'
                }`}
              >
                BUY
              </button>
              <button 
                onClick={() => setTradeType('SELL')}
                className={`flex-1 py-1.5 font-bold text-[10px] rounded-md transition-all ${
                  tradeType === 'SELL' ? 'bg-brand text-black shadow-md' : 'text-white/40 hover:text-white/60'
                }`}
              >
                SELL
              </button>
            </div>

            <div className="px-3 pb-3 space-y-3">
              <div className="flex items-center justify-between p-0.5 bg-white/5 rounded-lg">
                {(['LIMIT', 'MARKET', 'STOP LIMIT'] as const).map(t => (
                  <button 
                    key={t}
                    onClick={() => setOrderType(t)}
                    className={`flex-1 py-1 rounded-md text-[9px] font-bold transition-all ${orderType === t ? 'bg-[#1a1a1a] text-brand shadow-sm' : 'text-white/40'}`}
                  >
                    {t}
                  </button>
                ))}
              </div>

              <form onSubmit={handleTrade} className="space-y-3">
                <div className="space-y-1">
                  <div className="relative group">
                    <div className="absolute left-3 top-1/2 -translate-y-1/2 text-[10px] font-bold text-white/30 uppercase">Price</div>
                    <input
                      type="number"
                      value={price}
                      onChange={(e) => setPrice(e.target.value)}
                      disabled={orderType === 'MARKET'}
                      className="w-full pl-14 pr-10 py-2 bg-white/5 border border-white/5 rounded-lg focus:border-brand/50 outline-none text-[11px] font-bold transition-all text-right text-white"
                    />
                    <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[9px] font-bold text-white/30">USDT</span>
                  </div>
                </div>

                <div className="space-y-1">
                  <div className="relative group">
                    <div className="absolute left-3 top-1/2 -translate-y-1/2 text-[10px] font-bold text-white/30 uppercase">Amount</div>
                    <input
                      type="number"
                      step="any"
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                      placeholder="0.00"
                      className="w-full pl-16 pr-10 py-2 bg-white/5 border border-white/5 rounded-lg focus:border-brand/50 outline-none text-[11px] font-bold transition-all text-right text-white"
                    />
                    <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[9px] font-bold text-white/30">{asset.symbol}</span>
                  </div>
                </div>

                {/* Percentage Slider */}
                <div className="space-y-2 px-1">
                  <div className="relative h-1 bg-white/10 rounded-full">
                    <div 
                      className={`absolute h-full rounded-full transition-all ${tradeType === 'BUY' ? 'bg-brand' : 'bg-brand'}`}
                      style={{ width: `${percent}%` }}
                    />
                    <div className="absolute inset-0 flex justify-between items-center">
                      {[0, 25, 50, 75, 100].map(p => (
                        <button 
                          key={p}
                          type="button"
                          onClick={() => {
                            setPercent(p);
                            const available = tradeType === 'BUY' ? balances.INR / asset.price : balances[asset.symbol] || 0;
                            setAmount((available * (p / 100)).toFixed(4));
                          }}
                          className={`w-2.5 h-2.5 rounded-full border-2 border-[#121212] shadow-sm transition-all ${percent >= p ? (tradeType === 'BUY' ? 'bg-brand' : 'bg-brand') : 'bg-white/20'}`}
                        />
                      ))}
                    </div>
                  </div>
                </div>

                <div className="relative group">
                  <div className="absolute left-3 top-1/2 -translate-y-1/2 text-[10px] font-bold text-white/30 uppercase">Total</div>
                  <div className="w-full pl-14 pr-10 py-2 bg-white/5 border border-white/5 rounded-lg text-[11px] font-bold text-right text-white/60">
                    {totalCost.toFixed(2)}
                  </div>
                  <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[9px] font-bold text-white/30">USDT</span>
                </div>

                <div className="p-2 bg-white/5 rounded-lg space-y-1.5 border border-white/5">
                  <p className="text-[9px] font-bold text-white/30 uppercase tracking-wider mb-0.5">Summary</p>
                  <div className="flex justify-between text-[9px] font-bold">
                    <span className="text-white/40">Available</span>
                    <span>
                      {user 
                        ? (tradeType === 'BUY' ? `₹${balances.INR.toLocaleString()}` : `${balances[asset.symbol] || 0} ${asset.symbol}`)
                        : '--'
                      }
                    </span>
                  </div>
                  <div className="flex justify-between text-[9px] font-bold">
                    <span className="text-white/40">Fee (0.1%)</span>
                    <span>${(totalCost * 0.001).toFixed(2)}</span>
                  </div>
                  <div className="h-px bg-white/5 my-0.5" />
                  <div className="flex justify-between text-[10px] font-bold">
                    <span className="text-white/40">Total Cost</span>
                    <span className="text-brand">${totalCost.toFixed(2)}</span>
                  </div>
                </div>

                <AnimatePresence>
                  {feedback && (
                    <motion.div 
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className={`p-2 rounded-lg flex items-center gap-2 text-[9px] font-bold ${
                        feedback.type === 'success' ? 'bg-brand/10 text-brand' : 'bg-brand/10 text-brand'
                      }`}
                    >
                      {feedback.type === 'success' ? <CheckCircle2 size={12} /> : <AlertCircle size={12} />}
                      {feedback.message}
                    </motion.div>
                  )}
                </AnimatePresence>

                {user ? (
                  <button
                    type="submit"
                    className={`w-full py-2.5 rounded-lg font-bold text-[11px] text-black shadow-lg transition-all hover:scale-[1.02] active:scale-95 ${
                      tradeType === 'BUY' 
                      ? 'bg-brand hover:bg-brand-light shadow-brand/20' 
                      : 'bg-brand hover:bg-brand-light text-black shadow-brand/20'
                    }`}
                  >
                    {tradeType} {asset.symbol}
                  </button>
                ) : (
                  <div className="space-y-2">
                    <button
                      type="button"
                      onClick={() => navigate('/login')}
                      className="w-full py-2.5 bg-white/5 border border-white/10 rounded-lg font-bold text-[11px] text-white hover:bg-white/10 transition-all"
                    >
                      Log In or Register Now to Trade
                    </button>
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>

        {/* Middle Column: Chart */}
        <div className={`lg:col-span-6 space-y-3 ${mobileTab !== 'CHART' ? 'hidden lg:block' : 'block'}`}>
          <div className="bg-[#121212] rounded-xl border border-white/5 shadow-sm p-3 h-full flex flex-col min-h-[400px] md:min-h-0">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1.5 p-0.5 bg-white/5 rounded-lg">
                  {['Price', 'Depth', 'Funding'].map(t => (
                    <button key={t} className={`px-2 py-1 rounded-md text-[9px] font-bold transition-all ${t === 'Price' ? 'bg-[#1a1a1a] text-brand shadow-sm' : 'text-white/40'}`}>
                      {t}
                    </button>
                  ))}
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1 p-0.5 bg-white/5 rounded-lg">
                  {['15m', '1H', '4H', '1D', '1W'].map(t => (
                    <button key={t} className={`px-1.5 py-1 rounded-md text-[9px] font-bold transition-all ${t === '1H' ? 'bg-[#1a1a1a] text-brand shadow-sm' : 'text-white/40'}`}>
                      {t}
                    </button>
                  ))}
                </div>
                <button className="p-1 text-white/40 hover:text-white transition-colors bg-white/5 rounded-lg"><Maximize2 size={12} /></button>
              </div>
            </div>
            
            <div className="flex-1 flex gap-3">
              {/* Drawing Tools */}
              <div className="w-7 flex flex-col gap-1.5 py-1 border-r border-white/5 pr-1.5">
                <button className="p-1 text-brand bg-brand/10 rounded-md"><MousePointer2 size={12} /></button>
                <button className="p-1 text-white/40 hover:text-white"><Pencil size={12} /></button>
                <button className="p-1 text-white/40 hover:text-white"><Type size={12} /></button>
                <button className="p-1 text-white/40 hover:text-white"><Trash2 size={12} /></button>
                <button className="p-1 text-white/40 hover:text-white mt-auto"><Settings2 size={12} /></button>
              </div>
              
              <div className="flex-1 min-h-[350px]">
                <PriceChart data={asset.history} color={asset.color} height={350} />
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Order Book */}
        <div className={`lg:col-span-3 ${mobileTab !== 'BOOK' ? 'hidden lg:block' : 'block'}`}>
          <div className="bg-[#121212] rounded-xl border border-white/5 shadow-sm h-full flex flex-col overflow-hidden min-h-[400px] md:min-h-0">
            <div className="flex p-0.5 bg-white/5 m-3 rounded-lg">
              <button 
                onClick={() => setBookTab('BOOK')}
                className={`flex-1 py-1 rounded-md text-[9px] font-bold transition-all ${bookTab === 'BOOK' ? 'bg-[#1a1a1a] text-brand shadow-sm' : 'text-white/40'}`}
              >
                Book
              </button>
              <button 
                onClick={() => setBookTab('TRADES')}
                className={`flex-1 py-1 rounded-md text-[9px] font-bold transition-all ${bookTab === 'TRADES' ? 'bg-[#1a1a1a] text-brand shadow-sm' : 'text-white/40'}`}
              >
                Trades
              </button>
            </div>
            
            <div className="flex-1 px-3 pb-3 space-y-3 overflow-hidden">
              {bookTab === 'BOOK' ? (
                <>
                  <div className="grid grid-cols-3 text-[8px] font-bold text-white/30 uppercase tracking-widest px-1">
                    <span>Total</span>
                    <span className="text-right">Amount</span>
                    <span className="text-right">Price</span>
                  </div>

                  {/* Sell Orders */}
                  <div className="space-y-0.5">
                    {sellOrders.map((order: { price: number; amount: number; total: number }, i: number) => (
                      <div key={i} className="grid grid-cols-3 text-[9px] font-medium py-0.5 px-1 hover:bg-brand/5 transition-colors relative group">
                        <div className="absolute inset-y-0 right-0 bg-brand/10 transition-all group-hover:bg-brand/20" style={{ width: `${(order.amount / 5) * 100}%` }}></div>
                        <span className="text-white/40 relative z-10">{order.total.toFixed(0)}</span>
                        <span className="text-right text-white/60 relative z-10">{order.amount.toFixed(4)}</span>
                        <span className="text-right text-brand font-bold relative z-10">{order.price.toFixed(2)}</span>
                      </div>
                    ))}
                  </div>

                  {/* Spread */}
                  <div className="py-1.5 border-y border-white/5 text-center bg-white/[0.01]">
                    <p className={`text-xs font-black tracking-tight ${asset.change24h >= 0 ? 'text-brand' : 'text-brand'}`}>
                      {asset.price.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                    </p>
                    <p className="text-[8px] text-white/30 font-bold uppercase tracking-widest mt-0.5">Index Price</p>
                  </div>

                  {/* Buy Orders */}
                  <div className="space-y-0.5">
                    {buyOrders.map((order: { price: number; amount: number; total: number }, i: number) => (
                      <div key={i} className="grid grid-cols-3 text-[9px] font-medium py-0.5 px-1 hover:bg-brand/5 transition-colors relative group">
                        <div className="absolute inset-y-0 right-0 bg-brand/10 transition-all group-hover:bg-brand/20" style={{ width: `${(order.amount / 5) * 100}%` }}></div>
                        <span className="text-white/40 relative z-10">{order.total.toFixed(0)}</span>
                        <span className="text-right text-white/60 relative z-10">{order.amount.toFixed(4)}</span>
                        <span className="text-right text-brand font-bold relative z-10">{order.price.toFixed(2)}</span>
                      </div>
                    ))}
                  </div>
                </>
              ) : (
                <div className="space-y-1.5">
                  <div className="grid grid-cols-3 text-[8px] font-bold text-white/30 uppercase tracking-widest px-1">
                    <span>Time</span>
                    <span className="text-right">Amount</span>
                    <span className="text-right">Price</span>
                  </div>
                  <div className="space-y-0.5">
                    {Array.from({ length: 20 }).map((_, i) => {
                      const isUp = Math.random() > 0.5;
                      return (
                        <div key={i} className="grid grid-cols-3 text-[9px] font-medium py-0.5 px-1 hover:bg-white/5 transition-colors">
                          <span className="text-white/30">{new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}</span>
                          <span className="text-right text-white/60">{(Math.random() * 2).toFixed(4)}</span>
                          <span className={`text-right font-bold ${isUp ? 'text-brand' : 'text-brand'}`}>
                            {(asset.price * (1 + (Math.random() - 0.5) * 0.001)).toFixed(2)}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Bottom Section: Orders/History */}
        <div className={`lg:col-span-12 ${mobileTab !== 'ORDERS' ? 'hidden lg:block' : 'block'}`}>
          <div className="bg-[#121212] rounded-xl border border-white/5 shadow-sm overflow-hidden">
            <div className="flex items-center justify-between border-b border-white/5 px-4 py-1">
              <div className="flex items-center gap-4">
                {['Balances', 'Open orders (5)', 'Order History', 'Funds'].map(t => (
                  <button key={t} className={`py-3 text-[10px] font-bold transition-all relative ${t.includes('Open orders') ? 'text-brand' : 'text-white/40'}`}>
                    {t}
                    {t.includes('Open orders') && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-brand" />}
                  </button>
                ))}
              </div>
              <div className="flex items-center gap-3">
                <button className="p-1.5 text-white/40 hover:text-white"><Search size={14} /></button>
                <button className="p-1.5 text-white/40 hover:text-white"><Filter size={14} /></button>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="text-[9px] font-bold text-white/30 uppercase tracking-widest border-b border-white/5">
                    <th className="px-4 py-3">Time</th>
                    <th className="px-4 py-3">Pair</th>
                    <th className="px-4 py-3">Type</th>
                    <th className="px-4 py-3">Side</th>
                    <th className="px-4 py-3">Price</th>
                    <th className="px-4 py-3">Amount</th>
                    <th className="px-4 py-3">Filled</th>
                    <th className="px-4 py-3">Unfilled</th>
                    <th className="px-4 py-3 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 text-[10px] font-medium">
                  {user && orders.length > 0 ? (
                    orders.map(order => (
                      <tr key={order.id} className="hover:bg-white/[0.02] transition-colors">
                        <td className="px-4 py-3 text-white/40">{new Date(order.timestamp).toLocaleString()}</td>
                        <td className="px-4 py-3 font-bold">{order.asset}-USDC</td>
                        <td className="px-4 py-3">Market</td>
                        <td className={`px-4 py-3 font-bold ${order.type === 'BUY' ? 'text-brand' : 'text-brand'}`}>{order.type}</td>
                        <td className="px-4 py-3">${order.price.toFixed(2)}</td>
                        <td className="px-4 py-3">{order.amount.toFixed(6)} {order.asset}</td>
                        <td className="px-4 py-3">100%</td>
                        <td className="px-4 py-3">0%</td>
                        <td className="px-4 py-3 text-right">
                          <button className="text-brand font-bold hover:underline">Cancel</button>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={9} className="px-4 py-8 text-center text-white/30 font-bold">
                        {user ? 'No open orders' : 'Log in to view your orders'}
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Trade;
