// Watchlist/Favorites Component

'use client';

import Link from 'next/link';
import { useFavorites } from '@/lib/hooks/useFavorites';

export default function WatchlistSection() {
    const { watchlist, isLoaded } = useFavorites();

    if (!isLoaded) {
        return (
            <div className="card p-6">
                <h3 className="text-xl font-bold text-text-primary mb-4">My Watchlist</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {[1, 2, 3].map((i) => (
                        <div key={i} className="skeleton h-20 rounded-lg" />
                    ))}
                </div>
            </div>
        );
    }

    if (watchlist.length === 0) {
        return (
            <div className="card p-8 text-center" id="watchlist">
                <div className="text-5xl mb-4">⭐</div>
                <h3 className="text-xl font-bold text-text-primary mb-2">Your Watchlist is Empty</h3>
                <p className="text-text-secondary mb-6">
                    Search for stocks and add them to your watchlist to track them here
                </p>
                <a href="#search" className="btn-primary inline-block">
                    Search Stocks
                </a>
            </div>
        );
    }

    return (
        <div className="card p-6" id="watchlist">
            <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold text-text-primary">
                    My Watchlist
                    <span className="ml-2 text-sm font-normal text-text-muted">
                        ({watchlist.length} stocks)
                    </span>
                </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {watchlist.map((item) => (
                    <Link
                        key={item.symbol}
                        href={`/stock/${item.symbol}`}
                        className="p-4 bg-bg-secondary hover:bg-bg-card-hover rounded-lg border border-border-subtle hover:border-accent-primary transition-all group"
                    >
                        <div className="flex items-start justify-between">
                            <div className="flex-1">
                                <div className="font-bold text-lg text-text-primary group-hover:text-accent-primary transition-colors">
                                    {item.symbol}
                                </div>
                                <div className="text-sm text-text-secondary truncate">
                                    {item.name}
                                </div>
                            </div>
                            <svg className="w-5 h-5 text-accent-primary flex-shrink-0 mt-1" fill="currentColor" viewBox="0 0 20 20">
                                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                            </svg>
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    );
}
