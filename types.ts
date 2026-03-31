
export interface User {
  id: string;
  email?: string;
  name?: string;
  walletAddress?: string;
  joinedDate: string;
}

export interface WalletBalances {
  INR: number;
  BTC: number;
  ETH: number;
  USDT: number;
  SOL: number;
  [key: string]: number;
}

export type CurrencyCode = string;

export type AccountType = 'SPOT' | 'FUNDING';

export interface Transaction {
  id: string;
  type: 'DEPOSIT' | 'WITHDRAW' | 'BUY' | 'SELL' | 'TRANSFER';
  asset: CurrencyCode;
  amount: number;
  price?: number;
  total?: number;
  status: 'COMPLETED' | 'PENDING';
  timestamp: number;
  accountType?: AccountType;
  fromAccount?: AccountType;
  toAccount?: AccountType;
}

export interface Order {
  id: string;
  type: 'BUY' | 'SELL';
  asset: CurrencyCode;
  price: number;
  amount: number;
  total: number;
  timestamp: number;
  status: 'COMPLETED';
}

export interface CryptoAsset {
  id: string;
  symbol: string;
  name: string;
  price: number;
  change24h: number;
  color: string;
  history: { time: string; value: number }[];
}
