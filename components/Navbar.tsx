import React from 'react';
import { CodeIcon } from './icons/CodeIcon';
import { Page } from '../App';
import { LoginIcon } from './icons/LoginIcon';

interface NavbarProps {
  activePage: Page;
  isAuthenticated: boolean;
  onNavigate: (page: Page) => void;
}

const Navbar: React.FC<NavbarProps> = ({ activePage, onNavigate, isAuthenticated }) => {
  const linkClasses = (page: Page) => 
    `px-4 py-2 rounded-md text-sm font-medium transition-colors duration-300 flex items-center gap-2 ${
      activePage === page 
      ? 'bg-pink-400 text-white shadow-sm' 
      : 'text-gray-600 hover:bg-pink-100 hover:text-pink-800'
    }`;

  return (
    <header className="bg-white/80 backdrop-blur-sm shadow-md sticky top-0 z-10">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => onNavigate('tips')}>
            <CodeIcon className="w-8 h-8 text-pink-500"/>
            <h1 className="text-xl font-bold text-rose-600">
              Caminho do Código
            </h1>
          </div>
          <nav className="flex items-center gap-2 sm:gap-4">
            <button onClick={() => onNavigate('courses')} className={linkClasses('courses')}>
              Cursos
            </button>
            <button onClick={() => onNavigate('tips')} className={linkClasses('tips')}>
              Dicas
            </button>
            {isAuthenticated ? (
               <button onClick={() => onNavigate('admin')} className={linkClasses('admin')}>
                Dashboard
              </button>
            ) : (
              <button onClick={() => onNavigate('login')} className={linkClasses('login')}>
                <LoginIcon className="w-4 h-4" />
                Login
              </button>
            )}
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
