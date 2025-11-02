import React from 'react';
import TechTips from '../components/TechTips';

const TipsPage: React.FC = () => {
  return (
    <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
       <div className="text-center mb-8">
         <h1 className="text-4xl md:text-5xl font-bold text-gray-800">
            Dicas para sua <span className="text-rose-500">Jornada Tech</span>
         </h1>
        <p className="mt-3 text-lg text-gray-600 max-w-2xl mx-auto">
          Conselhos práticos para ajudar você a começar e a crescer na carreira de tecnologia.
        </p>
       </div>
      <TechTips />
    </main>
  );
};

export default TipsPage;