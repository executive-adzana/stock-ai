// Local Storage for Recent Searches

import { RecentSearch } from '@/types';

const RECENT_SEARCHES_KEY = 'recent_stock_searches';
const MAX_RECENT = 10;

export function getRecentSearches(): RecentSearch[] {
    if (typeof window === 'undefined') return [];

    try {
        const stored = localStorage.getItem(RECENT_SEARCHES_KEY);
        if (!stored) return [];

        const items = JSON.parse(stored);
        return items.map((item: any) => ({
            ...item,
            searchedAt: new Date(item.searchedAt),
        }));
    } catch (error) {
        console.error('Error loading recent searches:', error);
        return [];
    }
}

export function addRecentSearch(symbol: string, name: string): void {
    try {
        let searches = getRecentSearches();

        // Remove if already exists
        searches = searches.filter(item => item.symbol !== symbol.toUpperCase());

        // Add to front
        const newSearch: RecentSearch = {
            symbol: symbol.toUpperCase(),
            name,
            searchedAt: new Date(),
        };

        searches.unshift(newSearch);

        // Keep only MAX_RECENT
        searches = searches.slice(0, MAX_RECENT);

        localStorage.setItem(RECENT_SEARCHES_KEY, JSON.stringify(searches));
    } catch (error) {
        console.error('Error adding recent search:', error);
    }
}

export function clearRecentSearches(): void {
    try {
        localStorage.removeItem(RECENT_SEARCHES_KEY);
    } catch (error) {
        console.error('Error clearing recent searches:', error);
    }
}
