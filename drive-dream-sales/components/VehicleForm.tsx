import React, { useState, useEffect } from 'react';
import { X, Upload, Check } from 'lucide-react';
import { Car } from '../types';

interface VehicleFormProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (car: Partial<Car>) => void;
  initialData?: Car | null;
}

const VehicleForm: React.FC<VehicleFormProps> = ({ isOpen, onClose, onSubmit, initialData }) => {
  const [formData, setFormData] = useState<Partial<Car>>({
    model: '',
    version: '',
    year: new Date().getFullYear().toString(),
    km: 0,
    price: 0,
    fipePrice: 0,
    description: '',
    image: '',
  });

  useEffect(() => {
    if (initialData) {
      setFormData(initialData);
    } else {
      setFormData({
         model: '', version: '', year: '', km: 0, price: 0, fipePrice: 0, description: '', image: ''
      });
    }
  }, [initialData, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
    onClose();
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // Simulate upload by creating a local object URL
      const url = URL.createObjectURL(file);
      setFormData({ ...formData, image: url });
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm">
      <div className="bg-brand-card w-full max-w-2xl rounded-2xl border border-white/10 shadow-2xl p-8 relative max-h-[90vh] overflow-y-auto">
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-500 hover:text-white transition-colors"
        >
          <X size={24} />
        </button>

        <h2 className="text-2xl font-bold text-white mb-1">
          {initialData ? 'Editar Anúncio' : 'Novo Anúncio'}
        </h2>
        <p className="text-gray-400 text-sm mb-6">Preencha as informações para disparar nos grupos VIP.</p>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Image Upload Area */}
            <div className="col-span-1 md:col-span-2">
                <label className="block text-sm font-medium text-gray-400 mb-2">Foto do Veículo</label>
                <div className="relative group w-full h-48 border-2 border-dashed border-neutral-700 rounded-xl flex flex-col items-center justify-center bg-neutral-900 overflow-hidden hover:border-brand-yellow transition-colors cursor-pointer">
                    <input 
                        type="file" 
                        accept="image/*"
                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                        onChange={handleImageChange}
                    />
                    {formData.image ? (
                        <img src={formData.image} alt="Preview" className="w-full h-full object-cover" />
                    ) : (
                        <div className="flex flex-col items-center text-gray-500 group-hover:text-brand-yellow transition-colors">
                            <Upload size={32} className="mb-2" />
                            <span className="text-sm">Clique para upload</span>
                        </div>
                    )}
                </div>
            </div>

            {/* Basic Info */}
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-1">Modelo</label>
              <input 
                type="text" 
                required
                value={formData.model}
                onChange={e => setFormData({...formData, model: e.target.value})}
                className="w-full bg-neutral-800 border border-neutral-700 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-brand-yellow transition-colors"
                placeholder="Ex: BMW 320i"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-400 mb-1">Versão</label>
              <input 
                type="text" 
                required
                value={formData.version}
                onChange={e => setFormData({...formData, version: e.target.value})}
                className="w-full bg-neutral-800 border border-neutral-700 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-brand-yellow transition-colors"
                placeholder="Ex: M Sport"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
                <div>
                    <label className="block text-sm font-medium text-gray-400 mb-1">Ano</label>
                    <input 
                        type="text" 
                        required
                        value={formData.year}
                        onChange={e => setFormData({...formData, year: e.target.value})}
                        className="w-full bg-neutral-800 border border-neutral-700 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-brand-yellow transition-colors"
                        placeholder="2024"
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-400 mb-1">KM</label>
                    <input 
                        type="number" 
                        required
                        value={formData.km}
                        onChange={e => setFormData({...formData, km: parseInt(e.target.value)})}
                        className="w-full bg-neutral-800 border border-neutral-700 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-brand-yellow transition-colors"
                        placeholder="0"
                    />
                </div>
            </div>

            {/* Pricing */}
            <div className="grid grid-cols-2 gap-4">
                <div>
                    <label className="block text-sm font-medium text-gray-400 mb-1">Preço FIPE</label>
                    <input 
                        type="number" 
                        required
                        value={formData.fipePrice}
                        onChange={e => setFormData({...formData, fipePrice: parseFloat(e.target.value)})}
                        className="w-full bg-neutral-800 border border-neutral-700 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-brand-yellow transition-colors"
                        placeholder="R$ 0,00"
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-400 mb-1">Preço Venda</label>
                    <input 
                        type="number" 
                        required
                        value={formData.price}
                        onChange={e => setFormData({...formData, price: parseFloat(e.target.value)})}
                        className="w-full bg-neutral-800 border border-neutral-700 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-brand-yellow transition-colors"
                        placeholder="R$ 0,00"
                    />
                </div>
            </div>

            <div className="col-span-1 md:col-span-2">
                <label className="block text-sm font-medium text-gray-400 mb-1">Descrição / Informações Adicionais</label>
                <textarea 
                    rows={3}
                    value={formData.description}
                    onChange={e => setFormData({...formData, description: e.target.value})}
                    className="w-full bg-neutral-800 border border-neutral-700 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-brand-yellow transition-colors"
                    placeholder="Detalhes sobre o estado do veículo, blindagem, etc."
                />
            </div>
          </div>

          <button 
            type="submit"
            className="w-full bg-brand-yellow hover:bg-yellow-400 text-black font-bold py-3.5 rounded-lg flex items-center justify-center gap-2 transition-colors shadow-[0_0_20px_rgba(234,179,8,0.2)]"
          >
            <Check size={20} />
            {initialData ? 'Salvar Alterações' : 'Criar Anúncio & Disparar'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default VehicleForm;
