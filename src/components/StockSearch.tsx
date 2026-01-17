// Stock search component with autocomplete

'use client';

import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { searchStocks } from '@/lib/api/stock-data';
import { StockSearchResult } from '@/types';
import { addRecentSearch } from '@/lib/storage/recent-searches';

interface StockSearchProps {
    autoFocus?: boolean;
    onSelect?: (symbol: string) => void;
}

export default function StockSearch({ autoFocus = false, onSelect }: StockSearchProps) {
    const [query, setQuery] = useState('');
    const [results, setResults] = useState<StockSearchResult[]>([]);
    const [isSearching, setIsSearching] = useState(false);
    const [showResults, setShowResults] = useState(false);
    const searchRef = useRef<HTMLDivElement>(null);
    const router = useRouter();

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
                setShowResults(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    useEffect(() => {
        const searchDebounced = setTimeout(async () => {
            if (query.length >= 1) {
                setIsSearching(true);
                const searchResults = await searchStocks(query);
                setResults(searchResults);
                setIsSearching(false);
                setShowResults(true);
            } else {
                setResults([]);
                setShowResults(false);
            }
        }, 300);

        return () => clearTimeout(searchDebounced);
    }, [query]);

    const handleSelect = (result: StockSearchResult) => {
        addRecentSearch(result.symbol, result.name);
        setQuery('');
        setShowResults(false);

        if (onSelect) {
            onSelect(result.symbol);
        } else {
            router.push(`/stock/${result.symbol}`);
        }
    };

    return (
        <div ref={searchRef} className="relative w-full">
            {/* Search Input */}
            <div className="relative">
                <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search stocks (e.g., AAPL, TSLA, GOOGL)..."
                    className="input-field pl-12 pr-4 text-lg"
                    autoFocus={autoFocus}
                />
                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted">
                    {isSearching ? (
                        <div className="w-5 h-5 border-2 border-accent-primary border-t-transparent rounded-full animate-spin" />
                    ) : (
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                        </svg>
                    )}
                </div>
            </div>

            {/* Search Results Dropdown */}
            {showResults && results.length > 0 && (
                <div className="absolute top-full mt-2 w-full card p-2 animate-fade-in max-h-96 overflow-y-auto">
                    {results.map((result) => (
                        <button
                            key={result.symbol}
                            onClick={() => handleSelect(result)}
                            className="w-full p-3 text-left hover:bg-bg-card-hover rounded-lg transition-colors"
                        >
                            <div className="flex items-center justify-between">
                                <div>
                                    <div className="font-semibold text-text-primary">{result.symbol}</div>
                                    <div className="text-sm text-text-secondary truncate">{result.name}</div>
                                </div>
                                <div className="text-xs text-text-muted">{result.exchange}</div>
                            </div>
                        </button>
                    ))}
                </div>
            )}

            {showResults && results.length === 0 && query.length >= 1 && !isSearching && (
                <div className="absolute top-full mt-2 w-full card p-4 animate-fade-in text-center text-text-muted">
                    No stocks found for "{query}"
                </div>
            )}
        </div>
    );
}
