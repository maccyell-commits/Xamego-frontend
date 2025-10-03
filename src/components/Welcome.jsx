import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import xamegoLogo from '../assets/xamego_logo.png';

const Welcome = () => {
  const navigate = useNavigate();

  return (
    <div className="mobile-container bg-white flex flex-col items-center justify-center min-h-screen p-6 font-inter">
      <div className="fade-in flex flex-col items-center space-y-8 max-w-sm w-full">
        {/* Logo */}
        <div className="flex flex-col items-center space-y-4">
          <img 
            src={xamegoLogo} 
            alt="Xamego" 
            className="w-24 h-24 object-contain"
          />
        </div>

        {/* Texto de boas-vindas */}
        <div className="text-center space-y-4">
          <h1 className="text-2xl font-bold text-gray-800">
            Encontre sua cara-metade
          </h1>
          <p className="text-lg text-gray-600 leading-relaxed">
            de forma simples e segura
          </p>
        </div>

        {/* Botões principais */}
        <div className="w-full space-y-4">
          <Button 
            onClick={() => navigate('/cadastro')}
            className="w-full xamego-button text-lg py-6 rounded-xl font-semibold"
          >
            CRIAR CONTA
          </Button>
          
          <Button 
            onClick={() => navigate('/login')}
            variant="outline"
            className="w-full xamego-button-secondary text-lg py-6 rounded-xl font-semibold border-2"
          >
            JÁ TENHO CONTA
          </Button>
        </div>

        {/* Link de doação */}
        <div className="mt-8">
          <button 
            onClick={() => navigate('/doacao')}
            className="text-gray-500 hover:text-gray-700 transition-colors duration-300 font-medium"
          >
            DOAÇÃO
          </button>
        </div>
      </div>
    </div>
  );
};

export default Welcome;

