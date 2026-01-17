'use client';

import { useState, useEffect } from 'react';
import { getRecentSearches } from '@/lib/storage/recent-searches';
import { RecentSearch } from '@/types';
import Link from 'next/link';

import StockSearch from '@/components/StockSearch';
import WatchlistSection from '@/components/WatchlistSection';
import Navbar from '@/components/Navbar';

export default function HomePage() {
  const [recentSearches, setRecentSearches] = useState<RecentSearch[]>([]);

  useEffect(() => {
    setRecentSearches(getRecentSearches());
  }, []);

  return (
    <div className="min-h-screen bg-bg-primary font-sans selection:bg-emerald-500/30">

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        {/* Immersive Background Elements */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[500px] bg-emerald-500/10 blur-[120px] rounded-full pointer-events-none opacity-20" />
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-blue-600/10 blur-[100px] rounded-full pointer-events-none opacity-20" />

        <div className="container-fluid relative z-10 px-4">
          <div className="flex flex-col items-center text-center max-w-4xl mx-auto">

            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-8 animate-fade-in-up">
              <span className="flex relative h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span className="text-xs font-medium text-gray-300 tracking-wide uppercase">AI-Powered Analysis v2.0</span>
            </div>

            <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-8 leading-tight animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
              <span className="text-white">Master the</span>
              <br />
              <span className="text-gradient-green">Stock Market</span>
            </h1>

            <p className="text-xl md:text-2xl text-gray-400 mb-12 max-w-2xl mx-auto leading-relaxed animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
              Real-time data, professional-grade charts, and AI-driven insights to help you trade with confidence.
            </p>

            {/* Main Search */}
            <div id="search" className="w-full max-w-2xl mx-auto mb-10 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
              <div className="p-1 rounded-2xl bg-gradient-to-r from-emerald-500/20 via-blue-500/20 to-emerald-500/20 p-[1px]">
                <div className="bg-[#0a0a0a] rounded-2xl overflow-hidden shadow-2xl shadow-emerald-900/10">
                  <StockSearch autoFocus={false} />
                </div>
              </div>
            </div>

            {/* Recent Searches */}
            {recentSearches.length > 0 && (
              <div className="flex flex-wrap justify-center gap-3 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
                <span className="text-sm text-gray-500 py-1.5">Recent:</span>
                {recentSearches.slice(0, 4).map((search) => (
                  <Link
                    key={search.symbol}
                    href={`/stock/${search.symbol}`}
                    className="px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-sm text-gray-300 transition-colors border border-white/5 hover:border-emerald-500/30"
                  >
                    {search.symbol}
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Trending / Popular Section */}
      <section className="py-20 border-t border-white/5">
        <div className="container-fluid px-4">
          <div className="flex items-center justify-between mb-10">
            <div>
              <h2 className="text-3xl font-bold text-white mb-2">Market Movers</h2>
              <p className="text-gray-400">Most active stocks today</p>
            </div>
            <Link href="/market" className="text-sm text-emerald-500 hover:text-emerald-400 font-medium">
              View All Market Data →
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4">
            {['AAPL', 'MSFT', 'GOOGL', 'AMZN', 'TSLA', 'NVDA', 'META', 'NFLX'].map((symbol) => (
              <Link
                key={symbol}
                href={`/stock/${symbol}`}
                className="glass-panel p-5 text-center group hover:border-emerald-500/30"
              >
                <div className="w-10 h-10 mx-auto bg-white/5 rounded-full flex items-center justify-center mb-3 group-hover:scale-110 transition-transform group-hover:bg-emerald-500/10">
                  <span className="text-xs font-bold text-white group-hover:text-emerald-500">{symbol[0]}</span>
                </div>
                <div className="font-bold text-white text-lg mb-1">{symbol}</div>
                <div className="text-xs text-gray-500 group-hover:text-emerald-400 transition-colors">Analyzed</div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Watchlist Section */}
      <section className="py-20 bg-gradient-to-b from-[#0a0a0a] to-black">
        <div className="container-fluid px-4">
          <WatchlistSection />
        </div>
      </section>

      {/* Features Showcase */}
      <section id="features" className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-emerald-900/5" />
        <div className="container-fluid px-4 relative z-10">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Pro-Level Analysis</h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Everything you need to make smarter, data-driven investment decisions.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="glass-panel p-8 relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-3 opacity-10 group-hover:opacity-20 transition-opacity">
                <svg className="w-24 h-24 text-white" stroke="currentColor" fill="none" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z"></path></svg>
              </div>
              <div className="w-12 h-12 bg-blue-500/20 rounded-xl flex items-center justify-center mb-6 text-2xl">
                📊
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Live Market Data</h3>
              <p className="text-gray-400 leading-relaxed">
                Connect directly to global exchanges with Finnhub API for millisecond-latency price updates.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="glass-panel p-8 relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-3 opacity-10 group-hover:opacity-20 transition-opacity">
                <svg className="w-24 h-24 text-white" stroke="currentColor" fill="none" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"></path></svg>
              </div>
              <div className="w-12 h-12 bg-purple-500/20 rounded-xl flex items-center justify-center mb-6 text-2xl">
                🤖
              </div>
              <h3 className="text-xl font-bold text-white mb-3">AI Sentiment Engine</h3>
              <p className="text-gray-400 leading-relaxed">
                Our AI analyzes thousands of news sources instantly to gauge market sentiment and predict moves.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="glass-panel p-8 relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-3 opacity-10 group-hover:opacity-20 transition-opacity">
                <svg className="w-24 h-24 text-white" stroke="currentColor" fill="none" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"></path></svg>
              </div>
              <div className="w-12 h-12 bg-emerald-500/20 rounded-xl flex items-center justify-center mb-6 text-2xl">
                📈
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Technical Indicators</h3>
              <p className="text-gray-400 leading-relaxed">
                Advanced RSI, MACD, and Moving Average calculations visualized for precise entry/exit points.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/5 py-12 bg-black">
        <div className="container-fluid px-4">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-2 mb-4 md:mb-0">
              <div className="w-6 h-6 bg-emerald-600 rounded-lg flex items-center justify-center">
                <span className="text-white text-xs font-bold">$</span>
              </div>
              <span className="font-bold text-white">StockAI</span>
            </div>
            <p className="text-gray-600 text-sm">
              © 2024 StockAI Platform. Powered by Finnhub.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
