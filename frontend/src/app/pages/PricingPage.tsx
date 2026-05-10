import React from 'react';

export default function PricingPage() {
  return (
    <div className="flex flex-col min-h-screen bg-gray-50 pb-24" style={{ backgroundImage: "linear-gradient(180deg, #f0f7ff 0%, #ffffff 100%)" }}>
      
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-white pt-24 pb-32 border-b border-gray-100">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-purple-50 rounded-full blur-[100px] opacity-60"></div>
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-blue-50 rounded-full blur-[100px] opacity-60"></div>
        
        <div className="relative z-10 max-w-7xl mx-auto w-full px-6 md:px-12 text-center">
          <div className="inline-block bg-indigo-50 border border-indigo-100 rounded-full px-4 py-1.5 mb-6">
            <span className="text-indigo-600 text-sm font-bold uppercase tracking-wider">Pricing</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold mb-6 tracking-tight leading-tight text-gray-900">
            Simple, Transparent <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-blue-500">Plans</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-500 max-w-3xl mx-auto leading-relaxed font-medium">
            Choose the perfect plan to scale your autonomous operations. No hidden fees.
          </p>
        </div>
      </div>

      {/* Pricing Cards */}
      <div className="max-w-7xl mx-auto w-full px-6 md:px-12 -mt-16 relative z-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
          
          {/* Starter */}
          <div className="bg-white p-10 rounded-[2.5rem] shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 flex flex-col text-left transition-transform hover:-translate-y-2 duration-300">
            <h3 className="text-2xl font-bold text-gray-900 mb-2">Starter</h3>
            <p className="text-gray-500 mb-8 font-medium">Perfect for small teams starting with AI.</p>
            <div className="mb-8">
              <span className="text-5xl font-extrabold text-gray-900">$49</span>
              <span className="text-xl text-gray-500 font-medium">/mo</span>
            </div>
            <ul className="space-y-5 mb-10 flex-1">
              <li className="flex items-start gap-3 text-gray-600"><svg className="w-6 h-6 text-emerald-500 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg> <span className="font-medium">Up to 500 AI operations</span></li>
              <li className="flex items-start gap-3 text-gray-600"><svg className="w-6 h-6 text-emerald-500 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg> <span className="font-medium">Basic ERPNext Sync</span></li>
              <li className="flex items-start gap-3 text-gray-600"><svg className="w-6 h-6 text-emerald-500 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg> <span className="font-medium">Standard Support</span></li>
            </ul>
            <button className="w-full py-4 rounded-2xl bg-gray-50 text-gray-900 font-bold hover:bg-gray-100 transition-colors shadow-sm">Get Started</button>
          </div>
          
          {/* Pro */}
          <div className="relative bg-gradient-to-b from-[#1f468a] to-[#2b5eb5] p-10 rounded-[2.5rem] shadow-[0_20px_50px_rgba(31,70,138,0.3)] flex flex-col text-left transform md:-translate-y-6 z-10 text-white">
            <div className="absolute -top-5 left-1/2 -translate-x-1/2 bg-gradient-to-r from-blue-400 to-cyan-300 text-blue-900 text-sm font-black uppercase tracking-wider px-4 py-1.5 rounded-full shadow-md">
              Most Popular
            </div>
            <h3 className="text-2xl font-bold mb-2 text-white">Professional</h3>
            <p className="text-blue-200 mb-8 font-medium">For growing businesses needing full autonomy.</p>
            <div className="mb-8">
              <span className="text-6xl font-extrabold text-white">$199</span>
              <span className="text-xl text-blue-200 font-medium">/mo</span>
            </div>
            <ul className="space-y-5 mb-10 flex-1">
              <li className="flex items-start gap-3 text-white"><svg className="w-6 h-6 text-cyan-300 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" /></svg> <span className="font-medium">Unlimited AI operations</span></li>
              <li className="flex items-start gap-3 text-white"><svg className="w-6 h-6 text-cyan-300 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" /></svg> <span className="font-medium">Advanced WhatsApp Agent</span></li>
              <li className="flex items-start gap-3 text-white"><svg className="w-6 h-6 text-cyan-300 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" /></svg> <span className="font-medium">Automated Invoicing</span></li>
              <li className="flex items-start gap-3 text-white"><svg className="w-6 h-6 text-cyan-300 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" /></svg> <span className="font-medium">Priority 24/7 Support</span></li>
            </ul>
            <button className="w-full py-4 rounded-2xl bg-white text-[#1f468a] font-bold hover:bg-gray-50 transition-colors shadow-[0_8px_20px_rgba(0,0,0,0.1)]">Start Free Trial</button>
          </div>

          {/* Enterprise */}
          <div className="bg-white p-10 rounded-[2.5rem] shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 flex flex-col text-left transition-transform hover:-translate-y-2 duration-300">
            <h3 className="text-2xl font-bold text-gray-900 mb-2">Enterprise</h3>
            <p className="text-gray-500 mb-8 font-medium">Custom solutions for large-scale operations.</p>
            <div className="mb-8">
              <span className="text-5xl font-extrabold text-gray-900">Custom</span>
            </div>
            <ul className="space-y-5 mb-10 flex-1">
              <li className="flex items-start gap-3 text-gray-600"><svg className="w-6 h-6 text-indigo-500 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg> <span className="font-medium">Dedicated AI models</span></li>
              <li className="flex items-start gap-3 text-gray-600"><svg className="w-6 h-6 text-indigo-500 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg> <span className="font-medium">On-premise deployment</span></li>
              <li className="flex items-start gap-3 text-gray-600"><svg className="w-6 h-6 text-indigo-500 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg> <span className="font-medium">Custom integrations</span></li>
              <li className="flex items-start gap-3 text-gray-600"><svg className="w-6 h-6 text-indigo-500 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg> <span className="font-medium">Dedicated Account Manager</span></li>
            </ul>
            <button className="w-full py-4 rounded-2xl border-2 border-gray-200 text-gray-900 font-bold hover:border-gray-300 hover:bg-gray-50 transition-colors shadow-sm">Contact Sales</button>
          </div>
        </div>
      </div>
    </div>
  );
}
