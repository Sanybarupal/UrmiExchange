
import React, { useState } from 'react';
import { 
  Zap, 
  ShieldCheck, 
  TrendingUp, 
  ChevronRight, 
  ArrowRightLeft, 
  History, 
  Info, 
  Search, 
  Filter, 
  Plus, 
  Clock, 
  CreditCard, 
  Users, 
  RefreshCw, 
  Settings2, 
  ChevronDown,
  Maximize2,
  MousePointer2,
  Pencil,
  Type,
  Trash2
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const Staking: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'EARN' | 'STAKING' | 'LIQUID'>('EARN');

  const products = [
    { id: 1, asset: 'ETH', symbol: 'ETH', apy: '4.5%', duration: 'Flexible', min: '0.01 ETH', color: 'bg-blue-500' },
    { id: 2, asset: 'SOL', symbol: 'SOL', apy: '7.2%', duration: '30 Days', min: '1 SOL', color: 'bg-purple-500' },
    { id: 3, asset: 'BNB', symbol: 'BNB', apy: '3.8%', duration: 'Flexible', min: '0.1 BNB', color: 'bg-amber-500' },
    { id: 4, asset: 'USDT', symbol: 'USDT', apy: '12.5%', duration: '60 Days', min: '10 USDT', color: 'bg-emerald-500' },
    { id: 5, asset: 'BTC', symbol: 'BTC', apy: '1.2%', duration: 'Flexible', min: '0.001 BTC', color: 'bg-orange-500' },
    { id: 6, asset: 'DOT', symbol: 'DOT', apy: '14.5%', duration: '90 Days', min: '5 DOT', color: 'bg-rose-500' },
  ];

  return (
    <div className="space-y-3 pb-8">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div>
          <h1 className="text-lg font-bold text-white tracking-tight">Earn & Staking</h1>
          <p className="text-[9px] font-bold text-slate-500 uppercase tracking-widest mt-0.5">Put your crypto to work and earn passive income</p>
        </div>
        <div className="flex items-center gap-2">
          <button className="p-1.5 bg-[#121212] border border-white/10 rounded-lg text-slate-400 hover:text-brand hover:border-brand/30 transition-all">
            <History size={16} />
          </button>
          <button className="px-3 py-1.5 bg-brand text-black text-[10px] font-bold rounded-lg hover:bg-brand-light transition-all shadow-lg shadow-brand/20">
            Auto-Invest
          </button>
        </div>
      </header>

      <div className="bg-[#121212] rounded-2xl p-4 text-white relative overflow-hidden shadow-2xl border border-white/10">
        <div className="absolute top-0 right-0 w-48 h-48 bg-brand/5 rounded-full blur-3xl -mr-24 -mt-24"></div>
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-brand/5 rounded-full blur-3xl -ml-24 -mb-24"></div>
        
        <div className="relative z-10">
          <div className="flex items-center gap-1.5 text-slate-500 mb-0.5">
            <span className="text-[9px] font-bold uppercase tracking-widest">Total Earned Balance</span>
            <Info size={12} className="hover:text-brand transition-colors cursor-help" />
          </div>
          
          <div className="flex flex-col md:flex-row md:items-end gap-2 mb-4">
            <h2 className="text-2xl md:text-3xl font-black tracking-tight text-white">₹1,24,500.00</h2>
            <div className="flex items-center gap-1 text-brand font-bold mb-1 text-[10px]">
              <TrendingUp size={12} />
              <span>+₹450.50 (Today)</span>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5">
            <div className="p-2.5 bg-white/5 rounded-lg border border-white/10 backdrop-blur-sm">
              <p className="text-[8px] font-bold text-slate-500 uppercase tracking-wider mb-0.5">Flexible</p>
              <p className="text-sm font-black text-white">₹45,000</p>
            </div>
            <div className="p-2.5 bg-white/5 rounded-lg border border-white/10 backdrop-blur-sm">
              <p className="text-[8px] font-bold text-slate-500 uppercase tracking-wider mb-0.5">Locked</p>
              <p className="text-sm font-black text-white">₹75,000</p>
            </div>
            <div className="p-2.5 bg-white/5 rounded-lg border border-white/10 backdrop-blur-sm">
              <p className="text-[8px] font-bold text-slate-500 uppercase tracking-wider mb-0.5">Auto-Invest</p>
              <p className="text-sm font-black text-white">₹4,500</p>
            </div>
            <div className="p-2.5 bg-brand rounded-lg flex items-center justify-center gap-1.5 cursor-pointer hover:bg-brand-light transition-all shadow-lg shadow-brand/20">
              <Plus size={16} className="text-black" />
              <span className="font-bold text-black text-xs">Stake Now</span>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-[#121212] rounded-xl border border-white/10 shadow-2xl overflow-hidden">
        <div className="p-2.5 border-b border-white/5 flex flex-wrap items-center gap-2.5">
          <div className="flex p-0.5 bg-white/5 rounded-lg border border-white/5">
            {(['EARN', 'STAKING', 'LIQUID'] as const).map(t => (
              <button 
                key={t}
                onClick={() => setActiveTab(t)}
                className={`px-4 py-1 font-bold text-[9px] rounded-md transition-all ${
                  activeTab === t ? 'bg-brand text-black shadow-lg shadow-brand/20' : 'text-slate-500 hover:text-white'
                }`}
              >
                {t}
              </button>
            ))}
          </div>

          <div className="flex-1 min-w-[120px] relative group">
            <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-brand transition-colors" size={12} />
            <input 
              type="text" 
              placeholder="Search assets..." 
              className="w-full pl-8 pr-3 py-1.5 bg-white/5 border border-white/10 rounded-lg focus:ring-4 focus:ring-brand/10 focus:border-brand outline-none text-[9px] font-bold text-white transition-all"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-white/5 text-slate-500 text-[8px] font-bold uppercase tracking-widest">
              <tr>
                <th className="px-4 py-2.5">Asset</th>
                <th className="px-4 py-2.5">Est. APY</th>
                <th className="px-4 py-2.5">Duration</th>
                <th className="px-4 py-2.5">Min. Amount</th>
                <th className="px-4 py-2.5 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {products.map(product => (
                <tr key={product.id} className="hover:bg-white/5 transition-colors group">
                  <td className="px-4 py-2.5">
                    <div className="flex items-center gap-2.5">
                      <div className={`w-7 h-7 rounded-lg flex items-center justify-center text-white font-bold text-[10px] shadow-lg ${product.color}`}>
                        {product.symbol.charAt(0)}
                      </div>
                      <div>
                        <p className="font-bold text-white text-[11px] group-hover:text-brand transition-colors">{product.asset}</p>
                        <p className="text-[8px] text-slate-500 font-bold uppercase tracking-tighter">{product.symbol}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-2.5">
                    <span className="text-sm font-black text-brand">{product.apy}</span>
                  </td>
                  <td className="px-4 py-2.5">
                    <span className="px-1.5 py-0.5 bg-white/5 text-slate-400 text-[7px] font-bold rounded border border-white/5 uppercase">{product.duration}</span>
                  </td>
                  <td className="px-4 py-2.5">
                    <span className="text-[9px] font-bold text-slate-300">{product.min}</span>
                  </td>
                  <td className="px-4 py-2.5 text-right">
                    <button className="px-4 py-1 bg-brand text-black font-bold text-[9px] rounded-md hover:bg-brand-light transition-all shadow-lg shadow-brand/20">
                      Subscribe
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

export default Staking;
