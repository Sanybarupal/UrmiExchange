
import React from 'react';
import { useAuth } from '../context/AuthContext.tsx';
import { 
  Shield, Smartphone, Globe, Bell, Trash2, User, 
  Mail, CheckCircle2, ChevronRight, Lock, Eye, 
  Key, LogOut, Verified, ShieldCheck, CreditCard
} from 'lucide-react';
import { motion } from 'motion/react';

const Profile: React.FC = () => {
  const { user, logout } = useAuth();

  const securityItems = [
    { icon: <Smartphone size={20} />, title: 'Two-Factor Authentication (2FA)', status: 'Enabled', desc: 'Secure your account with a secondary verification method.' },
    { icon: <Key size={20} />, title: 'Login Password', status: 'Last changed 2 months ago', desc: 'Regularly update your password to maintain security.' },
    { icon: <ShieldCheck size={20} />, title: 'Identity Verification', status: 'Verified Plus', desc: 'Complete KYC to increase your withdrawal limits.' },
    { icon: <CreditCard size={20} />, title: 'Payment Methods', status: '2 Linked', desc: 'Manage your bank accounts and cards for P2P trading.' }
  ];

  const preferenceItems = [
    { icon: <Bell size={20} />, title: 'Notifications', desc: 'Manage alerts for trades, deposits, and security.' },
    { icon: <Globe size={20} />, title: 'Language & Currency', desc: 'Set your preferred language and display currency.' },
    { icon: <Eye size={20} />, title: 'Privacy Settings', desc: 'Control who can see your profile and activity.' }
  ];

  return (
    <div className="max-w-5xl mx-auto space-y-4 pb-12 text-white">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-white tracking-tight">Account Center</h1>
          <p className="text-white/40 text-xs font-medium">Manage your personal information, security, and preferences.</p>
        </div>
        <button 
          onClick={logout}
          className="px-4 py-2 bg-white/5 border border-white/5 rounded-lg text-[10px] font-bold text-rose-500 hover:bg-rose-500/10 transition-all shadow-sm flex items-center gap-1.5 w-fit active:scale-95"
        >
          <LogOut size={12} /> Sign Out
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Left Column: Profile Summary */}
        <div className="lg:col-span-4 space-y-4">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-[#121212] p-6 rounded-3xl border border-white/5 shadow-sm text-center relative overflow-hidden"
          >
            <div className="absolute top-0 left-0 w-full h-16 bg-brand/5"></div>
            <div className="relative">
              <div className="w-20 h-20 rounded-full bg-brand p-1 mx-auto mb-4 shadow-xl shadow-brand/20">
                <div className="w-full h-full rounded-full bg-[#121212] flex items-center justify-center text-brand font-black text-3xl border-4 border-[#121212]">
                  {user?.name?.charAt(0)}
                </div>
              </div>
              <h3 className="font-bold text-white text-xl tracking-tight">{user?.name}</h3>
              <div className="flex items-center justify-center gap-1 text-white/40 text-xs font-medium mt-0.5">
                <Mail size={12} /> {user?.email}
              </div>
              
              <div className="mt-6 grid grid-cols-2 gap-2">
                <div className="p-3 bg-white/5 rounded-xl border border-white/5">
                  <p className="text-[9px] font-bold text-white/30 uppercase tracking-wider mb-0.5">Status</p>
                  <div className="flex items-center justify-center gap-1 text-brand font-bold text-[10px]">
                    <Verified size={12} /> Verified
                  </div>
                </div>
                <div className="p-3 bg-white/5 rounded-xl border border-white/5">
                  <p className="text-[9px] font-bold text-white/30 uppercase tracking-wider mb-0.5">Level</p>
                  <p className="text-brand font-bold text-[10px]">VIP 1</p>
                </div>
              </div>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-brand p-6 rounded-3xl text-black shadow-xl shadow-brand/20 relative overflow-hidden group"
          >
            <div className="absolute -right-8 -bottom-8 w-32 h-32 bg-white/20 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-700"></div>
            <h4 className="font-bold text-base mb-1.5 relative">Refer & Earn</h4>
            <p className="text-black/60 text-[10px] mb-4 relative">Invite your friends and earn up to 40% commission on every trade they make.</p>
            <button className="w-full py-2 bg-black text-brand rounded-lg text-[10px] font-bold hover:bg-black/80 transition-all relative active:scale-95">
              Invite Friends
            </button>
          </motion.div>
        </div>

        {/* Right Column: Settings */}
        <div className="lg:col-span-8 space-y-4">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-[#121212] rounded-3xl border border-white/5 shadow-sm overflow-hidden"
          >
            <div className="p-4 border-b border-white/5">
              <h3 className="font-bold text-white text-base flex items-center gap-1.5">
                <Shield size={18} className="text-brand" /> Security Settings
              </h3>
            </div>
            <div className="divide-y divide-white/5">
              {securityItems.map((item, i) => (
                <div key={i} className="p-4 flex items-center justify-between hover:bg-white/[0.02] transition-colors group cursor-pointer">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-white/5 text-white/40 rounded-xl flex items-center justify-center group-hover:bg-brand/10 group-hover:text-brand transition-all">
                      {item.icon}
                    </div>
                    <div>
                      <p className="font-bold text-white text-[13px]">{item.title}</p>
                      <p className="text-[10px] text-white/40 mt-0.5">{item.desc}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-[8px] font-bold text-brand bg-brand/10 px-2 py-0.5 rounded-md uppercase tracking-wider">
                      {item.status}
                    </span>
                    <ChevronRight size={14} className="text-white/20 group-hover:text-brand transition-all" />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-[#121212] rounded-3xl border border-white/5 shadow-sm overflow-hidden"
          >
            <div className="p-4 border-b border-white/5">
              <h3 className="font-bold text-white text-base flex items-center gap-1.5">
                <Globe size={18} className="text-brand" /> Preferences
              </h3>
            </div>
            <div className="divide-y divide-white/5">
              {preferenceItems.map((item, i) => (
                <div key={i} className="p-4 flex items-center justify-between hover:bg-white/[0.02] transition-colors group cursor-pointer">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-white/5 text-white/40 rounded-xl flex items-center justify-center group-hover:bg-brand/10 group-hover:text-brand transition-all">
                      {item.icon}
                    </div>
                    <div>
                      <p className="font-bold text-white text-[13px]">{item.title}</p>
                      <p className="text-[10px] text-white/40 mt-0.5">{item.desc}</p>
                    </div>
                  </div>
                  <ChevronRight size={14} className="text-white/20 group-hover:text-brand transition-all" />
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-rose-500/5 rounded-3xl p-6 border border-rose-500/10"
          >
             <div className="flex items-center gap-3 mb-3">
               <div className="w-10 h-10 bg-rose-500/10 text-rose-500 rounded-xl flex items-center justify-center">
                 <Trash2 size={20} />
               </div>
               <div>
                 <p className="font-bold text-rose-500 text-sm">Danger Zone</p>
                 <p className="text-[10px] text-rose-500/60 font-medium">Irreversible actions on your account</p>
               </div>
             </div>
             <p className="text-xs text-rose-500/40 mb-6 max-w-lg">Once you delete your account, all your data, assets, and history will be permanently removed. This action cannot be undone.</p>
             <button className="px-6 py-2 bg-rose-600 text-white font-bold text-[10px] rounded-lg hover:bg-rose-700 transition-all shadow-lg shadow-rose-900/20 active:scale-95 uppercase tracking-widest">
               Delete Account Permanently
             </button>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
