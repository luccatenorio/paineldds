import React, { useState } from 'react';
import { Plus, LayoutGrid, Home, BarChart2, Settings, LogOut, User, ArrowRight, ChevronLeft, Search } from 'lucide-react';
import Header from './Header';
import StatsWidget from './StatsWidget';
import CarCard from './CarCard';
import VehicleForm from './VehicleForm';
import Analytics from './Analytics';
import { MOCK_CARS } from '../constants';
import { Car } from '../types';

type ViewType = 'home' | 'stats' | 'settings' | 'catalog';

const Dashboard: React.FC = () => {
  const [cars, setCars] = useState<Car[]>(MOCK_CARS);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCar, setEditingCar] = useState<Car | null>(null);
  const [activeView, setActiveView] = useState<ViewType>('home');

  const handleAddClick = () => {
    setEditingCar(null);
    setIsModalOpen(true);
  };

  const handleEditClick = (car: Car) => {
    setEditingCar(car);
    setIsModalOpen(true);
  };

  const handleDelete = (id: string) => {
    if (confirm('Tem certeza que deseja excluir este anúncio?')) {
      setCars(cars.filter(c => c.id !== id));
    }
  };

  const handleToggleStatus = (id: string) => {
    setCars(cars.map(c => {
      if (c.id === id) {
        return { ...c, status: c.status === 'active' ? 'sold' : 'active' };
      }
      return c;
    }));
  };

  const handleFormSubmit = (formData: Partial<Car>) => {
    if (editingCar) {
      // Update existing
      setCars(cars.map(c => c.id === editingCar.id ? { ...c, ...formData } as Car : c));
    } else {
      // Create new
      const newCar: Car = {
        ...formData,
        id: Date.now().toString(),
        status: 'active',
        dispatchCount: 0 // Starts at 0, logic would update this
      } as Car;
      setCars([newCar, ...cars]);
    }
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white font-sans p-6 md:px-12 pb-32 md:pb-6">
      <div className="max-w-7xl mx-auto">
        <Header activeView={activeView === 'catalog' ? 'home' : activeView} onNavigate={(view) => setActiveView(view as ViewType)} />

        {/* Content Container */}
        <div className="space-y-6">
            
            {/* View: Home / Panel */}
            <div className={activeView === 'home' ? 'block' : 'hidden'}>
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Banner */}
                    <div className="lg:col-span-2">
                        <div 
                        onClick={handleAddClick}
                        className="h-full min-h-[250px] relative rounded-2xl overflow-hidden cursor-pointer group shadow-[0_0_30px_rgba(234,179,8,0.15)] hover:shadow-[0_0_50px_rgba(234,179,8,0.3)] transition-all bg-black"
                        >
                        <img 
                            src="https://images.unsplash.com/photo-1617788138017-80ad40651399?q=80&w=1200&auto=format&fit=crop" 
                            alt="Background" 
                            className="absolute inset-0 w-full h-full object-cover object-center opacity-70 group-hover:scale-105 transition-transform duration-700"
                        />
                        
                        <div className="absolute inset-0 bg-gradient-to-r from-brand-yellow via-brand-yellow/90 to-brand-yellow/10"></div>
                        
                        <div className="relative z-10 p-10 h-full flex flex-col justify-center max-w-lg">
                            <div className="flex items-center gap-2 text-black/80 mb-3 font-bold text-xs uppercase tracking-wider">
                            <div className="p-1 bg-black/10 rounded-full"><Plus size={12}/></div>
                            Novo Anúncio
                            </div>
                            <h1 className="text-5xl font-black text-white mb-4 leading-[0.9] tracking-tight drop-shadow-sm">ADICIONAR <br/> VEÍCULO</h1>
                            <p className="text-white/90 font-medium text-sm max-w-xs leading-relaxed">
                            Disparo automático para todos os grupos VIP selecionados.
                            </p>
                        </div>
                        </div>
                    </div>

                    {/* Stats Widget */}
                    <div className="lg:col-span-1 h-full hidden lg:block">
                        <StatsWidget />
                    </div>
                </div>

                {/* Catalog Section (Horizontal Scroll) */}
                <div className="mt-8">
                    <div className="mb-6 flex items-center justify-between">
                        <div className="flex items-center gap-2">
                            <LayoutGrid className="text-brand-yellow" size={20} />
                            <h2 className="text-xl font-bold">Catálogo</h2>
                        </div>
                        
                        <button 
                          onClick={() => setActiveView('catalog')}
                          className="flex items-center gap-1 text-xs text-brand-yellow font-bold uppercase tracking-wide hover:underline"
                        >
                          Ver todos <ArrowRight size={14} />
                        </button>
                    </div>

                    {/* Mobile: Horizontal Scroll (Carousel) | Desktop: Grid */}
                    <div className="flex overflow-x-auto snap-x snap-mandatory pb-8 -mx-6 px-6 gap-4 sm:grid sm:grid-cols-2 lg:grid-cols-4 sm:gap-6 sm:pb-0 sm:mx-0 sm:px-0 sm:overflow-visible [&::-webkit-scrollbar]:hidden">
                        {cars.map(car => (
                        <div key={car.id} className="min-w-[85vw] snap-center sm:min-w-0">
                            <CarCard 
                                car={car} 
                                onEdit={handleEditClick}
                                onDelete={handleDelete}
                                onToggleStatus={handleToggleStatus}
                            />
                        </div>
                        ))}
                        
                        <div className="min-w-[85vw] snap-center sm:min-w-0">
                            <div 
                            onClick={handleAddClick}
                            className="h-full min-h-[380px] rounded-xl border-2 border-dashed border-neutral-800 hover:border-brand-yellow/50 bg-neutral-900/30 flex flex-col items-center justify-center gap-4 cursor-pointer group transition-all"
                            >
                            <div className="w-12 h-12 rounded-full bg-neutral-800 group-hover:bg-brand-yellow group-hover:text-black flex items-center justify-center text-gray-500 transition-colors">
                                <Plus size={24} />
                            </div>
                            <span className="text-sm font-bold text-gray-500 group-hover:text-white uppercase tracking-wider">Adicionar Novo</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* View: Full Catalog (Grid) */}
            <div className={activeView === 'catalog' ? 'block' : 'hidden'}>
                <div className="flex items-center gap-4 mb-6">
                  <button 
                    onClick={() => setActiveView('home')}
                    className="w-10 h-10 rounded-full bg-neutral-900 border border-white/5 flex items-center justify-center hover:bg-neutral-800 transition-colors"
                  >
                    <ChevronLeft size={20} className="text-gray-400" />
                  </button>
                  <h2 className="text-2xl font-bold">Todos os Veículos</h2>
                </div>

                {/* Search Bar (Optional visual touch) */}
                <div className="mb-6 relative">
                  <Search className="absolute left-4 top-3.5 text-gray-500" size={20} />
                  <input 
                    type="text" 
                    placeholder="Buscar por modelo, ano ou valor..." 
                    className="w-full bg-neutral-900 border border-neutral-800 rounded-xl py-3 pl-12 pr-4 text-white focus:outline-none focus:border-brand-yellow transition-colors placeholder:text-gray-600"
                  />
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 md:gap-6 pb-safe">
                   {/* Add Card Button (Small) */}
                    <div 
                      onClick={handleAddClick}
                      className="aspect-[4/5] rounded-xl border-2 border-dashed border-neutral-800 hover:border-brand-yellow/50 bg-neutral-900/30 flex flex-col items-center justify-center gap-2 cursor-pointer group transition-all"
                    >
                      <Plus size={24} className="text-gray-600 group-hover:text-brand-yellow transition-colors" />
                      <span className="text-xs font-bold text-gray-600 group-hover:text-white uppercase text-center px-2">Adicionar</span>
                    </div>

                    {cars.map(car => (
                      <CarCard 
                          key={car.id}
                          car={car} 
                          onEdit={handleEditClick}
                          onDelete={handleDelete}
                          onToggleStatus={handleToggleStatus}
                          compact={true}
                      />
                    ))}
                </div>
            </div>

            {/* View: Analytics Dashboard */}
            <div className={activeView === 'stats' ? 'block' : 'hidden'}>
                <Analytics />
            </div>

            {/* View: Settings (Mobile Only) */}
            <div className={activeView === 'settings' ? 'block' : 'hidden'}>
                <div className="bg-brand-card border border-white/5 rounded-2xl p-6">
                    <h2 className="text-xl font-bold mb-6">Configurações</h2>
                    
                    <div className="space-y-4">
                        <button className="w-full flex items-center gap-4 p-4 rounded-xl bg-neutral-900/50 border border-white/5 hover:bg-neutral-800 transition-colors">
                            <div className="w-10 h-10 rounded-full bg-neutral-800 flex items-center justify-center text-brand-yellow">
                                <User size={20} />
                            </div>
                            <div className="text-left">
                                <p className="font-bold text-sm">Perfil do Admin</p>
                                <p className="text-xs text-gray-500">Editar dados de acesso</p>
                            </div>
                        </button>

                        <button className="w-full flex items-center gap-4 p-4 rounded-xl bg-neutral-900/50 border border-white/5 hover:bg-red-900/10 transition-colors group">
                            <div className="w-10 h-10 rounded-full bg-neutral-800 flex items-center justify-center text-red-500 group-hover:bg-red-500 group-hover:text-white transition-colors">
                                <LogOut size={20} />
                            </div>
                            <div className="text-left">
                                <p className="font-bold text-sm text-red-500">Sair do Sistema</p>
                                <p className="text-xs text-gray-500">Encerrar sessão atual</p>
                            </div>
                        </button>
                    </div>

                    <div className="mt-8 pt-8 border-t border-white/5 text-center">
                        <p className="text-xs text-gray-600">Versão do App: 1.0.5 (Beta)</p>
                    </div>
                </div>
            </div>
        </div>
      </div>

      <VehicleForm 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onSubmit={handleFormSubmit}
        initialData={editingCar}
      />

      {/* Mobile Bottom Navigation Bar */}
      <div className="md:hidden fixed bottom-0 left-0 w-full bg-brand-card/95 backdrop-blur-md border-t border-white/10 px-6 py-4 z-40 pb-safe">
        <div className="flex justify-between items-center max-w-sm mx-auto">
            
            {/* Panel (Home) Tab - Active for both 'home' and 'catalog' */}
            <button 
                onClick={() => setActiveView('home')}
                className={`flex flex-col items-center gap-1 transition-colors ${activeView === 'home' || activeView === 'catalog' ? 'text-brand-yellow' : 'text-gray-500 hover:text-gray-300'}`}
            >
                <Home size={24} strokeWidth={(activeView === 'home' || activeView === 'catalog') ? 2.5 : 2} />
                <span className="text-[10px] font-medium">Painel</span>
            </button>

            {/* New Ad Action (Not a tab, but opens modal) */}
            <button 
                onClick={handleAddClick}
                className="flex flex-col items-center gap-1 -mt-8"
            >
                <div className="w-14 h-14 rounded-full bg-brand-yellow text-black flex items-center justify-center shadow-[0_0_15px_rgba(234,179,8,0.5)] border-4 border-[#1A1A1A]">
                    <Plus size={28} strokeWidth={3} />
                </div>
                <span className="text-[10px] font-medium text-brand-yellow mt-1">Novo</span>
            </button>

            {/* Dashboard (Stats) Tab */}
            <button 
                onClick={() => setActiveView('stats')}
                className={`flex flex-col items-center gap-1 transition-colors ${activeView === 'stats' ? 'text-brand-yellow' : 'text-gray-500 hover:text-gray-300'}`}
            >
                <BarChart2 size={24} strokeWidth={activeView === 'stats' ? 2.5 : 2} />
                <span className="text-[10px] font-medium">Dashboard</span>
            </button>

            {/* Settings Tab */}
            <button 
                onClick={() => setActiveView('settings')}
                className={`flex flex-col items-center gap-1 transition-colors ${activeView === 'settings' ? 'text-brand-yellow' : 'text-gray-500 hover:text-gray-300'}`}
            >
                <Settings size={24} strokeWidth={activeView === 'settings' ? 2.5 : 2} />
                <span className="text-[10px] font-medium">Config</span>
            </button>

        </div>
      </div>

    </div>
  );
};

export default Dashboard;