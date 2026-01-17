// Technical Indicators Display Component

'use client';

import { TechnicalIndicator } from '@/types';

interface TechnicalIndicatorsProps {
    indicators: TechnicalIndicator[];
}

export default function TechnicalIndicators({ indicators }: TechnicalIndicatorsProps) {
    const getSignalColor = (signal: 'buy' | 'sell' | 'neutral') => {
        switch (signal) {
            case 'buy':
                return 'text-emerald-400 bg-emerald-500/20';
            case 'sell':
                return 'text-red-400 bg-red-500/20';
            default:
                return 'text-text-muted bg-bg-card-hover';
        }
    };

    const getSignalIcon = (signal: 'buy' | 'sell' | 'neutral') => {
        switch (signal) {
            case 'buy':
                return '📈';
            case 'sell':
                return '📉';
            default:
                return '➖';
        }
    };

    return (
        <div className="card p-6">
            <h3 className="text-xl font-bold text-text-primary mb-4">Technical Indicators</h3>

            <div className="space-y-4">
                {indicators.map((indicator, index) => (
                    <div key={index} className="p-4 bg-bg-secondary rounded-lg border border-border-subtle">
                        {/* Indicator Header */}
                        <div className="flex items-center justify-between mb-3">
                            <div className="flex items-center gap-2">
                                <span className="text-lg">{getSignalIcon(indicator.signal)}</span>
                                <h4 className="font-semibold text-text-primary">{indicator.name}</h4>
                            </div>
                            <span className={`px-3 py-1 rounded-full text-xs font-semibold capitalize ${getSignalColor(indicator.signal)}`}>
                                {indicator.signal}
                            </span>
                        </div>

                        {/* Indicator Value */}
                        <div className="mb-2">
                            <span className="text-2xl font-bold text-text-primary">
                                {indicator.value.toFixed(2)}
                            </span>
                        </div>

                        {/* Description */}
                        <p className="text-sm text-text-secondary">
                            {indicator.description}
                        </p>
                    </div>
                ))}
            </div>

            {/* Summary */}
            <div className="mt-6 p-4 bg-accent-primary/10 border border-accent-primary/30 rounded-lg">
                <div className="flex items-start gap-3">
                    <span className="text-2xl">💡</span>
                    <div>
                        <h5 className="font-semibold text-text-primary mb-1">Signal Summary</h5>
                        <p className="text-sm text-text-secondary">
                            {indicators.filter(i => i.signal === 'buy').length} Buy • {' '}
                            {indicators.filter(i => i.signal === 'sell').length} Sell • {' '}
                            {indicators.filter(i => i.signal === 'neutral').length} Neutral
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
