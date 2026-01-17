// Type definitions for the investment app

export interface StockQuote {
  symbol: string;
  name: string;
  price: number;
  change: number;
  changePercent: number;
  high: number;
  low: number;
  open: number;
  previousClose: number;
  volume: number;
  marketCap?: number;
  peRatio?: number;
  timestamp: number;
}

export interface CompanyProfile {
  symbol: string;
  name: string;
  exchange: string;
  industry?: string;
  sector?: string;
  description?: string;
  website?: string;
  logo?: string;
  marketCap?: number;
  employees?: number;
}

export interface NewsArticle {
  id: string;
  title: string;
  description: string;
  url: string;
  source: string;
  publishedAt: Date;
  image?: string;
  sentiment?: 'positive' | 'negative' | 'neutral';
  sentimentScore?: number;
}

export interface TechnicalIndicator {
  name: string;
  value: number;
  signal: 'buy' | 'sell' | 'neutral';
  description: string;
}

export interface AIInsight {
  type: 'recommendation' | 'risk' | 'opportunity';
  title: string;
  description: string;
  confidence: number;
}

export interface StockSearchResult {
  symbol: string;
  name: string;
  type: string;
  exchange: string;
}

export interface WatchlistItem {
  symbol: string;
  name: string;
  addedAt: Date;
}

export interface RecentSearch {
  symbol: string;
  name: string;
  searchedAt: Date;
}
