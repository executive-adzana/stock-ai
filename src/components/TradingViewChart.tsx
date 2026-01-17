// TradingView Chart Widget Component

'use client';

import { useEffect, useRef } from 'react';

interface TradingViewChartProps {
    symbol: string;
}

export default function TradingViewChart({ symbol }: TradingViewChartProps) {
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!containerRef.current) return;

        // Clear previous content
        containerRef.current.innerHTML = '';

        const script = document.createElement('script');
        script.src = 'https://s3.tradingview.com/tv.js';
        script.async = true;
        script.onload = () => {
            if (typeof (window as any).TradingView !== 'undefined') {
                new (window as any).TradingView.widget({
                    autosize: true,
                    symbol: symbol,
                    interval: 'D',
                    timezone: 'Etc/UTC',
                    theme: 'dark',
                    style: '1',
                    locale: 'en',
                    toolbar_bg: '#0a0a0a',
                    enable_publishing: false,
                    hide_side_toolbar: false,
                    allow_symbol_change: true,
                    container_id: 'tradingview_chart',
                    backgroundColor: '#0a0a0a',
                    gridColor: '#1a1a1a',
                    hide_top_toolbar: false,
                    hide_legend: false,
                    save_image: false,
                    studies: [
                        'MASimple@tv-basicstudies',
                    ],
                });
            }
        };

        const container = document.createElement('div');
        container.id = 'tradingview_chart';
        container.style.height = '100%';
        container.style.width = '100%';

        containerRef.current.appendChild(container);
        document.head.appendChild(script);

        return () => {
            if (document.head.contains(script)) {
                document.head.removeChild(script);
            }
        };
    }, [symbol]);

    return (
        <div className="card p-0 overflow-hidden" style={{ height: '500px' }}>
            <div ref={containerRef} className="w-full h-full" />
        </div>
    );
}
