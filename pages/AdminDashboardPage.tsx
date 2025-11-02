import React, { useState } from 'react';
import { createCourse } from '../services/courseService';
import { CourseProps } from '../types';
import { CATEGORY_GROUPS } from '../constants';
import { LogoutIcon } from '../components/icons/LogoutIcon';

interface AdminDashboardPageProps {
  onLogout: () => void;
}

const AdminDashboardPage: React.FC<AdminDashboardPageProps> = ({ onLogout }) => {
  const [courseData, setCourseData] = useState<CourseProps>({
    title: '',
    category: 'React',
    imageUrl: '',
    courseUrl: '',
    description: '',
    isFree: true,
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const categories = CATEGORY_GROUPS.flatMap(group => group.items).filter(item => item !== 'Todos');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    
    const isCheckbox = type === 'checkbox';
    const inputValue = isCheckbox ? (e.target as HTMLInputElement).checked : value;

    setCourseData({
      ...courseData,
      [name]: inputValue,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccessMessage(null);

    const token = localStorage.getItem('authToken');
    if (!token) {
      setError('Autenticação necessária. Faça login novamente.');
      setLoading(false);
      onLogout(); // Log out if token is missing
      return;
    }

    try {
      await createCourse(courseData, token);
      setSuccessMessage('Curso adicionado com sucesso!');
      // Reset form
      setCourseData({
        title: '',
        category: 'React',
        imageUrl: '',
        courseUrl: '',
        description: '',
        isFree: true,
      });
      // Clear messages after a few seconds
      setTimeout(() => setSuccessMessage(null), 5000);
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError('Ocorreu um erro desconhecido ao criar o curso.');
      }
       // Clear messages after a few seconds
      setTimeout(() => setError(null), 5000);
    } finally {
      setLoading(false);
    }
  };
  
  const inputClasses = "w-full px-4 py-2 bg-white/80 border border-pink-200 rounded-lg focus:ring-2 focus:ring-pink-400 focus:border-pink-400 focus:outline-none transition-colors duration-300";
  const labelClasses = "block text-sm font-bold text-gray-700 mb-2";

  return (
    <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-800">
          Painel <span className="text-rose-500">Admin</span>
        </h1>
        <button
          onClick={onLogout}
          className="bg-gray-200 text-gray-700 font-bold py-2 px-4 rounded-lg hover:bg-gray-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-400 transition-colors duration-300 flex items-center gap-2"
        >
          <LogoutIcon className="w-5 h-5" />
          Sair
        </button>
      </div>

      <div className="w-full max-w-2xl mx-auto">
        <div className="bg-white/70 backdrop-blur-sm p-8 rounded-xl border border-gray-200 shadow-lg">
          <div className="text-center mb-6">
            <h2 className="text-3xl font-bold text-gray-800">Adicionar Novo Curso</h2>
          </div>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className={labelClasses} htmlFor="title">
                Título do Curso
              </label>
              <input
                type="text"
                id="title"
                name="title"
                value={courseData.title}
                onChange={handleChange}
                className={inputClasses}
                required
              />
            </div>

            <div>
              <label className={labelClasses} htmlFor="category">
                Categoria
              </label>
              <input
                type="text"
                id="category"
                name="category"
                list="category-suggestions"
                value={courseData.category}
                onChange={handleChange}
                className={inputClasses}
                required
              />
              <datalist id="category-suggestions">
                {categories.map(cat => (
                  <option key={cat} value={cat} />
                ))}
              </datalist>
            </div>

            <div>
              <label className={labelClasses} htmlFor="courseUrl">
                URL do Curso
              </label>
              <input
                type="url"
                id="courseUrl"
                name="courseUrl"
                value={courseData.courseUrl}
                onChange={handleChange}
                className={inputClasses}
                required
              />
            </div>

            <div>
              <label className={labelClasses} htmlFor="imageUrl">
                URL da Imagem
              </label>
              <input
                type="url"
                id="imageUrl"
                name="imageUrl"
                value={courseData.imageUrl}
                onChange={handleChange}
                className={inputClasses}
                required
              />
            </div>

            <div>
              <label className={labelClasses} htmlFor="description">
                Descrição
              </label>
              <textarea
                id="description"
                name="description"
                value={courseData.description}
                onChange={handleChange}
                className={`${inputClasses} h-24`}
                required
              />
            </div>
            
            <div className="flex items-center gap-4">
              <input
                type="checkbox"
                id="isFree"
                name="isFree"
                checked={courseData.isFree}
                onChange={handleChange}
                className="h-5 w-5 rounded border-gray-300 text-pink-500 focus:ring-pink-500"
              />
               <label className="text-sm font-bold text-gray-700" htmlFor="isFree">
                É Gratuito?
              </label>
            </div>

            {error && (
              <p className="text-sm text-red-600 bg-red-100 p-3 rounded-lg border border-red-200 text-center">{error}</p>
            )}
            {successMessage && (
              <p className="text-sm text-green-600 bg-green-100 p-3 rounded-lg border border-green-200 text-center">{successMessage}</p>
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
                    <span>Adicionando...</span>
                  </>
                ) : (
                  <span>Adicionar Curso</span>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </main>
  );
};

export default AdminDashboardPage;