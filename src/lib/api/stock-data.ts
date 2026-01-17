// Stock Data API Integration using Finnhub

import { StockQuote, CompanyProfile, StockSearchResult } from '@/types';

const FINNHUB_API_KEY = process.env.NEXT_PUBLIC_FINNHUB_API_KEY || '';
const BASE_URL = 'https://finnhub.io/api/v1';

export async function getStockQuote(symbol: string): Promise<StockQuote | null> {
    try {
        const [quoteRes, profileRes] = await Promise.all([
            fetch(`${BASE_URL}/quote?symbol=${symbol}&token=${FINNHUB_API_KEY}`),
            fetch(`${BASE_URL}/stock/profile2?symbol=${symbol}&token=${FINNHUB_API_KEY}`)
        ]);

        if (!quoteRes.ok || !profileRes.ok) {
            throw new Error('Failed to fetch stock data');
        }

        const quote = await quoteRes.json();
        const profile = await profileRes.json();

        // Finnhub returns empty object if symbol not found
        if (!quote.c || quote.c === 0) {
            return null;
        }

        const change = quote.c - quote.pc;
        const changePercent = ((change / quote.pc) * 100);

        return {
            symbol: symbol.toUpperCase(),
            name: profile.name || symbol,
            price: quote.c,
            change: change,
            changePercent: changePercent,
            high: quote.h,
            low: quote.l,
            open: quote.o,
            previousClose: quote.pc,
            volume: 0, // Finnhub free tier doesn't provide volume in quote
            marketCap: profile.marketCapitalization ? profile.marketCapitalization * 1000000 : undefined,
            timestamp: Date.now(),
        };
    } catch (error) {
        console.error('Error fetching stock quote:', error);
        return null;
    }
}

export async function getCompanyProfile(symbol: string): Promise<CompanyProfile | null> {
    try {
        const response = await fetch(
            `${BASE_URL}/stock/profile2?symbol=${symbol}&token=${FINNHUB_API_KEY}`
        );

        if (!response.ok) {
            throw new Error('Failed to fetch company profile');
        }

        const data = await response.json();

        if (!data.name) {
            return null;
        }

        return {
            symbol: symbol.toUpperCase(),
            name: data.name,
            exchange: data.exchange || '',
            industry: data.finnhubIndustry,
            sector: data.finnhubIndustry,
            description: data.description,
            website: data.weburl,
            logo: data.logo,
            marketCap: data.marketCapitalization ? data.marketCapitalization * 1000000 : undefined,
            employees: data.shareOutstanding,
        };
    } catch (error) {
        console.error('Error fetching company profile:', error);
        return null;
    }
}

export async function searchStocks(query: string): Promise<StockSearchResult[]> {
    if (!query || query.length < 1) {
        return [];
    }

    try {
        const response = await fetch(
            `${BASE_URL}/search?q=${encodeURIComponent(query)}&token=${FINNHUB_API_KEY}`
        );

        if (!response.ok) {
            throw new Error('Failed to search stocks');
        }

        const data = await response.json();

        if (!data.result || data.count === 0) {
            return [];
        }

        // Filter to only show common stocks and limit results
        return data.result
            .filter((item: any) => item.type === 'Common Stock')
            .slice(0, 10)
            .map((item: any) => ({
                symbol: item.symbol,
                name: item.description,
                type: item.type,
                exchange: item.displaySymbol,
            }));
    } catch (error) {
        console.error('Error searching stocks:', error);
        return [];
    }
}

// Get basic fundamentals
export async function getBasicFinancials(symbol: string): Promise<any> {
    try {
        const response = await fetch(
            `${BASE_URL}/stock/metric?symbol=${symbol}&metric=all&token=${FINNHUB_API_KEY}`
        );

        if (!response.ok) {
            throw new Error('Failed to fetch fundamentals');
        }

        const data = await response.json();
        return data.metric || {};
    } catch (error) {
        console.error('Error fetching fundamentals:', error);
        return {};
    }
}
