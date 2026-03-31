
import React from 'react';
import { HashRouter, Routes, Route, Navigate, Outlet } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext.tsx';
import { MarketProvider } from './context/MarketContext.tsx';
import { UserProvider } from './context/UserContext.tsx';

// Components
import Layout from './components/Layout.tsx';

// Pages
import Dashboard from './pages/Dashboard.tsx';
import Market from './pages/Market.tsx';
import Trade from './pages/Trade.tsx';
import Wallet from './pages/Wallet.tsx';
import Orders from './pages/Orders.tsx';
import Profile from './pages/Profile.tsx';
import Login from './pages/Login.tsx';
import Register from './pages/Register.tsx';
import Landing from './pages/Landing.tsx';
import PlaceholderPage from './pages/PlaceholderPage.tsx';
import P2P from './pages/P2P.tsx';
import Staking from './pages/Staking.tsx';
import Launchpad from './pages/Launchpad.tsx';
import Settings from './pages/Settings.tsx';
import Notifications from './pages/Notifications.tsx';
import Referral from './pages/Referral.tsx';
import Menu from './pages/Menu.tsx';
import Transfer from './pages/Transfer.tsx';
import Deposit from './pages/Deposit.tsx';
import Withdraw from './pages/Withdraw.tsx';
import Convert from './pages/Convert.tsx';

const ProtectedRoute = () => {
  const { isAuthenticated, isLoading } = useAuth();
  
  if (isLoading) return <div className="flex items-center justify-center h-screen"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div></div>;
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  
  return (
    <Layout>
      <Outlet />
    </Layout>
  );
};

const PublicRoute = () => {
  const { isAuthenticated, isLoading } = useAuth();
  
  if (isLoading) return <div className="flex items-center justify-center h-screen"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div></div>;
  if (isAuthenticated) return <Navigate to="/dashboard" replace />;
  
  return <Outlet />;
};

const AppLayout = () => {
  return (
    <Layout>
      <Outlet />
    </Layout>
  );
};

const App: React.FC = () => {
  return (
    <HashRouter>
      <AuthProvider>
        <MarketProvider>
          <UserProvider>
            <Routes>
              {/* Landing Page */}
              <Route element={<AppLayout />}>
                <Route path="/" element={<Landing />} />
              </Route>

              {/* Public Routes (Auth) */}
              <Route element={<PublicRoute />}>
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
              </Route>

              {/* Main App Routes (Accessible without login) */}
              <Route element={<AppLayout />}>
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/market" element={<Market />} />
                <Route path="/trade/:coin" element={<Trade />} />
                <Route path="/P2P" element={<P2P />} />
                <Route path="/Staking" element={<Staking />} />
                <Route path="/launchpad" element={<Launchpad />} />
                <Route path="/launchpool" element={<Launchpad />} />
                <Route path="/Menu" element={<Menu />} />
                
                {/* Placeholder Routes */}
                {[
                  'AccountPayment', 'Activity', 'Affiliate_Program', 'Airdrop_Wallets', 'Airdrop_Wallet', 'AllServies', 
                  'Announcements', 'Auto_Invest', 'BlockTrade', 'Blog', 'Brand_Partnerships', 'Buy', 'Buy_USDT', 'Careers', 'Cash', 'Chart', 
                  'Closed_Ads', 'Community', 'Components', 'Conversation', 
                  'Cross_Wallets', 'Data', 'Deposits', 'Discover', 'Earning', 'Earn_Wallet', 
                  'Earn_Wallets', 'Events_Hub', 'Express', 'Favorite', 'Filter', 'Follow', 'Future_Chart', 
                  'Future_Wallets', 'Funding_Wallet', 'Funding_Wallets', 'FuturesGridNew', 
                  'Helpcenter', 'Home', 'Invest', 'Kyc', 'Laon', 'Launch_Platform', 'Learn_Earn', 'Live', 'Megadrop', 
                  'Margin_Wallet', 'Margin_Wallets', 'My_Activity', 'My_Security', 'NewStake', 
                  'News', 'Notification', 'OptionWallet', 'Option_Wallets', 'Order_history', 
                  'Ordercancel', 'P2P_AddHistory', 'P2P_AddNew', 'P2P_Adds', 'P2P_Appeal', 
                  'P2P_Merchant', 'P2P_Order', 'P2P_OrderHistory', 'P2P_OrderNew', 'P2P_Orders', 
                  'P2P_PaymentMethod', 'P2POder', 'P2PProfile', 'P2Ps', 'P2PWebsite', 
                  'P2p_CreateAIert', 'Page', 'Payment_MethodNew', 'Payment_MethodUpdate', 
                  'Payment_Methods', 'Pays', 'Platform', 'Post', 'PostNew', 'Post_Normal', 
                  'Recentlyview', 'Report', 'Research', 'Restrictions', 'Rewards', 'Rewards_Hub', 'Safe_Yield', 'Scratch_Card', 
                  'Security', 'Sell', 'Sell_USDT', 'Sharingcode', 'Sitemap', 'Soon', 'Spot_Chart', 
                  'Spot_Order', 'Spot_Pair', 'Spot_Pairs', 'Spot_Wallet', 'Spot_Wallets', 'Square', 
                  'Stakings', 'Stake', 'StakeNew', 'Stakes', 'StakesNew', 'Tradeinfo', 'Trading', 
                  'Tradingbots', 'Tradingdata_Futures', 'Tradingdata_Spot', 'Transaction', 
                  'Transactions', 'Transfers', 'Unavailable', 'Urmi_AI_Assistant', 'Urmi_Learn', 'User_profile', 
                  'Vip_lnstitutionalServices', 'Vips', 'Website', 'Withdraws', 'Writer'
                ].map(path => (
                  <Route key={path} path={`/${path}`} element={<PlaceholderPage title={path.replace(/_/g, ' ')} />} />
                ))}
              </Route>

              {/* Strictly Protected Routes */}
              <Route element={<ProtectedRoute />}>
                <Route path="/wallet" element={<Wallet />} />
                <Route path="/orders" element={<Orders />} />
                <Route path="/profile" element={<Profile />} />
                <Route path="/Settings" element={<Settings />} />
                <Route path="/Notifications" element={<Notifications />} />
                <Route path="/Referal" element={<Referral />} />
                <Route path="/Transfer" element={<Transfer />} />
                <Route path="/Deposit" element={<Deposit />} />
                <Route path="/Withdraw" element={<Withdraw />} />
                <Route path="/Convert" element={<Convert />} />
              </Route>
              
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </UserProvider>
        </MarketProvider>
      </AuthProvider>
    </HashRouter>
  );
};

export default App;
