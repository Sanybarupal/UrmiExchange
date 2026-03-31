
import React from 'react';
import { NavLink, useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.tsx';
import { 
  LayoutDashboard, 
  BarChart2, 
  Repeat, 
  Wallet, 
  ClipboardList, 
  User, 
  LogOut,
  Menu,
  X,
  Coins,
  ArrowRightLeft,
  Bell,
  Search,
  Settings,
  HelpCircle,
  LayoutGrid,
  Smartphone,
  Globe
} from 'lucide-react';

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { logout, user } = useAuth();
  const navigate = useNavigate();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);

  const navItems = [
    { label: 'Dashboard', path: '/dashboard', icon: <LayoutDashboard size={18} /> },
    { label: 'Markets', path: '/market', icon: <BarChart2 size={18} /> },
    { label: 'Trade', path: '/trade/BTC', icon: <ArrowRightLeft size={18} /> },
    { label: 'Wallet', path: '/wallet', icon: <Wallet size={18} /> },
    { label: 'Menu', path: '/Menu', icon: <LayoutGrid size={18} /> },
  ];

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="flex flex-col h-screen bg-[#0a0a0a] overflow-hidden">
      {/* Top Header */}
      <header className="h-14 md:h-16 bg-[#0a0a0a]/80 backdrop-blur-xl border-b border-white/5 flex items-center justify-between px-4 md:px-6 z-50 sticky top-0">
        <div className="flex items-center gap-4 md:gap-8">
          <Link to="/" className="flex items-center gap-2 md:gap-3 group">
            <div className="w-8 h-8 md:w-10 md:h-10 bg-brand rounded-lg md:rounded-xl flex items-center justify-center shadow-lg shadow-brand/20 group-hover:scale-110 transition-transform">
              <Coins className="text-black w-5 h-5 md:w-6 md:h-6" />
            </div>
            <div className="flex flex-col">
              <h1 className="text-base md:text-xl font-bold text-white tracking-tighter leading-none">URMI</h1>
              <span className="text-[8px] md:text-[10px] font-bold text-brand-light uppercase tracking-widest leading-none mt-0.5">Exchange</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) => 
                  `flex items-center gap-2 px-4 py-2 rounded-xl text-[11px] font-normal uppercase tracking-wider transition-all ${
                    isActive 
                    ? 'text-brand-light bg-brand/10' 
                    : 'text-slate-400 hover:text-white hover:bg-white/5'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-1.5 md:gap-4">
          <div className="hidden xl:flex items-center gap-1 mr-2">
            <button className="p-2 text-slate-400 hover:text-brand-light hover:bg-white/5 rounded-xl transition-all">
              <Search size={18} />
            </button>
            <button className="p-2 text-slate-400 hover:text-brand-light hover:bg-white/5 rounded-xl transition-all">
              <Smartphone size={18} />
            </button>
            <button className="p-2 text-slate-400 hover:text-brand-light hover:bg-white/5 rounded-xl transition-all">
              <Globe size={18} />
            </button>
          </div>

          {user ? (
            <div className="flex items-center gap-1.5 md:gap-3">
              <button className="p-2 text-slate-400 hover:text-brand-light hover:bg-white/5 rounded-xl transition-all relative">
                <Bell size={18} />
                <span className="absolute top-2 right-2 w-1.5 h-1.5 bg-brand rounded-full border-2 border-[#0a0a0a]"></span>
              </button>
              <div className="h-6 w-px bg-white/10 mx-0.5 hidden sm:block"></div>
              <div className="flex items-center gap-2 md:gap-3 pl-1 md:pl-2 group cursor-pointer" onClick={() => navigate('/profile')}>
                <div className="hidden sm:block text-right">
                  <p className="text-[10px] md:text-xs font-bold text-white group-hover:text-brand-light transition-colors">{user?.name || 'Trader'}</p>
                  <p className="text-[8px] md:text-[10px] text-brand font-bold uppercase tracking-wider">Online</p>
                </div>
                <div className="w-8 h-8 md:w-9 md:h-9 rounded-lg md:rounded-xl bg-brand text-black flex items-center justify-center font-bold text-xs shadow-lg shadow-brand/20 group-hover:scale-105 transition-transform">
                  {user?.name?.charAt(0) || 'U'}
                </div>
              </div>
              <button 
                onClick={handleLogout}
                className="hidden md:flex p-2 text-slate-500 hover:text-brand hover:bg-brand/10 rounded-xl transition-all"
                title="Sign Out"
              >
                <LogOut size={18} />
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2 md:gap-3">
              <Link to="/login" className="hidden sm:block text-xs font-bold text-slate-400 hover:text-white px-3 py-2 transition-colors">
                Log In
              </Link>
              <Link 
                to="/register" 
                className="px-4 md:px-6 py-2 md:py-2.5 bg-brand text-black rounded-full text-[10px] md:text-xs font-bold hover:bg-brand-light shadow-lg shadow-brand/20 transition-all active:scale-95"
              >
                Get Started
              </Link>
            </div>
          )}
        </div>
      </header>

        {/* Mobile Menu Overlay */}
        {isMobileMenuOpen && (
          <div className="md:hidden fixed inset-0 bg-black/60 backdrop-blur-sm z-50">
            <div className="w-72 h-full bg-[#0a0a0a] p-6 flex flex-col animate-in slide-in-from-left border-r border-white/5">
              <div className="flex items-center justify-between mb-8">
                <Link to="/" onClick={() => setIsMobileMenuOpen(false)} className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-brand rounded-lg flex items-center justify-center">
                    <Coins className="text-black w-5 h-5" />
                  </div>
                  <span className="font-normal text-white">Urmi Exchange</span>
                </Link>
                <button onClick={() => setIsMobileMenuOpen(false)} className="text-white/40">
                  <X size={24} />
                </button>
              </div>

              <nav className="space-y-1 flex-1">
                {navItems.map((item) => (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={({ isActive }) => 
                      `flex items-center gap-4 p-3 rounded-2xl transition-all ${
                        isActive ? 'bg-brand text-black font-normal shadow-lg shadow-brand/20' : 'text-white/40 hover:bg-white/5 hover:text-white'
                      }`
                    }
                  >
                    {item.icon}
                    <span className="text-xs">{item.label}</span>
                  </NavLink>
                ))}
                {user ? (
                  <NavLink
                    to="/profile"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={({ isActive }) => 
                      `flex items-center gap-4 p-3 rounded-2xl transition-all ${
                        isActive ? 'bg-brand text-black font-normal shadow-lg shadow-brand/20' : 'text-white/40 hover:bg-white/5 hover:text-white'
                      }`
                    }
                  >
                    <User size={18} />
                    <span className="text-xs">Profile</span>
                  </NavLink>
                ) : (
                  <>
                    <Link
                      to="/login"
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="flex items-center gap-4 p-3 rounded-2xl text-white/40 hover:bg-white/5 hover:text-white transition-all"
                    >
                      <User size={18} />
                      <span className="text-xs">Login</span>
                    </Link>
                    <Link
                      to="/register"
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="flex items-center gap-4 p-3 rounded-2xl bg-brand text-black font-bold shadow-lg shadow-brand/20 transition-all"
                    >
                      <User size={18} />
                      <span className="text-xs">Register</span>
                    </Link>
                  </>
                )}
              </nav>

              {user && (
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-4 p-4 text-brand border-t border-white/5 mt-4"
                >
                  <LogOut size={18} />
                  <span className="text-xs font-normal">Sign Out</span>
                </button>
              )}
            </div>
          </div>
        )}

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto bg-[#0a0a0a] pb-20 lg:pb-0">
          <div className="max-w-[2000px] mx-auto px-4 lg:px-6 py-4">
            {children}
          </div>
        </main>

        {/* Bottom Navigation for Mobile */}
        <nav className="lg:hidden fixed bottom-0 left-0 right-0 h-16 bg-[#0a0a0a]/90 backdrop-blur-xl border-t border-white/5 flex items-center justify-around px-2 z-50">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) => 
                `flex flex-col items-center gap-1 px-3 py-1 rounded-xl transition-all ${
                  isActive 
                  ? 'text-brand-light' 
                  : 'text-slate-500 hover:text-slate-300'
                }`
              }
            >
              <div className="p-1">
                {item.icon}
              </div>
              <span className="text-[9px] font-bold uppercase tracking-tighter">{item.label}</span>
            </NavLink>
          ))}
        </nav>
      </div>
  );
};

export default Layout;
