import React, { useState } from 'react';
import { loginAdmin } from '../services/adminService';
import { LoginIcon } from '../components/icons/LoginIcon';

interface LoginPageProps {
  onLoginSuccess: (token: string) => void;
}

const LoginPage: React.FC<LoginPageProps> = ({ onLoginSuccess }) => {
  const [username, setUsername] = useState('');
  const [passwordText, setPasswordText] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const data = await loginAdmin(username, passwordText);
      onLoginSuccess(data.token);
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError('Ocorreu um erro inesperado.');
      }
    } finally {
      setLoading(false);
    }
  };

  const inputClasses = "w-full px-4 py-2 bg-white/80 border border-pink-200 rounded-lg focus:ring-2 focus:ring-pink-400 focus:border-pink-400 focus:outline-none transition-colors duration-300";

  return (
    <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 flex justify-center items-center" style={{minHeight: 'calc(100vh - 128px)'}}>
      <div className="w-full max-w-md">
        <div className="bg-white/70 backdrop-blur-sm p-8 rounded-xl border border-gray-200 shadow-lg">
          <div className="text-center mb-6">
            <h1 className="text-3xl font-bold text-gray-800">
              Acesso <span className="text-rose-500">Admin</span>
            </h1>
            <p className="mt-2 text-gray-600">Faça login para gerenciar os cursos.</p>
          </div>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2" htmlFor="username">
                Usuário
              </label>
              <input
                type="text"
                id="username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className={inputClasses}
                required
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2" htmlFor="passwordText">
                Senha
              </label>
              <input
                type="password"
                id="passwordText"
                value={passwordText}
                onChange={(e) => setPasswordText(e.target.value)}
                className={inputClasses}
                required
              />
            </div>
             {error && (
              <p className="text-sm text-red-600 bg-red-100 p-3 rounded-lg border border-red-200 text-center">{error}</p>
            )}
            <div>
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-pink-500 text-white font-bold py-3 px-4 rounded-lg hover:bg-pink-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-pink-500 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {loading ? (
                  <>
                  <div className="w-5 h-5 border-2 border-t-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  <span>Entrando...</span>
                  </>
                ) : (
                  <>
                  <LoginIcon className="w-5 h-5" />
                  <span>Entrar</span>
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </main>
  );
};

export default LoginPage;