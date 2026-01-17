// News API Integration

import { NewsArticle } from '@/types';
import { analyzeSentiment } from '../utils/sentiment';

const FINNHUB_API_KEY = process.env.NEXT_PUBLIC_FINNHUB_API_KEY || '';
const NEWS_API_KEY = process.env.NEXT_PUBLIC_NEWS_API_KEY || '';

export async function getStockNews(symbol: string, limit: number = 10): Promise<NewsArticle[]> {
    try {
        // Try Finnhub first (includes news in free tier)
        const fromDate = new Date();
        fromDate.setDate(fromDate.getDate() - 7); // Last 7 days

        const toDate = new Date();

        const response = await fetch(
            `https://finnhub.io/api/v1/company-news?symbol=${symbol}&from=${fromDate.toISOString().split('T')[0]}&to=${toDate.toISOString().split('T')[0]}&token=${FINNHUB_API_KEY}`
        );

        if (!response.ok) {
            throw new Error('Failed to fetch news');
        }

        const data = await response.json();

        if (!data || data.length === 0) {
            return [];
        }

        const articles: NewsArticle[] = data
            .slice(0, limit)
            .map((article: any) => {
                const sentiment = analyzeSentiment(article.headline + ' ' + article.summary);

                return {
                    id: article.id.toString(),
                    title: article.headline,
                    description: article.summary,
                    url: article.url,
                    source: article.source,
                    publishedAt: new Date(article.datetime * 1000),
                    image: article.image,
                    sentiment: sentiment.label,
                    sentimentScore: sentiment.score,
                };
            });

        return articles;
    } catch (error) {
        console.error('Error fetching news:', error);
        return [];
    }
}

// Fallback to NewsAPI if needed
export async function getGeneralStockNews(query: string, limit: number = 10): Promise<NewsArticle[]> {
    if (!NEWS_API_KEY) {
        return [];
    }

    try {
        const response = await fetch(
            `https://newsapi.org/v2/everything?q=${encodeURIComponent(query)}&apiKey=${NEWS_API_KEY}&language=en&sortBy=publishedAt&pageSize=${limit}`
        );

        if (!response.ok) {
            throw new Error('Failed to fetch news from NewsAPI');
        }

        const data = await response.json();

        if (!data.articles || data.articles.length === 0) {
            return [];
        }

        const articles: NewsArticle[] = data.articles.map((article: any, index: number) => {
            const sentiment = analyzeSentiment(article.title + ' ' + article.description);

            return {
                id: `news-${index}`,
                title: article.title,
                description: article.description || '',
                url: article.url,
                source: article.source.name,
                publishedAt: new Date(article.publishedAt),
                image: article.urlToImage,
                sentiment: sentiment.label,
                sentimentScore: sentiment.score,
            };
        });

        return articles;
    } catch (error) {
        console.error('Error fetching news from NewsAPI:', error);
        return [];
    }
}
