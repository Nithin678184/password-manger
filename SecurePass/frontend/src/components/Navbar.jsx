import React, { useContext } from 'react';
import { FaBars, FaSignOutAlt, FaSun, FaMoon } from 'react-icons/fa';
import { AuthContext } from '../context/AuthContext';
import { ThemeContext } from '../context/ThemeContext';

const Navbar = ({ toggleMobileMenu }) => {
  const { user, logout } = useContext(AuthContext);
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <div className="bg-gradient-to-r from-blue-600 to-purple-600 shadow-md p-4 sticky top-0 z-20 flex justify-between items-center md:justify-end transition-colors">
      <div className="md:hidden flex items-center gap-2">
        <button onClick={toggleMobileMenu} className="text-white/80 hover:text-white p-2">
          <FaBars className="text-xl" />
        </button>
        <span className="text-base font-bold">
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">Secure</span>{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-fuchsia-400">Key</span>{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-rose-400">Manager</span>
        </span>
      </div>

      <div className="flex items-center gap-4">
        <button 
          onClick={toggleTheme} 
          className="p-2 rounded-full text-white/80 hover:bg-white/20 transition-colors"
        >
          {theme === 'dark' ? <FaSun className="text-xl" /> : <FaMoon className="text-xl" />}
        </button>

        <div className="hidden md:block">
          <span className="text-white/80 text-sm mr-2">Welcome,</span>
          <span className="font-medium text-white">{user?.name}</span>
        </div>
        <div className="w-10 h-10 rounded-full bg-white text-purple-600 flex items-center justify-center font-bold shadow-lg">
          {user?.name?.charAt(0).toUpperCase()}
        </div>
        <button onClick={logout} className="md:hidden text-white/80 hover:text-white p-2">
          <FaSignOutAlt className="text-xl" />
        </button>
      </div>
    </div>
  );
};

export default Navbar;
