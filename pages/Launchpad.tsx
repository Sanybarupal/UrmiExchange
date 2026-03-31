
import React from 'react';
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
  Trash2,
  Rocket,
  Timer,
  CheckCircle2
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const Launchpad: React.FC = () => {
  const projects = [
    { 
      id: 1, 
      name: 'EtherFlow', 
      symbol: 'EFL', 
      type: 'Launchpad', 
      status: 'Ongoing', 
      apy: '120%', 
      totalRaised: '1,200,000 USDT', 
      participants: '12,450', 
      color: 'bg-blue-500',
      description: 'The first decentralized liquidity protocol for Ethereum Layer 2 scaling solutions.'
    },
    { 
      id: 2, 
      name: 'SolanaX', 
      symbol: 'SOLX', 
      type: 'Launchpool', 
      status: 'Upcoming', 
      apy: '85%', 
      totalRaised: '500,000 USDT', 
      participants: '8,900', 
      color: 'bg-purple-500',
      description: 'Next-generation DEX on Solana with built-in AI trading bots and yield farming.'
    },
    { 
      id: 3, 
      name: 'BinanceAI', 
      symbol: 'BAI', 
      type: 'Launchpad', 
      status: 'Finished', 
      apy: '450%', 
      totalRaised: '2,500,000 USDT', 
      participants: '45,000', 
      color: 'bg-amber-500',
      description: 'AI-powered security layer for the BNB Smart Chain ecosystem.'
    },
  ];

  return (
    <div className="space-y-4 pb-8">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div>
          <h1 className="text-lg font-black text-white tracking-tight">Launchpad</h1>
          <p className="text-[9px] font-bold text-slate-500 uppercase tracking-widest mt-0.5">A token launch platform for transformative projects</p>
        </div>
        <div className="flex items-center gap-2">
          <button className="p-1.5 bg-white/5 border border-white/10 rounded-lg text-slate-400 hover:bg-white/10 transition-all">
            <History size={14} />
          </button>
          <button className="px-3 py-1.5 bg-brand text-black text-[9px] font-black rounded-lg hover:bg-brand-light transition-all shadow-lg shadow-brand/20 uppercase tracking-widest">
            Apply to Launch
          </button>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        <div className="p-3 bg-[#121212] rounded-xl border border-white/5 shadow-sm flex items-center gap-2.5">
          <div className="p-1.5 bg-brand/10 text-brand rounded-lg">
            <Rocket size={16} />
          </div>
          <div>
            <p className="text-[8px] text-slate-500 font-bold uppercase tracking-widest">Total Raised</p>
            <p className="text-base font-black text-white tracking-tight">$124.5M</p>
          </div>
        </div>
        <div className="p-3 bg-[#121212] rounded-xl border border-white/5 shadow-sm flex items-center gap-2.5">
          <div className="p-1.5 bg-brand/10 text-brand rounded-lg">
            <Users size={16} />
          </div>
          <div>
            <p className="text-[8px] text-slate-500 font-bold uppercase tracking-widest">Total Participants</p>
            <p className="text-base font-black text-white tracking-tight">3.2M</p>
          </div>
        </div>
        <div className="p-3 bg-[#121212] rounded-xl border border-white/5 shadow-sm flex items-center gap-2.5">
          <div className="p-1.5 bg-brand/10 text-brand rounded-lg">
            <CheckCircle2 size={16} />
          </div>
          <div>
            <p className="text-[8px] text-slate-500 font-bold uppercase tracking-widest">Projects Launched</p>
            <p className="text-base font-black text-white tracking-tight">84</p>
          </div>
        </div>
      </div>

      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-[11px] font-black text-white uppercase tracking-widest">Active Projects</h2>
          <div className="flex items-center gap-1">
            <button className="px-2.5 py-1 bg-brand text-black text-[8px] font-black rounded-md shadow-lg shadow-brand/20 uppercase tracking-widest">All</button>
            <button className="px-2.5 py-1 bg-white/5 border border-white/10 text-slate-500 text-[8px] font-bold rounded-md hover:bg-white/10 transition-all uppercase tracking-widest">Launchpad</button>
            <button className="px-2.5 py-1 bg-white/5 border border-white/10 text-slate-500 text-[8px] font-bold rounded-md hover:bg-white/10 transition-all uppercase tracking-widest">Launchpool</button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {projects.map(project => (
            <div key={project.id} className="bg-[#121212] rounded-2xl border border-white/5 shadow-sm overflow-hidden hover:shadow-xl hover:border-brand/30 transition-all group">
              <div className={`h-20 ${project.color} relative p-3 flex items-end opacity-80 group-hover:opacity-100 transition-opacity`}>
                <div className="absolute top-2 right-2 px-1.5 py-0.5 bg-black/40 backdrop-blur-md rounded text-white text-[7px] font-bold uppercase tracking-widest border border-white/10">
                  {project.type}
                </div>
                <div className="w-10 h-10 bg-[#121212] rounded-lg shadow-xl flex items-center justify-center text-base font-black text-white mb-[-20px] z-10 border-2 border-[#121212]">
                  {project.symbol.charAt(0)}
                </div>
              </div>
              <div className="p-3 pt-6 space-y-2.5">
                <div>
                  <h3 className="text-[13px] font-black text-white tracking-tight">{project.name}</h3>
                  <p className="text-[8px] text-slate-500 font-bold uppercase tracking-widest">{project.symbol}</p>
                </div>
                <p className="text-[10px] text-slate-400 leading-relaxed line-clamp-2 font-medium">
                  {project.description}
                </p>
                <div className="grid grid-cols-2 gap-2 py-2 border-y border-white/5">
                  <div>
                    <p className="text-[7px] text-slate-500 font-bold uppercase tracking-widest">Total Raised</p>
                    <p className="text-[10px] font-black text-white tracking-tight">{project.totalRaised}</p>
                  </div>
                  <div>
                    <p className="text-[7px] text-slate-500 font-bold uppercase tracking-widest">Participants</p>
                    <p className="text-[10px] font-black text-white tracking-tight">{project.participants}</p>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <div className={`flex items-center gap-1 px-1.5 py-0.5 rounded text-[7px] font-bold uppercase tracking-widest ${
                    project.status === 'Ongoing' ? 'bg-brand/10 text-brand' : 
                    project.status === 'Upcoming' ? 'bg-blue-500/10 text-blue-500' : 'bg-white/5 text-slate-500'
                  }`}>
                    <Timer size={9} />
                    {project.status}
                  </div>
                  <button className="text-brand-light text-[8px] font-black hover:underline flex items-center gap-1 uppercase tracking-widest">
                    Details <ChevronRight size={10} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Launchpad;
