import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router';

export default function SignupPage() {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate network request
    setTimeout(() => {
      setIsLoading(false);
      // Navigate to dashboard after simulated signup
      navigate('/dashboard');
    }, 1500);
  };

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Left side - form */}
      <div className="w-full lg:w-1/2 flex flex-col justify-center px-8 md:px-16 lg:px-24 py-12">
        <Link to="/" className="text-[#1f468a] hover:underline mb-8 inline-block font-semibold">&larr; Back to Bridgely</Link>
        <div className="max-w-md w-full mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Create an account</h2>
          <p className="text-gray-500 mb-8">Start your 14-day free trial. No credit card required.</p>
          
          <form className="space-y-5" onSubmit={handleSignup}>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">First name</label>
                <input 
                  type="text" 
                  required
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-[#1f468a] focus:border-transparent outline-none transition-all"
                  placeholder="John"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Last name</label>
                <input 
                  type="text" 
                  required
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-[#1f468a] focus:border-transparent outline-none transition-all"
                  placeholder="Doe"
                />
              </div>
            </div>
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
              <label className="block text-sm font-medium text-gray-700 mb-2">Company Name</label>
              <input 
                type="text" 
                required
                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-[#1f468a] focus:border-transparent outline-none transition-all"
                placeholder="Acme Corp"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
              <input 
                type="password" 
                required
                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-[#1f468a] focus:border-transparent outline-none transition-all"
                placeholder="Create a password (min. 8 chars)"
              />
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
                'Create account'
              )}
            </button>
            <button type="button" className="w-full bg-white border border-gray-300 text-gray-700 font-bold rounded-xl py-3 hover:bg-gray-50 transition-colors flex items-center justify-center gap-2">
              <img src="https://www.svgrepo.com/show/475656/google-color.svg" className="w-5 h-5" alt="Google" />
              Sign up with Google
            </button>
          </form>
          <p className="mt-8 text-center text-sm text-gray-500">
            Already have an account? <Link to="/login" className="font-medium text-[#1f468a] hover:underline">Sign in</Link>
          </p>
        </div>
      </div>
      
      {/* Right side - image/gradient */}
      <div className="hidden lg:flex w-1/2 p-4">
        <div className="w-full h-full rounded-3xl bg-[#1f468a] flex flex-col items-center justify-center relative overflow-hidden" style={{ backgroundImage: "linear-gradient(135deg, #1f468a 0%, #2b5eb5 100%)" }}>
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
          
          <div className="relative z-10 px-12 max-w-lg">
            <div className="mb-8 flex gap-2">
              <span className="w-2 h-2 rounded-full bg-white/40"></span>
              <span className="w-2 h-2 rounded-full bg-white"></span>
              <span className="w-2 h-2 rounded-full bg-white/40"></span>
            </div>
            <h2 className="text-3xl font-bold text-white mb-6">"Bridgely transformed how we manage projects. It acts like a digital manager that works 24/7."</h2>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center text-xl font-bold text-white">SA</div>
              <div>
                <p className="text-white font-semibold">Sarah Adams</p>
                <p className="text-blue-200 text-sm">Director of Operations, TechFlow</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
