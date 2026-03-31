
import React from 'react';
import { 
  Users, 
  Gift, 
  Copy, 
  Share2, 
  TrendingUp, 
  ChevronRight, 
  Info, 
  Zap, 
  Rocket, 
  ShieldCheck, 
  CreditCard, 
  RefreshCw, 
  Settings2, 
  ChevronDown, 
  Maximize2, 
  MousePointer2, 
  Pencil, 
  Type, 
  Trash2, 
  CheckCircle2 
} from 'lucide-react';

const Referral: React.FC = () => {
  const referralCode = 'URMI-EX-2026';
  const referralLink = `https://urmi-exchange.com/register?ref=${referralCode}`;

  const stats = [
    { label: 'Total Friends', value: '124', icon: <Users size={20} />, color: 'bg-blue-50 text-blue-600' },
    { label: 'Total Rewards', value: '₹12,450', icon: <Gift size={20} />, color: 'bg-brand/10 text-brand' },
    { label: 'Pending Rewards', value: '₹450', icon: <Zap size={20} />, color: 'bg-amber-50 text-amber-600' },
    { label: 'Commission Rate', value: '20%', icon: <TrendingUp size={20} />, color: 'bg-indigo-50 text-indigo-600' },
  ];

  return (
    <div className="space-y-4 pb-8">
      <header>
        <h1 className="text-lg font-black text-white tracking-tight">Refer & Earn</h1>
        <p className="text-[9px] font-bold text-slate-500 uppercase tracking-widest mt-0.5">Invite your friends and earn up to 40% commission</p>
      </header>

      <div className="bg-brand-gradient p-4 rounded-[24px] shadow-xl text-white relative overflow-hidden border border-white/10">
        <div className="absolute top-0 right-0 w-48 h-48 bg-white/10 rounded-full -mr-24 -mt-24 blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/10 rounded-full -ml-24 -mb-24 blur-3xl"></div>
        
        <div className="relative z-10 space-y-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div className="space-y-0.5">
              <h2 className="text-xl font-black tracking-tight leading-tight">Invite Friends.<br/>Get Rewards.</h2>
              <p className="text-white/70 text-[10px] max-w-xs font-medium">Share your referral link with friends and get a piece of every trade they make for a lifetime.</p>
            </div>
            <div className="flex items-center gap-2">
              <div className="p-2.5 bg-black/20 backdrop-blur-md rounded-xl border border-white/10 text-center min-w-[80px]">
                <p className="text-[7px] text-white/50 font-bold uppercase tracking-widest mb-0.5">Friends</p>
                <p className="text-lg font-black">124</p>
              </div>
              <div className="p-2.5 bg-black/20 backdrop-blur-md rounded-xl border border-white/10 text-center min-w-[80px]">
                <p className="text-[7px] text-white/50 font-bold uppercase tracking-widest mb-0.5">Earned</p>
                <p className="text-lg font-black">₹12.4K</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
            <div className="p-2.5 bg-black/20 backdrop-blur-md border border-white/10 rounded-xl space-y-1.5">
              <p className="text-[7px] text-white/50 font-bold uppercase tracking-widest">Your Referral ID</p>
              <div className="flex items-center justify-between">
                <span className="text-base font-black text-white">{referralCode}</span>
                <button className="p-1 text-white hover:bg-white/10 rounded-md transition-all">
                  <Copy size={14} />
                </button>
              </div>
            </div>
            <div className="p-2.5 bg-black/20 backdrop-blur-md border border-white/10 rounded-xl space-y-1.5">
              <p className="text-[7px] text-white/50 font-bold uppercase tracking-widest">Your Referral Link</p>
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold text-white truncate mr-3">{referralLink}</span>
                <div className="flex items-center gap-1">
                  <button className="p-1 text-white hover:bg-white/10 rounded-md transition-all">
                    <Copy size={14} />
                  </button>
                  <button className="p-1 text-white hover:bg-white/10 rounded-md transition-all">
                    <Share2 size={14} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5">
        {stats.map((stat, idx) => (
          <div key={idx} className="p-3 bg-[#121212] rounded-xl border border-white/5 shadow-sm space-y-2.5">
            <div className={`p-1.5 rounded-lg w-fit ${stat.color.replace('bg-blue-50', 'bg-blue-500/10').replace('bg-brand/10', 'bg-brand/10').replace('bg-amber-50', 'bg-amber-500/10').replace('bg-indigo-50', 'bg-indigo-500/10')}`}>
              {stat.icon}
            </div>
            <div>
              <p className="text-[8px] text-slate-500 font-bold uppercase tracking-widest">{stat.label}</p>
              <p className="text-base font-black text-white tracking-tight">{stat.value}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-[#121212] rounded-2xl border border-white/5 shadow-sm overflow-hidden">
        <div className="p-3 border-b border-white/5 flex items-center justify-between">
          <h3 className="text-[11px] font-black text-white uppercase tracking-widest">Recent Referrals</h3>
          <button className="text-brand text-[9px] font-black hover:underline uppercase tracking-widest">View All</button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-white/5 text-slate-500 text-[8px] font-bold uppercase tracking-widest">
              <tr>
                <th className="px-4 py-2.5">Friend</th>
                <th className="px-4 py-2.5">Date Joined</th>
                <th className="px-4 py-2.5">Status</th>
                <th className="px-4 py-2.5 text-right">Commission Earned</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {[1, 2, 3, 4, 5].map(i => (
                <tr key={i} className="hover:bg-white/5 transition-colors group">
                  <td className="px-4 py-2.5">
                    <div className="flex items-center gap-2.5">
                      <div className="w-6 h-6 rounded-lg bg-white/5 flex items-center justify-center font-black text-brand text-[9px] border border-white/10">
                        U
                      </div>
                      <span className="font-black text-white text-[11px] tracking-tight">User_{i + 1000}</span>
                    </div>
                  </td>
                  <td className="px-4 py-2.5">
                    <span className="text-[10px] text-slate-500 font-bold">Mar {i + 10}, 2026</span>
                  </td>
                  <td className="px-4 py-2.5">
                    <span className="px-1.5 py-0.5 bg-brand/10 text-brand text-[7px] font-bold rounded uppercase tracking-widest">Active</span>
                  </td>
                  <td className="px-4 py-2.5 text-right">
                    <span className="text-[11px] font-black text-white tracking-tight">₹{(Math.random() * 500).toFixed(2)}</span>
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

export default Referral;
