import React from 'react';

const LoadingSpinner: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center gap-4">
        <div
        className="w-16 h-16 border-4 border-t-4 border-pink-200 border-t-pink-500 rounded-full animate-spin"
        role="status"
        >
        <span className="sr-only">Carregando...</span>
        </div>
        <p className="text-pink-600 font-semibold">Carregando cursos...</p>
    </div>
  );
};

export default LoadingSpinner;