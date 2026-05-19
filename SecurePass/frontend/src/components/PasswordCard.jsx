import React, { useState } from 'react';
import { FaEye, FaEyeSlash, FaCopy, FaEdit, FaTrash, FaGlobe } from 'react-icons/fa';

const PasswordCard = ({ password, onDelete, onEdit }) => {
  const [showPassword, setShowPassword] = useState(false);
  const [copied, setCopied] = useState(false);

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const getCategoryColor = (cat) => {
    switch (cat?.toLowerCase()) {
      case 'social': return 'bg-pink-500/20 text-pink-400 border-pink-500/50';
      case 'work': return 'bg-cyan-500/20 text-cyan-400 border-cyan-500/50';
      case 'finance': return 'bg-emerald-500/20 text-emerald-400 border-emerald-500/50';
      case 'entertainment': return 'bg-purple-500/20 text-purple-400 border-purple-500/50';
      default: return 'bg-blue-500/20 text-blue-400 border-blue-500/50';
    }
  };

  const getCardBorder = (cat) => {
    switch (cat?.toLowerCase()) {
      case 'social': return 'hover:border-pink-500/50 hover:shadow-[0_0_20px_rgba(236,72,153,0.2)]';
      case 'work': return 'hover:border-cyan-500/50 hover:shadow-[0_0_20px_rgba(6,182,212,0.2)]';
      case 'finance': return 'hover:border-emerald-500/50 hover:shadow-[0_0_20px_rgba(16,185,129,0.2)]';
      case 'entertainment': return 'hover:border-purple-500/50 hover:shadow-[0_0_20px_rgba(168,85,247,0.2)]';
      default: return 'hover:border-blue-500/50 hover:shadow-[0_0_20px_rgba(59,130,246,0.2)]';
    }
  };

  return (
    <div className={`glass-panel p-5 rounded-2xl transition-all duration-300 border border-slate-200 dark:border-slate-700/50 ${getCardBorder(password.category)} hover:-translate-y-1 bg-white dark:bg-gradient-to-br dark:from-slate-800/80 dark:to-slate-900/90`}>
      <div className="flex justify-between items-start mb-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center border border-slate-200 dark:border-slate-600 shadow-sm dark:shadow-lg transition-colors">
            {password.websiteUrl ? (
              <img 
                src={`https://www.google.com/s2/favicons?domain=${password.websiteUrl}&sz=64`} 
                alt="favicon" 
                className="w-6 h-6 rounded-md"
                onError={(e) => { e.target.onerror = null; e.target.src = ''; e.target.className="hidden" }}
              />
            ) : (
              <FaGlobe className="text-slate-400 text-xl" />
            )}
          </div>
          <div>
            <h3 className="font-bold text-slate-900 dark:text-white text-lg transition-colors">{password.websiteName}</h3>
            <span className={`text-xs px-2 py-1 rounded-md border font-medium ${getCategoryColor(password.category)}`}>
              {password.category || 'General'}
            </span>
          </div>
        </div>
        <div className="flex gap-2">
          <button onClick={() => onEdit(password)} className="text-slate-500 hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400 transition-colors p-2 bg-slate-100 dark:bg-slate-800/50 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-700">
            <FaEdit />
          </button>
          <button onClick={() => onDelete(password._id)} className="text-slate-500 hover:text-red-600 dark:text-slate-400 dark:hover:text-red-400 transition-colors p-2 bg-slate-100 dark:bg-slate-800/50 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-700">
            <FaTrash />
          </button>
        </div>
      </div>

      <div className="space-y-3 mt-4">
        <div>
          <p className="text-xs text-slate-500 mb-1 uppercase tracking-wider font-semibold">Username/Email</p>
          <div className="flex justify-between items-center bg-slate-100 dark:bg-slate-800/50 p-2 rounded-lg border border-slate-200 dark:border-slate-700 transition-colors">
            <span className="text-slate-700 dark:text-slate-300 truncate">{password.username}</span>
            <button onClick={() => copyToClipboard(password.username)} className="text-slate-400 hover:text-blue-500 dark:hover:text-white p-1">
              <FaCopy />
            </button>
          </div>
        </div>

        <div>
          <p className="text-xs text-slate-500 mb-1 uppercase tracking-wider font-semibold">Password</p>
          <div className="flex justify-between items-center bg-slate-100 dark:bg-slate-800/50 p-2 rounded-lg border border-slate-200 dark:border-slate-700 transition-colors">
            <span className="text-slate-900 dark:text-white font-mono tracking-wider transition-colors">
              {showPassword ? password.password : '••••••••••••'}
            </span>
            <div className="flex gap-2">
              <button onClick={() => setShowPassword(!showPassword)} className="text-slate-400 hover:text-blue-500 dark:hover:text-white p-1">
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </button>
              <button onClick={() => copyToClipboard(password.password)} className="text-slate-400 hover:text-blue-500 dark:hover:text-white p-1 relative">
                <FaCopy />
                {copied && <span className="absolute -top-8 -left-4 bg-green-500 text-white text-xs px-2 py-1 rounded">Copied!</span>}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PasswordCard;
