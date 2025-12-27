import React from 'react';
import { Edit2, Tag, Trash2, CheckCircle2 } from 'lucide-react';
import { Car } from '../types';

interface CarCardProps {
  car: Car;
  onEdit: (car: Car) => void;
  onDelete: (id: string) => void;
  onToggleStatus: (id: string) => void;
  compact?: boolean;
}

const CarCard: React.FC<CarCardProps> = ({ car, onEdit, onDelete, onToggleStatus, compact = false }) => {
  const isSold = car.status === 'sold';

  return (
    <div className={`relative group bg-brand-card rounded-xl overflow-hidden border border-white/5 hover:border-white/10 transition-all duration-300 ${compact ? 'text-xs' : ''}`}>
      
      {/* Sold Overlay */}
      {isSold && (
        <div className="absolute inset-0 z-20 bg-black/60 flex items-center justify-center pointer-events-none">
          <div className={`stamp-sold border-4 border-red-500 text-red-500 font-black rounded-lg ${compact ? 'text-sm px-2 py-1 border-2' : 'text-2xl px-4 py-2'}`}>
            VENDIDO
          </div>
        </div>
      )}

      {/* Image Area */}
      <div className={`relative ${compact ? 'h-32' : 'h-48'} overflow-hidden`}>
        <img 
          src={car.image} 
          alt={car.model} 
          className={`w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 ${isSold ? 'grayscale' : ''}`} 
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent"></div>
        
        {/* Price Tag Overlay */}
        <div className={`absolute ${compact ? 'bottom-2 right-2' : 'bottom-3 right-3'}`}>
          <span className={`text-brand-yellow font-bold drop-shadow-lg ${compact ? 'text-sm' : 'text-lg'}`}>
            {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 }).format(car.price)}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className={compact ? 'p-3' : 'p-4'}>
        <h3 className={`text-white font-bold leading-tight mb-1 ${compact ? 'text-sm truncate' : 'text-lg'}`}>{car.model}</h3>
        <p className={`text-gray-400 mb-3 ${compact ? 'text-[10px] truncate' : 'text-sm'}`}>{car.version}</p>
        
        {!compact && (
          <div className="flex items-center gap-3 text-xs text-gray-500 mb-4">
            <span>{car.year}</span>
            <span className="w-1 h-1 bg-gray-600 rounded-full"></span>
            <span>{car.km > 0 ? `${car.km.toLocaleString('pt-BR')} km` : '0 km'}</span>
          </div>
        )}

        {/* Actions Grid */}
        <div className={`grid grid-cols-3 gap-2 border-t border-white/5 ${compact ? 'pt-2' : 'pt-3'}`}>
          <button 
            onClick={() => onEdit(car)}
            className="flex flex-col items-center justify-center gap-1 py-2 rounded-lg hover:bg-white/5 text-gray-400 hover:text-white transition-colors"
          >
            <Edit2 size={compact ? 14 : 16} />
            {!compact && <span className="text-[10px] font-medium uppercase tracking-wide">Editar</span>}
          </button>
          
          <button 
            onClick={() => onToggleStatus(car.id)}
            className={`flex flex-col items-center justify-center gap-1 py-2 rounded-lg transition-colors ${
              isSold ? 'hover:bg-green-900/20 text-green-500' : 'hover:bg-white/5 text-gray-400 hover:text-white'
            }`}
          >
            {isSold ? <CheckCircle2 size={compact ? 14 : 16} /> : <Tag size={compact ? 14 : 16} />}
            {!compact && <span className="text-[10px] font-medium uppercase tracking-wide">
              {isSold ? 'Ativar' : 'Vender'}
            </span>}
          </button>
          
          <button 
            onClick={() => onDelete(car.id)}
            className="flex flex-col items-center justify-center gap-1 py-2 rounded-lg hover:bg-red-900/20 text-gray-400 hover:text-red-500 transition-colors"
          >
            <Trash2 size={compact ? 14 : 16} />
            {!compact && <span className="text-[10px] font-medium uppercase tracking-wide">Excluir</span>}
          </button>
        </div>

        {/* Dispatch Indicators (Dots) */}
        {!compact && (
          <div className="flex justify-center gap-1.5 mt-3 pt-1">
            {[...Array(3)].map((_, i) => (
              <div 
                key={i} 
                className={`w-1.5 h-1.5 rounded-full ${
                  i < car.dispatchCount 
                  ? 'bg-brand-yellow shadow-[0_0_4px_rgba(234,179,8,0.5)]' 
                  : 'bg-neutral-800'
                }`}
              ></div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default CarCard;