import React, { useState, useEffect, useCallback } from 'react';
import { Course } from '../types';
import { fetchCourses } from '../services/courseService';
import { CATEGORY_GROUPS } from '../constants';
import Filter from '../components/Filter';
import CourseList from '../components/CourseList';
import LoadingSpinner from '../components/LoadingSpinner';

const CoursesPage: React.FC = () => {
  const [allCourses, setAllCourses] = useState<Course[]>([]);
  const [filteredCourses, setFilteredCourses] = useState<Course[]>([]);
  const [activeCategory, setActiveCategory] = useState<string>('Todos');
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const getCourses = async () => {
      try {
        setLoading(true);
        setError(null);
        const courses = await fetchCourses();
        setAllCourses(courses);
        setFilteredCourses(courses);
      } catch (err) {
        if (err instanceof Error) {
          setError(err.message);
        } else {
          setError('Ocorreu um erro desconhecido ao buscar os cursos.');
        }
      } finally {
        setLoading(false);
      }
    };

    getCourses();
  }, []);

  const handleFilterChange = useCallback((category: string) => {
    setActiveCategory(category);
    if (category === 'Todos') {
      setFilteredCourses(allCourses);
    } else {
      const filtered = allCourses.filter(course => course.category === category);
      setFilteredCourses(filtered);
    }
  }, [allCourses]);

  const renderContent = () => {
    if (loading) {
      return (
        <div className="flex justify-center items-center h-64">
          <LoadingSpinner />
        </div>
      );
    }

    if (error) {
      return (
        <div className="text-center text-red-600 bg-red-100 p-6 rounded-lg border border-red-200">
          <h3 className="font-bold text-xl mb-2">Erro ao carregar</h3>
          <p>{error}</p>
        </div>
      );
    }

    if (filteredCourses.length === 0) {
        return (
            <div className="text-center text-gray-500 bg-gray-100 p-6 rounded-lg border border-gray-200">
                <h3 className="font-bold text-xl mb-2">Nenhum curso encontrado</h3>
                <p>Não há cursos disponíveis nesta categoria no momento.</p>
            </div>
        );
    }

    return <CourseList courses={filteredCourses} />;
  }

  return (
    <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="text-center mb-8 bg-white/50 p-6 rounded-xl shadow-sm border border-gray-200/80">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-800">
            Cursos <span className="text-rose-500">Gratuitos</span> para Você
        </h1>
        <p className="mt-3 text-lg text-gray-600 max-w-3xl mx-auto">
            Cada curso aqui é um passo na sua jornada para se tornar um dev de sucesso. Escolhemos a dedo as melhores opções, <strong>todas 100% gratuitas</strong>, para você aprender sem barreiras.
        </p>
      </div>

      <Filter
        categoryGroups={CATEGORY_GROUPS}
        activeCategory={activeCategory}
        onFilterChange={handleFilterChange}
      />
      <div className="mt-8">
          {renderContent()}
      </div>
    </main>
  );
};

export default CoursesPage;