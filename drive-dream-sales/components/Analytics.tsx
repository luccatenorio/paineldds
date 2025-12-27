import React, { useState } from 'react';
import { TrendingUp, DollarSign, Send, Users, ArrowUpRight, Activity } from 'lucide-react';

const Analytics: React.FC = () => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  // Mock Data for the Sales Chart
  const salesData = [180, 220, 190, 280, 250, 410, 380, 520, 490, 650, 580, 820];
  const months = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'];
  const maxValue = 1000;

  // Calculate points for SVG
  const getX = (index: number) => (index / (salesData.length - 1)) * 100;
  const getY = (value: number) => 100 - (value / maxValue) * 100;

  const points = salesData.map((val, i) => `${getX(i)},${getY(val)}`).join(' ');
  const areaPoints = `0,100 ${points} 100,100`;

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-white">Visão Geral</h2>
          <p className="text-gray-400 text-sm">Métricas de performance dos últimos 30 dias</p>
        </div>
        <div className="flex gap-2">
            <select className="bg-neutral-900 border border-white/10 text-white text-sm rounded-lg px-3 py-2 outline-none focus:border-brand-yellow">
                <option>Últimos 30 dias</option>
                <option>Últimos 7 dias</option>
                <option>Hoje</option>
            </select>
        </div>
      </div>

      {/* KPI Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-brand-card p-6 rounded-2xl border border-white/5 relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-24 h-24 bg-green-500/10 rounded-bl-full -mr-4 -mt-4 transition-transform group-hover:scale-110"></div>
          <div className="flex justify-between items-start mb-4">
            <div className="p-3 bg-neutral-900 rounded-xl text-green-500">
              <DollarSign size={24} />
            </div>
            <span className="flex items-center gap-1 text-xs font-bold text-green-500 bg-green-900/20 px-2 py-1 rounded-full">
              +12.5% <ArrowUpRight size={12} />
            </span>
          </div>
          <h3 className="text-gray-400 text-sm font-medium mb-1">Vendas (Mês)</h3>
          <p className="text-3xl font-bold text-white">R$ 2.4M</p>
          <p className="text-xs text-gray-500 mt-2">3 veículos vendidos</p>
        </div>

        <div className="bg-brand-card p-6 rounded-2xl border border-white/5 relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-24 h-24 bg-brand-yellow/10 rounded-bl-full -mr-4 -mt-4 transition-transform group-hover:scale-110"></div>
          <div className="flex justify-between items-start mb-4">
            <div className="p-3 bg-neutral-900 rounded-xl text-brand-yellow">
              <Send size={24} />
            </div>
            <span className="flex items-center gap-1 text-xs font-bold text-brand-yellow bg-yellow-900/20 px-2 py-1 rounded-full">
              +5.2% <ArrowUpRight size={12} />
            </span>
          </div>
          <h3 className="text-gray-400 text-sm font-medium mb-1">Disparos Totais</h3>
          <p className="text-3xl font-bold text-white">1,248</p>
          <p className="text-xs text-gray-500 mt-2">Mensagens enviadas</p>
        </div>

        <div className="bg-brand-card p-6 rounded-2xl border border-white/5 relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-24 h-24 bg-blue-500/10 rounded-bl-full -mr-4 -mt-4 transition-transform group-hover:scale-110"></div>
          <div className="flex justify-between items-start mb-4">
            <div className="p-3 bg-neutral-900 rounded-xl text-blue-500">
              <Activity size={24} />
            </div>
            <span className="flex items-center gap-1 text-xs font-bold text-green-500 bg-green-900/20 px-2 py-1 rounded-full">
              98.2%
            </span>
          </div>
          <h3 className="text-gray-400 text-sm font-medium mb-1">Taxa de Envio</h3>
          <p className="text-3xl font-bold text-white">Alta</p>
          <p className="text-xs text-gray-500 mt-2">Estabilidade do sistema</p>
        </div>

        <div className="bg-brand-card p-6 rounded-2xl border border-white/5 relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-24 h-24 bg-purple-500/10 rounded-bl-full -mr-4 -mt-4 transition-transform group-hover:scale-110"></div>
          <div className="flex justify-between items-start mb-4">
            <div className="p-3 bg-neutral-900 rounded-xl text-purple-500">
              <Users size={24} />
            </div>
            <span className="flex items-center gap-1 text-xs font-bold text-purple-500 bg-purple-900/20 px-2 py-1 rounded-full">
              5/5
            </span>
          </div>
          <h3 className="text-gray-400 text-sm font-medium mb-1">Comunidades</h3>
          <p className="text-3xl font-bold text-white">Ativas</p>
          <p className="text-xs text-gray-500 mt-2">Todos grupos operantes</p>
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Sales Chart */}
        <div className="lg:col-span-2 bg-brand-card p-6 rounded-2xl border border-white/5 flex flex-col justify-between overflow-hidden relative">
            <div className="flex justify-between items-start mb-6 z-10">
                <div>
                    <h3 className="text-lg font-bold text-white flex items-center gap-2">
                        Taxa de Vendas
                        <span className="text-xs font-normal text-brand-yellow bg-brand-yellow/10 px-2 py-0.5 rounded-full border border-brand-yellow/20">Anual</span>
                    </h3>
                    <p className="text-gray-400 text-xs">Volume financeiro acumulado x Mês</p>
                </div>
                <div className="text-right">
                    <p className="text-2xl font-bold text-white">R$ 8.2M</p>
                    <p className="text-green-500 text-xs font-bold flex items-center justify-end gap-1">
                        +24% <TrendingUp size={12}/>
                    </p>
                </div>
            </div>

            <div className="relative h-64 w-full select-none" onMouseLeave={() => setHoveredIndex(null)}>
                {/* Background Grid Lines */}
                <div className="absolute inset-0 flex flex-col justify-between pointer-events-none">
                    {[0, 25, 50, 75, 100].map((_, i) => (
                        <div key={i} className="w-full h-px bg-white/5 border-t border-dashed border-white/5"></div>
                    ))}
                </div>

                <svg className="w-full h-full overflow-visible" preserveAspectRatio="none" viewBox="0 0 100 100">
                    <defs>
                        <linearGradient id="lineGradient" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#EAB308" stopOpacity="0.4" />
                            <stop offset="100%" stopColor="#EAB308" stopOpacity="0" />
                        </linearGradient>
                        <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
                            <feGaussianBlur stdDeviation="1" result="coloredBlur"/>
                            <feMerge>
                                <feMergeNode in="coloredBlur"/>
                                <feMergeNode in="SourceGraphic"/>
                            </feMerge>
                        </filter>
                    </defs>

                    {/* Area Fill */}
                    <polygon points={areaPoints} fill="url(#lineGradient)" />

                    {/* The Line */}
                    <polyline 
                        points={points} 
                        fill="none" 
                        stroke="#FFC107" 
                        strokeWidth="1"
                        vectorEffect="non-scaling-stroke"
                        filter="url(#glow)"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />

                    {/* Interactive Points */}
                    {salesData.map((val, i) => (
                         <g key={i}>
                            {/* Hover Trigger Zone (Invisible vertical bar) */}
                            <rect 
                                x={getX(i) - 2} 
                                y="0" 
                                width="4" 
                                height="100" 
                                fill="transparent" 
                                className="cursor-crosshair"
                                onMouseEnter={() => setHoveredIndex(i)}
                            />
                            
                            {/* Visual Point (Visible on Hover or if it's the last one) */}
                            <circle 
                                cx={getX(i)} 
                                cy={getY(val)} 
                                r="1.5"
                                className={`transition-all duration-300 ${hoveredIndex === i ? 'fill-white stroke-brand-yellow stroke-[0.5px] r-[2]' : 'fill-brand-yellow'}`} 
                            />
                         </g>
                    ))}
                </svg>

                {/* Tooltip Overlay */}
                {hoveredIndex !== null && (
                    <div 
                        className="absolute bg-neutral-900 border border-brand-yellow/30 px-3 py-2 rounded-lg shadow-[0_0_15px_rgba(0,0,0,0.5)] pointer-events-none transform -translate-x-1/2 -translate-y-full transition-all duration-75 z-20"
                        style={{ 
                            left: `${getX(hoveredIndex)}%`, 
                            top: `${getY(salesData[hoveredIndex]) - 5}%` 
                        }}
                    >
                        <p className="text-xs text-gray-400 mb-0.5">{months[hoveredIndex]}</p>
                        <p className="text-sm font-bold text-white whitespace-nowrap">
                            R$ {salesData[hoveredIndex]}k
                        </p>
                        {/* Triangle arrow */}
                        <div className="absolute bottom-[-5px] left-1/2 -translate-x-1/2 w-2 h-2 bg-neutral-900 border-r border-b border-brand-yellow/30 transform rotate-45"></div>
                    </div>
                )}
            </div>

            {/* X Axis Labels */}
            <div className="flex justify-between mt-2 px-1">
                {months.map((month, i) => (
                    <span 
                        key={i} 
                        className={`text-[10px] uppercase font-medium transition-colors ${hoveredIndex === i ? 'text-brand-yellow' : 'text-gray-600'}`}
                    >
                        {month}
                    </span>
                ))}
            </div>
        </div>

        {/* Status Chart (Donut Logic Simplified) */}
        <div className="bg-brand-card p-6 rounded-2xl border border-white/5">
            <h3 className="text-lg font-bold text-white mb-6">Status dos Anúncios</h3>
            <div className="space-y-6">
                <div>
                    <div className="flex justify-between text-sm mb-2">
                        <span className="text-gray-400">Ativos</span>
                        <span className="text-white font-bold">75%</span>
                    </div>
                    <div className="w-full h-2 bg-neutral-800 rounded-full overflow-hidden">
                        <div className="h-full bg-brand-yellow w-[75%] shadow-[0_0_10px_rgba(234,179,8,0.3)]"></div>
                    </div>
                </div>
                <div>
                    <div className="flex justify-between text-sm mb-2">
                        <span className="text-gray-400">Vendidos</span>
                        <span className="text-white font-bold">20%</span>
                    </div>
                    <div className="w-full h-2 bg-neutral-800 rounded-full overflow-hidden">
                        <div className="h-full bg-green-500 w-[20%] shadow-[0_0_10px_rgba(34,197,94,0.3)]"></div>
                    </div>
                </div>
                <div>
                    <div className="flex justify-between text-sm mb-2">
                        <span className="text-gray-400">Pausados</span>
                        <span className="text-white font-bold">5%</span>
                    </div>
                    <div className="w-full h-2 bg-neutral-800 rounded-full overflow-hidden">
                        <div className="h-full bg-red-500 w-[5%]"></div>
                    </div>
                </div>
            </div>

            <div className="mt-8 pt-6 border-t border-white/5">
                <div className="flex items-center gap-3">
                    <div className="p-2 bg-neutral-800 rounded-lg">
                        <TrendingUp size={20} className="text-brand-yellow" />
                    </div>
                    <div>
                        <p className="text-sm font-bold text-white">Alta Demanda</p>
                        <p className="text-xs text-gray-500">SUVs Blindados em alta</p>
                    </div>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;