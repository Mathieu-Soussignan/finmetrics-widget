import './index.css';

import { context, requestExpandedMode } from '@devvit/web/client';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

export const Splash = () => {
  return (
    <div className="flex relative flex-col justify-center items-center min-h-screen gap-4 bg-slate-950 text-white p-6">
      <div className="text-6xl mb-2">📊</div>
      
      <div className="flex flex-col items-center gap-2 max-w-sm text-center">
        <h1 className="text-2xl font-bold text-white">
          SaaS Valuation Simulator
        </h1>
        <p className="text-sm text-slate-400">
          Hello {context.username ?? 'builder'}! Estimate the value of your SaaS in real time, directly on Reddit.
        </p>
      </div>

      <div className="flex items-center justify-center mt-4">
        <button
          className="flex items-center justify-center bg-[#FF4500] hover:bg-[#e03d00] text-white font-semibold h-11 px-6 rounded-full cursor-pointer transition-all shadow-lg shadow-orange-950/40"
          onClick={(e) => requestExpandedMode(e.nativeEvent, 'game')}
        >
          Launch Simulator 🚀
        </button>
      </div>
    </div>
  );
};

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Splash />
  </StrictMode>
);