
import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';
import { WalletBalances, Transaction, Order, CurrencyCode, AccountType } from '../types.ts';
import { WALLET_STORAGE_KEY, ORDERS_STORAGE_KEY, TRANS_STORAGE_KEY } from '../constants.tsx';
import { useAuth } from './AuthContext.tsx';

interface UserContextType {
  balances: WalletBalances;
  spotBalances: WalletBalances;
  fundingBalances: WalletBalances;
  transactions: Transaction[];
  orders: Order[];
  depositINR: (amount: number) => void;
  withdrawINR: (amount: number) => boolean;
  executeTrade: (type: 'BUY' | 'SELL', asset: string, amount: number, price: number) => { success: boolean, message: string };
  transferBetweenAccounts: (asset: string, amount: number, from: AccountType, to: AccountType) => boolean;
  getTotalBalanceInINR: (marketPrices: Record<string, number>) => number;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

const INITIAL_BALANCES: WalletBalances = {
  INR: 50000,
  BTC: 0,
  ETH: 0,
  USDT: 0,
  SOL: 0
};

export const UserProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user } = useAuth();
  const [spotBalances, setSpotBalances] = useState<WalletBalances>(INITIAL_BALANCES);
  const [fundingBalances, setFundingBalances] = useState<WalletBalances>({ ...INITIAL_BALANCES, INR: 0 });
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);

  // Derived overall balances for backward compatibility or overview
  const balances = useMemo(() => {
    const allKeys = new Set([...Object.keys(spotBalances), ...Object.keys(fundingBalances)]);
    const result: WalletBalances = { INR: 0, BTC: 0, ETH: 0, USDT: 0, SOL: 0 };
    allKeys.forEach(key => {
      result[key] = (spotBalances[key] || 0) + (fundingBalances[key] || 0);
    });
    return result;
  }, [spotBalances, fundingBalances]);

  // Load user specific data
  useEffect(() => {
    if (user) {
      const storedSpotBalances = localStorage.getItem(`${WALLET_STORAGE_KEY}_spot_${user.id}`);
      const storedFundingBalances = localStorage.getItem(`${WALLET_STORAGE_KEY}_funding_${user.id}`);
      const storedOrders = localStorage.getItem(`${ORDERS_STORAGE_KEY}_${user.id}`);
      const storedTrans = localStorage.getItem(`${TRANS_STORAGE_KEY}_${user.id}`);
      
      if (storedSpotBalances) setSpotBalances(JSON.parse(storedSpotBalances));
      else setSpotBalances(INITIAL_BALANCES);

      if (storedFundingBalances) setFundingBalances(JSON.parse(storedFundingBalances));
      else setFundingBalances({ ...INITIAL_BALANCES, INR: 0 });

      if (storedOrders) setOrders(JSON.parse(storedOrders));
      else setOrders([]);

      if (storedTrans) setTransactions(JSON.parse(storedTrans));
      else setTransactions([]);
    }
  }, [user]);

  // Persist data
  useEffect(() => {
    if (user) {
      localStorage.setItem(`${WALLET_STORAGE_KEY}_spot_${user.id}`, JSON.stringify(spotBalances));
      localStorage.setItem(`${WALLET_STORAGE_KEY}_funding_${user.id}`, JSON.stringify(fundingBalances));
      localStorage.setItem(`${ORDERS_STORAGE_KEY}_${user.id}`, JSON.stringify(orders));
      localStorage.setItem(`${TRANS_STORAGE_KEY}_${user.id}`, JSON.stringify(transactions));
    }
  }, [spotBalances, fundingBalances, orders, transactions, user]);

  const depositINR = (amount: number) => {
    setSpotBalances(prev => ({ ...prev, INR: prev.INR + amount }));
    const trans: Transaction = {
      id: Math.random().toString(36).substr(2, 9),
      type: 'DEPOSIT',
      asset: 'INR',
      amount,
      status: 'COMPLETED',
      timestamp: Date.now(),
      accountType: 'SPOT'
    };
    setTransactions(prev => [trans, ...prev]);
  };

  const withdrawINR = (amount: number): boolean => {
    if (spotBalances.INR < amount) return false;
    setSpotBalances(prev => ({ ...prev, INR: prev.INR - amount }));
    const trans: Transaction = {
      id: Math.random().toString(36).substr(2, 9),
      type: 'WITHDRAW',
      asset: 'INR',
      amount,
      status: 'COMPLETED',
      timestamp: Date.now(),
      accountType: 'SPOT'
    };
    setTransactions(prev => [trans, ...prev]);
    return true;
  };

  const executeTrade = (type: 'BUY' | 'SELL', asset: string, amount: number, price: number): { success: boolean, message: string } => {
    const total = amount * price;

    if (type === 'BUY') {
      if (spotBalances.INR < total) return { success: false, message: 'Insufficient INR balance' };
      setSpotBalances(prev => ({
        ...prev,
        INR: prev.INR - total,
        [asset]: (prev[asset] || 0) + amount
      }));
    } else {
      const currentAssetBalance = spotBalances[asset] || 0;
      if (currentAssetBalance < amount) return { success: false, message: `Insufficient ${asset} balance` };
      setSpotBalances(prev => ({
        ...prev,
        INR: prev.INR + total,
        [asset]: currentAssetBalance - amount
      }));
    }

    const newOrder: Order = {
      id: Math.random().toString(36).substr(2, 9),
      type,
      asset: asset as any,
      price,
      amount,
      total,
      status: 'COMPLETED',
      timestamp: Date.now()
    };

    const trans: Transaction = {
      id: Math.random().toString(36).substr(2, 9),
      type: type === 'BUY' ? 'BUY' : 'SELL',
      asset: asset as any,
      amount,
      price,
      total,
      status: 'COMPLETED',
      timestamp: Date.now(),
      accountType: 'SPOT'
    };

    setOrders(prev => [newOrder, ...prev]);
    setTransactions(prev => [trans, ...prev]);
    return { success: true, message: 'Order executed successfully' };
  };

  const transferBetweenAccounts = (asset: string, amount: number, from: AccountType, to: AccountType): boolean => {
    const fromBalances = from === 'SPOT' ? spotBalances : fundingBalances;

    if ((fromBalances[asset] || 0) < amount) return false;

    if (from === 'SPOT') {
      setSpotBalances(prev => ({ ...prev, [asset]: (prev[asset] || 0) - amount }));
      setFundingBalances(prev => ({ ...prev, [asset]: (prev[asset] || 0) + amount }));
    } else {
      setFundingBalances(prev => ({ ...prev, [asset]: (prev[asset] || 0) - amount }));
      setSpotBalances(prev => ({ ...prev, [asset]: (prev[asset] || 0) + amount }));
    }

    const trans: Transaction = {
      id: Math.random().toString(36).substr(2, 9),
      type: 'TRANSFER',
      asset: asset as any,
      amount,
      status: 'COMPLETED',
      timestamp: Date.now(),
      fromAccount: from,
      toAccount: to
    };
    setTransactions(prev => [trans, ...prev]);
    return true;
  };

  const getTotalBalanceInINR = (marketPrices: Record<string, number>): number => {
    let total = balances.INR;
    (Object.entries(balances) as [string, number][]).forEach(([symbol, amount]) => {
      if (symbol !== 'INR' && marketPrices[symbol]) {
        total += amount * marketPrices[symbol];
      }
    });
    return total;
  };

  return (
    <UserContext.Provider value={{ balances, spotBalances, fundingBalances, transactions, orders, depositINR, withdrawINR, executeTrade, transferBetweenAccounts, getTotalBalanceInINR }}>
      {children}
    </UserContext.Provider>
  );
};

export const useUser = () => {
  const context = useContext(UserContext);
  if (!context) throw new Error('useUser must be used within UserProvider');
  return context;
};
