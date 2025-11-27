import { CoinData, ChartDataPoint } from './types';

export const APP_NAME = "BullCrypto AI";

export const MOCK_COINS: CoinData[] = [
  { id: 'bitcoin', name: 'Bitcoin', symbol: 'BTC', price: 64230.50, change24h: 2.5, marketCap: '$1.2T', volume: '$35B' },
  { id: 'ethereum', name: 'Ethereum', symbol: 'ETH', price: 3450.20, change24h: 1.8, marketCap: '$400B', volume: '$15B' },
  { id: 'solana', name: 'Solana', symbol: 'SOL', price: 145.80, change24h: -0.5, marketCap: '$65B', volume: '$3B' },
  { id: 'bnb', name: 'BNB', symbol: 'BNB', price: 590.10, change24h: 0.2, marketCap: '$87B', volume: '$1.2B' },
  { id: 'xrp', name: 'XRP', symbol: 'XRP', price: 0.62, change24h: -1.2, marketCap: '$34B', volume: '$900M' },
  { id: 'cardano', name: 'Cardano', symbol: 'ADA', price: 0.45, change24h: -0.8, marketCap: '$16B', volume: '$400M' },
];

export const MOCK_CHART_DATA: ChartDataPoint[] = [
  { time: '00:00', value: 63000 },
  { time: '04:00', value: 63500 },
  { time: '08:00', value: 62800 },
  { time: '12:00', value: 64000 },
  { time: '16:00', value: 63800 },
  { time: '20:00', value: 64500 },
  { time: '24:00', value: 64230 },
];
