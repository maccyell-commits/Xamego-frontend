import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Eye, EyeOff } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Textarea } from '@/components/ui/textarea';
import { useAuth } from '../contexts/AuthContext';

const Register = () => {
  const navigate = useNavigate();
  const { register } = useAuth();
  
  const [formData, setFormData] = useState({
    email: '',
    senha: '',
    confirmarSenha: '',
    tipo_conta: 'completo',
    nome: '',
    idade: '',
    cpf: '',
    bio: ''
  });
  
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    setError('');
  };

  const handleAccountTypeChange = (value) => {
    setFormData(prev => ({
      ...prev,
      tipo_conta: value
    }));
  };

  const validateForm = () => {
    if (!formData.email || !formData.senha) {
      setError('Email e senha são obrigatórios');
      return false;
    }

    if (formData.senha !== formData.confirmarSenha) {
      setError('Senhas não coincidem');
      return false;
    }

    if (formData.senha.length < 6) {
      setError('Senha deve ter pelo menos 6 caracteres');
      return false;
    }

    if (formData.tipo_conta === 'completo') {
      if (!formData.nome || !formData.idade || !formData.cpf) {
        setError('Nome, idade e CPF são obrigatórios para conta completa');
        return false;
      }

      if (parseInt(formData.idade) < 18) {
        setError('Idade mínima é 18 anos');
        return false;
      }

      if (formData.cpf.replace(/\D/g, '').length !== 11) {
        setError('CPF deve ter 11 dígitos');
        return false;
      }
    }

    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    setLoading(true);
    
    const submitData = {
      email: formData.email,
      senha: formData.senha,
      tipo_conta: formData.tipo_conta
    };

    if (formData.tipo_conta === 'completo') {
      submitData.nome = formData.nome;
      submitData.idade = parseInt(formData.idade);
      submitData.cpf = formData.cpf.replace(/\D/g, '');
      submitData.bio = formData.bio;
    }

    const result = await register(submitData);
    
    if (result.success) {
      navigate('/app');
    } else {
      setError(result.error);
    }
    
    setLoading(false);
  };

  return (
    <div className="mobile-container bg-white min-h-screen font-inter">
      {/* Header */}
      <div className="flex items-center p-4 border-b">
        <button 
          onClick={() => navigate('/')}
          className="p-2 hover:bg-gray-100 rounded-full transition-colors"
        >
          <ArrowLeft className="w-6 h-6 text-gray-600" />
        </button>
        <h1 className="ml-4 text-xl font-semibold text-gray-800">Cadastro</h1>
      </div>

      {/* Form */}
      <div className="p-6 space-y-6">
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Tipo de Conta */}
          <div className="space-y-3">
            <Label className="text-base font-medium text-gray-700">Tipo de Conta:</Label>
            <RadioGroup 
              value={formData.tipo_conta} 
              onValueChange={handleAccountTypeChange}
              className="space-y-3"
            >
              <div className="flex items-center space-x-3">
                <RadioGroupItem value="basico" id="basico" />
                <Label htmlFor="basico" className="text-sm">
                  <span className="font-medium">Básica</span>
                  <span className="block text-xs text-gray-500">Apenas visualização</span>
                </Label>
              </div>
              <div className="flex items-center space-x-3">
                <RadioGroupItem value="completo" id="completo" />
                <Label htmlFor="completo" className="text-sm">
                  <span className="font-medium">Completa</span>
                  <span className="block text-xs text-gray-500">Acesso total às funcionalidades</span>
                </Label>
              </div>
            </RadioGroup>
          </div>

          {/* Email */}
          <div className="space-y-2">
            <Label htmlFor="email" className="text-sm font-medium text-gray-700">Email</Label>
            <Input
              id="email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleInputChange}
              placeholder="seu@email.com"
              className="w-full"
              required
            />
          </div>

          {/* Senha */}
          <div className="space-y-2">
            <Label htmlFor="senha" className="text-sm font-medium text-gray-700">Senha</Label>
            <div className="relative">
              <Input
                id="senha"
                name="senha"
                type={showPassword ? "text" : "password"}
                value={formData.senha}
                onChange={handleInputChange}
                placeholder="Mínimo 6 caracteres"
                className="w-full pr-10"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
          </div>

          {/* Confirmar Senha */}
          <div className="space-y-2">
            <Label htmlFor="confirmarSenha" className="text-sm font-medium text-gray-700">Confirmar Senha</Label>
            <div className="relative">
              <Input
                id="confirmarSenha"
                name="confirmarSenha"
                type={showConfirmPassword ? "text" : "password"}
                value={formData.confirmarSenha}
                onChange={handleInputChange}
                placeholder="Digite a senha novamente"
                className="w-full pr-10"
                required
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
          </div>

          {/* Campos para conta completa */}
          {formData.tipo_conta === 'completo' && (
            <>
              <div className="space-y-2">
                <Label htmlFor="nome" className="text-sm font-medium text-gray-700">Nome Completo</Label>
                <Input
                  id="nome"
                  name="nome"
                  value={formData.nome}
                  onChange={handleInputChange}
                  placeholder="Seu nome completo"
                  className="w-full"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="idade" className="text-sm font-medium text-gray-700">Idade</Label>
                <Input
                  id="idade"
                  name="idade"
                  type="number"
                  min="18"
                  max="100"
                  value={formData.idade}
                  onChange={handleInputChange}
                  placeholder="18"
                  className="w-full"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="cpf" className="text-sm font-medium text-gray-700">CPF</Label>
                <Input
                  id="cpf"
                  name="cpf"
                  value={formData.cpf}
                  onChange={handleInputChange}
                  placeholder="000.000.000-00"
                  className="w-full"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="bio" className="text-sm font-medium text-gray-700">Bio (opcional)</Label>
                <Textarea
                  id="bio"
                  name="bio"
                  value={formData.bio}
                  onChange={handleInputChange}
                  placeholder="Conte um pouco sobre você..."
                  className="w-full h-20 resize-none"
                />
              </div>
            </>
          )}

          {/* Error Message */}
          {error && (
            <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
              <p className="text-sm text-red-600">{error}</p>
            </div>
          )}

          {/* Submit Button */}
          <Button 
            type="submit"
            disabled={loading}
            className="w-full xamego-button text-lg py-6 rounded-xl font-semibold"
          >
            {loading ? 'Criando conta...' : 'CRIAR CONTA'}
          </Button>
        </form>

        {/* Login Link */}
        <div className="text-center">
          <p className="text-sm text-gray-600">
            Já tem uma conta?{' '}
            <button 
              onClick={() => navigate('/login')}
              className="text-[var(--xamego-coral)] hover:underline font-medium"
            >
              Fazer login
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;

