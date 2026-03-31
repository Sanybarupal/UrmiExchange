
import { CryptoAsset } from './types.ts';

export const INITIAL_MARKET_DATA: CryptoAsset[] = [
  {
    id: 'bitcoin',
    symbol: 'BTC',
    name: 'Bitcoin',
    price: 5400000,
    change24h: 2.45,
    color: '#F7931A',
    history: Array.from({ length: 20 }, (_, i) => ({ time: `${i}:00`, value: 5300000 + Math.random() * 200000 }))
  },
  {
    id: 'ethereum',
    symbol: 'ETH',
    name: 'Ethereum',
    price: 280000,
    change24h: -1.2,
    color: '#627EEA',
    history: Array.from({ length: 20 }, (_, i) => ({ time: `${i}:00`, value: 270000 + Math.random() * 20000 }))
  },
  {
    id: 'tether',
    symbol: 'USDT',
    name: 'Tether',
    price: 83.5,
    change24h: 0.01,
    color: '#26A17B',
    history: Array.from({ length: 20 }, (_, i) => ({ time: `${i}:00`, value: 83.4 + Math.random() * 0.2 }))
  },
  {
    id: 'solana',
    symbol: 'SOL',
    name: 'Solana',
    price: 12500,
    change24h: 5.8,
    color: '#14F195',
    history: Array.from({ length: 20 }, (_, i) => ({ time: `${i}:00`, value: 11000 + Math.random() * 3000 }))
  }
];

export const AUTH_STORAGE_KEY = 'urmi_auth_user';
export const WALLET_STORAGE_KEY = 'urmi_wallet_data';
export const ORDERS_STORAGE_KEY = 'urmi_orders_data';
export const TRANS_STORAGE_KEY = 'urmi_transactions_data';
