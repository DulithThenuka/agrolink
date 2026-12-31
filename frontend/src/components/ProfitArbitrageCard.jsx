import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { TrendingUp, Clock, ArrowRight, ShieldCheck, ThermometerSnowflake } from 'lucide-react';
import { riskPigmentColor } from '../utils/pigments';

const BENCHMARK_CROPS = [
  { id: 'tomato', name: 'Welimada Tomatoes (Grade A)', decSpot: 185, forecast48h: 204, ambientShrinkPct: 11, coldShrinkPct: 2.5, market: 'Dambulla DEC' },
  { id: 'samba', name: 'Polonnaruwa Samba Paddy', decSpot: 220, forecast48h: 228, ambientShrinkPct: 0.5, coldShrinkPct: 0.2, market: 'Pettah Wholesale' },
  { id: 'potato', name: 'Keppetipola Red Potatoes', decSpot: 280, forecast48h: 298, ambientShrinkPct: 2.0, coldShrinkPct: 0.6, market: 'Keppetipola DEC' },
  { id: 'chilli', name: 'Jaffna Green Chillies', decSpot: 520, forecast48h: 505, ambientShrinkPct: 7.5, coldShrinkPct: 1.8, market: 'Chavakachcheri' },
  { id: 'onion', name: 'Dambulla Big Onions', decSpot: 310, forecast48h: 334, ambientShrinkPct: 1.8, coldShrinkPct: 0.5, market: 'Dambulla DEC' },
];

export const ProfitArbitrageCard = () => {
  const [selectedId, setSelectedId] = useState('tomato');
  const [quantityKg, setQuantityKg] = useState(500);
  const [hasColdStorage, setHasColdStorage] = useState(false);

  const crop = useMemo(
    () => BENCHMARK_CROPS.find((c) => c.id === selectedId) || BENCHMARK_CROPS[0],
    [selectedId]
  );

  const calc = useMemo(() => {
    const qty = Math.max(10, Number(quantityKg) || 0);
    const shrinkPct = hasColdStorage ? crop.coldShrinkPct : crop.ambientShrinkPct;
    const sellNowNet = qty * crop.decSpot;
    const sellableAfter48h = qty * (1 - shrinkPct / 100);
    const storageCost = hasColdStorage ? qty * 4.5 : 0; // Rs 4.50/kg for 48h cold-room
    const hold48hNet = sellableAfter48h * crop.forecast48h - storageCost;
    const delta = Math.round(hold48hNet - sellNowNet);
    const shouldHold = delta > 0;
    const spoilageRisk = Math.min(1, shrinkPct / 14);
    return {
      qty,
      shrinkPct,
      sellNowNet: Math.round(sellNowNet),
      hold48hNet: Math.round(hold48hNet),
      delta,
      shouldHold,
      riskColor: riskPigmentColor(spoilageRisk),
    };
  }, [crop, quantityKg, hasColdStorage]);

  return (
    <section className="looseleaf-surface border border-hairline-strong rounded-2xl p-5 sm:p-6 shadow-hairline space-y-5 text-left">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-3.5 border-b border-hairline">
        <div>
          <span className="eyebrow-mono block">Profit Arbitrage Engine</span>
          <h2 className="font-display text-xl sm:text-2xl font-semibold text-botanical mt-0.5">
            Sell Now vs. Hold 48 Hours
          </h2>
        </div>
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full font-mono text-[10px] font-semibold uppercase tracking-[0.12em] bg-white border border-hairline text-botanical-700">
          <TrendingUp className="w-3.5 h-3.5 text-botanical-600" />
          {crop.market}
        </span>
      </div>

      {/* Controls */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
        <div className="space-y-1">
          <label className="block font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-ink-subtle">
            Crop Lot
          </label>
          <select
            value={selectedId}
            onChange={(e) => setSelectedId(e.target.value)}
            className="agri-input py-2 text-xs font-semibold"
          >
            {BENCHMARK_CROPS.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-1">
          <label className="block font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-ink-subtle">
            Harvest Volume (kg)
          </label>
          <input
            type="number"
            min="10"
            max="50000"
            step="50"
            value={quantityKg}
            onChange={(e) => setQuantityKg(e.target.value)}
            className="agri-input py-2 text-xs font-mono font-semibold tabular-nums"
          />
        </div>

        <div className="space-y-1">
          <label className="block font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-ink-subtle">
            Storage Mode
          </label>
          <button
            type="button"
            onClick={() => setHasColdStorage((v) => !v)}
            className={`w-full py-2 px-3 rounded-xl border text-xs font-semibold flex items-center justify-between transition cursor-pointer ${
              hasColdStorage
                ? 'bg-botanical text-canvas border-botanical'
                : 'bg-white text-ink border-hairline hover:bg-parchment/60'
            }`}
          >
            <span className="inline-flex items-center gap-1.5">
              <ThermometerSnowflake className="w-3.5 h-3.5" />
              {hasColdStorage ? 'Cold Storage' : 'Ambient Shed'}
            </span>
            <span className="font-mono text-[10px] opacity-80">
              -{calc.shrinkPct}% loss
            </span>
          </button>
        </div>
      </div>

      {/* Side-by-Side Comparison */}
      <div className="grid grid-cols-1 md:grid-cols-3 border border-hairline rounded-xl overflow-hidden bg-white divide-y md:divide-y-0 md:divide-x divide-hairline">
        <div className="p-4 space-y-1">
          <span className="font-mono text-[10px] uppercase tracking-wider text-ink-subtle block">
            Sell Today (Spot Rs. {crop.decSpot}/kg)
          </span>
          <p className="font-display text-2xl font-semibold text-botanical tabular-nums">
            Rs. {calc.sellNowNet.toLocaleString()}
          </p>
          <span className="text-[11px] text-ink-muted block">Immediate escrow settlement</span>
        </div>

        <div className="p-4 space-y-1">
          <span className="font-mono text-[10px] uppercase tracking-wider text-ink-subtle block">
            Hold 48h (Est. Rs. {crop.forecast48h}/kg)
          </span>
          <p className="font-display text-2xl font-semibold text-botanical tabular-nums">
            Rs. {calc.hold48hNet.toLocaleString()}
          </p>
          <span className="text-[11px] text-ink-muted flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full" style={{ backgroundColor: calc.riskColor }} />
            Net after {calc.shrinkPct}% shrinkage{hasColdStorage ? ' + cooling' : ''}
          </span>
        </div>

        <div
          className="p-4 flex flex-col justify-between gap-2"
          style={{
            backgroundColor: calc.shouldHold ? '#F0F5F2' : '#FDF4EF',
          }}
        >
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-ink-muted">
              Verdict
            </span>
            <Clock className="w-3.5 h-3.5 text-botanical-600" />
          </div>
          <div>
            <p className="font-display text-lg font-semibold text-botanical">
              {calc.shouldHold ? 'Hold 48 Hours' : 'Sell Today'}
            </p>
            <p className="font-mono text-xs font-semibold tabular-nums text-botanical-700">
              {calc.delta >= 0 ? '+' : ''}Rs. {Math.abs(calc.delta).toLocaleString()}{' '}
              {calc.shouldHold ? 'projected gain' : 'saved vs. spoilage'}
            </p>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
        <span className="text-[11px] text-ink-muted inline-flex items-center gap-1.5">
          <ShieldCheck className="w-3.5 h-3.5 text-botanical-600" />
          Lock your rate early with an escrow-backed forward contract.
        </span>
        <div className="flex items-center gap-2">
          <Link to="/crops/add" className="agri-btn-primary text-xs px-3.5 py-2">
            <span>List Lot Now</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
          <Link to="/price-prediction" className="agri-btn-secondary text-xs px-3.5 py-2">
            Full Forecast
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ProfitArbitrageCard;
