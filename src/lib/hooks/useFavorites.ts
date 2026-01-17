// Custom hooks for data fetching and state management

'use client';

import { useState, useEffect } from 'react';
import { WatchlistItem } from '@/types';
import { getWatchlist, addToWatchlist as addToWatchlistStorage, removeFromWatchlist as removeFromWatchlistStorage, isInWatchlist } from '../storage/favorites';

export function useFavorites() {
    const [watchlist, setWatchlist] = useState<WatchlistItem[]>([]);
    const [isLoaded, setIsLoaded] = useState(false);

    useEffect(() => {
        setWatchlist(getWatchlist());
        setIsLoaded(true);
    }, []);

    const addToFavorites = (symbol: string, name: string): boolean => {
        const success = addToWatchlistStorage(symbol, name);
        if (success) {
            setWatchlist(getWatchlist());
        }
        return success;
    };

    const removeFromFavorites = (symbol: string): boolean => {
        const success = removeFromWatchlistStorage(symbol);
        if (success) {
            setWatchlist(getWatchlist());
        }
        return success;
    };

    const isFavorite = (symbol: string): boolean => {
        return isInWatchlist(symbol);
    };

    return {
        watchlist,
        isLoaded,
        addToFavorites,
        removeFromFavorites,
        isFavorite,
    };
}
