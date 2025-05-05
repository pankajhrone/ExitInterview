import React, { useState, useRef, useEffect } from 'react';
import { BarChart3, Search, Menu, User, LogOut } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';
import ThemeToggle from './ThemeToggle';

type HeaderProps = {
  onMenuToggle: () => void;
};

const Header: React.FC<HeaderProps> = ({ onMenuToggle }) => {
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const userMenuRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const location = useLocation();

  const params = new URLSearchParams(location.search);
  const isAnonymous = params.get('accesstype') === 'anonymous';
  const isAuthenticated = localStorage.getItem('isAuthenticated') === 'true';
  const isGuest = !isAuthenticated && !isAnonymous;

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (userMenuRef.current && !userMenuRef.current.contains(event.target as Node)) {
        setIsUserMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('isAuthenticated');
    navigate('/login');
  };

  const userType = isAnonymous ? 'Anonymous' : (isGuest ? 'Guest' : 'Admin');

  return (
    <header className="bg-primary-900 shadow-lg z-10">
      <div className="flex items-center justify-between h-16 px-6">
        <div className="flex items-center">
          <button 
            onClick={onMenuToggle}
            className="p-2 mr-3 rounded-lg hover:bg-primary-800 lg:hidden"
            aria-label="Toggle menu"
          >
            <Menu size={20} className="text-white" />
          </button>
          <div className="flex items-center">
            <BarChart3 size={24} className="text-secondary-500 mr-3" />
            <h1 className="text-xl font-bold text-white">
              Exit Interview Dashboard
            </h1>
          </div>
        </div>

        <div className="flex items-center space-x-4">
          <div className="hidden md:block relative">
            <input
              type="text"
              placeholder="Search..."
              className="pl-10 pr-4 py-2 bg-primary-800/50 rounded-lg text-sm w-64 focus:outline-none focus:ring-2 focus:ring-secondary-500 text-white placeholder-primary-300"
            />
            <Search 
              size={16} 
              className="absolute left-3 top-1/2 transform -translate-y-1/2 text-primary-300" 
            />
          </div>
          <ThemeToggle />
          
          <div className="relative" ref={userMenuRef}>
            <button
              onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
              className="flex items-center space-x-2 p-2 rounded-lg hover:bg-primary-800 text-white transition-colors"
            >
              <User size={20} className="text-secondary-500" />
              <span className="text-sm font-medium">
                {userType}
              </span>
            </button>

            {isUserMenuOpen && !isGuest && (
              <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-neutral-800 rounded-lg shadow-lg py-1 z-50">
                <button
                  onClick={handleLogout}
                  className="flex items-center w-full px-4 py-2 text-sm text-neutral-700 dark:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-neutral-700 transition-colors"
                >
                  <LogOut size={16} className="mr-2" />
                  Logout
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;