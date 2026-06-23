import React from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { User, Key, Home, Heart, Bell, PlusCircle, Shield, MessageSquare, ClipboardList } from 'lucide-react';

interface SidebarProps {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ isOpen, setIsOpen }) => {
  const { user } = useAuth();

  const activeStyle = "flex items-center space-x-3 px-4 py-3 bg-indigo-50 text-indigo-700 rounded-xl font-semibold transition-all shadow-sm";
  const inactiveStyle = "flex items-center space-x-3 px-4 py-3 text-gray-600 hover:bg-gray-50 hover:text-indigo-600 rounded-xl transition-all";

  const closeSidebar = () => {
    if (window.innerWidth < 768) {
      setIsOpen(false);
    }
  };

  return (
    <aside
      className={`fixed md:sticky top-16 left-0 h-[calc(100vh-4rem)] w-64 bg-white border-r border-gray-100 shadow-sm z-30 transition-transform duration-300 transform md:transform-none ${
        isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
      }`}
    >
      <div className="p-6 h-full flex flex-col justify-between overflow-y-auto">
        <div className="space-y-6">
          {/* User info header */}
          <div className="flex items-center space-x-3 pb-6 border-b border-gray-100">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-indigo-500 to-blue-600 text-white flex items-center justify-center font-bold text-lg shadow-md">
              {user?.username.substring(0, 2).toUpperCase()}
            </div>
            <div>
              <h4 className="font-bold text-gray-800 leading-tight">{user?.username}</h4>
              <span className="text-xs text-indigo-500 font-semibold uppercase tracking-wider">{user?.statut}</span>
            </div>
          </div>

          {/* Navigation links */}
          <nav className="space-y-1">
            <NavLink
              to="/profile"
              onClick={closeSidebar}
              className={({ isActive }) => (isActive ? activeStyle : inactiveStyle)}
            >
              <User size={20} />
              <span>Mon profil</span>
            </NavLink>

            <NavLink
              to="/profile/password"
              onClick={closeSidebar}
              className={({ isActive }) => (isActive ? activeStyle : inactiveStyle)}
            >
              <Key size={20} />
              <span>Changer mot de passe</span>
            </NavLink>

            <NavLink
              to="/mes-annonces"
              onClick={closeSidebar}
              className={({ isActive }) => (isActive ? activeStyle : inactiveStyle)}
            >
              <ClipboardList size={20} />
              <span>Mes annonces</span>
            </NavLink>

            {user && (
              <NavLink
                to="/annonces/nouvelle"
                onClick={closeSidebar}
                className={({ isActive }) => (isActive ? activeStyle : inactiveStyle)}
              >
                <PlusCircle size={20} />
                <span>Créer annonce</span>
              </NavLink>
            )}

            <NavLink
              to="/favoris"
              onClick={closeSidebar}
              className={({ isActive }) => (isActive ? activeStyle : inactiveStyle)}
            >
              <Heart size={20} />
              <span>Mes favoris</span>
            </NavLink>

            <NavLink
              to="/notifications"
              onClick={closeSidebar}
              className={({ isActive }) => (isActive ? activeStyle : inactiveStyle)}
            >
              <Bell size={20} />
              <span>Notifications</span>
            </NavLink>
          </nav>

          {/* Admin Tools */}
          {user?.role === 'admin' && (
            <div className="pt-6 border-t border-gray-100">
              <h5 className="px-4 text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2 flex items-center">
                <Shield size={12} className="mr-1" /> Administration
              </h5>
              <nav className="space-y-1">
                <NavLink
                  to="/admin/users"
                  onClick={closeSidebar}
                  className={({ isActive }) => (isActive ? activeStyle : inactiveStyle)}
                >
                  <User size={18} />
                  <span>Utilisateurs</span>
                </NavLink>
                <NavLink
                  to="/admin/messages"
                  onClick={closeSidebar}
                  className={({ isActive }) => (isActive ? activeStyle : inactiveStyle)}
                >
                  <MessageSquare size={18} />
                  <span>Messages support</span>
                </NavLink>
              </nav>
            </div>
          )}
        </div>

        <div className="pt-6 border-t border-gray-100 text-center text-xs text-gray-400">
          <p>© {new Date().getFullYear()} LV Roommates</p>
        </div>
      </div>
    </aside>
  );
};
