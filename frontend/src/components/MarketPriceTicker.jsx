import React from 'react';
import { Link } from 'react-router-dom';
import { TrendingUp, TrendingDown, Minus, ArrowUpRight } from 'lucide-react';

export const MARKET_TICKER_DATA = [
  { id: 1, code: 'WLM-TOM', name: 'Welimada Tomatoes (Grade A)', category: 'Vegetables', price: 185.00, change: 4.2, trend: 'up', market: 'Dambulla DEC' },
  { id: 2, code: 'PLN-SMB', name: 'Polonnaruwa Samba Rice', category: 'Grains', price: 220.00, change: 1.5, trend: 'up', market: 'Pettah Wholesale' },
  { id: 3, code: 'NWR-POT', name: 'Nuwara Eliya Red Potatoes', category: 'Vegetables', price: 280.00, change: 8.1, trend: 'up', market: 'Keppetipola DEC' },
  { id: 4, code: 'JAF-CHL', name: 'Jaffna Green Chillies', category: 'Spices', price: 520.00, change: -2.4, trend: 'down', market: 'Chavakachcheri' },
  { id: 5, code: 'KND-CRT', name: 'Kandapola Export Carrots', category: 'Vegetables', price: 240.00, change: 3.0, trend: 'up', market: 'Nuwara Eliya' },
  { id: 6, code: 'DMB-ONI', name: 'Dambulla Big Onions', category: 'Vegetables', price: 310.00, change: 6.5, trend: 'up', market: 'Dambulla DEC' },
  { id: 7, code: 'BDW-CAP', name: 'Bandarawela Capsicum', category: 'Vegetables', price: 420.00, change: -1.2, trend: 'down', market: 'Bandarawela' },
  { id: 8, code: 'KRG-COC', name: 'Kurunegala Fresh Coconut', category: 'Plantation', price: 110.00, change: 0.0, trend: 'neutral', market: 'Kurunegala Belt' },
  { id: 9, code: 'EMB-PAP', name: 'Embilipitiya Red Papaya', category: 'Fruits', price: 140.00, change: 5.3, trend: 'up', market: 'Embilipitiya DEC' },
  { id: 10, code: 'MTL-PEP', name: 'Matale Black Pepper (550 GL)', category: 'Spices', price: 1850.00, change: 2.1, trend: 'up', market: 'Matale Spice Hub' },
];

export const MarketPriceTicker = () => {
  const tickerItems = [...MARKET_TICKER_DATA, ...MARKET_TICKER_DATA];

  return (
    <div className="w-full bg-white text-ink border-y border-hairline overflow-hidden relative group py-2 font-sans">
      {/* Edge fade overlays */}
      <div className="absolute left-0 top-0 bottom-0 w-10 sm:w-14 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-10 sm:w-14 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />

      <div className="flex items-center">
        {/* INDICATIVE BENCHMARK BADGE */}
        <div className="shrink-0 pl-4 pr-4 py-1 z-20 flex items-center gap-2 bg-white border-r border-hairline">
          <span className="w-1.5 h-1.5 rounded-full bg-botanical-500 animate-pulse" />
          <span className="font-mono text-[10px] font-semibold tracking-[0.14em] uppercase text-botanical whitespace-nowrap">
            DEC Benchmark
          </span>
        </div>

        {/* MARQUEE TRACK */}
        <div className="overflow-hidden flex-1 select-none">
          <div className="flex items-center divide-x divide-hairline whitespace-nowrap animate-marquee group-hover:[animation-play-state:paused]">
            {tickerItems.map((item, idx) => {
              const isUp = item.trend === 'up';
              const isDown = item.trend === 'down';

              return (
                <Link
                  key={`${item.id}-${idx}`}
                  to="/price-prediction"
                  className="inline-flex items-center gap-3 px-4 py-1 hover:bg-parchment/60 transition-colors cursor-pointer"
                >
                  <span className="font-mono text-[10px] font-semibold tracking-wider text-ink-subtle">
                    {item.code}
                  </span>
                  <span className="text-xs font-medium text-ink">
                    {item.name}
                  </span>
                  <span className="font-mono text-xs font-semibold text-botanical tabular-nums">
                    Rs.&nbsp;{item.price.toFixed(0)}<span className="text-[10px] text-ink-subtle font-normal">/kg</span>
                  </span>
                  <span
                    className={`inline-flex items-center gap-0.5 font-mono text-[10px] font-semibold tabular-nums ${
                      isUp
                        ? 'text-botanical-600'
                        : isDown
                        ? 'text-terracotta-700'
                        : 'text-ink-subtle'
                    }`}
                  >
                    {isUp && <TrendingUp className="w-3 h-3" />}
                    {isDown && <TrendingDown className="w-3 h-3" />}
                    {!isUp && !isDown && <Minus className="w-3 h-3" />}
                    {item.change > 0 ? `+${item.change}%` : item.change < 0 ? `${item.change}%` : '0.0%'}
                  </span>
                </Link>
              );
            })}
          </div>
        </div>

        {/* LINK TO PRICE FORECASTER */}
        <div className="shrink-0 pr-4 pl-4 z-20 hidden lg:flex items-center bg-white border-l border-hairline">
          <Link
            to="/price-prediction"
            className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-botanical hover:text-terracotta flex items-center gap-1 transition-colors"
          >
            <span>Forecasts</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default MarketPriceTicker;
