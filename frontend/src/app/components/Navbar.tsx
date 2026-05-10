import React from 'react';
import { Link, useLocation } from 'react-router';

export default function Navbar() {
  const location = useLocation();

  return (
    <div className="bg-white/70 sticky top-0 z-[100] w-full shadow-sm backdrop-blur-xl border-b border-white/20 transition-all duration-300" data-name="Nav">
      <div className="flex flex-row items-center w-full max-w-7xl mx-auto px-6 lg:px-12 py-4">
        <div className="flex w-full items-center justify-between">
          <Link to="/" className="flex gap-3 items-center justify-center p-2 cursor-pointer group" data-name="Navigation Button">
            <div className="w-8 h-8 relative bg-gradient-to-br from-[#1f468a] to-[#3a75d4] rounded-xl flex items-center justify-center shadow-md group-hover:shadow-lg transition-all duration-300 transform group-hover:-translate-y-0.5">
              <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <p className="font-extrabold text-[#111827] text-xl tracking-tight">Bridgely</p>
          </Link>
          
          <div className="hidden md:flex flex-wrap gap-2 items-center bg-gray-50/80 rounded-full px-2 py-1.5 shadow-inner border border-gray-100" data-name="Navigation Pill List">
            <div className="flex gap-2 items-center relative">
              <Link to="/features" className={`px-5 py-2 rounded-full transition-all duration-200 font-medium text-sm ${location.pathname === '/features' ? 'bg-white text-[#1f468a] shadow-sm' : 'text-gray-600 hover:text-[#1f468a] hover:bg-black/5'}`}>
                Features
              </Link>
              <Link to="/how-it-works" className={`px-5 py-2 rounded-full transition-all duration-200 font-medium text-sm ${location.pathname === '/how-it-works' ? 'bg-white text-[#1f468a] shadow-sm' : 'text-gray-600 hover:text-[#1f468a] hover:bg-black/5'}`}>
                How it works
              </Link>
              <Link to="/pricing" className={`px-5 py-2 rounded-full transition-all duration-200 font-medium text-sm ${location.pathname === '/pricing' ? 'bg-white text-[#1f468a] shadow-sm' : 'text-gray-600 hover:text-[#1f468a] hover:bg-black/5'}`}>
                Pricing
              </Link>
            </div>
            
            <div className="w-px h-6 bg-gray-200 mx-2"></div>
            
            <div className="flex gap-2 items-center relative">
              <Link to="/login" className="px-5 py-2 rounded-full cursor-pointer transition-all duration-200 font-medium text-sm text-gray-700 hover:text-[#1f468a] hover:bg-black/5">
                Login
              </Link>
              <Link to="/login" className="bg-gradient-to-r from-[#1f468a] to-[#2b5eb5] flex items-center justify-center px-6 py-2 rounded-full cursor-pointer transition-all duration-300 hover:shadow-[0_8px_20px_-6px_rgba(31,70,138,0.5)] transform hover:-translate-y-0.5">
                <p className="text-white font-semibold text-sm">Get started</p>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
