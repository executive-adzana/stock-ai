/* eslint-disable @next/next/no-img-element */
import { NewsArticle } from '@/types';
import { formatRelativeTime } from '@/lib/utils/format';

interface NewsSectionProps {
    news: NewsArticle[];
    isLoading: boolean;
}

export default function NewsSection({ news, isLoading }: NewsSectionProps) {
    if (isLoading) {
        return (
            <div className="mt-8">
                <h3 className="text-2xl font-bold text-white mb-6">Latest News</h3>
                <div className="grid gap-4">
                    {[1, 2, 3].map((i) => (
                        <div key={i} className="glass-panel h-32 animate-pulse flex items-center p-4">
                            <div className="w-24 h-24 bg-white/5 rounded-lg mr-4"></div>
                            <div className="flex-1 space-y-3">
                                <div className="h-4 bg-white/5 rounded w-3/4"></div>
                                <div className="h-4 bg-white/5 rounded w-1/2"></div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        );
    }

    if (news.length === 0) {
        return (
            <div className="glass-panel p-8 text-center mt-8">
                <p className="text-gray-400">No recent news available.</p>
            </div>
        );
    }

    return (
        <div className="mt-8">
            <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                Latest News
                <span className="text-xs font-normal text-gray-500 bg-white/5 px-2 py-1 rounded-full border border-white/5">
                    AI Sentiment
                </span>
            </h3>

            <div className="grid gap-4">
                {news.map((article) => {
                    // Determine sentiment color
                    let sentimentColor = 'text-gray-400 bg-gray-500/10 border-gray-500/20';
                    if (article.sentiment?.label === 'positive') sentimentColor = 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20';
                    if (article.sentiment?.label === 'negative') sentimentColor = 'text-rose-400 bg-rose-500/10 border-rose-500/20';

                    return (
                        <a
                            key={article.id}
                            href={article.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="glass-panel p-4 flex gap-6 hover:bg-white/5 transition-all group overflow-hidden"
                        >
                            {article.image && (
                                <div className="flex-shrink-0 w-32 h-24 rounded-lg overflow-hidden bg-gray-800 relative hidden sm:block">
                                    <img
                                        src={article.image}
                                        alt=""
                                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                        onError={(e) => {
                                            (e.target as HTMLImageElement).style.display = 'none';
                                        }}
                                    />
                                    <div className="absolute inset-0 ring-1 ring-inset ring-white/10 rounded-lg"></div>
                                </div>
                            )}

                            <div className="flex-1 min-w-0 py-1">
                                <div className="flex items-center gap-3 mb-2">
                                    <span className="text-xs font-medium text-gray-500 uppercase tracking-wider">{article.source}</span>
                                    <span className="text-gray-700 text-[10px]">•</span>
                                    <span className="text-xs text-gray-500">{formatRelativeTime(article.publishedAt)}</span>

                                    {article.sentiment && (
                                        <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full border ${sentimentColor} ml-auto`}>
                                            {article.sentiment.score > 0 ? 'Bullish' : article.sentiment.score < 0 ? 'Bearish' : 'Neutral'}
                                        </span>
                                    )}
                                </div>

                                <h4 className="text-white font-semibold text-lg leading-tight mb-2 group-hover:text-emerald-400 transition-colors line-clamp-2">
                                    {article.title}
                                </h4>

                                <p className="text-gray-400 text-sm line-clamp-2 leading-relaxed">
                                    {article.description}
                                </p>
                            </div>
                        </a>
                    );
                })}
            </div>
        </div>
    );
}
