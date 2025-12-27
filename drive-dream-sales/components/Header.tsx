import React from 'react';
import { Bell, Circle, LayoutDashboard, Grid } from 'lucide-react';
import { LOGO_URL } from '../constants';

interface HeaderProps {
  activeView: 'home' | 'stats' | 'settings';
  onNavigate: (view: 'home' | 'stats' | 'settings') => void;
}

const Header: React.FC<HeaderProps> = ({ activeView, onNavigate }) => {
  return (
    <header className="flex flex-col md:flex-row md:items-center justify-between py-6 mb-8 gap-4">
      <div className="flex items-center gap-8">
        <img src={LOGO_URL} alt="Drive Dream" className="h-10 object-contain" />
        
        {/* Desktop Navigation */}
        <nav className="hidden md:flex bg-neutral-900/50 rounded-full p-1 border border-white/5">
          <button 
            onClick={() => onNavigate('home')}
            className={`flex items-center gap-2 px-5 py-2 rounded-full text-sm font-medium transition-all ${
              activeView === 'home' 
                ? 'bg-brand-yellow text-black shadow-lg' 
                : 'text-gray-400 hover:text-white hover:bg-white/5'
            }`}
          >
            <Grid size={16} />
            Painel
          </button>
          <button 
            onClick={() => onNavigate('stats')}
            className={`flex items-center gap-2 px-5 py-2 rounded-full text-sm font-medium transition-all ${
              activeView === 'stats' 
                ? 'bg-brand-yellow text-black shadow-lg' 
                : 'text-gray-400 hover:text-white hover:bg-white/5'
            }`}
          >
            <LayoutDashboard size={16} />
            Dashboard
          </button>
        </nav>
      </div>
      
      <div className="flex items-center justify-between md:justify-end gap-6 w-full md:w-auto">
        <div className="flex items-center gap-2 bg-green-900/30 border border-green-800 px-3 py-1.5 rounded-full">
          <Circle size={8} className="fill-green-500 text-green-500 animate-pulse" />
          <span className="text-xs font-semibold text-green-500 tracking-wider">SISTEMA ONLINE</span>
        </div>
        <button className="relative text-gray-400 hover:text-white transition-colors">
          <Bell size={20} />
          <span className="absolute -top-1 -right-1 w-2 h-2 bg-brand-yellow rounded-full"></span>
        </button>
      </div>
    </header>
  );
};

export default Header;