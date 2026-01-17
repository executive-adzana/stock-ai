// Technical Indicators Calculation

import { TechnicalIndicator } from '@/types';

export interface PriceData {
    close: number;
    high: number;
    low: number;
    volume?: number;
}

// Simple Moving Average
export function calculateSMA(prices: number[], period: number): number {
    if (prices.length < period) return 0;

    const sum = prices.slice(-period).reduce((a, b) => a + b, 0);
    return sum / period;
}

// Exponential Moving Average
export function calculateEMA(prices: number[], period: number): number {
    if (prices.length < period) return 0;

    const multiplier = 2 / (period + 1);
    let ema = prices.slice(0, period).reduce((a, b) => a + b, 0) / period;

    for (let i = period; i < prices.length; i++) {
        ema = (prices[i] - ema) * multiplier + ema;
    }

    return ema;
}

// Relative Strength Index (RSI)
export function calculateRSI(prices: number[], period: number = 14): number {
    if (prices.length < period + 1) return 50;

    let gains = 0;
    let losses = 0;

    for (let i = prices.length - period; i < prices.length; i++) {
        const change = prices[i] - prices[i - 1];
        if (change > 0) {
            gains += change;
        } else {
            losses += Math.abs(change);
        }
    }

    const avgGain = gains / period;
    const avgLoss = losses / period;

    if (avgLoss === 0) return 100;

    const rs = avgGain / avgLoss;
    const rsi = 100 - (100 / (1 + rs));

    return rsi;
}

// MACD (Moving Average Convergence Divergence)
export interface MACDResult {
    macd: number;
    signal: number;
    histogram: number;
}

export function calculateMACD(prices: number[]): MACDResult {
    const ema12 = calculateEMA(prices, 12);
    const ema26 = calculateEMA(prices, 26);
    const macd = ema12 - ema26;

    // Signal line is 9-day EMA of MACD
    const macdValues = [macd]; // Simplified, should use historical MACD values
    const signal = macd; // Simplified
    const histogram = macd - signal;

    return { macd, signal, histogram };
}

// Generate technical indicators with signals
export function generateTechnicalIndicators(
    currentPrice: number,
    historicalPrices: number[] = []
): TechnicalIndicator[] {
    const indicators: TechnicalIndicator[] = [];

    // Generate some sample historical prices if none provided
    const prices = historicalPrices.length > 0 ? historicalPrices : generateSamplePrices(currentPrice, 30);

    // RSI Indicator
    const rsi = calculateRSI(prices);
    let rsiSignal: 'buy' | 'sell' | 'neutral' = 'neutral';
    if (rsi < 30) rsiSignal = 'buy';
    else if (rsi > 70) rsiSignal = 'sell';

    indicators.push({
        name: 'RSI (14)',
        value: rsi,
        signal: rsiSignal,
        description: rsi < 30 ? 'Oversold - Potential Buy' : rsi > 70 ? 'Overbought - Potential Sell' : 'Neutral Range',
    });

    // Moving Averages
    const sma20 = calculateSMA(prices, 20);
    const sma50 = calculateSMA(prices, 50);

    indicators.push({
        name: 'SMA (20)',
        value: sma20,
        signal: currentPrice > sma20 ? 'buy' : 'sell',
        description: currentPrice > sma20 ? 'Price above 20-day average' : 'Price below 20-day average',
    });

    indicators.push({
        name: 'SMA (50)',
        value: sma50,
        signal: currentPrice > sma50 ? 'buy' : 'sell',
        description: currentPrice > sma50 ? 'Price above 50-day average' : 'Price below 50-day average',
    });

    // MACD
    const macd = calculateMACD(prices);
    indicators.push({
        name: 'MACD',
        value: macd.macd,
        signal: macd.histogram > 0 ? 'buy' : macd.histogram < 0 ? 'sell' : 'neutral',
        description: macd.histogram > 0 ? 'Bullish Momentum' : 'Bearish Momentum',
    });

    return indicators;
}

// Helper to generate sample prices for demo
function generateSamplePrices(currentPrice: number, count: number): number[] {
    const prices: number[] = [];
    let price = currentPrice * 0.95; // Start 5% lower

    for (let i = 0; i < count; i++) {
        const change = (Math.random() - 0.48) * (price * 0.02); // Slight upward bias
        price += change;
        prices.push(price);
    }

    return prices;
}
