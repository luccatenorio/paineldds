import React, { useState } from 'react';
import { Lock, User, ArrowRight } from 'lucide-react';
import { LOGO_URL } from '../constants';

interface LoginProps {
  onLogin: () => void;
}

const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, validate here. For prototype, just let them in.
    if(email && password) onLogin();
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-black relative overflow-hidden">
        {/* Background Effects */}
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-brand-yellow/10 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-brand-yellow/5 rounded-full blur-[120px]"></div>

        <div className="w-full max-w-md p-8 z-10">
            <div className="flex justify-center mb-10">
                <img src={LOGO_URL} alt="Drive Dream" className="h-16 object-contain drop-shadow-[0_0_15px_rgba(234,179,8,0.3)]" />
            </div>

            <div className="bg-brand-card border border-white/5 rounded-2xl p-8 shadow-2xl">
                <h2 className="text-2xl font-bold text-white mb-2 text-center">Painel Gerencial</h2>
                <p className="text-gray-500 text-center text-sm mb-8">Acesso restrito ao administrador</p>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="relative group">
                        <User className="absolute left-3 top-3.5 text-gray-500 group-focus-within:text-brand-yellow transition-colors" size={20} />
                        <input 
                            type="email" 
                            placeholder="Email de acesso"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full bg-neutral-900 border border-neutral-800 rounded-lg py-3 pl-10 pr-4 text-white focus:outline-none focus:border-brand-yellow transition-colors"
                        />
                    </div>
                    
                    <div className="relative group">
                        <Lock className="absolute left-3 top-3.5 text-gray-500 group-focus-within:text-brand-yellow transition-colors" size={20} />
                        <input 
                            type="password" 
                            placeholder="Senha"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full bg-neutral-900 border border-neutral-800 rounded-lg py-3 pl-10 pr-4 text-white focus:outline-none focus:border-brand-yellow transition-colors"
                        />
                    </div>

                    <button 
                        type="submit"
                        className="w-full bg-brand-yellow hover:bg-yellow-400 text-black font-bold py-3.5 rounded-lg flex items-center justify-center gap-2 transition-all mt-4 group"
                    >
                        <span>Acessar Painel</span>
                        <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                    </button>
                </form>
            </div>
            
            <p className="text-center text-gray-600 text-xs mt-8">
                &copy; {new Date().getFullYear()} Drive Dream Sales. Todos os direitos reservados.
            </p>
        </div>
    </div>
  );
};

export default Login;
