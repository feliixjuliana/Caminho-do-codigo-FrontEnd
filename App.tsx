import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import CoursesPage from './pages/CoursesPage';
import TipsPage from './pages/TipsPage';
import LoginPage from './pages/LoginPage';
import AdminDashboardPage from './pages/AdminDashboardPage';
import ChatbotWidget from './components/ChatbotWidget';

export type Page = 'courses' | 'tips' | 'login' | 'admin';

const App: React.FC = () => {
  const [activePage, setActivePage] = useState<Page>('tips');
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem('authToken');
    if (token) {
      setIsAuthenticated(true);
    }
  }, []);

  const handleLoginSuccess = (token: string) => {
    localStorage.setItem('authToken', token);
    setIsAuthenticated(true);
    setActivePage('admin');
  };

  const handleLogout = () => {
    localStorage.removeItem('authToken');
    setIsAuthenticated(false);
    setActivePage('login');
  };

  const renderPage = () => {
    switch (activePage) {
      case 'courses':
        return <CoursesPage />;
      case 'tips':
        return <TipsPage />;
      case 'login':
        return <LoginPage onLoginSuccess={handleLoginSuccess} />;
      case 'admin':
        return isAuthenticated ? <AdminDashboardPage onLogout={handleLogout} /> : <LoginPage onLoginSuccess={handleLoginSuccess} />;
      default:
        return <TipsPage />;
    }
  };

  return (
    <div className="bg-rose-50 min-h-screen font-sans">
      <Navbar 
        activePage={activePage} 
        onNavigate={setActivePage}
        isAuthenticated={isAuthenticated}
      />
      {renderPage()}
      <ChatbotWidget />
    </div>
  );
};

export default App;
