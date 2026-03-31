
import React from 'react';
import { 
  User, 
  Shield, 
  Bell, 
  Lock, 
  Globe, 
  Smartphone, 
  ChevronRight, 
  LogOut,
  CreditCard,
  Eye,
  Settings as SettingsIcon
} from 'lucide-react';

const Settings: React.FC = () => {
  const sections = [
    {
      title: 'Account',
      items: [
        { icon: <User size={20} />, label: 'Profile Information', desc: 'Manage your personal details', path: '/Profile' },
        { icon: <CreditCard size={20} />, label: 'Payment Methods', desc: 'Add or remove payment options', path: '/Payment_Methods' },
        { icon: <Globe size={20} />, label: 'Language & Region', desc: 'English (US), INR', path: '/Placeholder' },
      ]
    },
    {
      title: 'Security',
      items: [
        { icon: <Shield size={20} />, label: 'Two-Factor Authentication', desc: 'Enhanced security for your account', path: '/My_Security' },
        { icon: <Lock size={20} />, label: 'Password', desc: 'Change your login password', path: '/Placeholder' },
        { icon: <Smartphone size={20} />, label: 'Device Management', desc: 'Manage devices logged into your account', path: '/Placeholder' },
      ]
    },
    {
      title: 'Preferences',
      items: [
        { icon: <Bell size={20} />, label: 'Notifications', desc: 'Manage your alert preferences', path: '/Notifications' },
        { icon: <Eye size={20} />, label: 'Appearance', desc: 'Light, Dark, and System themes', path: '/Placeholder' },
      ]
    }
  ];

  return (
    <div className="max-w-xl mx-auto space-y-6 pb-12">
      <header>
        <h1 className="text-xl font-bold text-white tracking-tight">Settings</h1>
        <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mt-0.5">Manage your account and preferences</p>
      </header>

      <div className="space-y-6">
        {sections.map((section, idx) => (
          <div key={idx} className="space-y-2">
            <h3 className="text-[9px] font-bold text-slate-500 uppercase tracking-widest px-4">{section.title}</h3>
            <div className="bg-[#121212] rounded-2xl border border-white/10 shadow-2xl overflow-hidden">
              {section.items.map((item, i) => (
                <button 
                  key={i} 
                  className="w-full flex items-center justify-between p-3.5 hover:bg-white/5 transition-all border-b border-white/5 last:border-0 group"
                >
                  <div className="flex items-center gap-3.5">
                    <div className="p-2 bg-white/5 text-slate-500 group-hover:text-brand group-hover:bg-brand/10 rounded-xl transition-all">
                      {item.icon}
                    </div>
                    <div className="text-left">
                      <p className="text-xs font-bold text-white group-hover:text-brand transition-colors">{item.label}</p>
                      <p className="text-[9px] text-slate-500 font-bold uppercase tracking-tighter">{item.desc}</p>
                    </div>
                  </div>
                  <ChevronRight size={16} className="text-slate-700 group-hover:text-brand group-hover:translate-x-1 transition-all" />
                </button>
              ))}
            </div>
          </div>
        ))}

        <button className="w-full flex items-center justify-center gap-2 p-3 bg-rose-500/10 text-rose-500 font-bold rounded-xl hover:bg-rose-500/20 transition-all text-xs border border-rose-500/20">
          <LogOut size={18} />
          <span>Log Out</span>
        </button>
      </div>
    </div>
  );
};

export default Settings;
