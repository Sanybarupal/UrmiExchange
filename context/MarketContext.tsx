
import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { CryptoAsset } from '../types.ts';
import { INITIAL_MARKET_DATA } from '../constants.tsx';

interface MarketContextType {
  marketData: CryptoAsset[];
  getAssetBySymbol: (symbol: string) => CryptoAsset | undefined;
  isLoading: boolean;
  error: string | null;
  refreshData: () => Promise<void>;
}

const MarketContext = createContext<MarketContextType | undefined>(undefined);

const COINGECKO_API = 'https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=100&page=1&sparkline=true&price_change_percentage=24h';
const BINANCE_API = 'https://api.binance.com/api/v3/ticker/24hr';

export const MarketProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [marketData, setMarketData] = useState<CryptoAsset[]>(INITIAL_MARKET_DATA);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchMarketData = useCallback(async () => {
    try {
      // Try CoinGecko first
      const response = await fetch(COINGECKO_API);
      if (!response.ok) throw new Error(`CoinGecko error: ${response.status}`);
      const data = await response.json();
      
      const formattedData: CryptoAsset[] = data.map((coin: any) => ({
        id: coin.id,
        symbol: coin.symbol.toUpperCase(),
        name: coin.name,
        price: coin.current_price,
        change24h: coin.price_change_percentage_24h || 0,
        color: coin.symbol === 'btc' ? '#F7931A' : 
               coin.symbol === 'eth' ? '#627EEA' : 
               coin.symbol === 'usdt' ? '#26A17B' : 
               coin.symbol === 'sol' ? '#14F195' : 
               `#${Math.floor(Math.random()*16777215).toString(16)}`,
        history: coin.sparkline_in_7d?.price.map((p: number, i: number) => ({
          time: `${i}h`,
          value: p
        })) || []
      }));

      setMarketData(formattedData);
      setError(null);
    } catch (err) {
      console.warn('CoinGecko fetch failed, trying Binance fallback...', err);
      try {
        // Fallback to Binance
        const response = await fetch(BINANCE_API);
        if (!response.ok) throw new Error(`Binance error: ${response.status}`);
        const data = await response.json();
        
        // Filter for USDT pairs and take top 100 by volume
        const usdtPairs = data
          .filter((item: any) => item.symbol.endsWith('USDT'))
          .sort((a: any, b: any) => parseFloat(b.quoteVolume) - parseFloat(a.quoteVolume))
          .slice(0, 100);

        const formattedData: CryptoAsset[] = usdtPairs.map((item: any) => {
          const symbol = item.symbol.replace('USDT', '');
          return {
            id: item.symbol.toLowerCase(),
            symbol: symbol,
            name: symbol, // Binance doesn't provide full names in this endpoint
            price: parseFloat(item.lastPrice),
            change24h: parseFloat(item.priceChangePercent),
            color: symbol === 'BTC' ? '#F7931A' : 
                   symbol === 'ETH' ? '#627EEA' : 
                   symbol === 'USDT' ? '#26A17B' : 
                   symbol === 'SOL' ? '#14F195' : 
                   `#${Math.floor(Math.random()*16777215).toString(16)}`,
            history: [] // Binance ticker doesn't provide sparkline
          };
        });

        setMarketData(formattedData);
        setError('Using Binance real-time data (CoinGecko rate limited).');
      } catch (fallbackErr) {
        console.error('All market data fetches failed:', fallbackErr);
        setError('Failed to load real-time market data. Using simulated data.');
      }
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchMarketData();
    // Refresh from API every 60 seconds
    const apiInterval = setInterval(fetchMarketData, 60000);

    // Simulation for smooth updates every 5 seconds
    const simInterval = setInterval(() => {
      setMarketData(prev => prev.map(asset => {
        const volatility = asset.symbol === 'USDT' ? 0.0001 : 0.002;
        const change = 1 + (Math.random() * volatility * 2 - volatility);
        const newPrice = asset.price * change;
        
        const newHistory = asset.history.length > 0 
          ? [...asset.history.slice(1), { 
              time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }), 
              value: newPrice 
            }]
          : [];

        return {
          ...asset,
          price: newPrice,
          change24h: asset.change24h + (Math.random() * 0.05 - 0.025),
          history: newHistory
        };
      }));
    }, 5000);

    return () => {
      clearInterval(apiInterval);
      clearInterval(simInterval);
    };
  }, [fetchMarketData]);

  const getAssetBySymbol = (symbol: string) => marketData.find(a => a.symbol === symbol);

  return (
    <MarketContext.Provider value={{ marketData, getAssetBySymbol, isLoading, error, refreshData: fetchMarketData }}>
      {children}
    </MarketContext.Provider>
  );
};

export const useMarket = () => {
  const context = useContext(MarketContext);
  if (!context) throw new Error('useMarket must be used within MarketProvider');
  return context;
};
