// AI Analysis and Insights Generation

import { AIInsight, NewsArticle, TechnicalIndicator, StockQuote } from '@/types';

export function generateAIInsights(
    stock: StockQuote,
    news: NewsArticle[],
    indicators: TechnicalIndicator[]
): AIInsight[] {
    const insights: AIInsight[] = [];

    // Analyze price momentum
    const priceChange = stock.changePercent;
    if (Math.abs(priceChange) > 3) {
        insights.push({
            type: priceChange > 0 ? 'opportunity' : 'risk',
            title: `Strong ${priceChange > 0 ? 'Upward' : 'Downward'} Momentum`,
            description: `${stock.symbol} has moved ${Math.abs(priceChange).toFixed(2)}% today. This significant movement may indicate ${priceChange > 0 ? 'strong buyer interest' : 'selling pressure'}.`,
            confidence: Math.min(Math.abs(priceChange) / 5, 1),
        });
    }

    // Analyze news sentiment
    if (news.length > 0) {
        const sentimentScores = news
            .filter(n => n.sentimentScore !== undefined)
            .map(n => n.sentimentScore!);

        if (sentimentScores.length > 0) {
            const avgSentiment = sentimentScores.reduce((a, b) => a + b, 0) / sentimentScores.length;

            if (Math.abs(avgSentiment) > 0.3) {
                const positiveCount = news.filter(n => n.sentiment === 'positive').length;
                const negativeCount = news.filter(n => n.sentiment === 'negative').length;

                insights.push({
                    type: avgSentiment > 0 ? 'opportunity' : 'risk',
                    title: `${avgSentiment > 0 ? 'Positive' : 'Negative'} News Sentiment`,
                    description: `Recent news shows ${avgSentiment > 0 ? 'favorable' : 'concerning'} sentiment (${positiveCount} positive, ${negativeCount} negative articles). Market perception may be ${avgSentiment > 0 ? 'improving' : 'deteriorating'}.`,
                    confidence: Math.min(Math.abs(avgSentiment), 0.9),
                });
            }
        }
    }

    // Analyze technical indicators
    const buySignals = indicators.filter(i => i.signal === 'buy').length;
    const sellSignals = indicators.filter(i => i.signal === 'sell').length;

    if (buySignals > sellSignals && buySignals >= 2) {
        insights.push({
            type: 'recommendation',
            title: 'Technical Indicators Suggest Bullish Trend',
            description: `${buySignals} out of ${indicators.length} technical indicators are showing buy signals. This suggests potential upward momentum.`,
            confidence: buySignals / indicators.length,
        });
    } else if (sellSignals > buySignals && sellSignals >= 2) {
        insights.push({
            type: 'risk',
            title: 'Technical Indicators Suggest Bearish Trend',
            description: `${sellSignals} out of ${indicators.length} technical indicators are showing sell signals. Consider the downside risks.`,
            confidence: sellSignals / indicators.length,
        });
    }

    // RSI-specific insight
    const rsiIndicator = indicators.find(i => i.name.includes('RSI'));
    if (rsiIndicator) {
        if (rsiIndicator.value < 30) {
            insights.push({
                type: 'opportunity',
                title: 'Potentially Oversold',
                description: `RSI at ${rsiIndicator.value.toFixed(1)} indicates the stock may be oversold. This could present a buying opportunity if fundamentals are strong.`,
                confidence: 0.7,
            });
        } else if (rsiIndicator.value > 70) {
            insights.push({
                type: 'risk',
                title: 'Potentially Overbought',
                description: `RSI at ${rsiIndicator.value.toFixed(1)} suggests the stock may be overbought. Consider taking profits or waiting for a pullback.`,
                confidence: 0.7,
            });
        }
    }

    // Volatility insight
    const dayRange = stock.high - stock.low;
    const volatility = (dayRange / stock.price) * 100;

    if (volatility > 5) {
        insights.push({
            type: 'risk',
            title: 'High Intraday Volatility',
            description: `Today's price range of ${volatility.toFixed(1)}% indicates high volatility. This presents both risks and opportunities for active traders.`,
            confidence: 0.65,
        });
    }

    return insights;
}
