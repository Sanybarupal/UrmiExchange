
import React, { useState } from 'react';
import { useUser } from '../context/UserContext.tsx';
import { ClipboardList, CheckCircle2, Search, Filter, Download, ExternalLink, Calendar, ArrowUpDown } from 'lucide-react';
import { motion } from 'motion/react';

const Orders: React.FC = () => {
  const { orders } = useUser();
  const [activeTab, setActiveTab] = useState<'OPEN' | 'HISTORY' | 'TRADES'>('HISTORY');
  const [searchTerm, setSearchTerm] = useState('');

  const tabs = [
    { id: 'OPEN', label: 'Open Orders (0)' },
    { id: 'HISTORY', label: 'Order History' },
    { id: 'TRADES', label: 'Trade History' }
  ];

  const filteredOrders = orders.filter(order => 
    order.asset.toLowerCase().includes(searchTerm.toLowerCase()) ||
    order.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-3 pb-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div>
          <h1 className="text-lg font-bold text-white tracking-tight">Trade Orders</h1>
          <p className="text-slate-500 text-[9px] font-bold uppercase tracking-widest mt-0.5">Manage and track your trading activity</p>
        </div>
        <div className="flex items-center gap-2">
          <button className="px-3 py-1.5 bg-[#121212] border border-white/10 rounded-lg text-[9px] font-bold text-slate-400 hover:text-brand-light hover:border-brand/30 transition-all shadow-sm flex items-center gap-1.5">
            <Download size={12} /> Export
          </button>
          <button className="px-3 py-1.5 bg-brand text-black rounded-lg text-[9px] font-bold hover:bg-brand-light transition-all shadow-lg shadow-brand/20 active:scale-95">
            New Trade
          </button>
        </div>
      </div>

      <div className="bg-[#121212] rounded-xl border border-white/10 shadow-2xl overflow-hidden">
        <div className="p-3 border-b border-white/5 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div className="flex items-center gap-1 p-0.5 bg-white/5 rounded-lg border border-white/5 w-fit">
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`px-3 py-1 rounded-md text-[9px] font-bold transition-all ${
                  activeTab === tab.id ? 'bg-brand text-black shadow-lg shadow-brand/20' : 'text-slate-500 hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="relative group">
              <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-brand-light transition-colors" size={12} />
              <input 
                type="text" 
                placeholder="Search..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-8 pr-3 py-1.5 bg-white/5 border border-white/10 rounded-lg text-[9px] font-bold text-white focus:ring-4 focus:ring-brand/10 focus:border-brand outline-none transition-all w-full md:w-40"
              />
            </div>
            <button className="p-1.5 bg-white/5 text-slate-500 hover:text-brand rounded-lg transition-all border border-white/10">
              <Filter size={14} />
            </button>
            <button className="p-1.5 bg-white/5 text-slate-500 hover:text-brand rounded-lg transition-all border border-white/10">
              <Calendar size={14} />
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="text-[8px] font-bold text-slate-500 uppercase tracking-widest border-b border-white/5 bg-white/5">
                <th className="px-4 py-2.5">Date / ID</th>
                <th className="px-4 py-2.5">Pair</th>
                <th className="px-4 py-2.5">Type</th>
                <th className="px-4 py-2.5">Price</th>
                <th className="px-4 py-2.5">Amount</th>
                <th className="px-4 py-2.5">Total</th>
                <th className="px-4 py-2.5">Status</th>
                <th className="px-4 py-2.5 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {filteredOrders.length > 0 ? (
                filteredOrders.map((order, i) => (
                  <motion.tr 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                    key={order.id} 
                    className="hover:bg-white/5 transition-colors group"
                  >
                    <td className="px-4 py-3">
                      <p className="text-[9px] font-bold text-white">{new Date(order.timestamp).toLocaleDateString()}</p>
                      <p className="text-[8px] text-slate-500 font-mono mt-0.5 tracking-tighter">#{order.id.substring(0, 8)}</p>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-1.5">
                        <div className="w-5 h-5 rounded-md bg-brand/10 flex items-center justify-center text-brand-light font-bold text-[8px] border border-brand/20">
                          {order.asset.charAt(0)}
                        </div>
                        <span className="text-[9px] font-bold text-white">{order.asset}/USDT</span>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <span className={`text-[8px] font-black uppercase tracking-wider ${
                        order.type === 'BUY' ? 'text-brand-light' : 'text-rose-400'
                      }`}>
                        {order.type}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-[9px] font-bold text-white">
                      ${order.price.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                    </td>
                    <td className="px-4 py-3 text-[9px] font-bold text-white">
                      {order.amount.toLocaleString()} {order.asset}
                    </td>
                    <td className="px-4 py-3 text-[9px] font-bold text-white">
                      ${order.total.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-1 text-brand-light text-[8px] font-bold uppercase tracking-wider">
                        <div className="w-1 h-1 rounded-full bg-brand-light animate-pulse"></div>
                        Filled
                      </div>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <button className="text-brand-light hover:text-brand font-bold text-[8px] uppercase tracking-wider flex items-center gap-1 ml-auto opacity-0 group-hover:opacity-100 transition-opacity">
                        Details <ExternalLink size={8} />
                      </button>
                    </td>
                  </motion.tr>
                ))
              ) : (
                <tr>
                  <td colSpan={8} className="px-4 py-12 text-center">
                    <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-3">
                      <ClipboardList size={20} className="text-slate-700" />
                    </div>
                    <h3 className="text-white font-bold text-xs">No orders found</h3>
                    <p className="text-slate-500 text-[9px] mt-1">You haven't placed any orders yet.</p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Orders;
