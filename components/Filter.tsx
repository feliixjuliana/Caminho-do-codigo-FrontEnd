import React from 'react';

interface CategoryGroup {
  name: string;
  items: string[];
}

interface FilterProps {
  categoryGroups: CategoryGroup[];
  activeCategory: string;
  onFilterChange: (category: string) => void;
}

const Filter: React.FC<FilterProps> = ({ categoryGroups, activeCategory, onFilterChange }) => {
  return (
    <div className="p-4 sm:p-6 bg-white/70 backdrop-blur-sm rounded-xl border border-gray-200 shadow-sm">
      <h2 className="text-center text-xl font-bold text-gray-700 mb-4">Explore por Categoria</h2>
      <div className="flex flex-col gap-4">
        {categoryGroups.map(group => (
          <div key={group.name}>
            <h3 className="text-sm font-semibold text-pink-600 uppercase tracking-wider mb-2 px-2">{group.name}</h3>
            <div className="flex flex-wrap justify-center gap-2 sm:gap-3">
              {group.items.map(category => {
                const isActive = category === activeCategory;
                const activeClasses = 'bg-pink-400 text-white shadow-md shadow-pink-500/20';
                const inactiveClasses = 'bg-pink-100 text-pink-800 hover:bg-pink-200 hover:text-pink-900';
                
                return (
                  <button
                    key={category}
                    onClick={() => onFilterChange(category)}
                    className={`px-4 sm:px-5 py-2 text-sm sm:text-base font-semibold rounded-full transition-all duration-300 ease-in-out focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-rose-50 focus:ring-pink-400 transform hover:scale-105 ${
                      isActive ? activeClasses : inactiveClasses
                    }`}
                    aria-pressed={isActive}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Filter;