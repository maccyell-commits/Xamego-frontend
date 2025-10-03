import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Heart, Coffee, Gift } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Donation = () => {
  const navigate = useNavigate();

  return (
    <div className="mobile-container bg-white min-h-screen font-inter">
      {/* Header */}
      <div className="flex items-center p-4 border-b">
        <button 
          onClick={() => navigate(-1)}
          className="p-2 hover:bg-gray-100 rounded-full transition-colors"
        >
          <ArrowLeft className="w-6 h-6 text-gray-600" />
        </button>
        <h1 className="ml-4 text-xl font-semibold text-gray-800">Doação</h1>
      </div>

      {/* Content */}
      <div className="p-6 space-y-8">
        {/* Header */}
        <div className="text-center space-y-4">
          <div className="w-20 h-20 bg-gradient-to-br from-pink-200 to-purple-200 rounded-full flex items-center justify-center mx-auto">
            <Heart className="w-10 h-10 text-[var(--xamego-coral)]" />
          </div>
          <h2 className="text-2xl font-bold text-gray-800">Apoie o Xamego</h2>
          <p className="text-gray-600 leading-relaxed">
            O Xamego é um projeto independente criado com muito carinho. 
            Sua doação ajuda a manter o app funcionando e sempre melhorando!
          </p>
        </div>

        {/* Donation Options */}
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Como doar:</h3>
          
          {/* PIX */}
          <div className="bg-gray-50 rounded-lg p-4 border">
            <div className="flex items-center mb-3">
              <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center mr-3">
                <span className="text-green-600 font-bold text-sm">PIX</span>
              </div>
              <div>
                <h4 className="font-semibold text-gray-800">PIX</h4>
                <p className="text-sm text-gray-600">Doação via PIX (Brasil)</p>
              </div>
            </div>
            <div className="bg-white rounded p-3 border">
              <p className="text-sm text-gray-600 mb-2">Chave PIX:</p>
              <p className="font-mono text-sm bg-gray-100 p-2 rounded">
                xamego@exemplo.com
              </p>
            </div>
          </div>

          {/* PayPal */}
          <div className="bg-gray-50 rounded-lg p-4 border">
            <div className="flex items-center mb-3">
              <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center mr-3">
                <span className="text-blue-600 font-bold text-xs">PP</span>
              </div>
              <div>
                <h4 className="font-semibold text-gray-800">PayPal</h4>
                <p className="text-sm text-gray-600">Doação internacional</p>
              </div>
            </div>
            <Button 
              onClick={() => window.open('https://paypal.me/xamego', '_blank')}
              className="w-full bg-blue-600 hover:bg-blue-700"
            >
              Doar via PayPal
            </Button>
          </div>

          {/* Coffee */}
          <div className="bg-gray-50 rounded-lg p-4 border">
            <div className="flex items-center mb-3">
              <div className="w-10 h-10 bg-yellow-100 rounded-full flex items-center justify-center mr-3">
                <Coffee className="w-5 h-5 text-yellow-600" />
              </div>
              <div>
                <h4 className="font-semibold text-gray-800">Buy me a coffee</h4>
                <p className="text-sm text-gray-600">Pague um café para o desenvolvedor</p>
              </div>
            </div>
            <Button 
              onClick={() => window.open('https://buymeacoffee.com/xamego', '_blank')}
              className="w-full bg-yellow-500 hover:bg-yellow-600"
            >
              Comprar um café ☕
            </Button>
          </div>
        </div>

        {/* Thank you message */}
        <div className="bg-pink-50 rounded-lg p-4 border border-pink-200">
          <div className="flex items-start">
            <Gift className="w-6 h-6 text-pink-600 mr-3 mt-1" />
            <div>
              <h4 className="font-semibold text-pink-800 mb-2">Muito obrigado!</h4>
              <p className="text-sm text-pink-700">
                Cada doação, por menor que seja, faz uma grande diferença. 
                Você está ajudando a manter o Xamego gratuito e acessível para todos!
              </p>
            </div>
          </div>
        </div>

        {/* Features */}
        <div className="space-y-3">
          <h3 className="text-lg font-semibold text-gray-800">Por que doar?</h3>
          <div className="space-y-2">
            <div className="flex items-center">
              <div className="w-2 h-2 bg-[var(--xamego-coral)] rounded-full mr-3"></div>
              <p className="text-sm text-gray-600">Manter o app sempre gratuito</p>
            </div>
            <div className="flex items-center">
              <div className="w-2 h-2 bg-[var(--xamego-coral)] rounded-full mr-3"></div>
              <p className="text-sm text-gray-600">Desenvolver novas funcionalidades</p>
            </div>
            <div className="flex items-center">
              <div className="w-2 h-2 bg-[var(--xamego-coral)] rounded-full mr-3"></div>
              <p className="text-sm text-gray-600">Melhorar a segurança e privacidade</p>
            </div>
            <div className="flex items-center">
              <div className="w-2 h-2 bg-[var(--xamego-coral)] rounded-full mr-3"></div>
              <p className="text-sm text-gray-600">Suporte técnico e manutenção</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Donation;

