import React from 'react';
import { useApp } from '../../context/AppContext';
import { Wifi, Battery, Signal } from 'lucide-react';

export const MobileFrame: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { isMobileFrame } = useApp();

  if (!isMobileFrame) {
    return <div className="w-full min-h-screen bg-slate-50 text-slate-800">{children}</div>;
  }

  return (
    <div className="min-h-screen bg-slate-950 py-6 px-4 flex items-center justify-center">
      {/* Smartphone Device Frame */}
      <div className="w-full max-w-[410px] h-[840px] bg-slate-900 rounded-[48px] p-3 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.8)] border-4 border-slate-700 relative flex flex-col overflow-hidden">
        
        {/* Dynamic Island / Camera Notch */}
        <div className="absolute top-4 left-1/2 -translate-x-1/2 w-28 h-5 bg-black rounded-full z-50 flex items-center justify-between px-3">
          <div className="w-2.5 h-2.5 rounded-full bg-slate-900 border border-slate-700" />
          <div className="w-2 h-2 rounded-full bg-blue-900/60" />
        </div>

        {/* Status Bar */}
        <div className="h-8 bg-slate-900 text-white px-6 pt-1 text-[11px] font-semibold flex items-center justify-between z-40 select-none">
          <span>20:40</span>
          <div className="flex items-center gap-1.5 text-slate-300">
            <Signal className="w-3 h-3" />
            <Wifi className="w-3 h-3" />
            <Battery className="w-3.5 h-3.5" />
          </div>
        </div>

        {/* Screen Area */}
        <div className="flex-1 bg-slate-50 text-slate-800 rounded-[36px] overflow-hidden flex flex-col relative">
          {children}
        </div>

        {/* Home Indicator Bar */}
        <div className="h-4 bg-slate-900 flex items-center justify-center pt-1">
          <div className="w-32 h-1 bg-slate-600 rounded-full" />
        </div>
      </div>
    </div>
  );
};
