export interface CoinData {
  id: string;
  name: string;
  symbol: string;
  price: number;
  change24h: number;
  marketCap: string;
  volume: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}

export enum SentimentType {
  BULLISH = 'Bullish',
  BEARISH = 'Bearish',
  NEUTRAL = 'Neutral'
}

export interface SentimentAnalysisResult {
  sentiment: SentimentType;
  confidence: number;
  reasoning: string;
}

export interface ChartDataPoint {
  time: string;
  value: number;
}
