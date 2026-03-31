
import React, { useState } from 'react';
import { useMarket } from '../context/MarketContext.tsx';
import { Search, ArrowUpRight, ArrowDownRight, ArrowUpDown, Star, TrendingUp, Clock, Zap, RefreshCw, Info } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';

const Market: React.FC = () => {
  const { marketData, isLoading, error, refreshData } = useMarket();
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTab, setActiveTab] = useState('All');
  const [sortConfig, setSortConfig] = useState<{ key: string, direction: 'asc' | 'desc' } | null>(null);
  const navigate = useNavigate();

  const tabs = ['All', 'Favorites', 'Spot', 'Futures', 'New Listings'];

  const filteredData = marketData.filter(asset => 
    asset.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    asset.symbol.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleSort = (key: string) => {
    let direction: 'asc' | 'desc' = 'asc';
    if (sortConfig && sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
  };

  const sortedData = [...filteredData].sort((a, b) => {
    if (!sortConfig) return 0;
    const { key, direction } = sortConfig;
    
    // @ts-ignore
    if (a[key] < b[key]) return direction === 'asc' ? -1 : 1;
    // @ts-ignore
    if (a[key] > b[key]) return direction === 'asc' ? 1 : -1;
    return 0;
  });

  if (isLoading && marketData.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-4">
        <div className="w-12 h-12 border-4 border-brand/20 border-t-brand rounded-full animate-spin"></div>
        <p className="text-slate-400 font-bold animate-pulse">Fetching real-time market data...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6 pb-8">
      {/* Market Header Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {[
          { label: '24h Volume', value: '$84.2B', change: '+12.4%', icon: <TrendingUp className="text-brand" /> },
          { label: 'Market Cap', value: '$2.45T', change: '-2.1%', icon: <Zap className="text-amber-500" /> },
          { label: 'Active Traders', value: '12.8M', change: '+5.2%', icon: <Clock className="text-brand" /> },
        ].map((stat, i) => (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            key={i} 
            className="bg-[#121212] p-4 rounded-xl border border-white/10 shadow-sm hover:border-brand/30 transition-all group"
          >
            <div className="flex items-center justify-between mb-2">
              <div className="p-2 bg-white/5 rounded-lg group-hover:scale-110 transition-transform">
                {stat.icon}
              </div>
              <span className={`text-[10px] font-bold px-2 py-1 rounded-lg ${stat.change.startsWith('+') ? 'bg-brand/10 text-brand-light' : 'bg-rose-500/10 text-rose-400'}`}>
                {stat.change}
              </span>
            </div>
            <p className="text-slate-400 text-xs font-medium">{stat.label}</p>
            <h3 className="text-xl font-bold text-white mt-1 tracking-tight">{stat.value}</h3>
          </motion.div>
        ))}
      </div>

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-1.5 p-1 bg-white/5 rounded-xl w-fit border border-white/5">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded-lg text-sm font-bold transition-all ${
                activeTab === tab 
                ? 'bg-brand text-black shadow-lg shadow-brand/20' 
                : 'text-slate-400 hover:text-white'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <button 
            onClick={() => refreshData()}
            className="p-3 bg-[#121212] border border-white/10 rounded-2xl text-slate-400 hover:text-brand hover:border-brand/30 transition-all active:rotate-180 duration-500"
            title="Refresh Market"
          >
            <RefreshCw size={18} className={isLoading ? 'animate-spin' : ''} />
          </button>
          <div className="relative group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-brand transition-colors" size={18} />
            <input
              type="text"
              placeholder="Search assets..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-12 pr-6 py-3 w-full md:w-80 bg-[#121212] border border-white/10 rounded-2xl focus:ring-4 focus:ring-brand/10 focus:border-brand outline-none transition-all shadow-sm text-white"
            />
          </div>
        </div>
      </div>

      {error && (
        <div className="bg-amber-500/10 border border-amber-500/20 p-4 rounded-2xl flex items-center gap-3 text-amber-400 text-xs font-bold">
          <Info size={16} />
          {error}
        </div>
      )}

      <div className="bg-[#121212] rounded-2xl border border-white/10 shadow-sm overflow-hidden">
        {/* Desktop Table View */}
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-white/10">
                <th className="px-4 py-3 text-slate-500 text-[10px] font-bold uppercase tracking-wider">
                  <div className="flex items-center gap-2 cursor-pointer hover:text-white transition-colors" onClick={() => handleSort('name')}>
                    Asset <ArrowUpDown size={14} />
                  </div>
                </th>
                <th className="px-4 py-3 text-slate-500 text-[10px] font-bold uppercase tracking-wider">
                  <div className="flex items-center gap-2 cursor-pointer hover:text-white transition-colors" onClick={() => handleSort('price')}>
                    Price <ArrowUpDown size={14} />
                  </div>
                </th>
                <th className="px-4 py-3 text-slate-500 text-[10px] font-bold uppercase tracking-wider">
                  <div className="flex items-center gap-2 cursor-pointer hover:text-white transition-colors" onClick={() => handleSort('change24h')}>
                    24h Change <ArrowUpDown size={14} />
                  </div>
                </th>
                <th className="px-4 py-3 text-slate-500 text-[10px] font-bold uppercase tracking-wider hidden lg:table-cell">Market Cap</th>
                <th className="px-4 py-3 text-slate-500 text-[10px] font-bold uppercase tracking-wider hidden xl:table-cell">Volume (24h)</th>
                <th className="px-4 py-3 text-slate-500 text-[10px] font-bold uppercase tracking-wider text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              {sortedData.map((asset, i) => (
                <motion.tr 
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  key={asset.id} 
                  className="hover:bg-white/5 transition-all group cursor-pointer"
                >
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <button className="text-slate-600 hover:text-amber-400 transition-colors">
                        <Star size={16} />
                      </button>
                      <div className="w-8 h-8 rounded-xl flex items-center justify-center text-white font-bold shadow-lg shadow-black/20 text-xs" style={{ backgroundColor: asset.color }}>
                        {asset.symbol.charAt(0)}
                      </div>
                      <div>
                        <p className="font-bold text-white text-sm">{asset.name}</p>
                        <p className="text-[9px] text-slate-500 font-bold uppercase tracking-wider">{asset.symbol} / USDT</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 font-bold text-white text-sm">
                    ${asset.price.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                  </td>
                  <td className="px-4 py-3">
                    <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[10px] font-bold ${
                      asset.change24h >= 0 ? 'bg-brand/10 text-brand-light' : 'bg-rose-500/10 text-rose-400'
                    }`}>
                      {asset.change24h >= 0 ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
                      {Math.abs(asset.change24h).toFixed(2)}%
                    </span>
                  </td>
                  <td className="px-4 py-3 hidden lg:table-cell text-slate-400 font-medium text-xs">
                    ${(asset.price * 1000000).toLocaleString('en-US', { notation: 'compact', compactDisplay: 'short' })}
                  </td>
                  <td className="px-4 py-3 hidden xl:table-cell text-slate-400 font-medium text-xs">
                    ${(asset.price * 50000).toLocaleString('en-US', { notation: 'compact', compactDisplay: 'short' })}
                  </td>
                  <td className="px-4 py-3 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <Link 
                        to={`/trade/${asset.symbol}`}
                        className="px-4 py-1.5 bg-brand text-black font-bold text-[10px] rounded-lg hover:bg-brand-light hover:scale-105 transition-all shadow-lg shadow-brand/20 active:scale-95"
                      >
                        Trade
                      </Link>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile List View */}
        <div className="md:hidden divide-y divide-white/10">
          {sortedData.map((asset, i) => (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              key={asset.id}
              className="p-4 flex items-center justify-between hover:bg-white/5 transition-all active:bg-white/10"
              onClick={() => navigate(`/trade/${asset.symbol}`)}
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center text-white font-bold shadow-lg shadow-black/20 text-sm" style={{ backgroundColor: asset.color }}>
                  {asset.symbol.charAt(0)}
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <p className="font-bold text-white text-sm">{asset.name}</p>
                    <span className="text-[8px] text-slate-500 font-bold uppercase tracking-widest bg-white/5 px-1 rounded">Spot</span>
                  </div>
                  <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">{asset.symbol} / USDT</p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-black text-white text-sm">
                  ${asset.price.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                </p>
                <div className={`flex items-center justify-end gap-1 text-[10px] font-bold mt-0.5 ${
                  asset.change24h >= 0 ? 'text-brand-light' : 'text-rose-400'
                }`}>
                  {asset.change24h >= 0 ? <ArrowUpRight size={10} /> : <ArrowDownRight size={10} />}
                  {Math.abs(asset.change24h).toFixed(2)}%
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {sortedData.length === 0 && (
          <div className="p-20 text-center">
            <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="text-slate-600" size={24} />
            </div>
            <h3 className="text-white font-bold">No assets found</h3>
            <p className="text-slate-500 text-sm mt-1">Try searching for a different coin or symbol.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Market;
