import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Lock, User, Eye, EyeOff } from 'lucide-react';
import { useAuthStore } from '../store/auth';
import api from '../lib/api';

export default function LoginPage() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const login = useAuthStore(state => state.login);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    const trimmedUsername = username.trim();
    const trimmedPassword = password.trim();

    console.log('Tentativa de login:', { username: trimmedUsername, passwordLength: trimmedPassword.length });

    try {
      const response = await api.post('/login', {
        username: trimmedUsername,
        password: trimmedPassword
      });
      console.log('Login bem-sucedido:', response.data);
      login(response.data);
      navigate('/admin');
    } catch (err: any) {
      console.error('Erro no login:', err.response?.data || err.message);
      setError('Acesso negado. Usuário ou senha incorretos.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden">
        <div className="bg-[#1e3a8a] p-8 text-center text-white">
          <div className="flex justify-center mb-4">
            <img src="/logo.png" alt="PROFOLI" className="h-24 w-auto" />
          </div>
          <h2 className="text-2xl font-bold">Acesso Restrito</h2>
          <p className="text-blue-200 mt-2">Área administrativa do PROFOLI</p>
        </div>

        <div className="p-8">
          {error && (
            <div className="bg-red-50 text-red-600 p-3 rounded-lg mb-6 text-sm text-center">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Usuário</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <User size={18} className="text-gray-400" />
                </div>
                <input
                  type="text"
                  required
                  className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                  value={username}
                  onChange={e => setUsername(e.target.value)}
                  placeholder="admin ou padrao"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="block text-sm font-medium text-gray-700">Senha</label>
                <a 
                  href="#" 
                  onClick={(e) => { e.preventDefault(); alert('Funcionalidade em desenvolvimento.'); }}
                  className="text-sm text-blue-600 hover:text-blue-800 font-medium transition-colors"
                >
                  Esqueci minha senha
                </a>
              </div>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Lock size={18} className="text-gray-400" />
                </div>
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  className="w-full pl-10 pr-10 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#1e3a8a] text-white py-3 rounded-lg font-medium hover:bg-blue-800 transition-colors disabled:opacity-70"
            >
              {loading ? 'Entrando...' : 'Entrar'}
            </button>
          </form>

          <div className="mt-6 pt-6 border-t border-gray-100 text-center flex flex-col items-center gap-3">
            <p className="text-sm text-gray-600">
              Não possui acesso?{' '}
              <a 
                href="#"
                onClick={(e) => { e.preventDefault(); alert('Funcionalidade em desenvolvimento.'); }}
                className="text-blue-600 font-semibold hover:text-blue-800 transition-colors"
              >
                Criar login
              </a>
            </p>
            <a href="/" className="text-sm text-gray-500 hover:text-gray-700 transition-colors">Voltar para o site</a>
          </div>
        </div>
      </div>
    </div>
  );
}
