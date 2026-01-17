'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { getStockQuote, getCompanyProfile, getBasicFinancials } from '@/lib/api/stock-data';
import { getStockNews } from '@/lib/api/news';
import { generateTechnicalIndicators } from '@/lib/utils/technical-indicators';
import { generateAIInsights } from '@/lib/api/analysis';
import { useFavorites } from '@/lib/hooks/useFavorites';
import { addRecentSearch } from '@/lib/storage/recent-searches';
import { formatLargeNumber } from '@/lib/utils/format';
import { StockQuote, CompanyProfile, NewsArticle, TechnicalIndicator, AIInsight } from '@/types';

import StockCard from '@/components/StockCard';
import TradingViewChart from '@/components/TradingViewChart';
import NewsSection from '@/components/NewsSection';
import TechnicalIndicators from '@/components/TechnicalIndicators';
import AIInsights from '@/components/AIInsights';
import LoadingSpinner from '@/components/LoadingSpinner';

export default function StockPage() {
    const params = useParams();
    const router = useRouter();
    const ticker = (params.ticker as string).toUpperCase();

    const { isFavorite, addToFavorites, removeFromFavorites } = useFavorites();

    const [stock, setStock] = useState<StockQuote | null>(null);
    const [profile, setProfile] = useState<CompanyProfile | null>(null);
    const [news, setNews] = useState<NewsArticle[]>([]);
    const [indicators, setIndicators] = useState<TechnicalIndicator[]>([]);
    const [insights, setInsights] = useState<AIInsight[]>([]);
    const [fundamentals, setFundamentals] = useState<any>(null);

    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [newsLoading, setNewsLoading] = useState(true);

    const [isFav, setIsFav] = useState(false);

    useEffect(() => {
        setIsFav(isFavorite(ticker));
    }, [ticker, isFavorite]);

    useEffect(() => {
        async function loadStockData() {
            try {
                setIsLoading(true);
                setError(null);

                // Fetch stock quote and profile
                const [quoteData, profileData, fundamentalsData] = await Promise.all([
                    getStockQuote(ticker),
                    getCompanyProfile(ticker),
                    getBasicFinancials(ticker),
                ]);

                if (!quoteData) {
                    setError(`Stock symbol "${ticker}" not found. Please try another symbol.`);
                    setIsLoading(false);
                    return;
                }

                setStock(quoteData);
                setProfile(profileData);
                setFundamentals(fundamentalsData);

                // Add to recent searches
                addRecentSearch(ticker, quoteData.name);

                // Generate technical indicators
                const technicalIndicators = generateTechnicalIndicators(quoteData.price);
                setIndicators(technicalIndicators);

                setIsLoading(false);

                // Load news in background
                setNewsLoading(true);
                const newsData = await getStockNews(ticker, 15);
                setNews(newsData);
                setNewsLoading(false);

                // Generate AI insights
                if (newsData.length > 0) {
                    const aiInsights = generateAIInsights(quoteData, newsData, technicalIndicators);
                    setInsights(aiInsights);
                }

            } catch (err) {
                console.error('Error loading stock data:', err);
                setError('Failed to load stock data. Please try again.');
                setIsLoading(false);
            }
        }

        loadStockData();
    }, [ticker]);

    const handleToggleFavorite = () => {
        if (!stock) return;

        if (isFav) {
            removeFromFavorites(ticker);
            setIsFav(false);
        } else {
            const success = addToFavorites(ticker, stock.name);
            if (success) {
                setIsFav(true);
            }
        }
    };

    if (isLoading) {
        return (
            <div className="min-h-screen bg-bg-primary pt-32 pb-12">
                <div className="container-fluid">
                    <LoadingSpinner />
                    <p className="text-center text-text-secondary mt-4 animate-pulse">Fetching market data...</p>
                </div>
            </div>
        );
    }

    if (error || !stock) {
        return (
            <div className="min-h-screen bg-bg-primary pt-32 pb-12">
                <div className="container-fluid">
                    <div className="glass-panel p-12 text-center max-w-2xl mx-auto">
                        <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-6">
                            <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                            </svg>
                        </div>
                        <h2 className="text-2xl font-bold text-white mb-2">Stock Not Found</h2>
                        <p className="text-gray-400 mb-8">{error}</p>
                        <button onClick={() => router.push('/')} className="btn-primary">
                            Return to Dashboard
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-bg-primary pt-24 pb-12">
            <div className="container-fluid">
                {/* Header Actions */}
                <div className="flex items-center justify-between mb-8">
                    <button
                        onClick={() => router.back()}
                        className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors py-2 px-3 hover:bg-white/5 rounded-lg"
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                        </svg>
                        Back to Dashboard
                    </button>

                    <button
                        onClick={handleToggleFavorite}
                        className={`flex items-center gap-2 px-4 py-2 rounded-lg border transition-all ${isFav
                            ? 'bg-emerald-500/20 border-emerald-500/50 text-emerald-500'
                            : 'bg-white/5 border-white/5 text-gray-400 hover:border-white/20 hover:text-white'
                            }`}
                    >
                        <svg className={`w-5 h-5 ${isFav ? 'fill-current' : ''}`} fill={isFav ? 'currentColor' : 'none'} stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                        </svg>
                        {isFav ? 'In Watchlist' : 'Add to Watchlist'}
                    </button>
                </div>

                {/* Main Grid Layout */}
                <div className="grid lg:grid-cols-12 gap-6">

                    {/* Left/Main Column - Stock Info, Chart & News */}
                    <div className="lg:col-span-8 space-y-6">
                        <StockCard stock={stock} />

                        {/* TradingView Chart - Full Width in this column */}
                        <div className="glass-panel p-1 h-[500px] overflow-hidden">
                            <TradingViewChart symbol={ticker} />
                        </div>

                        {/* Fundamentals Grid */}
                        {fundamentals && Object.keys(fundamentals).length > 0 && (
                            <div className="glass-panel p-6">
                                <h3 className="text-xl font-bold text-white mb-6">Key Metrics</h3>
                                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
                                    <div>
                                        <div className="text-gray-500 text-xs uppercase tracking-wider mb-2">P/E Ratio</div>
                                        <div className="text-white font-semibold text-lg">
                                            {fundamentals.peNormalizedAnnual?.toFixed(2) || 'N/A'}
                                        </div>
                                    </div>
                                    <div>
                                        <div className="text-gray-500 text-xs uppercase tracking-wider mb-2">Market Cap</div>
                                        <div className="text-white font-semibold text-lg">
                                            {stock.marketCap ? formatLargeNumber(stock.marketCap) : 'N/A'}
                                        </div>
                                    </div>
                                    <div>
                                        <div className="text-gray-500 text-xs uppercase tracking-wider mb-2">52W High</div>
                                        <div className="text-white font-semibold text-lg">
                                            ${fundamentals['52WeekHigh']?.toFixed(2) || 'N/A'}
                                        </div>
                                    </div>
                                    <div>
                                        <div className="text-gray-500 text-xs uppercase tracking-wider mb-2">52W Low</div>
                                        <div className="text-white font-semibold text-lg">
                                            ${fundamentals['52WeekLow']?.toFixed(2) || 'N/A'}
                                        </div>
                                    </div>
                                    <div>
                                        <div className="text-gray-500 text-xs uppercase tracking-wider mb-2">Beta</div>
                                        <div className="text-white font-semibold text-lg">
                                            {fundamentals.beta?.toFixed(2) || 'N/A'}
                                        </div>
                                    </div>
                                    <div>
                                        <div className="text-gray-500 text-xs uppercase tracking-wider mb-2">EPS</div>
                                        <div className="text-white font-semibold text-lg">
                                            ${fundamentals.epsBasicExclExtraItemsAnnual?.toFixed(2) || 'N/A'}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        <NewsSection news={news} isLoading={newsLoading} />
                    </div>

                    {/* Right Column - Profile, Analysis & AI */}
                    <div className="lg:col-span-4 space-y-6">

                        {/* Company Info */}
                        {profile && (
                            <div className="glass-panel p-6">
                                <div className="flex items-center gap-4 mb-6">
                                    {profile.logo && (
                                        <div className="w-16 h-16 rounded-xl bg-white/5 p-2 flex items-center justify-center">
                                            <img
                                                src={profile.logo}
                                                alt={profile.name}
                                                className="w-full h-full object-contain"
                                                onError={(e) => {
                                                    (e.target as HTMLImageElement).style.display = 'none';
                                                }}
                                            />
                                        </div>
                                    )}
                                    <div>
                                        <h3 className="text-xl font-bold text-white mb-1">{profile.name}</h3>
                                        <div className="flex flex-wrap gap-2 text-xs">
                                            {profile.exchange && <span className="px-2 py-1 bg-white/5 rounded border border-white/5 text-gray-400">{profile.exchange}</span>}
                                            {profile.industry && <span className="px-2 py-1 bg-white/5 rounded border border-white/5 text-gray-400">{profile.industry}</span>}
                                        </div>
                                    </div>
                                </div>

                                {profile.description && (
                                    <p className="text-gray-400 text-sm leading-relaxed mb-6 line-clamp-4 hover:line-clamp-none transition-all">
                                        {profile.description}
                                    </p>
                                )}

                                {profile.website && (
                                    <a
                                        href={profile.website}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-center justify-center w-full py-2.5 rounded-lg bg-white/5 hover:bg-white/10 text-emerald-400 text-sm font-medium transition-colors border border-white/5"
                                    >
                                        Visit Website
                                        <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                                        </svg>
                                    </a>
                                )}
                            </div>
                        )}

                        {/* AI Insights - Moved to top of sidebar for better visibility */}
                        {insights.length > 0 && (
                            <AIInsights insights={insights} />
                        )}

                        {/* Technical Indicators */}
                        {indicators.length > 0 && (
                            <TechnicalIndicators indicators={indicators} />
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
