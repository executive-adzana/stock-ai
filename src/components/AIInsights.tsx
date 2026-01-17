// AI Insights Component

'use client';

import { AIInsight } from '@/types';

interface AIInsightsProps {
    insights: AIInsight[];
}

export default function AIInsights({ insights }: AIInsightsProps) {
    const getInsightStyle = (type: AIInsight['type']) => {
        switch (type) {
            case 'recommendation':
                return {
                    bg: 'bg-blue-500/10',
                    border: 'border-blue-500/30',
                    icon: '🎯',
                    label: 'Recommendation',
                    labelColor: 'text-blue-400',
                };
            case 'opportunity':
                return {
                    bg: 'bg-emerald-500/10',
                    border: 'border-emerald-500/30',
                    icon: '💎',
                    label: 'Opportunity',
                    labelColor: 'text-emerald-400',
                };
            case 'risk':
                return {
                    bg: 'bg-red-500/10',
                    border: 'border-red-500/30',
                    icon: '⚠️',
                    label: 'Risk',
                    labelColor: 'text-red-400',
                };
        }
    };

    if (insights.length === 0) {
        return (
            <div className="card p-6">
                <h3 className="text-xl font-bold text-text-primary mb-4">AI-Powered Insights</h3>
                <p className="text-text-muted text-center py-8">
                    Analyzing data to generate insights...
                </p>
            </div>
        );
    }

    return (
        <div className="card p-6">
            <div className="flex items-center gap-2 mb-6">
                <span className="text-2xl">🤖</span>
                <h3 className="text-xl font-bold text-text-primary">AI-Powered Insights</h3>
            </div>

            <div className="space-y-4">
                {insights.map((insight, index) => {
                    const style = getInsightStyle(insight.type);

                    return (
                        <div
                            key={index}
                            className={`p-5 rounded-lg border ${style.bg} ${style.border}`}
                        >
                            {/* Header */}
                            <div className="flex items-start justify-between mb-3">
                                <div className="flex items-center gap-2">
                                    <span className="text-xl">{style.icon}</span>
                                    <span className={`text-xs font-semibold uppercase tracking-wide ${style.labelColor}`}>
                                        {style.label}
                                    </span>
                                </div>
                                {/* Confidence Score */}
                                <div className="flex items-center gap-2">
                                    <div className="text-xs text-text-muted">Confidence</div>
                                    <div className="flex items-center gap-1">
                                        {[...Array(5)].map((_, i) => (
                                            <div
                                                key={i}
                                                className={`w-1.5 h-3 rounded-full ${i < Math.round(insight.confidence * 5)
                                                        ? 'bg-accent-primary'
                                                        : 'bg-bg-card-hover'
                                                    }`}
                                            />
                                        ))}
                                    </div>
                                </div>
                            </div>

                            {/* Title */}
                            <h4 className="font-bold text-text-primary mb-2 text-lg">
                                {insight.title}
                            </h4>

                            {/* Description */}
                            <p className="text-text-secondary text-sm leading-relaxed">
                                {insight.description}
                            </p>
                        </div>
                    );
                })}
            </div>

            {/* Disclaimer */}
            <div className="mt-6 p-4 bg-bg-secondary rounded-lg border border-border-subtle">
                <p className="text-xs text-text-muted leading-relaxed">
                    <strong>Disclaimer:</strong> These AI-generated insights are for informational purposes only and should not be considered as financial advice. Always conduct your own research and consult with a qualified financial advisor before making investment decisions.
                </p>
            </div>
        </div>
    );
}
