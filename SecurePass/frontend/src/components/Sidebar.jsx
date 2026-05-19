import React, { useContext } from 'react';
import { NavLink } from 'react-router-dom';
import { FaHome, FaKey, FaCog, FaSignOutAlt } from 'react-icons/fa';
import { AuthContext } from '../context/AuthContext';

const Sidebar = ({ mobileMenuOpen, setMobileMenuOpen }) => {
  const { logout, user } = useContext(AuthContext);

  return (
    <>
      {/* Mobile overlay */}
      {mobileMenuOpen && (
        <div 
          className="md:hidden fixed inset-0 bg-black/50 z-30" 
          onClick={() => setMobileMenuOpen(false)}
        />
      )}
      <div className={`w-64 bg-white dark:bg-black border-r border-slate-200 dark:border-slate-800 flex flex-col justify-between h-screen fixed left-0 top-0 transition-transform duration-300 z-40 ${mobileMenuOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}`}>
      <div>
        <div className="p-6">
          <h2 className="font-extrabold transition-colors leading-tight">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500 text-xl">Secure</span>{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-fuchsia-500 text-xl">Key</span>{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-rose-500 text-xl">Manager</span>
          </h2>
        </div>
        <nav className="mt-6">
          <ul className="space-y-2 px-4">
            <li>
              <NavLink 
                to="/dashboard" 
                className={({ isActive }) => `flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 ${isActive ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-[0_0_15px_rgba(59,130,246,0.3)]' : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-900'}`}
              >
                <FaHome /> Dashboard
              </NavLink>
            </li>
            {/* Add more links if needed */}
          </ul>
        </nav>
      </div>

      <div className="p-4 border-t border-slate-200 dark:border-slate-800 transition-colors">
        <div className="mb-4 px-4">
          <p className="text-sm text-slate-500 dark:text-slate-400 truncate transition-colors">Logged in as:</p>
          <p className="font-semibold text-slate-900 dark:text-white truncate transition-colors">{user?.name}</p>
        </div>
        <button 
          onClick={logout}
          className="flex items-center gap-3 w-full px-4 py-3 text-red-400 hover:text-red-300 hover:bg-red-400/10 rounded-xl transition-colors"
        >
          <FaSignOutAlt /> Logout
        </button>
      </div>
    </div>
    </>
  );
};

export default Sidebar;
