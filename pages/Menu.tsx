
import React, { useState, useMemo, useRef } from 'react';
import { Link } from 'react-router-dom';
import { 
  Search, 
  ChevronRight, 
  CreditCard, 
  ArrowRightLeft, 
  TrendingUp, 
  Wallet as WalletIcon, 
  Users, 
  Zap, 
  Rocket, 
  ShieldCheck, 
  Settings as SettingsIcon, 
  Globe, 
  Smartphone, 
  Coins,
  DollarSign,
  BarChart2,
  PieChart,
  Repeat,
  MessageSquare,
  Bell,
  Gift,
  Star,
  Layers,
  Activity,
  User,
  Lock,
  FileText,
  Bot,
  ArrowUpRight,
  LayoutGrid,
  HelpCircle
} from 'lucide-react';

interface ServiceItem {
  title: string;
  path: string;
  desc: string;
  icon: React.ReactNode;
  isHot?: boolean;
  isNew?: boolean;
}

interface ServiceCategory {
  id: string;
  name: string;
  items: ServiceItem[];
}

const Menu: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('trade');
  
  const categories: ServiceCategory[] = useMemo(() => [
    {
      id: 'trade',
      name: 'Trade',
      items: [
        { title: 'Spot Trading', path: '/Trade', desc: 'Trade crypto with advanced tools', icon: <BarChart2 size={20} />, isHot: true },
        { title: 'Margin Trading', path: '/Margin_Wallet', desc: 'Magnify your profits with leverage', icon: <TrendingUp size={20} /> },
        { title: 'Trading Bot', path: '/Tradingbots', desc: 'Earn passive income 24/7', icon: <Bot size={20} />, isNew: true },
        { title: 'Convert', path: '/Convert', desc: 'Zero fees, instant conversion', icon: <Repeat size={20} /> },
      ]
    },
    {
      id: 'derivatives',
      name: 'Derivatives',
      items: [
        { title: 'Futures Classic', path: '/Future_Chart', desc: 'Up to 100x leverage', icon: <Activity size={20} /> },
        { title: 'Futures Lite', path: '/Future_Chart', desc: 'Easiest way to trade futures', icon: <Zap size={20} /> },
        { title: 'Leveraged Tokens', path: '/Trade', desc: 'No liquidation risk', icon: <Layers size={20} /> },
      ]
    },
    {
      id: 'earn',
      name: 'Earn',
      items: [
        { title: 'Staking', path: '/Staking', desc: 'Stake assets to earn rewards', icon: <Zap size={20} />, isHot: true },
        { title: 'Savings', path: '/Staking', desc: 'Flexible and fixed terms', icon: <PieChart size={20} /> },
        { title: 'Launchpad', path: '/launchpad', desc: 'New token launch platform', icon: <Rocket size={20} /> },
        { title: 'Cloud Mining', path: '/Placeholder', desc: 'Mine crypto without hardware', icon: <Smartphone size={20} /> },
      ]
    },
    {
      id: 'wallet',
      name: 'Wallet',
      items: [
        { title: 'Overview', path: '/Wallet', desc: 'All your assets in one place', icon: <WalletIcon size={20} /> },
        { title: 'Transfer', path: '/Transfer', desc: 'Move assets between accounts', icon: <ArrowRightLeft size={20} />, isHot: true },
        { title: 'Funding Account', path: '/Funding_Wallet', desc: 'For P2P and transfers', icon: <CreditCard size={20} /> },
        { title: 'Trading Account', path: '/Spot_Wallet', desc: 'For spot and margin trading', icon: <PieChart size={20} /> },
        { title: 'Futures Account', path: '/Future_Wallets', desc: 'For futures trading', icon: <Activity size={20} /> },
      ]
    },
    {
      id: 'account',
      name: 'Account & Security',
      items: [
        { title: 'Account Payment', path: '/AccountPayment', desc: 'Manage your payment methods', icon: <CreditCard size={20} /> },
        { title: 'Activity', path: '/Activity', desc: 'View your account activity logs', icon: <Activity size={20} /> },
        { title: 'Security Settings', path: '/Security', desc: 'Protect your account with 2FA', icon: <Lock size={20} />, isHot: true },
        { title: 'Identity Verification', path: '/Kyc', desc: 'Complete KYC for higher limits', icon: <User size={20} /> },
      ]
    }
  ], []);

  const filteredCategories = categories.map(cat => ({
    ...cat,
    items: cat.items.filter(item => 
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.desc.toLowerCase().includes(searchQuery.toLowerCase())
    )
  })).filter(cat => cat.items.length > 0);

  const scrollToCategory = (id: string) => {
    setActiveCategory(id);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="flex flex-col gap-4 pb-12">
      {/* Main Content */}
      <div className="flex-1 space-y-6">
        <header className="space-y-3">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
            <h1 className="text-xl font-black text-white tracking-tight">All Services</h1>
            <div className="relative w-full md:w-64 group">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-brand-light transition-colors" size={14} />
              <input 
                type="text" 
                placeholder="Search services..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-3 py-1.5 bg-[#121212] border border-white/10 rounded-xl focus:ring-4 focus:ring-brand/10 focus:border-brand outline-none text-[11px] font-bold text-white transition-all"
              />
            </div>
          </div>
        </header>

        <div className="space-y-8">
          {filteredCategories.map(category => (
            <section key={category.id} id={category.id} className="scroll-mt-20 space-y-3">
              <div className="flex items-center gap-2.5">
                <h2 className="text-base font-bold text-white">{category.name}</h2>
                <div className="h-px flex-1 bg-white/5"></div>
              </div>
              
              <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-2 md:gap-3">
                {category.items.map(item => (
                  <Link 
                    key={item.title} 
                    to={item.path}
                    className="flex flex-col md:flex-row items-start md:items-center gap-2 md:gap-2.5 p-2.5 md:p-3 bg-[#121212] rounded-xl border border-white/5 hover:border-brand/30 hover:shadow-xl hover:shadow-brand/5 transition-all group relative"
                  >
                    <div className="p-1.5 md:p-2 bg-white/5 text-slate-500 group-hover:bg-brand/10 group-hover:text-brand-light rounded-lg transition-all">
                      {item.icon}
                    </div>
                    <div className="space-y-0.5">
                      <div className="flex items-center gap-1.5">
                        <h3 className="text-[10px] md:text-[11px] font-bold text-white group-hover:text-brand-light transition-colors truncate">
                          {item.title}
                        </h3>
                        {item.isHot && (
                          <span className="px-1 py-0.5 bg-brand text-black text-[5px] md:text-[6px] font-black rounded uppercase tracking-tighter">Hot</span>
                        )}
                      </div>
                      <p className="hidden md:block text-[9px] text-slate-500 font-medium leading-tight group-hover:text-slate-400 transition-colors line-clamp-1">
                        {item.desc}
                      </p>
                    </div>
                    <ArrowUpRight size={10} className="absolute top-2 md:top-2.5 right-2 md:right-2.5 text-slate-700 group-hover:text-brand-light transition-all opacity-0 group-hover:opacity-100" />
                  </Link>
                ))}
              </div>
            </section>
          ))}
        </div>

        {/* Support Section */}
        <div className="bg-[#121212] rounded-2xl p-4 flex flex-col md:flex-row items-center justify-between gap-4 border border-white/5 shadow-2xl">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center text-brand-light shadow-sm border border-white/5">
              <MessageSquare size={20} />
            </div>
            <div>
              <h3 className="text-sm font-bold text-white">Need more help?</h3>
              <p className="text-[10px] text-slate-500">Our support team is here for you 24/7.</p>
            </div>
          </div>
          <div className="flex items-center gap-2 w-full md:w-auto">
            <Link to="/Helpcenter" className="flex-1 md:flex-none px-4 py-2 bg-brand text-black font-bold rounded-lg hover:bg-brand-light transition-all text-center shadow-lg shadow-brand/20 text-[11px]">
              Contact Us
            </Link>
            <Link to="/Placeholder" className="flex-1 md:flex-none px-4 py-2 bg-white/5 text-white font-bold rounded-lg border border-white/10 hover:bg-white/10 transition-all text-center text-[11px]">
              FAQ
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Menu;
