
import React, { useState } from 'react';
import { 
  Search, 
  Filter, 
  ArrowUpRight, 
  ArrowDownRight, 
  ShieldCheck, 
  Clock, 
  ChevronRight, 
  CreditCard, 
  Users, 
  Plus, 
  RefreshCw, 
  History, 
  Settings2, 
  Info, 
  ChevronDown,
  Maximize2,
  MousePointer2,
  Pencil,
  Type,
  Trash2
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const P2P: React.FC = () => {
  const [tradeType, setTradeType] = useState<'BUY' | 'SELL'>('BUY');
  const [asset, setAsset] = useState('USDT');
  const [fiat, setFiat] = useState('INR');
  const [paymentMethod, setPaymentMethod] = useState('All');

  const assets = ['USDT', 'BTC', 'ETH', 'BNB', 'SOL', 'FDUSD'];
  const paymentMethods = ['All', 'UPI', 'IMPS', 'Bank Transfer', 'Paytm', 'PhonePe'];

  const ads = Array.from({ length: 10 }, (_, i) => ({
    id: i,
    advertiser: `Trader_${i + 100}`,
    orders: Math.floor(Math.random() * 500) + 50,
    completion: (Math.random() * 10 + 90).toFixed(2),
    price: (88 + Math.random() * 2).toFixed(2),
    limit: { min: 500, max: 50000 },
    methods: ['UPI', 'Bank Transfer'],
    isVerified: Math.random() > 0.5
  }));

  return (
    <div className="space-y-3 pb-8">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div>
          <h1 className="text-lg font-bold text-white">P2P Trading</h1>
          <p className="text-[9px] font-bold text-slate-500 uppercase tracking-widest mt-0.5">Buy and Sell Crypto with Fiat</p>
        </div>
        <div className="flex items-center gap-2">
          <button className="p-1.5 bg-[#121212] border border-white/10 rounded-lg text-slate-400 hover:text-brand-light hover:border-brand/30 transition-all">
            <History size={16} />
          </button>
          <button className="px-3 py-1.5 bg-brand text-black text-[10px] font-bold rounded-lg hover:bg-brand-light transition-all shadow-lg shadow-brand/20">
            Post Ad
          </button>
        </div>
      </header>

      <div className="bg-[#121212] rounded-xl border border-white/10 shadow-2xl overflow-hidden">
        <div className="p-2.5 border-b border-white/5 flex flex-wrap items-center gap-2.5">
          <div className="flex p-0.5 bg-white/5 rounded-lg border border-white/5">
            <button 
              onClick={() => setTradeType('BUY')}
              className={`px-4 py-1 font-bold text-[9px] rounded-md transition-all ${
                tradeType === 'BUY' ? 'bg-brand text-black shadow-lg shadow-brand/20' : 'text-slate-400 hover:text-white'
              }`}
            >
              BUY
            </button>
            <button 
              onClick={() => setTradeType('SELL')}
              className={`px-4 py-1 font-bold text-[9px] rounded-md transition-all ${
                tradeType === 'SELL' ? 'bg-rose-500 text-white shadow-lg shadow-rose-500/20' : 'text-slate-400 hover:text-white'
              }`}
            >
              SELL
            </button>
          </div>

          <div className="flex items-center gap-1 overflow-x-auto no-scrollbar pb-0.5 md:pb-0">
            {assets.map(a => (
              <button 
                key={a}
                onClick={() => setAsset(a)}
                className={`px-2.5 py-1 rounded-md text-[9px] font-bold transition-all border ${
                  asset === a ? 'bg-brand/10 text-brand-light border-brand/30' : 'text-slate-500 border-transparent hover:text-slate-300'
                }`}
              >
                {a}
              </button>
            ))}
          </div>

          <div className="flex-1 min-w-[120px] relative group">
            <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-brand-light transition-colors" size={12} />
            <input 
              type="text" 
              placeholder="Search amount..." 
              className="w-full pl-8 pr-3 py-1.5 bg-white/5 border border-white/10 rounded-lg focus:ring-4 focus:ring-brand/10 focus:border-brand outline-none text-[9px] font-bold text-white transition-all"
            />
          </div>

          <div className="flex items-center gap-1.5">
            <select 
              value={paymentMethod}
              onChange={(e) => setPaymentMethod(e.target.value)}
              className="px-2.5 py-1.5 bg-white/5 border border-white/10 rounded-lg text-[9px] font-bold text-slate-300 outline-none focus:border-brand transition-all"
            >
              {paymentMethods.map(m => <option key={m} value={m} className="bg-[#121212]">{m}</option>)}
            </select>
            <button className="p-1.5 bg-white/5 border border-white/10 rounded-lg text-slate-400 hover:text-brand-light hover:border-brand/30 transition-all">
              <Filter size={14} />
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-white/5 text-slate-500 text-[8px] font-bold uppercase tracking-widest">
              <tr>
                <th className="px-4 py-2.5">Advertiser</th>
                <th className="px-4 py-2.5">Price</th>
                <th className="px-4 py-2.5">Limit/Available</th>
                <th className="px-4 py-2.5">Payment</th>
                <th className="px-4 py-2.5 text-right">Trade</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {ads.map(ad => (
                <tr key={ad.id} className={`hover:bg-white/5 transition-colors group relative border-l-2 ${
                  tradeType === 'BUY' ? 'border-brand/50' : 'border-rose-500/50'
                }`}>
                  <td className="px-4 py-2.5">
                    <div className="flex flex-col">
                      <div className="flex items-center gap-1.5">
                        <div className={`p-1 rounded-md ${
                          tradeType === 'BUY' ? 'bg-brand/10 text-brand-light' : 'bg-rose-500/10 text-rose-400'
                        }`}>
                          {tradeType === 'BUY' ? <ArrowUpRight size={10} /> : <ArrowDownRight size={10} />}
                        </div>
                        <div className="flex items-center gap-1">
                          <span className="font-bold text-white text-[11px] group-hover:text-brand-light transition-colors">{ad.advertiser}</span>
                          {ad.isVerified && <ShieldCheck size={10} className="text-brand-light" />}
                        </div>
                      </div>
                      <span className="text-[8px] text-slate-500 font-bold uppercase tracking-tighter ml-6">{ad.orders} orders | {ad.completion}% completion</span>
                    </div>
                  </td>
                  <td className="px-4 py-2.5">
                    <div className="flex items-baseline gap-0.5">
                      <span className={`text-sm font-black ${
                        tradeType === 'BUY' ? 'text-brand-light' : 'text-rose-400'
                      }`}>₹{ad.price}</span>
                      <span className="text-[8px] font-bold text-slate-500 uppercase">{fiat}</span>
                    </div>
                  </td>
                  <td className="px-4 py-2.5">
                    <div className="flex flex-col gap-0.5">
                      <div className="flex justify-between text-[8px] font-bold text-slate-500 uppercase tracking-tighter">
                        <span>Available</span>
                        <span className="text-slate-300">1,240.50 {asset}</span>
                      </div>
                      <div className="flex justify-between text-[8px] font-bold text-slate-500 uppercase tracking-tighter">
                        <span>Limit</span>
                        <span className="text-slate-300">₹{ad.limit.min.toLocaleString()} - ₹{ad.limit.max.toLocaleString()}</span>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-2.5">
                    <div className="flex flex-wrap gap-1">
                      {ad.methods.map(m => (
                        <span key={m} className="px-1.5 py-0.5 bg-white/5 text-slate-400 text-[7px] font-bold rounded border border-white/5 uppercase">{m}</span>
                      ))}
                    </div>
                  </td>
                  <td className="px-4 py-2.5 text-right">
                    <button className={`px-4 py-1 rounded-md font-bold text-[9px] text-black shadow-lg transition-all hover:scale-[1.02] active:scale-95 ${
                      tradeType === 'BUY' ? 'bg-brand hover:bg-brand-light shadow-brand/20' : 'bg-rose-500 text-white hover:bg-rose-400 shadow-rose-500/20'
                    }`}>
                      {tradeType} {asset}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default P2P;
