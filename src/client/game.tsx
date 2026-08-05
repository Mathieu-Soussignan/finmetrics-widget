import './index.css';

import { useState, StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

export const Game = () => {
  const [mrr, setMrr] = useState<number>(2500);
  const [growthRate, setGrowthRate] = useState<number>(12);
  const [churnRate, setChurnRate] = useState<number>(2.5);

  const arr = mrr * 12;

  let multiple = 4;
  if (growthRate >= 20) multiple = 8;
  else if (growthRate >= 10) multiple = 6;
  if (churnRate > 5) multiple = Math.max(2, multiple - 1.5);

  const valuationMin = arr * multiple;
  const valuationMax = arr * (multiple + 2);

  return (
    <div className="flex flex-col min-h-screen bg-slate-950 text-white p-6 font-sans">
      <header className="text-center mb-6">
        <h2 className="text-2xl font-bold text-orange-500 mb-1 flex items-center justify-center gap-2">
          <span>📊</span> SaaS Valuation Calculator
        </h2>
        <p className="text-xs text-slate-400">
          Adjust your metrics to estimate your company valuation
        </p>
      </header>

      <main className="flex-1 max-w-md mx-auto w-full space-y-4">
        {/* MRR Input */}
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-semibold text-slate-300">
            Monthly Recurring Revenue – MRR ($)
          </label>
          <input
            type="number"
            value={mrr}
            onChange={(e) => setMrr(Number(e.target.value))}
            className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-white font-medium focus:outline-none focus:border-orange-500 transition-colors"
          />
        </div>

        {/* Growth Input */}
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-semibold text-slate-300">
            Monthly Growth Rate (%)
          </label>
          <input
            type="number"
            value={growthRate}
            onChange={(e) => setGrowthRate(Number(e.target.value))}
            className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-white font-medium focus:outline-none focus:border-orange-500 transition-colors"
          />
        </div>

        {/* Churn Input */}
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-semibold text-slate-300">
            Monthly Churn Rate (%)
          </label>
          <input
            type="number"
            value={churnRate}
            onChange={(e) => setChurnRate(Number(e.target.value))}
            className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-white font-medium focus:outline-none focus:border-orange-500 transition-colors"
          />
        </div>

        {/* Result Card */}
        <div className="bg-slate-900 border-l-4 border-orange-500 rounded-r-lg p-4 mt-6 shadow-lg">
          <div className="text-[10px] uppercase tracking-wider font-bold text-slate-400">
            Annual Recurring Revenue (ARR): ${arr.toLocaleString()}
          </div>
          <div className="text-xl font-bold text-sky-400 my-1">
            ${valuationMin.toLocaleString()} – ${valuationMax.toLocaleString()}
          </div>
          <div className="text-xs font-medium text-emerald-400">
            Estimated multiple: {multiple}x – {multiple + 2}x ARR
          </div>
        </div>
      </main>
    </div>
  );
};

// Accrochage au DOM nécessaire pour Devvit Web
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Game />
  </StrictMode>
);