// Navigation component - Modern Full Width

'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Navbar() {
    const pathname = usePathname();

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 nav-glass">
            <div className="container-fluid">
                <div className="flex items-center justify-between h-20">
                    {/* Logo */}
                    <Link href="/" className="flex items-center space-x-3 group">
                        <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-xl flex items-center justify-center transform transition-transform group-hover:rotate-6">
                            <span className="text-white font-bold text-xl">$</span>
                        </div>
                        <div className="flex flex-col">
                            <span className="text-xl font-bold tracking-tight text-white">StockAI</span>
                            <span className="text-[10px] uppercase tracking-widest text-emerald-500 font-semibold">Pro Platform</span>
                        </div>
                    </Link>

                    {/* Navigation Links */}
                    <div className="hidden md:flex items-center space-x-10">
                        <Link
                            href="/"
                            className={`text-sm font-medium transition-all hover:text-white relative py-2 ${pathname === '/' ? 'text-white' : 'text-gray-400'
                                }`}
                        >
                            Dashboard
                            {pathname === '/' && (
                                <span className="absolute bottom-0 left-0 w-full h-0.5 bg-emerald-500 rounded-full shadow-[0_0_8px_rgba(16,185,129,0.5)]"></span>
                            )}
                        </Link>
                        <Link
                            href="/#watchlist"
                            className="text-sm font-medium text-gray-400 hover:text-white transition-all py-2"
                        >
                            Watchlist
                        </Link>
                        <Link
                            href="/#features"
                            className="text-sm font-medium text-gray-400 hover:text-white transition-all py-2"
                        >
                            Features
                        </Link>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center space-x-4">
                        <div className="hidden lg:flex items-center text-xs text-gray-500 border border-gray-800 rounded-full px-3 py-1 bg-black/20">
                            <div className="w-2 h-2 rounded-full bg-emerald-500 mr-2 animate-pulse"></div>
                            Market Open
                        </div>

                        <a
                            href="#search"
                            className="hidden md:flex items-center justify-center w-10 h-10 rounded-full border border-gray-800 bg-black/20 text-gray-400 hover:text-white hover:border-emerald-500/50 hover:bg-emerald-500/10 transition-all"
                        >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                            </svg>
                        </a>
                    </div>
                </div>
            </div>
        </nav>
    );
}
