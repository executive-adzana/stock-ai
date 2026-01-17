// Local Storage for Favorites/Watchlist

import { WatchlistItem } from '@/types';

const WATCHLIST_KEY = 'stock_watchlist';
const MAX_WATCHLIST = 20;

export function getWatchlist(): WatchlistItem[] {
    if (typeof window === 'undefined') return [];

    try {
        const stored = localStorage.getItem(WATCHLIST_KEY);
        if (!stored) return [];

        const items = JSON.parse(stored);
        return items.map((item: any) => ({
            ...item,
            addedAt: new Date(item.addedAt),
        }));
    } catch (error) {
        console.error('Error loading watchlist:', error);
        return [];
    }
}

export function addToWatchlist(symbol: string, name: string): boolean {
    try {
        const watchlist = getWatchlist();

        // Check if already exists
        if (watchlist.some(item => item.symbol === symbol)) {
            return false;
        }

        // Check max limit
        if (watchlist.length >= MAX_WATCHLIST) {
            throw new Error(`Watchlist limit of ${MAX_WATCHLIST} reached`);
        }

        const newItem: WatchlistItem = {
            symbol: symbol.toUpperCase(),
            name,
            addedAt: new Date(),
        };

        watchlist.unshift(newItem);
        localStorage.setItem(WATCHLIST_KEY, JSON.stringify(watchlist));
        return true;
    } catch (error) {
        console.error('Error adding to watchlist:', error);
        return false;
    }
}

export function removeFromWatchlist(symbol: string): boolean {
    try {
        const watchlist = getWatchlist();
        const filtered = watchlist.filter(item => item.symbol !== symbol.toUpperCase());
        localStorage.setItem(WATCHLIST_KEY, JSON.stringify(filtered));
        return true;
    } catch (error) {
        console.error('Error removing from watchlist:', error);
        return false;
    }
}

export function isInWatchlist(symbol: string): boolean {
    const watchlist = getWatchlist();
    return watchlist.some(item => item.symbol === symbol.toUpperCase());
}
