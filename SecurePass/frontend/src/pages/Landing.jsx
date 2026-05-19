import React from 'react';
import { Link } from 'react-router-dom';
import { FaLock, FaShieldAlt, FaKey, FaBolt } from 'react-icons/fa';

const Landing = () => {
  return (
    <div className="min-h-screen bg-white dark:bg-black flex flex-col items-center justify-center relative overflow-hidden transition-colors duration-300">
      {/* Background blobs - kept behind with z-0 */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-purple-400 rounded-full filter blur-[130px] opacity-25"></div>
        <div className="absolute top-[-5%] right-[-10%] w-96 h-96 bg-blue-400 rounded-full filter blur-[130px] opacity-25"></div>
        <div className="absolute bottom-[-10%] left-[10%] w-96 h-96 bg-pink-400 rounded-full filter blur-[130px] opacity-20"></div>
        <div className="absolute bottom-[-5%] right-[10%] w-80 h-80 bg-cyan-400 rounded-full filter blur-[130px] opacity-20"></div>
      </div>

      {/* Main content - z-10 ensures it stays above blobs */}
      <div className="relative z-10 text-center px-6 max-w-4xl w-full">

        {/* Icon */}
        <div className="flex justify-center mb-8">
          <div className="p-4 bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl shadow-2xl shadow-blue-500/60 inline-flex ring-4 ring-blue-500/30">
            <FaLock className="text-4xl text-white drop-shadow-lg" />
          </div>
        </div>

        {/* Title */}
        <h1 className="font-black mb-6 tracking-tight" style={{ fontSize: 'clamp(2.2rem, 7vw, 4.5rem)' }}>
          <span style={{
            background: 'linear-gradient(90deg, #3b82f6, #a855f7, #ec4899)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}>
            Secure Key Manager
          </span>
        </h1>

        {/* Subtitle */}
        <p className="text-xl md:text-2xl text-slate-600 dark:text-slate-300 mb-3 font-light">
          Your passwords,{' '}
          <span className="font-semibold text-blue-600 dark:text-blue-400">safely stored.</span>
        </p>
        <p className="text-slate-500 dark:text-slate-400 mb-10 max-w-xl mx-auto leading-relaxed text-base">
          The ultimate password manager that ensures your digital life remains secure,
          encrypted, and easily accessible only by you.
        </p>

        {/* Feature pills */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          <span className="flex items-center gap-2 px-4 py-2 rounded-full border text-sm font-semibold text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-900/30 border-emerald-300 dark:border-emerald-700">
            <FaShieldAlt /> AES Encrypted
          </span>
          <span className="flex items-center gap-2 px-4 py-2 rounded-full border text-sm font-semibold text-purple-700 dark:text-purple-400 bg-purple-50 dark:bg-purple-900/30 border-purple-300 dark:border-purple-700">
            <FaKey /> Password Generator
          </span>
          <span className="flex items-center gap-2 px-4 py-2 rounded-full border text-sm font-semibold text-orange-700 dark:text-orange-400 bg-orange-50 dark:bg-orange-900/30 border-orange-300 dark:border-orange-700">
            <FaBolt /> Instant Copy
          </span>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Link
            to="/signup"
            style={{ background: 'linear-gradient(135deg, #2563eb, #9333ea)' }}
            className="px-10 py-4 rounded-full text-white font-bold text-lg shadow-xl hover:opacity-90 hover:-translate-y-1 transition-all duration-200"
          >
            Get Started Free
          </Link>
          <Link
            to="/login"
            style={{ background: 'linear-gradient(135deg, #2563eb, #9333ea)' }}
            className="px-10 py-4 rounded-full font-bold text-lg border-2 border-slate-400 dark:border-slate-500 text-slate-700 dark:text-white hover:border-blue-500 hover:text-blue-600 dark:hover:text-blue-400 transition-all duration-200"
          >
            Log In
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Landing;
