
import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.tsx';
import { Repeat, Mail, Lock, User as UserIcon, ArrowRight, Wallet, Coins } from 'lucide-react';

const Register: React.FC = () => {
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const { register, connectWallet } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email && name && password) {
      register(email, name);
      navigate('/dashboard');
    }
  };

  const handleWalletConnect = async () => {
    try {
      await connectWallet();
      navigate('/dashboard');
    } catch (error) {
      console.error("Wallet connection failed", error);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0a0a0a] p-4">
      <div className="w-full max-w-sm">
        <div className="text-center mb-6">
          <Link to="/" className="inline-flex items-center justify-center p-2.5 bg-brand rounded-xl text-black mb-3 shadow-lg shadow-brand/20 hover:scale-105 transition-transform">
            <Coins size={24} />
          </Link>
          <h1 className="text-xl font-black text-white tracking-tight">Create Account</h1>
          <p className="text-[9px] font-bold text-slate-500 uppercase tracking-widest mt-0.5">Start your journey with Urmi</p>
        </div>

        <div className="bg-[#121212] p-5 rounded-[2rem] border border-white/5 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-48 h-48 bg-brand/5 rounded-full blur-3xl -mr-24 -mt-24"></div>
          
          <button
            onClick={handleWalletConnect}
            className="w-full py-2.5 mb-4 bg-white/5 border border-white/10 text-white text-[11px] font-bold rounded-xl hover:bg-white/10 transition-all flex items-center justify-center gap-2.5 group shadow-lg"
          >
            <Wallet size={16} className="text-brand-light" />
            Connect DApp Wallet
          </button>

          <div className="relative mb-4">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-white/5"></div>
            </div>
            <div className="relative flex justify-center text-[8px] uppercase">
              <span className="bg-[#121212] px-2 text-slate-500 font-bold tracking-widest">Or register with email</span>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-3">
            <div>
              <label className="block text-[9px] font-bold text-slate-500 uppercase tracking-widest mb-1 ml-1">Full Name</label>
              <div className="relative group">
                <UserIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-brand-light transition-colors" size={14} />
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="John Doe"
                  className="w-full pl-9 pr-3 py-2 bg-white/5 border border-white/10 rounded-xl focus:ring-4 focus:ring-brand/10 focus:border-brand outline-none text-[11px] font-bold text-white transition-all"
                />
              </div>
            </div>

            <div>
              <label className="block text-[9px] font-bold text-slate-500 uppercase tracking-widest mb-1 ml-1">Email Address</label>
              <div className="relative group">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-brand-light transition-colors" size={14} />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@company.com"
                  className="w-full pl-9 pr-3 py-2 bg-white/5 border border-white/10 rounded-xl focus:ring-4 focus:ring-brand/10 focus:border-brand outline-none text-[11px] font-bold text-white transition-all"
                />
              </div>
            </div>

            <div>
              <label className="block text-[9px] font-bold text-slate-500 uppercase tracking-widest mb-1 ml-1">Password</label>
              <div className="relative group">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-brand-light transition-colors" size={14} />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-9 pr-3 py-2 bg-white/5 border border-white/10 rounded-xl focus:ring-4 focus:ring-brand/10 focus:border-brand outline-none text-[11px] font-bold text-white transition-all"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-2.5 bg-brand text-black font-black rounded-xl hover:bg-brand-light transition-all shadow-lg shadow-brand/20 flex items-center justify-center gap-2 group text-[11px] uppercase tracking-widest"
            >
              Get Started <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
            </button>
          </form>

          <div className="mt-5 text-center text-[9px] font-bold">
            <p className="text-slate-500 uppercase tracking-widest">
              Already have an account? {' '}
              <Link to="/login" className="text-brand-light hover:underline">Sign in</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
