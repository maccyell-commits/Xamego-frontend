import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Home, MessageCircle, User, Settings, Heart, X, Star, Menu } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAuth } from '../contexts/AuthContext';

const MainApp = () => {
  const navigate = useNavigate();
  const { user, logout, apiCall, isCompleteAccount } = useAuth();
  const [currentView, setCurrentView] = useState('discover');
  const [profiles, setProfiles] = useState([]);
  const [currentProfileIndex, setCurrentProfileIndex] = useState(0);
  const [matches, setMatches] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (currentView === 'discover' && isCompleteAccount) {
      loadProfiles();
    } else if (currentView === 'matches' && isCompleteAccount) {
      loadMatches();
    }
  }, [currentView, isCompleteAccount]);

  const loadProfiles = async () => {
    setLoading(true);
    const result = await apiCall('/descobrir');
    if (result.success) {
      setProfiles(result.data.perfis);
      setCurrentProfileIndex(0);
    }
    setLoading(false);
  };

  const loadMatches = async () => {
    setLoading(true);
    const result = await apiCall('/matches');
    if (result.success) {
      setMatches(result.data.matches);
    }
    setLoading(false);
  };

  const handleSwipe = async (type) => {
    if (!isCompleteAccount || currentProfileIndex >= profiles.length) return;

    const currentProfile = profiles[currentProfileIndex];
    
    const result = await apiCall('/curtir', {
      method: 'POST',
      body: JSON.stringify({
        curtido_id: currentProfile.id,
        tipo: type
      })
    });

    if (result.success) {
      if (result.data.match) {
        // Show match notification
        alert(`🎉 Você fez um match com ${currentProfile.nome}!`);
      }
      
      setCurrentProfileIndex(prev => prev + 1);
    }
  };

  const renderDiscoverView = () => {
    if (!isCompleteAccount) {
      return (
        <div className="flex-1 flex items-center justify-center p-6">
          <div className="text-center space-y-4">
            <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center mx-auto">
              <Heart className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="text-lg font-semibold text-gray-700">Conta Básica</h3>
            <p className="text-sm text-gray-500 max-w-xs">
              Para curtir perfis e fazer matches, você precisa de uma conta completa com verificação.
            </p>
            <Button 
              onClick={() => navigate('/perfil')}
              className="xamego-button"
            >
              Completar Perfil
            </Button>
          </div>
        </div>
      );
    }

    if (loading) {
      return (
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[var(--xamego-coral)] mx-auto"></div>
            <p className="mt-2 text-gray-500">Carregando perfis...</p>
          </div>
        </div>
      );
    }

    if (currentProfileIndex >= profiles.length) {
      return (
        <div className="flex-1 flex items-center justify-center p-6">
          <div className="text-center space-y-4">
            <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center mx-auto">
              <Heart className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="text-lg font-semibold text-gray-700">Sem mais perfis</h3>
            <p className="text-sm text-gray-500">
              Volte mais tarde para ver novos perfis!
            </p>
            <Button 
              onClick={loadProfiles}
              className="xamego-button"
            >
              Recarregar
            </Button>
          </div>
        </div>
      );
    }

    const currentProfile = profiles[currentProfileIndex];

    return (
      <div className="flex-1 flex flex-col items-center justify-center p-4">
        {/* Profile Card */}
        <div className="swipe-card xamego-card bg-white mb-8">
          {/* Profile Image Placeholder */}
          <div className="h-3/4 bg-gradient-to-br from-pink-200 to-purple-200 flex items-center justify-center">
            <div className="text-center">
              <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center mx-auto mb-4">
                <User className="w-12 h-12 text-gray-400" />
              </div>
              <p className="text-gray-600">Foto do perfil</p>
            </div>
          </div>
          
          {/* Profile Info */}
          <div className="h-1/4 p-4 bg-white">
            <h3 className="text-xl font-bold text-gray-800">
              {currentProfile.nome}, {currentProfile.idade}
            </h3>
            <p className="text-sm text-gray-500 mb-2">📍 Próximo a você</p>
            <p className="text-sm text-gray-600 line-clamp-2">
              {currentProfile.bio || 'Sem descrição'}
            </p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center justify-center space-x-6">
          <button 
            onClick={() => handleSwipe('dislike')}
            className="action-button dislike"
          >
            <X className="w-6 h-6" />
          </button>
          
          <button 
            onClick={() => handleSwipe('super_like')}
            className="action-button super-like"
          >
            <Star className="w-6 h-6" />
          </button>
          
          <button 
            onClick={() => handleSwipe('like')}
            className="action-button like"
          >
            <Heart className="w-6 h-6" />
          </button>
        </div>
      </div>
    );
  };

  const renderMatchesView = () => {
    if (!isCompleteAccount) {
      return (
        <div className="flex-1 flex items-center justify-center p-6">
          <div className="text-center space-y-4">
            <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center mx-auto">
              <MessageCircle className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="text-lg font-semibold text-gray-700">Conta Básica</h3>
            <p className="text-sm text-gray-500 max-w-xs">
              Para ver matches e conversar, você precisa de uma conta completa.
            </p>
          </div>
        </div>
      );
    }

    if (loading) {
      return (
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[var(--xamego-coral)] mx-auto"></div>
            <p className="mt-2 text-gray-500">Carregando matches...</p>
          </div>
        </div>
      );
    }

    return (
      <div className="flex-1 p-4">
        <h2 className="text-xl font-bold text-gray-800 mb-4">Seus Matches</h2>
        
        {matches.length === 0 ? (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-4">
              <Heart className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="text-lg font-semibold text-gray-700 mb-2">Nenhum match ainda</h3>
            <p className="text-sm text-gray-500">
              Continue curtindo perfis para fazer seus primeiros matches!
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {matches.map((match) => (
              <div 
                key={match.id}
                className="flex items-center p-4 bg-white rounded-lg border hover:shadow-md transition-shadow cursor-pointer"
                onClick={() => navigate(`/chat/${match.id}`)}
              >
                <div className="w-12 h-12 bg-gradient-to-br from-pink-200 to-purple-200 rounded-full flex items-center justify-center mr-3">
                  <User className="w-6 h-6 text-gray-600" />
                </div>
                <div className="flex-1">
                  <h4 className="font-semibold text-gray-800">
                    {match.usuario.nome}, {match.usuario.idade}
                  </h4>
                  <p className="text-sm text-gray-500">
                    {match.ultima_mensagem ? 
                      match.ultima_mensagem.conteudo : 
                      'Diga olá!'
                    }
                  </p>
                </div>
                <div className="text-xs text-gray-400">
                  {new Date(match.timestamp).toLocaleDateString()}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  };

  const renderProfileView = () => {
    return (
      <div className="flex-1 p-4">
        <h2 className="text-xl font-bold text-gray-800 mb-6">Meu Perfil</h2>
        
        <div className="space-y-6">
          {/* Profile Info */}
          <div className="bg-white rounded-lg p-6 border">
            <div className="flex items-center mb-4">
              <div className="w-16 h-16 bg-gradient-to-br from-pink-200 to-purple-200 rounded-full flex items-center justify-center mr-4">
                <User className="w-8 h-8 text-gray-600" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-800">
                  {user?.nome || 'Nome não informado'}
                </h3>
                <p className="text-sm text-gray-500">
                  {user?.email}
                </p>
                <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${
                  user?.tipo_conta === 'completo' 
                    ? 'bg-green-100 text-green-800' 
                    : 'bg-yellow-100 text-yellow-800'
                }`}>
                  {user?.tipo_conta === 'completo' ? 'Conta Completa' : 'Conta Básica'}
                </span>
              </div>
            </div>
            
            {user?.bio && (
              <p className="text-gray-600 mb-4">{user.bio}</p>
            )}
            
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-gray-500">Idade:</span>
                <span className="ml-2 font-medium">{user?.idade || 'Não informado'}</span>
              </div>
              <div>
                <span className="text-gray-500">Verificado:</span>
                <span className="ml-2 font-medium">
                  {user?.verificado ? '✅ Sim' : '❌ Não'}
                </span>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="space-y-3">
            <Button 
              onClick={() => navigate('/editar-perfil')}
              variant="outline"
              className="w-full"
            >
              Editar Perfil
            </Button>
            
            <Button 
              onClick={() => navigate('/doacao')}
              variant="outline"
              className="w-full"
            >
              Fazer Doação
            </Button>
            
            <Button 
              onClick={logout}
              variant="destructive"
              className="w-full"
            >
              Sair
            </Button>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="mobile-container bg-gray-50 min-h-screen font-inter">
      {/* Header */}
      <div className="bg-white border-b px-4 py-3 flex items-center justify-between">
        <div className="flex items-center">
          <Menu className="w-6 h-6 text-gray-600 mr-3" />
          <h1 className="text-xl font-bold text-[var(--xamego-coral)]">XAMEGO</h1>
        </div>
        <div className="flex items-center space-x-3">
          <Settings className="w-6 h-6 text-gray-600" />
        </div>
      </div>

      {/* Content */}
      {currentView === 'discover' && renderDiscoverView()}
      {currentView === 'matches' && renderMatchesView()}
      {currentView === 'profile' && renderProfileView()}

      {/* Bottom Navigation */}
      <div className="bg-white border-t px-4 py-2">
        <div className="flex items-center justify-around">
          <button
            onClick={() => setCurrentView('discover')}
            className={`flex flex-col items-center p-2 ${
              currentView === 'discover' ? 'text-[var(--xamego-coral)]' : 'text-gray-400'
            }`}
          >
            <Home className="w-6 h-6" />
            <span className="text-xs mt-1">Descobrir</span>
          </button>
          
          <button
            onClick={() => setCurrentView('matches')}
            className={`flex flex-col items-center p-2 ${
              currentView === 'matches' ? 'text-[var(--xamego-coral)]' : 'text-gray-400'
            }`}
          >
            <MessageCircle className="w-6 h-6" />
            <span className="text-xs mt-1">Matches</span>
          </button>
          
          <button
            onClick={() => setCurrentView('profile')}
            className={`flex flex-col items-center p-2 ${
              currentView === 'profile' ? 'text-[var(--xamego-coral)]' : 'text-gray-400'
            }`}
          >
            <User className="w-6 h-6" />
            <span className="text-xs mt-1">Perfil</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default MainApp;

