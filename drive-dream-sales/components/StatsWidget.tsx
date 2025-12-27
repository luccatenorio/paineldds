import React, { useState } from 'react';
import { Settings, Zap } from 'lucide-react';
import { INITIAL_GROUPS } from '../constants';

const StatsWidget: React.FC = () => {
  const [dispatchRate, setDispatchRate] = useState<number>(2);

  return (
    <div className="flex flex-col gap-4 h-full">
      {/* Dispatch Rate Selector */}
      <div className="bg-brand-card p-5 rounded-xl border border-white/5">
        <div className="flex justify-between items-center mb-4">
          <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">Disparos por dia</span>
          <Zap size={14} className="text-brand-yellow" />
        </div>
        <div className="grid grid-cols-3 gap-2">
          {[1, 2, 3].map((rate) => (
            <button
              key={rate}
              onClick={() => setDispatchRate(rate)}
              className={`py-2 rounded-lg text-sm font-bold transition-all ${
                dispatchRate === rate
                  ? 'bg-brand-yellow text-black shadow-[0_0_15px_rgba(234,179,8,0.4)]'
                  : 'bg-neutral-800 text-gray-500 hover:bg-neutral-700'
              }`}
            >
              {rate}x
            </button>
          ))}
        </div>
      </div>

      {/* Active Groups List */}
      <div className="bg-brand-card p-5 rounded-xl border border-white/5 flex-grow">
        <div className="flex justify-between items-center mb-4">
          <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">Grupos Ativos</span>
          <Settings size={14} className="text-gray-600" />
        </div>
        <div className="space-y-3">
          {INITIAL_GROUPS.map((group) => (
            <div key={group.id} className="flex justify-between items-center group cursor-default">
              <span className="text-sm text-gray-300 group-hover:text-white transition-colors">
                Drive Dream Sales <span className="font-bold text-white">{group.name.replace('Drive Dream Sales ', '')}</span>
              </span>
              <div className="flex gap-1">
                <div className={`w-1.5 h-1.5 rounded-full ${group.active ? 'bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.6)]' : 'bg-red-500'}`}></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default StatsWidget;