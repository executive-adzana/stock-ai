import { StockQuote } from '@/types';

interface StockCardProps {
    stock: StockQuote;
}

export default function StockCard({ stock }: StockCardProps) {
    const change = stock.d ?? 0;
    const isPositive = change >= 0;
    const currentPrice = stock.c ?? 0;
    const percentChange = stock.dp ?? 0;

    return (
        <div className="glass-panel p-6 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full blur-2xl -mr-16 -mt-16 transition-opacity group-hover:opacity-100 opacity-50"></div>

            <div className="relative z-10">
                <div className="flex justify-between items-start mb-4">
                    <div>
                        <div className="flex items-center gap-3 mb-1">
                            <h1 className="text-3xl font-bold text-white tracking-tight">{stock.name}</h1>
                            <span className="px-2.5 py-0.5 rounded text-xs font-semibold bg-white/10 text-gray-400 border border-white/5">
                                {stock.symbol}
                            </span>
                        </div>
                    </div>
                    <div className={`flex flex-col items-end ${isPositive ? 'text-emerald-500' : 'text-rose-500'}`}>
                        <span className="text-4xl font-bold tracking-tight text-white mb-1">
                            ${currentPrice.toFixed(2)}
                        </span>
                        <div className="flex items-center gap-1.5 font-medium px-2 py-1 rounded-lg bg-white/5 backdrop-blur-sm">
                            <span className="text-lg">{isPositive ? '↑' : '↓'}</span>
                            <span>{Math.abs(change).toFixed(2)} ({percentChange.toFixed(2)}%)</span>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6 pt-6 border-t border-white/5">
                    <div>
                        <div className="text-gray-500 text-xs font-medium uppercase tracking-wider mb-1">Open</div>
                        <div className="text-white font-semibold text-lg">${(stock.o ?? 0).toFixed(2)}</div>
                    </div>
                    <div>
                        <div className="text-gray-500 text-xs font-medium uppercase tracking-wider mb-1">High</div>
                        <div className="text-white font-semibold text-lg">${(stock.h ?? 0).toFixed(2)}</div>
                    </div>
                    <div>
                        <div className="text-gray-500 text-xs font-medium uppercase tracking-wider mb-1">Low</div>
                        <div className="text-white font-semibold text-lg">${(stock.l ?? 0).toFixed(2)}</div>
                    </div>
                    <div>
                        <div className="text-gray-500 text-xs font-medium uppercase tracking-wider mb-1">Prev Close</div>
                        <div className="text-white font-semibold text-lg text-gray-400">${(stock.pc ?? 0).toFixed(2)}</div>
                    </div>
                </div>
            </div>
        </div>
    );
}
