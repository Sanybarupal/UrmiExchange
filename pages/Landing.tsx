
import React, { useState, useEffect, useRef } from 'react';
import { GoogleGenAI } from '@google/genai';
import { Link, useNavigate } from 'react-router-dom';
import { 
  Bell,
  Shield,
  CreditCard,
  ArrowRightCircle,
  BarChart,
  ShieldAlert,
  Gem,
  ArrowRight, 
  Globe, 
  Coins, 
  DollarSign, 
  Users, 
  ChevronDown, 
  Plus, 
  X,
  TrendingUp,
  ArrowDownLeft,
  ChevronRight,
  Menu as MenuIcon,
  Star,
  ShieldCheck,
  Zap,
  Activity,
  Smartphone,
  Wallet,
  Lock,
  Headphones,
  ArrowUpRight,
  ArrowDownRight,
  LayoutGrid,
  CheckCircle2,
  Search,
  Settings,
  BarChart3,
  QrCode,
  Twitter,
  Github,
  MessageCircle,
  MessageSquare,
  Instagram,
  Facebook,
  Bot,
  RefreshCcw,
  RefreshCw,
  Home,
  User,
  Layers,
  Cpu,
  Bitcoin,
  CircleDollarSign,
  Smartphone as Phone,
  Globe as GlobeIcon
} from 'lucide-react';
import { motion, AnimatePresence, useScroll, useTransform } from 'motion/react';
import { useAuth } from '../context/AuthContext.tsx';
import { useMarket } from '../context/MarketContext.tsx';
import PriceChart from '../components/PriceChart.tsx';

const Landing: React.FC = () => {
  const { isAuthenticated, connectWallet } = useAuth();
  const { marketData } = useMarket();
  const navigate = useNavigate();
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showChatbot, setShowChatbot] = useState(false);
  const [chatInput, setChatInput] = useState('');
  const [chatMessages, setChatMessages] = useState<Array<{ role: 'user' | 'bot', content: string, timestamp: string }>>([
    {
      role: 'bot',
      content: "Hello! I'm Urmi, your personal crypto assistant. How can I help you today?",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [isChatLoading, setIsChatLoading] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [chatMessages]);

  const handleSendMessage = async () => {
    if (!chatInput.trim() || isChatLoading) return;

    const userMessage = chatInput.trim();
    setChatInput('');
    setChatMessages(prev => [...prev, {
      role: 'user',
      content: userMessage,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }]);
    setIsChatLoading(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });
      const model = "gemini-3-flash-preview";
      
      const response = await ai.models.generateContent({
        model,
        contents: [
          {
            role: 'user',
            parts: [{ text: `You are Urmi Assistant, a helpful AI support for Urmi Exchange, a cryptocurrency trading platform. 
            Your goal is to help users with their problems, explain how to use the platform, and provide crypto-related information.
            Be polite, professional, and concise.
            
            User message: ${userMessage}` }]
          }
        ],
        config: {
          systemInstruction: "You are Urmi Assistant, the official support bot for Urmi Exchange. You help users with trading, P2P, security, and general crypto questions. Always be helpful and professional."
        }
      });

      const botResponse = response.text || "I'm sorry, I couldn't process that. Please try again.";
      
      setChatMessages(prev => [...prev, {
        role: 'bot',
        content: botResponse,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }]);
    } catch (error) {
      console.error("Chat error:", error);
      setChatMessages(prev => [...prev, {
        role: 'bot',
        content: "I'm having some trouble connecting right now. Please check your connection and try again.",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }]);
    } finally {
      setIsChatLoading(false);
    }
  };

  const { scrollY } = useScroll();

  const liveTransactions = [
    { id: 1, type: 'Buy', coin: 'BTC', amount: '0.452', price: '$64,231.50', time: 'Just now', user: 'User***12' },
    { id: 2, type: 'Sell', coin: 'ETH', amount: '12.50', price: '$3,452.10', time: '2m ago', user: 'User***88' },
    { id: 3, type: 'Buy', coin: 'SOL', amount: '150.00', price: '$142.30', time: '5m ago', user: 'User***45' },
    { id: 4, type: 'Buy', coin: 'BNB', amount: '25.40', price: '$582.10', time: '8m ago', user: 'User***09' },
    { id: 5, type: 'Sell', coin: 'XRP', amount: '5,000', price: '$0.62', time: '12m ago', user: 'User***33' },
    { id: 6, type: 'Buy', coin: 'ADA', amount: '12,000', price: '$0.45', time: '15m ago', user: 'User***71' },
  ];

  // Remove auto-redirect to dashboard to ensure landing page opens first
  // React.useEffect(() => {
  //   if (isAuthenticated) {
  //     navigate('/dashboard', { replace: true });
  //   }
  // }, [isAuthenticated, navigate]);

  const handleWalletConnect = async () => {
    try {
      await connectWallet();
      navigate('/dashboard');
    } catch (error) {
      console.error("Wallet connection failed", error);
    }
  };

  const faqs = [
    {
      question: "Is it safe to use Urmi Exchange?",
      answer: "Urmi Exchange uses industry-leading security protocols, including multi-tier and multi-cluster system architecture and bank-level security. We also maintain a 1:1 reserve for all user assets."
    },
    {
      question: "How do I start trading?",
      answer: "Simply create an account, complete your identity verification (KYC), deposit funds via bank transfer or credit card, and you're ready to start trading over 20+ cryptocurrencies."
    },
    {
      question: "What are the trading fees?",
      answer: "We offer some of the most competitive fees in the industry, starting at 0.1% for spot trading. Fees can be further reduced by holding our native token or increasing your trading volume."
    },
    {
      question: "Can I use Urmi on my mobile device?",
      answer: "Yes! Urmi Exchange is available on both iOS and Android. You can download the app from the App Store or Google Play Store to trade on the go."
    }
  ];

  const stats = [
    { label: "Global Users", value: "10M+" },
    { label: "Daily Volume", value: "$2B+" },
    { label: "Supported Assets", value: "200+" },
    { label: "Countries", value: "150+" }
  ];

  const moreMenu = {
    Promotions: [
      { title: 'Events Hub', desc: 'Big rewards and fresh events—no tricks, just perks.', icon: <Bell size={18} />, path: '/Events_Hub' },
      { title: 'Rewards Hub', desc: 'Check here often for new rewards as you trade', icon: <Gem size={18} />, path: '/Rewards_Hub' },
      { title: 'Referral Program', desc: 'Refer friends to earn a 35% commission', icon: <Users size={18} />, path: '/Referal' },
      { title: 'Affiliate Program', desc: 'Earn up to 60% commission as an agent', icon: <TrendingUp size={18} />, path: '/Affiliate_Program' },
      { title: 'Safe Yield', desc: 'Win XAUT, PAXG, and BTC!', icon: <ShieldCheck size={18} />, path: '/Safe_Yield' },
      { title: 'Live', desc: 'Apply and earn up to 70% commission', icon: <Zap size={18} />, path: '/Live' },
    ],
    Information: [
      { title: 'Urmi Learn', desc: 'The best way to learn crypto and web3', icon: <Smartphone size={18} />, path: '/Urmi_Learn' },
      { title: 'Announcements', desc: 'Important updates and official news from Urmi', icon: <Bell size={18} />, path: '/Announcements' },
      { title: 'Blog', desc: 'The official blog for blockchain insights', icon: <Globe size={18} />, path: '/Blog' },
      { title: 'News', desc: 'Stay informed with the latest headlines', icon: <Globe size={18} />, path: '/News' },
      { title: 'Research', desc: 'Gather market intelligence and reports', icon: <BarChart size={18} />, path: '/Research' },
    ],
    Applications: [
      { title: 'Urmi AI Assistant', desc: 'Your personal smart assistant', icon: <Zap size={18} />, path: '/Urmi_AI_Assistant' },
      { title: 'Community', desc: 'Share airdrops and trading strategies', icon: <Users size={18} />, path: '/Community' },
      { title: 'Security', desc: 'Keep your assets safe with our tools', icon: <Shield size={18} />, path: '/Security' },
    ],
    Others: [
      { title: 'Brand Partnerships', desc: 'Discover our partners', icon: <Gem size={18} />, path: '/Brand_Partnerships' },
      { title: 'Learn & Earn', desc: 'Get rewarded as you learn about crypto', icon: <Coins size={18} />, path: '/Learn_Earn' },
    ]
  };

  const valueProps = [
    {
      title: "Bank-Level Security",
      desc: "Your assets are protected by advanced encryption and multi-sig cold storage.",
      icon: <ShieldCheck className="w-6 h-6" />,
      color: "text-brand-light",
      bg: "bg-brand/10"
    },
    {
      title: "24/7 Expert Support",
      desc: "Our dedicated support team is available around the clock to help you with any issues.",
      icon: <Headphones className="w-6 h-6" />,
      color: "text-blue-400",
      bg: "bg-blue-500/10"
    },
    {
      title: "High Liquidity",
      desc: "Execute large trades instantly with minimal slippage on our high-performance engine.",
      icon: <Zap className="w-6 h-6" />,
      color: "text-amber-400",
      bg: "bg-amber-500/10"
    }
  ];

  return (
    <div className="min-h-screen bg-[#050505] text-white overflow-x-hidden selection:bg-brand selection:text-black">
      {/* Noise Texture Overlay */}
      <div className="fixed inset-0 z-[9999] pointer-events-none opacity-[0.03] mix-blend-overlay bg-[url('https://grainy-gradients.vercel.app/noise.svg')]"></div>

      {/* Hero Section */}
      <section className="relative min-h-[50vh] flex items-center pt-6 pb-4 overflow-hidden">
        {/* Advanced Background Elements */}
        <div className="absolute inset-0 z-0">
          <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-brand/20 rounded-full blur-[120px] animate-pulse"></div>
          <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-blue-500/10 rounded-full blur-[120px] animate-pulse" style={{ animationDelay: '2s' }}></div>
          <div className="absolute top-[20%] right-[10%] w-[30%] h-[30%] bg-purple-500/10 rounded-full blur-[100px]"></div>
          
          {/* Grid Pattern */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]"></div>
        </div>

        <div className="max-w-[2000px] mx-auto px-4 lg:px-2 relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-2">
            <div className="flex-1 text-center lg:text-left space-y-2">
              <div className="space-y-1.5">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="inline-flex items-center gap-2 px-3 py-1.5 bg-white/5 border border-white/10 backdrop-blur-md rounded-full"
                >
                  <span className="relative flex h-1.5 w-1.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-brand"></span>
                  </span>
                  <span className="text-[8px] font-normal text-brand uppercase tracking-[0.2em]">New: P2P Trading 2.0 is Live</span>
                </motion.div>
                
                <motion.h1 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                  className="text-2xl lg:text-5xl font-normal leading-[0.88] tracking-tighter"
                >
                  Buy, Sell & Trade <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand via-[#00ffbf] to-brand bg-[length:200%_auto] animate-gradient-x italic serif">Everywhere</span> <br />
                  with Ease
                </motion.h1>
                
                <motion.p 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="text-xs lg:text-sm text-slate-400 max-w-xl mx-auto lg:mx-0 font-normal leading-snug"
                >
                  Experience the next generation of crypto trading. Secure, fast, and built for everyone. Join millions of users worldwide on Urmi Exchange.
                </motion.p>
              </div>

              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="flex flex-col sm:flex-row items-center gap-3 justify-center lg:justify-start"
              >
                <Link to="/register" className="group relative w-full sm:w-auto px-5 py-2 bg-brand text-black font-normal rounded-xl overflow-hidden transition-all hover:scale-105 active:scale-95 shadow-[0_0_40px_rgba(0,200,150,0.3)] flex items-center justify-center gap-2">
                  <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
                  <span className="relative z-10 text-xs">Get Started Now</span>
                  <ArrowRight className="relative z-10 group-hover:translate-x-1 transition-transform" size={18} />
                </Link>
                
                <div className="flex items-center gap-2 px-2 py-2 bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl hover:bg-white/10 transition-all duration-500 group shadow-2xl">
                  <div className="flex -space-x-2">
                    {[1, 2, 3, 4].map(i => (
                      <div key={i} className="w-8 h-8 rounded-full border-2 border-[#050505] overflow-hidden group-hover:translate-x-1 transition-transform duration-500 shadow-xl">
                        <img src={`https://i.pravatar.cc/100?img=${i + 20}`} alt="User" className="w-full h-full object-cover" />
                      </div>
                    ))}
                  </div>
                  <div className="h-8 w-px bg-white/10"></div>
                  <div>
                    <div className="flex items-center gap-1 text-brand">
                      {[1, 2, 3, 4, 5].map(i => <Star key={i} size={12} fill="currentColor" />)}
                    </div>
                    <p className="text-[8px] font-normal text-white uppercase tracking-widest mt-0.5">10M+ Happy Users</p>
                  </div>
                </div>
              </motion.div>
            </div>

            <div className="flex-1 relative">
              <motion.div
                initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                transition={{ delay: 0.4, type: "spring" }}
                className="relative z-10"
              >
                {/* Mobile Mockup */}
                <div className="w-[300px] lg:w-[340px] mx-auto relative group">
                  {/* Phone Frame with Buttons */}
                  <div className="absolute -left-2 top-24 w-1 h-12 bg-[#2a2a2a] rounded-l-md border-r border-white/5"></div>
                  <div className="absolute -left-2 top-40 w-1 h-12 bg-[#2a2a2a] rounded-l-md border-r border-white/5"></div>
                  <div className="absolute -right-2 top-32 w-1 h-16 bg-[#2a2a2a] rounded-r-md border-l border-white/5"></div>

                  <div className="bg-[#1a1a1a] rounded-[3rem] p-2 border-[6px] border-[#2a2a2a] shadow-[0_0_100px_rgba(0,200,150,0.15)] relative overflow-hidden transition-transform duration-500 group-hover:scale-[1.02]">
                    {/* Notch */}
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-36 h-7 bg-[#2a2a2a] rounded-b-3xl z-30 flex items-center justify-center gap-3">
                      <div className="w-12 h-1 bg-black/40 rounded-full"></div>
                      <div className="w-2 h-2 bg-black/40 rounded-full"></div>
                    </div>
                    
                    <div className="bg-[#0a0a0a] rounded-[2.5rem] h-[580px] overflow-hidden flex flex-col relative">
                      {/* Status Bar */}
                      <div className="px-8 pt-4 pb-2 flex justify-between items-center z-20">
                        <span className="text-[9px] font-normal text-white">9:41</span>
                        <div className="flex items-center gap-1.5">
                          <div className="flex gap-0.5">
                            <div className="w-0.5 h-2 bg-white rounded-full"></div>
                            <div className="w-0.5 h-2.5 bg-white rounded-full"></div>
                            <div className="w-0.5 h-3 bg-white rounded-full"></div>
                            <div className="w-0.5 h-3.5 bg-white/30 rounded-full"></div>
                          </div>
                          <div className="w-5 h-2.5 border border-white/30 rounded-sm relative p-0.5">
                            <div className="h-full w-3/4 bg-white rounded-sm"></div>
                            <div className="absolute -right-1 top-1/2 -translate-y-1/2 w-0.5 h-1 bg-white/30 rounded-r-sm"></div>
                          </div>
                        </div>
                      </div>

                      <div className="flex-1 overflow-y-auto no-scrollbar">
                        <div className="p-4 pt-3 space-y-4">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                              <div className="w-10 h-10 bg-brand/10 rounded-xl flex items-center justify-center text-brand">
                                <User size={20} />
                              </div>
                              <div>
                                <p className="text-[10px] text-slate-500">Welcome back,</p>
                                <p className="text-xs font-normal text-white">Alex Rivera</p>
                              </div>
                            </div>
                            <div className="flex gap-2">
                              <div className="w-9 h-9 bg-white/5 rounded-xl flex items-center justify-center text-slate-400 border border-white/10">
                                <Bell size={18} />
                              </div>
                            </div>
                          </div>

                          {/* Wallet Card */}
                          <div className="bg-gradient-to-br from-brand to-[#00c896] p-4 rounded-2xl space-y-3 shadow-lg shadow-brand/20">
                            <div className="flex justify-between items-start">
                              <div>
                                <p className="text-[9px] text-black/60 font-normal uppercase tracking-wider">Total Balance</p>
                                <p className="text-xl font-normal text-black mt-1">$42,580.12</p>
                              </div>
                              <div className="px-2 py-1 bg-black/10 rounded-lg text-[9px] font-normal text-black">
                                +12.5%
                              </div>
                            </div>
                            <div className="flex gap-3 pt-2">
                              <button className="flex-1 py-2 bg-black text-white text-[9px] font-normal rounded-xl">Deposit</button>
                              <button className="flex-1 py-2 bg-black/10 text-black text-[9px] font-normal rounded-xl backdrop-blur-sm">Withdraw</button>
                            </div>
                          </div>

                          <div className="space-y-3">
                            <div className="flex items-center justify-between">
                              <h3 className="text-xs font-normal text-white">P2P Trade</h3>
                              <span className="text-[9px] text-brand">View All</span>
                            </div>
                            <div className="flex gap-2">
                              <button className="flex-1 py-2.5 bg-brand text-black text-[9px] font-normal rounded-xl shadow-lg shadow-brand/10">Buy Crypto</button>
                              <button className="flex-1 py-2.5 bg-white/5 text-white text-[9px] font-normal rounded-xl border border-white/10">Sell Crypto</button>
                            </div>
                          </div>

                          <div className="bg-[#121212] p-3 rounded-xl border border-white/5 space-y-3">
                            <div className="flex justify-between items-center">
                              <span className="text-[10px] font-normal text-slate-500 uppercase">Active Order</span>
                              <span className="text-[9px] font-normal text-brand">P2P-8821</span>
                            </div>
                            <div className="flex items-center gap-3">
                              <div className="w-8 h-8 bg-brand/10 rounded-lg flex items-center justify-center text-brand">
                                <Bitcoin size={18} />
                              </div>
                              <div className="flex-1">
                                <div className="flex justify-between">
                                  <span className="text-xs font-normal text-white">Buy BTC</span>
                                  <span className="text-xs font-normal text-white">0.025 BTC</span>
                                </div>
                                <div className="flex justify-between mt-0.5">
                                  <span className="text-[10px] text-slate-500">Rate: $64,231.50</span>
                                  <span className="text-[10px] text-slate-500">$1,605.78</span>
                                </div>
                              </div>
                            </div>
                            <div className="pt-4 border-t border-white/5 flex justify-between items-center">
                              <div className="flex items-center gap-2">
                                <div className="w-2 h-2 bg-brand rounded-full animate-pulse"></div>
                                <span className="text-[10px] font-normal text-white">Awaiting Payment</span>
                              </div>
                              <button className="px-4 py-1.5 bg-brand text-black text-[9px] font-normal rounded-lg">Pay Now</button>
                            </div>
                          </div>

                          <div className="space-y-3">
                            <h4 className="text-[10px] font-normal text-slate-500 uppercase tracking-widest">Market Trends</h4>
                            {[
                              { name: 'Bitcoin', symbol: 'BTC', price: '$64,231', change: '+2.4%' },
                              { name: 'Ethereum', symbol: 'ETH', price: '$3,452', change: '-1.2%' },
                              { name: 'Solana', symbol: 'SOL', price: '$142', change: '+5.8%' }
                            ].map((coin, i) => (
                              <div key={i} className="flex items-center justify-between p-3 bg-white/5 rounded-2xl border border-white/5">
                                <div className="flex items-center gap-3">
                                  <div className="w-9 h-9 bg-white/10 rounded-xl flex items-center justify-center">
                                    {coin.symbol === 'BTC' ? <Bitcoin size={18} className="text-brand" /> : 
                                     coin.symbol === 'ETH' ? <CircleDollarSign size={18} className="text-blue-400" /> :
                                     <TrendingUp size={18} className="text-purple-400" />}
                                  </div>
                                  <div>
                                    <p className="text-xs font-normal text-white">{coin.name}</p>
                                    <p className="text-[10px] text-slate-500">{coin.symbol}</p>
                                  </div>
                                </div>
                                <div className="text-right">
                                  <p className="text-xs font-normal text-white">{coin.price}</p>
                                  <p className={`text-[10px] ${coin.change.startsWith('+') ? 'text-brand' : 'text-red-500'}`}>{coin.change}</p>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Bottom Navigation */}
                      <div className="px-6 py-4 bg-[#0d0d0d] border-t border-white/5 flex justify-between items-center z-20">
                        <div className="flex flex-col items-center gap-1 text-brand">
                          <Home size={18} />
                          <span className="text-[8px] font-normal">Home</span>
                        </div>
                        <div className="flex flex-col items-center gap-1 text-slate-500">
                          <TrendingUp size={18} />
                          <span className="text-[8px] font-normal">Market</span>
                        </div>
                        <div className="w-10 h-10 bg-brand rounded-2xl flex items-center justify-center text-black shadow-lg shadow-brand/20 -mt-8 border-4 border-[#0a0a0a]">
                          <ArrowUpRight size={20} />
                        </div>
                        <div className="flex flex-col items-center gap-1 text-slate-500">
                          <RefreshCw size={18} />
                          <span className="text-[8px] font-normal">P2P</span>
                        </div>
                        <div className="flex flex-col items-center gap-1 text-slate-500">
                          <Wallet size={18} />
                          <span className="text-[8px] font-normal">Wallet</span>
                        </div>
                      </div>

                      {/* Home Indicator */}
                      <div className="absolute bottom-1 left-1/2 -translate-x-1/2 w-24 h-1 bg-white/20 rounded-full"></div>
                    </div>
                  </div>
                </div>

                {/* Floating Elements */}
                <motion.div
                  animate={{ y: [0, -20, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute -top-10 -right-16 p-4 bg-[#121212]/80 backdrop-blur-xl border border-white/10 rounded-3xl shadow-2xl z-20 hidden lg:block group"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-brand/20 rounded-2xl flex items-center justify-center text-brand group-hover:scale-110 transition-transform">
                      <TrendingUp size={24} />
                    </div>
                    <div>
                      <p className="text-[10px] font-normal text-slate-500 uppercase tracking-wider">Daily Profit</p>
                      <div className="flex items-baseline gap-1">
                        <p className="text-lg font-normal text-white">+24.5%</p>
                        <span className="text-[8px] text-brand font-normal">↑</span>
                      </div>
                    </div>
                  </div>
                  <div className="mt-3 flex gap-1 h-4 items-end">
                    {[30, 45, 25, 60, 40, 75, 50].map((h, i) => (
                      <div key={i} className="flex-1 bg-brand/30 rounded-t-sm" style={{ height: `${h}%` }}></div>
                    ))}
                  </div>
                </motion.div>

                <motion.div
                  animate={{ y: [0, 20, 0] }}
                  transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                  className="absolute -bottom-10 -left-16 p-4 bg-[#121212]/80 backdrop-blur-xl border border-white/10 rounded-3xl shadow-2xl z-20 hidden lg:block group"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-brand/20 rounded-2xl flex items-center justify-center text-brand group-hover:scale-110 transition-transform">
                      <ShieldCheck size={24} />
                    </div>
                    <div>
                      <p className="text-[10px] font-normal text-slate-500 uppercase tracking-wider">Security Score</p>
                      <p className="text-lg font-normal text-white">99.9%</p>
                    </div>
                  </div>
                  <div className="mt-3 flex items-center gap-2">
                    <div className="flex-1 h-1 bg-white/10 rounded-full overflow-hidden">
                      <div className="h-full bg-brand w-[99.9%]"></div>
                    </div>
                    <span className="text-[8px] text-brand font-normal">SECURE</span>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 1, duration: 0.8 }}
                  className="absolute top-1/2 -right-24 -translate-y-1/2 p-5 bg-[#121212]/80 backdrop-blur-xl border border-white/10 rounded-3xl shadow-2xl z-20 hidden xl:block group"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-brand/20 rounded-2xl flex items-center justify-center text-brand group-hover:scale-110 transition-transform">
                      <Users size={20} />
                    </div>
                    <div>
                      <p className="text-[10px] font-normal text-slate-500 uppercase tracking-wider">Live Traders</p>
                      <p className="text-base font-normal text-white">12,482</p>
                    </div>
                  </div>
                  <div className="mt-2 flex -space-x-2">
                    {[1, 2, 3, 4].map(i => (
                      <div key={i} className="w-6 h-6 rounded-full border-2 border-[#121212] bg-white/10 flex items-center justify-center overflow-hidden">
                        <img src={`https://picsum.photos/seed/user${i}/32/32`} alt="user" className="w-full h-full object-cover" />
                      </div>
                    ))}
                    <div className="w-6 h-6 rounded-full border-2 border-[#121212] bg-brand text-black text-[7px] font-normal flex items-center justify-center">
                      +1k
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Live Transactions Ticker */}
      <div className="bg-[#050505] border-y border-white/5 py-3 relative overflow-hidden">
        <div className="absolute left-0 top-0 w-48 h-full bg-gradient-to-r from-[#050505] to-transparent z-10"></div>
        <div className="absolute right-0 top-0 w-48 h-full bg-gradient-to-l from-[#050505] to-transparent z-10"></div>
        
        <div className="flex whitespace-nowrap animate-marquee hover:[animation-play-state:paused] cursor-pointer">
          {[...liveTransactions, ...liveTransactions, ...liveTransactions].map((tx, i) => (
            <div key={i} className="inline-flex items-center gap-6 px-8 border-r border-white/5 group transition-colors hover:bg-white/5">
              <div className="flex items-center gap-4">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-transform group-hover:scale-110 ${tx.type === 'Buy' ? 'bg-brand/10 text-brand' : 'bg-red-500/10 text-red-500'}`}>
                  {tx.type === 'Buy' ? <ArrowUpRight size={20} /> : <ArrowDownLeft size={20} />}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-normal text-white tracking-tight">{tx.coin}</span>
                    <span className={`text-[8px] font-normal px-2 py-0.5 rounded-full ${tx.type === 'Buy' ? 'bg-brand/20 text-brand' : 'bg-red-500/20 text-red-500'}`}>
                      {tx.type.toUpperCase()}
                    </span>
                  </div>
                  <p className="text-[9px] font-normal text-slate-500 tracking-wider">{tx.user}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm font-normal text-white">{tx.amount} {tx.coin}</p>
                <p className="text-[9px] font-normal text-slate-500">{tx.price}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Stats Section */}
      <section className="py-8 relative overflow-hidden bg-[#050505]">
        <div className="max-w-[2000px] mx-auto px-4 lg:px-2">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
            {stats.map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center space-y-1 p-3 rounded-2xl bg-white/[0.02] border border-white/5 backdrop-blur-sm hover:bg-white/[0.05] transition-all duration-500 group"
              >
                <p className="text-2xl lg:text-4xl font-normal text-white tracking-tighter group-hover:text-brand transition-colors">{stat.value}</p>
                <p className="text-[8px] font-normal text-slate-500 uppercase tracking-[0.3em]">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Transaction System Section - HIDDEN */}
      {/* 
      <section className="py-32 relative overflow-hidden">
        ...
      </section>
      */}

      {/* Buy and Sell Everywhere Section - HIDDEN */}
      {/* 
      <section className="py-32 bg-[#0d0d0d] relative overflow-hidden">
        ...
      </section>
      */}

      {/* P2P Escrow Protection Section - HIDDEN */}
      {/* 
      <section className="py-32 relative overflow-hidden bg-[#0a0a0a]">
        ...
      </section>
      */}

      {/* All Services Section - HIDDEN */}
      {/* 
      <section className="py-32 bg-[#0a0a0a] relative overflow-hidden">
        ...
      </section>
      */}

      {/* Trusted By Section - HIDDEN */}
      {/* 
      <section className="py-8 bg-[#0a0a0a] border-b border-white/5">
        ...
      </section>
      */}

      {/* Trending Cryptocurrencies Section */}
      <section className="py-8 bg-[#050505] relative overflow-hidden">
        <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[600px] h-[600px] bg-brand/5 blur-[150px] rounded-full pointer-events-none"></div>
        <div className="max-w-[2000px] mx-auto px-4 lg:px-2 relative z-10">
          <div className="flex flex-col lg:flex-row items-end justify-between mb-6 gap-4">
            <div className="space-y-2">
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                className="inline-flex items-center gap-2 px-4 py-1.5 bg-brand/10 border border-brand/20 rounded-full text-brand text-[10px] font-normal uppercase tracking-[0.3em]"
              >
                <TrendingUp size={14} />
                Market Trends
              </motion.div>
              <motion.h2 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="text-xl lg:text-4xl font-normal text-white tracking-tighter leading-[0.9]"
              >
                Trending <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand to-[#00ffbf] italic serif">Cryptocurrencies</span>
              </motion.h2>
              <p className="text-sm lg:text-base text-slate-400 font-normal max-w-2xl leading-relaxed">Trade 1,000+ cryptocurrencies in real time with the lowest fees.</p>
            </div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <Link to="/Market" className="group flex items-center gap-4 text-brand font-normal text-sm hover:text-brand-light transition-all">
                View All Markets
                <div className="w-10 h-10 rounded-full border border-brand/30 flex items-center justify-center group-hover:bg-brand group-hover:text-black transition-all duration-500 shadow-lg shadow-brand/10">
                  <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            </motion.div>
          </div>
          
          <div className="grid lg:grid-cols-3 gap-6">
            {/* Hot */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="bg-white/[0.02] rounded-3xl border border-white/5 p-5 hover:border-brand/30 transition-all duration-500 group relative overflow-hidden shadow-2xl backdrop-blur-sm"
            >
              <div className="absolute top-0 right-0 w-48 h-48 bg-orange-500/5 blur-[100px] rounded-full"></div>
              <div className="flex items-center justify-between mb-4 relative z-10">
                <h3 className="text-lg lg:text-xl font-normal text-white tracking-tight">Hot</h3>
                <div className="w-10 h-10 bg-orange-500/10 rounded-xl flex items-center justify-center text-orange-500 shadow-lg shadow-orange-500/10 group-hover:scale-110 transition-transform">
                  <Zap size={20} />
                </div>
              </div>
              <div className="space-y-2 relative z-10">
                {marketData.slice(0, 5).map((asset, idx) => (
                  <div key={idx} className="flex items-center justify-between group/item cursor-pointer">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl flex items-center justify-center text-white font-normal text-xs shadow-2xl overflow-hidden group-hover/item:scale-110 transition-transform duration-500" style={{ backgroundColor: asset.color }}>
                        <img src={`https://assets.coincap.io/assets/icons/${asset.symbol.toLowerCase()}@2x.png`} alt={asset.symbol} className="w-full h-full object-cover" onError={(e) => (e.currentTarget.src = `https://ui-avatars.com/api/?name=${asset.symbol}&background=${asset.color.replace('#', '')}&color=fff`)} referrerPolicy="no-referrer" />
                      </div>
                      <div>
                        <p className="font-normal text-white text-sm group-hover/item:text-brand transition-colors">{asset.symbol}</p>
                        <p className="text-[8px] text-slate-500 font-normal uppercase tracking-[0.2em] mt-0.5">{asset.name}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-normal text-white text-sm">${(asset.price / 83).toFixed(asset.price > 100 ? 2 : 6)}</p>
                      <p className={`text-[10px] font-normal mt-0.5 ${asset.change24h >= 0 ? 'text-brand' : 'text-rose-400'}`}>
                        {asset.change24h >= 0 ? '+' : ''}{asset.change24h.toFixed(2)}%
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* New Coins */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-white/[0.02] rounded-3xl border border-white/5 p-5 hover:border-brand/30 transition-all duration-500 group relative overflow-hidden shadow-2xl backdrop-blur-sm"
            >
              <div className="absolute top-0 right-0 w-48 h-48 bg-brand/5 blur-[100px] rounded-full"></div>
              <div className="flex items-center justify-between mb-4 relative z-10">
                <h3 className="text-lg lg:text-xl font-normal text-white tracking-tight">New Coins</h3>
                <div className="w-10 h-10 bg-brand/10 rounded-xl flex items-center justify-center text-brand shadow-lg shadow-brand/10 group-hover:scale-110 transition-transform">
                  <Plus size={20} />
                </div>
              </div>
              <div className="space-y-2 relative z-10">
                {marketData.slice(5, 10).map((asset, idx) => (
                  <div key={idx} className="flex items-center justify-between group/item cursor-pointer">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl flex items-center justify-center text-white font-normal text-xs shadow-2xl overflow-hidden group-hover/item:scale-110 transition-transform duration-500" style={{ backgroundColor: asset.color }}>
                        <img src={`https://assets.coincap.io/assets/icons/${asset.symbol.toLowerCase()}@2x.png`} alt={asset.symbol} className="w-full h-full object-cover" onError={(e) => (e.currentTarget.src = `https://ui-avatars.com/api/?name=${asset.symbol}&background=${asset.color.replace('#', '')}&color=fff`)} referrerPolicy="no-referrer" />
                      </div>
                      <div>
                        <p className="font-normal text-white text-sm group-hover/item:text-brand transition-colors">{asset.symbol}</p>
                        <p className="text-[8px] text-slate-500 font-normal uppercase tracking-[0.2em] mt-0.5">{asset.name}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-normal text-white text-sm">${(asset.price / 83).toFixed(asset.price > 100 ? 2 : 6)}</p>
                      <p className={`text-[10px] font-normal mt-0.5 ${asset.change24h >= 0 ? 'text-brand' : 'text-rose-400'}`}>
                        {asset.change24h >= 0 ? '+' : ''}{asset.change24h.toFixed(2)}%
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Top Gainers */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-white/[0.02] rounded-3xl border border-white/5 p-5 hover:border-brand/30 transition-all duration-500 group relative overflow-hidden shadow-2xl backdrop-blur-sm"
            >
              <div className="absolute top-0 right-0 w-48 h-48 bg-blue-500/5 blur-[100px] rounded-full"></div>
              <div className="flex items-center justify-between mb-4 relative z-10">
                <h3 className="text-lg lg:text-xl font-normal text-white tracking-tight">Top Gainers</h3>
                <div className="w-10 h-10 bg-blue-500/10 rounded-xl flex items-center justify-center text-blue-400 shadow-lg shadow-blue-500/10 group-hover:scale-110 transition-transform">
                  <TrendingUp size={20} />
                </div>
              </div>
              <div className="space-y-2 relative z-10">
                {[...marketData].sort((a, b) => b.change24h - a.change24h).slice(0, 5).map((asset, idx) => (
                  <div key={idx} className="flex items-center justify-between group/item cursor-pointer">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl flex items-center justify-center text-white font-normal text-xs shadow-2xl overflow-hidden group-hover/item:scale-110 transition-transform duration-500" style={{ backgroundColor: asset.color }}>
                        <img src={`https://assets.coincap.io/assets/icons/${asset.symbol.toLowerCase()}@2x.png`} alt={asset.symbol} className="w-full h-full object-cover" onError={(e) => (e.currentTarget.src = `https://ui-avatars.com/api/?name=${asset.symbol}&background=${asset.color.replace('#', '')}&color=fff`)} referrerPolicy="no-referrer" />
                      </div>
                      <div>
                        <p className="font-normal text-white text-sm group-hover/item:text-brand transition-colors">{asset.symbol}</p>
                        <p className="text-[8px] text-slate-500 font-normal uppercase tracking-[0.2em] mt-0.5">{asset.name}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-normal text-white text-sm">${(asset.price / 83).toFixed(asset.price > 100 ? 2 : 6)}</p>
                      <p className={`text-[10px] font-normal mt-0.5 ${asset.change24h >= 0 ? 'text-brand' : 'text-rose-400'}`}>
                        {asset.change24h >= 0 ? '+' : ''}{asset.change24h.toFixed(2)}%
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Built to Your Needs Section */}
      <section className="py-8 bg-[#0a0a0a] relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-brand/5 blur-[150px] rounded-full pointer-events-none"></div>
        <div className="max-w-[2000px] mx-auto px-4 lg:px-2 relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <div className="flex-1 relative w-full">
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                className="bg-[#121212] border border-white/5 rounded-[2.5rem] p-5 shadow-2xl relative group overflow-hidden"
              >
                <div className="absolute -top-20 -left-20 w-60 h-60 bg-brand/10 blur-[100px] rounded-full pointer-events-none group-hover:bg-brand/20 transition-colors duration-1000"></div>
                <div className="grid grid-cols-3 gap-6">
                  <div className="col-span-2 aspect-video bg-white/5 rounded-[2rem] border border-white/10 relative overflow-hidden shadow-inner">
                    <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1611974717483-9b910c0c9b9e?auto=format&fit=crop&q=80&w=800')] bg-cover bg-center opacity-20 group-hover:scale-110 transition-transform duration-[10s] grayscale"></div>
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>
                    <div className="absolute bottom-8 left-8 space-y-2">
                      <div className="h-1.5 w-24 bg-brand rounded-full"></div>
                      <div className="h-1.5 w-16 bg-white/10 rounded-full"></div>
                    </div>
                    <div className="absolute top-8 right-8">
                      <div className="w-12 h-12 bg-white/5 backdrop-blur-xl rounded-xl flex items-center justify-center text-white border border-white/10 shadow-2xl">
                        <Activity size={24} strokeWidth={1.5} />
                      </div>
                    </div>
                  </div>
                  <div className="space-y-6">
                    <div className="h-32 bg-brand/10 rounded-[11px] border border-brand/20 p-[11px] m-[11px] flex flex-col justify-between group-hover:bg-brand/20 transition-all duration-500 shadow-lg shadow-brand/5">
                      <div className="w-9 h-9 bg-brand/20 rounded-[11px] flex items-center justify-center text-brand">
                        <Zap size={18} />
                      </div>
                      <p className="text-[9px] font-normal text-white uppercase tracking-[0.3em]">Ultra Fast</p>
                    </div>
                    <div className="h-36 bg-white/5 rounded-[11px] border border-white/10 p-[11px] m-[11px] flex flex-col justify-between shadow-lg">
                      <div className="space-y-3">
                        <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
                          <motion.div 
                            initial={{ width: 0 }}
                            whileInView={{ width: '70%' }}
                            transition={{ duration: 1.5 }}
                            className="h-full bg-brand"
                          ></motion.div>
                        </div>
                        <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
                          <motion.div 
                            initial={{ width: 0 }}
                            whileInView={{ width: '40%' }}
                            transition={{ duration: 1.5, delay: 0.2 }}
                            className="h-full bg-blue-500"
                          ></motion.div>
                        </div>
                      </div>
                      <p className="text-[9px] font-normal text-slate-500 uppercase tracking-[0.4em]">Analytics</p>
                    </div>
                  </div>
                  <div className="col-span-3 h-28 bg-white/5 rounded-[11px] border border-white/10 p-[11px] m-[11px] flex items-center justify-between group-hover:bg-white/10 transition-all duration-500 shadow-lg">
                    <div className="flex items-center gap-6">
                      <div className="w-12 h-12 rounded-[11px] bg-blue-500/10 flex items-center justify-center text-blue-400 border border-blue-500/20 shadow-xl">
                        <Shield size={24} strokeWidth={1.5} />
                      </div>
                      <div>
                        <p className="text-lg font-normal text-white tracking-tight">Security Shield</p>
                        <p className="text-[10px] text-slate-500 font-normal tracking-wide mt-0.5">Active & Protected by AI Intelligence</p>
                      </div>
                    </div>
                    <div className="flex -space-x-3">
                      {[1, 2, 3, 4].map((i) => (
                        <motion.div 
                          key={i} 
                          whileHover={{ y: -4, zIndex: 50 }}
                          className="w-9 h-9 rounded-[11px] border-2 border-[#121212] bg-slate-800 flex items-center justify-center text-[8px] font-normal text-white shadow-2xl cursor-pointer"
                        >
                          {String.fromCharCode(64 + i)}
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
            <div className="flex-1 space-y-8">
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                className="inline-flex items-center gap-2 px-4 py-2 bg-brand/10 border border-brand/20 rounded-full text-brand text-[10px] font-normal uppercase tracking-[0.3em]"
              >
                <Settings size={14} />
                Customizable Hub
              </motion.div>
              <div className="space-y-4">
                <motion.h2 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                  className="text-2xl lg:text-4xl font-normal text-white leading-[1.05] tracking-tighter"
                >
                  Built to Your Needs. <br />
                  <span className="text-brand italic serif">Trade Your Way.</span>
                </motion.h2>
                <motion.p 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="text-sm lg:text-base text-slate-400 font-normal leading-relaxed max-w-xl"
                >
                  Drag, resize, show, or hide any module in your trading hub. Built for serious traders, with ultra-low latency and deep liquidity at your fingertips.
                </motion.p>
              </div>
              <motion.button 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="group relative px-8 py-3.5 bg-white text-black rounded-xl font-normal hover:scale-105 active:scale-95 transition-all text-sm shadow-2xl shadow-white/10 overflow-hidden"
              >
                <div className="absolute inset-0 bg-brand translate-y-full group-hover:translate-y-0 transition-transform duration-500"></div>
                <span className="relative z-10 group-hover:text-black transition-colors">Get Started Now</span>
              </motion.button>
            </div>
          </div>
        </div>
      </section>

      {/* Simple. Seamless. Section */}
      <section className="py-8 bg-[#0a0a0a] relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-brand/5 blur-[150px] rounded-full pointer-events-none"></div>
        <div className="max-w-[2000px] mx-auto px-4 lg:px-2 relative z-10">
          <div className="mb-12 space-y-3 text-center lg:text-left">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="inline-flex items-center gap-2 px-4 py-2 bg-brand/10 border border-brand/20 rounded-full text-brand text-[10px] font-normal uppercase tracking-[0.3em]"
            >
              <QrCode size={14} />
              User Experience First
            </motion.div>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-2xl lg:text-4xl font-normal text-white tracking-tighter leading-[1.05]"
            >
              Simple. Seamless. <br />
              <span className="text-brand italic serif">In Your Control.</span>
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-sm lg:text-base text-slate-400 font-normal max-w-2xl leading-relaxed"
            >
              Access everything you need from a single, intuitive interface. Designed for speed, built for security, and optimized for your success.
            </motion.p>
          </div>
          
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Card 1 - Gradient */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-brand-gradient rounded-[2.5rem] p-8 flex flex-col justify-between min-h-[420px] relative overflow-hidden group hover:scale-[1.02] transition-all duration-700 shadow-2xl shadow-brand/20"
            >
              <div className="relative z-10 space-y-4">
                <h3 className="text-lg lg:text-xl font-normal text-white leading-tight tracking-tight">All-in-One <br />Crypto Trading</h3>
                <p className="text-white/90 text-xs lg:text-sm font-normal leading-relaxed">
                  Serving over 40 million users in more than 200 countries and regions, Urmi empowers the digital economy with innovative, compliant services.
                </p>
              </div>
              <div className="relative z-10 mt-8">
                <div className="bg-black/20 backdrop-blur-2xl rounded-[1.5rem] p-6 border border-white/10 shadow-2xl">
                  <p className="text-2xl font-normal text-white tracking-tighter">1,000+</p>
                  <p className="text-[8px] font-normal text-white/60 uppercase tracking-[0.4em] mt-2">Digital Assets Listed</p>
                </div>
              </div>
              <div className="absolute -bottom-20 -right-20 w-96 h-96 bg-white/10 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-1000"></div>
            </motion.div>

            {/* Card 2 - Dark with Gem */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-[#121212] rounded-[2.5rem] p-8 flex flex-col justify-between min-h-[420px] border border-white/5 relative overflow-hidden group hover:border-brand/40 hover:scale-[1.02] transition-all duration-700 shadow-2xl"
            >
              <div className="relative z-10 space-y-4">
                <h3 className="text-lg lg:text-xl font-normal text-white leading-tight tracking-tight">Find the Next <br />Crypto Gem</h3>
                <p className="text-slate-400 text-xs lg:text-sm font-normal leading-relaxed group-hover:text-slate-300 transition-colors">
                  Access over 90% of top trending listings and breakthrough projects early. Our cutting-edge tools ensure you're always in the right place.
                </p>
              </div>
              <div className="relative z-10 flex justify-end">
                <div className="w-32 h-32 relative">
                   <Gem size={120} className="text-white/5 absolute -bottom-8 -right-8 rotate-12 group-hover:rotate-0 group-hover:text-brand/20 transition-all duration-1000" />
                   <div className="absolute inset-0 flex items-center justify-center">
                     <div className="w-20 h-20 bg-gradient-to-br from-brand/20 to-transparent rounded-[1.5rem] rotate-45 backdrop-blur-2xl border border-brand/20 group-hover:rotate-90 transition-transform duration-1000 shadow-2xl"></div>
                   </div>
                </div>
              </div>
            </motion.div>

            {/* Card 3 - Dark with Card */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-[#121212] rounded-[2.5rem] p-8 flex flex-col justify-between min-h-[420px] border border-white/5 relative overflow-hidden group hover:border-brand/40 hover:scale-[1.02] transition-all duration-700 shadow-2xl"
            >
              <div className="relative z-10 space-y-4">
                <h3 className="text-lg lg:text-xl font-normal text-white leading-tight tracking-tight">Built on <br />Global Trust</h3>
                <p className="text-slate-400 text-xs lg:text-sm font-normal leading-relaxed group-hover:text-slate-300 transition-colors">
                  Urmi is currently one of the top ten cryptocurrency exchanges globally, with a total valuation of billions.
                </p>
              </div>
              <div className="relative z-10">
                <div className="bg-white/5 backdrop-blur-2xl rounded-[1.5rem] p-6 border border-white/10 group-hover:bg-brand/10 transition-colors duration-500 shadow-2xl">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-brand/20 rounded-xl flex items-center justify-center text-brand shadow-xl">
                      <ShieldCheck size={24} />
                    </div>
                    <div>
                      <p className="text-base font-normal text-white tracking-tight">Verified & Secure</p>
                      <p className="text-[9px] text-slate-500 font-normal tracking-wide mt-0.5">Regulated globally</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Urmi by Your Side Section */}
      <section className="py-8 bg-[#0a0a0a] relative overflow-hidden">
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-brand/5 blur-[150px] rounded-full pointer-events-none"></div>
        <div className="max-w-[2000px] mx-auto px-4 lg:px-2 relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="mb-8 space-y-2"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-brand/10 border border-brand/20 rounded-full text-brand text-[10px] font-normal uppercase tracking-[0.3em]">
              <Headphones size={14} />
              Support & Community
            </div>
            <h2 className="text-xl lg:text-3xl font-normal text-white tracking-tighter leading-[1.05]">
              Urmi by Your Side. <br />
              <span className="text-brand italic serif">24/7 Support.</span>
            </h2>
          </motion.div>
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Community Card */}
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="bg-[#121212] rounded-[2.5rem] p-6 border border-white/5 flex flex-col justify-between min-h-[320px] group hover:border-brand/30 transition-all duration-700 shadow-2xl relative overflow-hidden"
            >
              <div className="absolute -top-20 -left-20 w-60 h-60 bg-brand/10 blur-[100px] rounded-full pointer-events-none group-hover:bg-brand/20 transition-colors duration-1000"></div>
              <div className="relative z-10">
                <h3 className="text-lg font-normal text-white mb-4 tracking-tight">Join Our Global Community</h3>
                <p className="text-sm text-slate-400 font-normal mb-6 max-w-md leading-relaxed group-hover:text-slate-300 transition-colors">
                  Urmi is home to over 40 Million users across 200+ countries and regions, with support for over 20 languages.
                </p>
              </div>
              <div className="relative z-10 flex flex-wrap items-center gap-8">
                <button className="group relative px-8 py-3.5 bg-white text-black font-normal rounded-xl hover:scale-105 active:scale-95 transition-all text-xs shadow-2xl shadow-white/5 overflow-hidden">
                  <div className="absolute inset-0 bg-brand translate-y-full group-hover:translate-y-0 transition-transform duration-500"></div>
                  <span className="relative z-10 group-hover:text-black transition-colors">Get Started</span>
                </button>
                <div className="flex gap-4">
                  {[Twitter, MessageCircle, Instagram, Facebook].map((Icon, i) => (
                    <motion.button 
                      key={i}
                      whileHover={{ y: -4, scale: 1.1 }}
                      className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center text-slate-400 hover:text-white hover:bg-brand/20 hover:border-brand/30 border border-transparent transition-all shadow-xl"
                    >
                      <Icon size={18} />
                    </motion.button>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Support Card */}
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="bg-[#121212] rounded-[2.5rem] p-6 border border-white/5 flex flex-col justify-between min-h-[320px] group hover:border-brand/30 transition-all duration-700 shadow-2xl relative overflow-hidden"
            >
              <div className="absolute -bottom-20 -right-20 w-60 h-60 bg-blue-500/10 blur-[100px] rounded-full pointer-events-none group-hover:bg-blue-500/20 transition-colors duration-1000"></div>
              <div className="relative z-10">
                <h3 className="text-lg font-normal text-white mb-4 tracking-tight">24/7 Customer Support</h3>
                <p className="text-sm text-slate-400 font-normal mb-6 max-w-md leading-relaxed group-hover:text-slate-300 transition-colors">
                  Got a question? Get a response from our expert support team at any time, day or night.
                </p>
              </div>
              <div className="relative z-10 flex flex-wrap items-center gap-8">
                <button className="group relative px-8 py-3.5 bg-white/5 text-white border border-white/10 font-normal rounded-xl hover:bg-white hover:text-black hover:scale-105 active:scale-95 transition-all text-xs shadow-2xl overflow-hidden">
                  <span className="relative z-10">Chat with Us</span>
                </button>
                <div className="flex items-center gap-3 text-brand font-normal tracking-wide text-xs">
                  <div className="w-2 h-2 bg-brand rounded-full animate-pulse shadow-[0_0_10px_rgba(0,255,163,0.5)]"></div>
                  Online Now
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Why Choose Urmi Section */}
      <section className="py-12 bg-[#050505] relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(circle_at_center,rgba(0,255,163,0.05)_0%,transparent_70%)] pointer-events-none"></div>
        <div className="max-w-[2000px] mx-auto px-4 lg:px-2 relative z-10">
          <div className="text-center max-w-4xl mx-auto mb-12 space-y-4">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              className="inline-flex items-center gap-2 px-4 py-2 bg-brand/10 border border-brand/20 rounded-full text-brand text-[10px] font-normal uppercase tracking-[0.3em]"
            >
              <ShieldCheck size={14} />
              Trust & Security
            </motion.div>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-xl lg:text-4xl font-normal text-white tracking-tighter leading-[0.9]"
            >
              Why Choose Urmi? <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand to-[#00ffbf] italic serif">The Gold Standard.</span>
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-sm lg:text-base text-slate-400 font-normal leading-relaxed"
            >
              We provide the most secure, transparent, and user-friendly platform for all your digital asset needs. Join millions who trust Urmi.
            </motion.p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {valueProps.map((prop, i) => (
              <motion.div 
                key={i} 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -12 }}
                className="p-6 bg-white/[0.02] border border-white/5 rounded-[2.5rem] space-y-6 hover:border-brand/30 transition-all duration-700 group relative overflow-hidden shadow-2xl backdrop-blur-sm"
              >
                <div className="absolute top-0 right-0 w-64 h-64 bg-brand/5 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/2 group-hover:bg-brand/10 transition-colors duration-1000"></div>
                <div className={`w-16 h-16 ${prop.bg} ${prop.color} rounded-2xl flex items-center justify-center group-hover:scale-110 group-hover:rotate-6 transition-all duration-700 shadow-2xl`}>
                  {React.cloneElement(prop.icon as React.ReactElement<any>, { size: 28 })}
                </div>
                <div className="space-y-3">
                  <h3 className="text-lg lg:text-xl font-normal text-white tracking-tight">{prop.title}</h3>
                  <p className="text-sm text-slate-400 font-normal leading-relaxed group-hover:text-slate-300 transition-colors">
                    {prop.desc}
                  </p>
                </div>
                <div className="pt-4 border-t border-white/5">
                  <button className="flex items-center gap-2 text-brand font-normal text-[9px] uppercase tracking-[0.2em] group/btn">
                    Learn More
                    <ArrowRight size={14} className="group-hover/btn:translate-x-2 transition-transform" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Global Reach Section - HIDDEN */}
      {/* 
      <section className="py-40 bg-[#0a0a0a] relative overflow-hidden">
        ...
      </section>
      */}

      {/* FAQ Section */}
      <section className="py-16 bg-[#050505] relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-brand/5 blur-[150px] rounded-full pointer-events-none"></div>
        
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16 space-y-4">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="inline-block px-6 py-2 bg-white/5 border border-white/10 rounded-full text-slate-400 text-xs font-normal uppercase tracking-[0.3em]"
            >
              Support Center
            </motion.div>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-2xl lg:text-4xl font-normal text-white tracking-tighter leading-tight"
            >
              Frequently Asked <br />
              <span className="text-brand italic serif">Questions</span>
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-base lg:text-lg text-slate-400 font-normal max-w-2xl mx-auto leading-relaxed"
            >
              Everything you need to know about Urmi Exchange. Can't find the answer? Contact our 24/7 support.
            </motion.p>
          </div>

          <div className="grid gap-6">
            {faqs.map((faq, idx) => (
              <motion.div 
                key={idx} 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.05 }}
                className={`group relative bg-white/[0.02] border ${openFaq === idx ? 'border-brand/40 shadow-[0_0_50px_rgba(0,255,163,0.1)]' : 'border-white/5'} rounded-[11px] m-[11px] overflow-hidden transition-all duration-500 hover:border-brand/30 backdrop-blur-sm`}
              >
                <button 
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                  className="w-full p-[11px] flex items-center justify-between text-left transition-all"
                >
                  <span className={`text-lg lg:text-xl font-normal transition-colors duration-500 ${openFaq === idx ? 'text-brand' : 'text-white'}`}>
                    {faq.question}
                  </span>
                  <div className={`w-12 h-12 rounded-[11px] flex items-center justify-center transition-all duration-500 ${openFaq === idx ? 'rotate-45 bg-brand text-black shadow-lg shadow-brand/20' : 'bg-white/5 text-slate-500 group-hover:bg-white/10'}`}>
                    <Plus size={24} strokeWidth={2.5} />
                  </div>
                </button>
                <AnimatePresence>
                  {openFaq === idx && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <div className="px-8 pb-8 lg:px-10 lg:pb-10 text-base lg:text-lg leading-relaxed text-slate-400 font-normal border-t border-white/5 pt-10">
                        <div className="max-w-3xl">
                          {faq.answer}
                        </div>
                        <div className="mt-10 flex items-center gap-6">
                          <button className="text-brand text-[10px] font-normal uppercase tracking-[0.2em] hover:underline flex items-center gap-3 group/btn">
                            Learn more 
                            <ArrowRight size={16} className="group-hover/btn:translate-x-2 transition-transform" />
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="pt-16 pb-12 bg-[#050505] text-white border-t border-white/5 relative overflow-hidden">
        <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-brand/5 to-transparent pointer-events-none"></div>
        
        <div className="max-w-[2000px] mx-auto px-4 lg:px-2 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 mb-20">
            <div className="lg:col-span-4 space-y-8">
              <Link to="/" className="flex items-center gap-4 group">
                <div className="w-12 h-12 bg-brand rounded-2xl flex items-center justify-center shadow-[0_0_30px_rgba(0,255,163,0.3)] group-hover:scale-110 transition-transform duration-500">
                  <Zap className="text-black fill-black" size={28} />
                </div>
                <span className="text-xl font-normal tracking-tighter">URMI EXCHANGE</span>
              </Link>
              <p className="text-base text-slate-400 font-normal leading-relaxed max-w-md">
                The most trusted platform for digital assets. Trade, earn, and grow your portfolio with industry-leading security and speed.
              </p>
              <div className="flex flex-wrap gap-4">
                {[Twitter, Github, Instagram, Facebook, MessageCircle, MessageSquare].map((Icon, idx) => (
                  <motion.div key={idx} whileHover={{ y: -5, scale: 1.1 }}>
                    <Link to="#" className="w-12 h-12 bg-white/[0.03] rounded-2xl flex items-center justify-center text-slate-400 hover:text-brand hover:bg-brand/10 hover:border-brand/30 border border-white/5 transition-all shadow-xl">
                      <Icon size={20} />
                    </Link>
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-8 grid grid-cols-2 md:grid-cols-4 gap-12">
              <div className="space-y-8">
                <h4 className="text-[10px] font-normal text-white uppercase tracking-[0.4em] opacity-50">Corporate</h4>
                <ul className="space-y-4">
                  {['About Us', 'Careers', 'Press', 'News', 'Blog', 'Security', 'Legal'].map((item) => (
                    <li key={item}><Link to="#" className="text-base text-slate-500 hover:text-brand transition-colors font-normal">{item}</Link></li>
                  ))}
                </ul>
              </div>
              <div className="space-y-8">
                <h4 className="text-[10px] font-normal text-white uppercase tracking-[0.4em] opacity-50">Products</h4>
                <ul className="space-y-4">
                  {['Spot Trading', 'Futures Trading', 'Urmi Earn', 'Launchpad', 'P2P Trading', 'NFT Marketplace'].map((item) => (
                    <li key={item}><Link to="#" className="text-base text-slate-500 hover:text-brand transition-colors font-normal">{item}</Link></li>
                  ))}
                </ul>
              </div>
              <div className="space-y-8">
                <h4 className="text-[10px] font-normal text-white uppercase tracking-[0.4em] opacity-50">Service</h4>
                <ul className="space-y-4">
                  {['Help Center', 'Submit a Ticket', 'API Documentation', 'Trading Fees', 'Referral Program', 'VIP Program'].map((item) => (
                    <li key={item}><Link to="#" className="text-base text-slate-500 hover:text-brand transition-colors font-normal">{item}</Link></li>
                  ))}
                </ul>
              </div>
              <div className="space-y-12">
                <div className="space-y-8">
                  <h4 className="text-[10px] font-normal text-white uppercase tracking-[0.4em] opacity-50">Learn</h4>
                  <ul className="space-y-4">
                    {['Crypto Basics', 'Trading Guides'].map((item) => (
                      <li key={item}><Link to="#" className="text-base text-slate-500 hover:text-brand transition-colors font-normal">{item}</Link></li>
                    ))}
                  </ul>
                </div>
                <div className="space-y-8">
                  <h4 className="text-[10px] font-normal text-white uppercase tracking-[0.4em] opacity-50">App</h4>
                  <div className="p-[11px] m-[11px] bg-white/[0.03] rounded-[11px] border border-white/5 flex items-center gap-4 hover:border-brand/40 transition-all group cursor-pointer">
                    <div className="w-12 h-12 bg-white rounded-[11px] flex items-center justify-center p-2 shrink-0 group-hover:scale-110 transition-transform duration-500">
                      <QrCode className="text-black w-full h-full" />
                    </div>
                    <div className="space-y-1">
                      <p className="text-[9px] font-normal text-white uppercase tracking-widest">Scan to Download</p>
                      <p className="text-[9px] text-slate-500 font-normal">iOS & Android</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-8 border-t border-white/5 flex flex-col lg:flex-row justify-between items-center gap-8">
            <p className="text-slate-500 text-xs font-normal">
              © 2026 Urmi Exchange. All rights reserved. Built with passion for the decentralized future.
            </p>
            <div className="flex items-center gap-10">
              <div className="flex items-center gap-3 text-slate-500 hover:text-white cursor-pointer transition-all group bg-white/[0.03] px-5 py-2.5 rounded-xl border border-white/5 hover:border-white/20">
                <Globe size={16} className="group-hover:text-brand transition-colors" />
                <span className="text-[10px] font-normal tracking-wide">English</span>
                <ChevronDown size={12} className="opacity-50" />
              </div>
              <div className="flex items-center gap-3 text-slate-500 hover:text-white cursor-pointer transition-all group bg-white/[0.03] px-5 py-2.5 rounded-xl border border-white/5 hover:border-white/20">
                <DollarSign size={16} className="group-hover:text-brand transition-colors" />
                <span className="text-[10px] font-normal tracking-wide">INR</span>
                <ChevronDown size={12} className="opacity-50" />
              </div>
            </div>
          </div>
        </div>
      </footer>
      {/* Chatbot Floating Button */}
      <motion.button
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setShowChatbot(true)}
        className="fixed bottom-6 right-6 w-16 h-16 bg-brand text-black rounded-full shadow-[0_0_30px_rgba(0,200,150,0.3)] flex items-center justify-center z-[100] group overflow-hidden"
      >
        <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/20 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-500"></div>
        <Bot size={32} />
        <div className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 border-2 border-[#0a0a0a] rounded-full"></div>
      </motion.button>

      {/* Chatbot Modal */}
      <AnimatePresence>
        {showChatbot && (
          <div className="fixed inset-0 z-[110] flex items-end justify-end p-6 pointer-events-none">
            <motion.div
              initial={{ opacity: 0, y: 100, scale: 0.9, transformOrigin: 'bottom right' }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 100, scale: 0.9 }}
              className="w-full max-w-[400px] h-[600px] bg-[#121212] border border-white/10 rounded-[2rem] shadow-2xl flex flex-col overflow-hidden pointer-events-auto"
            >
              {/* Header */}
              <div className="p-4 bg-brand flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-black rounded-2xl flex items-center justify-center text-brand shadow-lg">
                    <Bot size={24} />
                  </div>
                  <div>
                    <h3 className="text-base font-normal text-black leading-none">Urmi Assistant</h3>
                    <p className="text-[8px] font-normal text-black/60 uppercase tracking-widest mt-1">Online • AI Powered</p>
                  </div>
                </div>
                <button 
                  onClick={() => setShowChatbot(false)}
                  className="w-8 h-8 bg-black/10 rounded-xl flex items-center justify-center text-black hover:bg-black/20 transition-colors"
                >
                  <X size={16} />
                </button>
              </div>

              {/* Messages */}
              <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {chatMessages.map((msg, idx) => (
                  <div key={idx} className={`flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                      msg.role === 'bot' ? 'bg-brand/10 text-brand' : 'bg-brand text-black font-normal text-[8px]'
                    }`}>
                      {msg.role === 'bot' ? <Bot size={18} /> : 'ME'}
                    </div>
                    <div className={`p-4 rounded-2xl space-y-2 max-w-[80%] ${
                      msg.role === 'bot' 
                        ? 'bg-white/5 border border-white/10 rounded-tl-none' 
                        : 'bg-brand/10 border border-brand/20 rounded-tr-none'
                    }`}>
                      <p className="text-xs text-white leading-relaxed whitespace-pre-wrap">
                        {msg.content}
                      </p>
                      <p className={`text-[8px] font-normal uppercase ${
                        msg.role === 'bot' ? 'text-slate-500' : 'text-brand/60'
                      }`}>
                        {msg.timestamp}
                      </p>
                    </div>
                  </div>
                ))}
                {isChatLoading && (
                  <div className="flex gap-3">
                    <div className="w-8 h-8 bg-brand/10 rounded-lg flex items-center justify-center text-brand shrink-0">
                      <Bot size={18} className="animate-pulse" />
                    </div>
                    <div className="bg-white/5 border border-white/10 p-4 rounded-2xl rounded-tl-none">
                      <div className="flex gap-1">
                        <div className="w-1 h-1 bg-brand rounded-full animate-bounce"></div>
                        <div className="w-1 h-1 bg-brand rounded-full animate-bounce [animation-delay:0.2s]"></div>
                        <div className="w-1 h-1 bg-brand rounded-full animate-bounce [animation-delay:0.4s]"></div>
                      </div>
                    </div>
                  </div>
                )}
                <div ref={chatEndRef} />
              </div>

              {/* Input */}
              <div className="p-4 bg-[#1a1a1a] border-t border-white/10">
                <form 
                  onSubmit={(e) => {
                    e.preventDefault();
                    handleSendMessage();
                  }}
                  className="flex gap-3"
                >
                  <input 
                    type="text" 
                    value={chatInput}
                    onChange={(e) => setChatInput(e.target.value)}
                    placeholder="Ask me anything..."
                    className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-brand/50 transition-colors"
                  />
                  <button 
                    type="submit"
                    disabled={isChatLoading || !chatInput.trim()}
                    className="w-12 h-12 bg-brand text-black rounded-xl flex items-center justify-center shadow-lg shadow-brand/20 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <ArrowUpRight size={24} />
                  </button>
                </form>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Landing;
