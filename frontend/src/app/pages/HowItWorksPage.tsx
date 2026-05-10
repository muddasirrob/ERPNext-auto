import React from 'react';

export default function HowItWorksPage() {
  return (
    <div className="flex flex-col min-h-screen bg-gray-50 pb-24" style={{ backgroundImage: "linear-gradient(180deg, #f0f7ff 0%, #ffffff 100%)" }}>
      
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-white pt-24 pb-32 border-b border-gray-100">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-blue-50 rounded-full blur-[120px] opacity-50 pointer-events-none"></div>
        
        <div className="relative z-10 max-w-7xl mx-auto w-full px-6 md:px-12 text-center">
          <div className="inline-block bg-blue-50 border border-blue-100 rounded-full px-4 py-1.5 mb-6">
            <span className="text-[#1f468a] text-sm font-bold uppercase tracking-wider">Process</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold mb-6 tracking-tight leading-tight text-gray-900">
            How Bridgely <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#1f468a] to-blue-400">Works</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-500 max-w-3xl mx-auto leading-relaxed font-medium">
            Three simple steps to transform your business from manual execution to fully autonomous operation.
          </p>
        </div>
      </div>

      {/* Steps Section */}
      <div className="max-w-5xl mx-auto w-full px-6 md:px-12 mt-16 relative z-20">
        <div className="space-y-16">
          {[
            { 
              step: "01", 
              title: "Connect ERPNext", 
              desc: "Securely link your existing ERPNext instance via our simple API integration. Bridgely automatically discovers your modules and workflows.",
              color: "from-blue-500 to-cyan-400",
              icon: "M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"
            },
            { 
              step: "02", 
              title: "Configure AI Hub", 
              desc: "Set up the intelligent agents to understand your business rules, compliance requirements, and operational flows.",
              color: "from-indigo-500 to-purple-500",
              icon: "M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
            },
            { 
              step: "03", 
              title: "Go Autonomous", 
              desc: "Watch as Bridgely intercepts client messages, updates project states, sends invoices, and handles queries without human intervention.",
              color: "from-emerald-400 to-teal-500",
              icon: "M13 10V3L4 14h7v7l9-11h-7z"
            }
          ].map((item, i) => (
            <div key={i} className="flex flex-col md:flex-row gap-10 items-center bg-white p-10 rounded-[2.5rem] shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 hover:shadow-[0_20px_40px_rgb(0,0,0,0.08)] hover:-translate-y-1 transition-all duration-300 group overflow-hidden relative">
              <div className="absolute top-0 right-0 w-64 h-64 bg-gray-50 rounded-bl-full -mr-20 -mt-20 opacity-50 group-hover:bg-blue-50/50 transition-colors duration-500"></div>
              
              <div className={`w-32 h-32 shrink-0 rounded-3xl bg-gradient-to-br ${item.color} flex items-center justify-center shadow-lg transform group-hover:scale-105 group-hover:rotate-3 transition-all duration-500 relative z-10`}>
                <svg className="w-12 h-12 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={item.icon} />
                </svg>
              </div>
              
              <div className="relative z-10 flex-1 text-center md:text-left">
                <div className="text-sm font-black tracking-widest text-gray-400 mb-2 uppercase">Step {item.step}</div>
                <h3 className="text-3xl font-extrabold text-gray-900 mb-4">{item.title}</h3>
                <p className="text-xl text-gray-600 leading-relaxed font-medium">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
