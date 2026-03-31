
import React from 'react';
import { 
  Bell, 
  Info, 
  CheckCircle2, 
  AlertCircle, 
  Clock, 
  Trash2, 
  Settings2, 
  ChevronRight, 
  TrendingUp, 
  Zap, 
  Rocket, 
  ShieldCheck, 
  CreditCard, 
  Users, 
  RefreshCw, 
  Settings as SettingsIcon, 
  ChevronDown, 
  Maximize2, 
  MousePointer2, 
  Pencil, 
  Type, 
  Trash2 as TrashIcon
} from 'lucide-react';

const Notifications: React.FC = () => {
  const notifications = [
    { 
      id: 1, 
      type: 'info', 
      title: 'New Listing: SOLX', 
      desc: 'SolanaX (SOLX) is now available for trading on the SOL/USDT pair.', 
      time: '2 mins ago', 
      icon: <Rocket size={20} />, 
      color: 'bg-blue-50 text-blue-600' 
    },
    { 
      id: 2, 
      type: 'success', 
      title: 'Trade Executed', 
      desc: 'Your buy order for 0.5 BTC has been filled at $64,250.00.', 
      time: '1 hour ago', 
      icon: <CheckCircle2 size={20} />, 
      color: 'bg-brand/10 text-brand-light' 
    },
    { 
      id: 3, 
      type: 'warning', 
      title: 'Security Alert', 
      desc: 'New login detected from a new device in Mumbai, India.', 
      time: '3 hours ago', 
      icon: <AlertCircle size={20} />, 
      color: 'bg-amber-50 text-amber-600' 
    },
    { 
      id: 4, 
      type: 'info', 
      title: 'Earn Rewards', 
      desc: 'You have earned 0.0025 ETH from your staking rewards today.', 
      time: '5 hours ago', 
      icon: <Zap size={20} />, 
      color: 'bg-indigo-50 text-indigo-600' 
    },
    { 
      id: 5, 
      type: 'info', 
      title: 'Price Alert: BTC', 
      desc: 'Bitcoin has crossed the $65,000.00 mark. Check the market now.', 
      time: 'Yesterday', 
      icon: <TrendingUp size={20} />, 
      color: 'bg-purple-50 text-purple-600' 
    },
  ];

  return (
    <div className="max-w-xl mx-auto space-y-4 pb-8">
      <header className="flex items-center justify-between px-1">
        <div>
          <h1 className="text-lg font-black text-white tracking-tight">Notifications</h1>
          <p className="text-[9px] font-bold text-slate-500 uppercase tracking-widest mt-0.5">Stay updated with your account activity</p>
        </div>
        <div className="flex items-center gap-1.5">
          <button className="p-1.5 bg-white/5 border border-white/5 rounded-lg text-slate-400 hover:bg-white/10 transition-all">
            <Trash2 size={14} />
          </button>
          <button className="p-1.5 bg-white/5 border border-white/5 rounded-lg text-slate-400 hover:bg-white/10 transition-all">
            <Settings2 size={14} />
          </button>
        </div>
      </header>

      <div className="space-y-2">
        {notifications.map(notif => (
          <div 
            key={notif.id} 
            className="bg-[#121212] p-2.5 rounded-xl border border-white/5 shadow-sm flex gap-2.5 hover:shadow-lg hover:border-brand/30 transition-all group cursor-pointer relative overflow-hidden"
          >
            <div className={`p-1.5 rounded-lg shrink-0 h-fit ${notif.color.replace('bg-blue-50', 'bg-blue-500/10').replace('bg-brand/10', 'bg-brand/10').replace('bg-amber-50', 'bg-amber-500/10').replace('bg-indigo-50', 'bg-indigo-500/10').replace('bg-purple-50', 'bg-purple-500/10')}`}>
              {notif.icon}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between mb-0.5">
                <h3 className="text-[12px] font-black text-white tracking-tight">{notif.title}</h3>
                <span className="text-[8px] text-slate-500 font-bold uppercase tracking-widest">{notif.time}</span>
              </div>
              <p className="text-[10px] text-slate-400 leading-relaxed font-medium line-clamp-1">{notif.desc}</p>
            </div>
            <div className="flex items-center">
              <ChevronRight size={14} className="text-slate-600 group-hover:text-brand-light group-hover:translate-x-0.5 transition-all" />
            </div>
          </div>
        ))}
      </div>

      <button className="w-full py-2.5 bg-white/5 text-slate-500 font-black text-[9px] rounded-xl hover:bg-white/10 transition-all uppercase tracking-widest border border-white/5">
        Load More Activity
      </button>
    </div>
  );
};

export default Notifications;
