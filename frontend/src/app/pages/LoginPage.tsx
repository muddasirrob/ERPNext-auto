import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router';

export default function LoginPage() {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);

  const handleSignin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate network request
    setTimeout(() => {
      setIsLoading(false);
      // Navigate to dashboard after simulated signin
      navigate('/dashboard');
    }, 1500);
  };

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Left side - form */}
      <div className="w-full lg:w-1/2 flex flex-col justify-center px-8 md:px-16 lg:px-24 py-12">
        <Link to="/" className="text-[#1f468a] hover:underline mb-12 inline-block font-semibold">&larr; Back to Bridgely</Link>
        <div className="max-w-md w-full mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Welcome back</h2>
          <p className="text-gray-500 mb-8">Please enter your details to sign in.</p>
          
          <form className="space-y-6" onSubmit={handleSignin}>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
              <input 
                type="email" 
                required
                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-[#1f468a] focus:border-transparent outline-none transition-all"
                placeholder="Enter your email"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
              <input 
                type="password" 
                required
                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-[#1f468a] focus:border-transparent outline-none transition-all"
                placeholder="••••••••"
              />
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <input type="checkbox" className="h-4 w-4 text-[#1f468a] rounded border-gray-300" />
                <label className="ml-2 block text-sm text-gray-700">Remember for 30 days</label>
              </div>
              <a href="#" className="text-sm font-medium text-[#1f468a] hover:underline">Forgot password?</a>
            </div>
            <button 
              type="submit" 
              disabled={isLoading}
              className={`w-full bg-[#1f468a] text-white font-bold rounded-xl py-3 mt-4 transition-all flex justify-center items-center ${isLoading ? 'opacity-70 cursor-not-allowed' : 'hover:bg-[#153468]'}`}
            >
              {isLoading ? (
                <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
              ) : (
                'Sign in'
              )}
            </button>
            <button type="button" className="w-full bg-white border border-gray-300 text-gray-700 font-bold rounded-xl py-3 hover:bg-gray-50 transition-colors flex items-center justify-center gap-2">
              <img src="https://www.svgrepo.com/show/475656/google-color.svg" className="w-5 h-5" alt="Google" />
              Sign in with Google
            </button>
          </form>
          <p className="mt-8 text-center text-sm text-gray-500">
            Don't have an account? <Link to="/signup" className="font-medium text-[#1f468a] hover:underline">Sign up</Link>
          </p>
        </div>
      </div>
      
      {/* Right side - image/gradient */}
      <div className="hidden lg:flex w-1/2 p-4">
        <div className="w-full h-full rounded-3xl bg-[#1f468a] flex flex-col items-center justify-center relative overflow-hidden" style={{ backgroundImage: "linear-gradient(135deg, #1f468a 0%, #3a75d4 100%)" }}>
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
          <div className="relative z-10 text-center px-12">
            <h2 className="text-4xl font-bold text-white mb-6">Automate your business</h2>
            <p className="text-blue-100 text-xl max-w-md mx-auto">Join the future of autonomous CRM and operations with Bridgely's intelligent agents.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
