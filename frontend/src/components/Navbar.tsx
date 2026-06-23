import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Home, User as UserIcon, Heart, Bell, PlusCircle, LogOut, Shield, Menu, MessageSquare } from 'lucide-react';

interface NavbarProps {
  toggleSidebar: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ toggleSidebar }) => {
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await logout();
      navigate('/login');
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <nav className="bg-gradient-to-r from-blue-700 via-indigo-700 to-indigo-800 text-white shadow-lg sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            {isAuthenticated && (
              <button
                onClick={toggleSidebar}
                className="mr-3 p-2 rounded-md md:hidden hover:bg-indigo-600 focus:outline-none"
              >
                <Menu size={24} />
              </button>
            )}
            <Link to="/" className="flex items-center space-x-2 font-bold text-xl tracking-tight">
              <span className="bg-white text-indigo-700 px-3 py-1 rounded-lg shadow">LV</span>
              <span>Roommates</span>
            </Link>
          </div>

          <div className="hidden md:flex items-center space-x-4">
            <Link to="/" className="px-3 py-2 rounded-md text-sm font-medium hover:bg-indigo-600 transition-colors">
              Accueil
            </Link>
            <Link to="/about" className="px-3 py-2 rounded-md text-sm font-medium hover:bg-indigo-600 transition-colors">
              À propos
            </Link>
            <Link to="/services" className="px-3 py-2 rounded-md text-sm font-medium hover:bg-indigo-600 transition-colors">
              Services
            </Link>
            <Link to="/contact" className="px-3 py-2 rounded-md text-sm font-medium hover:bg-indigo-600 transition-colors">
              Contact
            </Link>
          </div>

          <div className="flex items-center space-x-3">
            {isAuthenticated ? (
              <>
                {user?.role === 'admin' && (
                  <Link
                    to="/admin/users"
                    className="p-2 rounded-full hover:bg-indigo-600 text-yellow-300 transition-colors tooltip"
                    title="Administration"
                  >
                    <Shield size={20} />
                  </Link>
                )}
                <Link
                  to="/notifications"
                  className="p-2 rounded-full hover:bg-indigo-600 relative transition-colors"
                >
                  <Bell size={20} />
                </Link>
                <Link
                  to="/favoris"
                  className="p-2 rounded-full hover:bg-indigo-600 text-red-300 transition-colors"
                >
                  <Heart size={20} />
                </Link>
                
                {user && (
                  <Link
                    to="/annonces/nouvelle"
                    className="hidden sm:flex items-center space-x-1 bg-green-500 hover:bg-green-600 text-white px-3 py-1.5 rounded-lg text-sm font-semibold shadow transition-colors"
                  >
                    <PlusCircle size={16} />
                    <span>Créer</span>
                  </Link>
                )}

                <div className="border-l border-indigo-500 h-6 mx-1"></div>

                <div className="flex items-center space-x-2">
                  <Link to="/profile" className="flex items-center space-x-2 hover:text-indigo-200 transition-colors">
                    <div className="w-8 h-8 rounded-full bg-indigo-500 flex items-center justify-center font-bold text-white shadow-inner border border-indigo-400">
                      {user?.username.substring(0, 2).toUpperCase()}
                    </div>
                    <span className="hidden sm:inline text-sm font-medium">{user?.username}</span>
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="p-2 hover:bg-indigo-600 text-indigo-200 hover:text-white rounded-full transition-colors"
                    title="Déconnexion"
                  >
                    <LogOut size={18} />
                  </button>
                </div>
              </>
            ) : (
              <div className="flex space-x-2">
                <Link
                  to="/login"
                  className="px-4 py-2 text-sm font-semibold rounded-lg hover:bg-indigo-600 transition-colors"
                >
                  Connexion
                </Link>
                <Link
                  to="/register"
                  className="bg-white text-indigo-700 hover:bg-indigo-50 px-4 py-2 text-sm font-semibold rounded-lg shadow transition-colors"
                >
                  Inscription
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};
