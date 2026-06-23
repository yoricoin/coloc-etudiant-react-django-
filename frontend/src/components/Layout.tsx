import React, { useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Navbar } from './Navbar';
import { Sidebar } from './Sidebar';
import { useAuth } from '../context/AuthContext';

export const Layout: React.FC = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { isAuthenticated, loading } = useAuth();
  const location = useLocation();

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  // Determine if we should show the sidebar. 
  // We show it for authenticated users on profile, dashboard, and listing management paths.
  const profilePaths = ['/profile', '/mes-annonces', '/annonces/nouvelle', '/annonces/modifier', '/favoris', '/notifications', '/admin'];
  const showSidebar = isAuthenticated && profilePaths.some(path => location.pathname.startsWith(path));

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="flex flex-col items-center space-y-4">
          <div className="w-12 h-12 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
          <p className="text-gray-500 font-semibold">Chargement en cours...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans">
      <Navbar toggleSidebar={toggleSidebar} />
      <div className="flex flex-1 relative">
        {showSidebar && (
          <Sidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />
        )}
        <main className={`flex-1 p-6 md:p-8 max-w-7xl mx-auto w-full transition-all duration-300 ${showSidebar ? 'md:ml-0' : ''}`}>
          <Outlet />
        </main>
      </div>
    </div>
  );
};
