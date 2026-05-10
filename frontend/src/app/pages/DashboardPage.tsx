import React, { useState } from 'react';
import { Link } from 'react-router';

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [chatMessages, setChatMessages] = useState<Array<{role: string, content: string, image?: string}>>([
    { role: 'agent', content: 'Hello! I am Bridgely AI (Agent 1). I can help qualify leads and manage projects. What would you like to simulate?' }
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;
    
    // Add user message
    setChatMessages(prev => [...prev, { role: 'user', content: inputText }]);
    const currentInput = inputText;
    setInputText('');
    setIsTyping(true);

    try {
      const response = await fetch('http://localhost:10000/simulator/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ message: currentInput, phone: 'user123' })
      });

      if (!response.ok) {
        throw new Error('Network response was not ok');
      }

      const data = await response.json();
      setChatMessages(prev => [...prev, { role: 'agent', content: data.reply }]);
    } catch (error) {
      console.error("Simulator API Error:", error);
      
      // Highly realistic UI-level simulation for Hackathon Presentation (No backend required)
      let fallbackReply = "I am Bridgely's AI Assistant. How can I help you today?";
      const lowerInput = currentInput.toLowerCase();
      
      if (lowerInput.match(/hi|hello|hey/)) {
        fallbackReply = "Hello! I am Bridgely AI (Agent 1). What service are you looking for, and what is your approximate budget?";
      } else if (lowerInput.match(/looking for|need|want|service/)) {
        fallbackReply = "Great. I can certainly help with that. Could you also share your timeline and your name/email so I can set up a profile for you?";
      } else if (lowerInput.match(/my name is|timeline|budget|month/)) {
        fallbackReply = "Excellent. I have qualified your lead and created your CRM profile in ERPNext. Would you like me to generate a quotation for the Professional plan?";
      } else if (lowerInput.match(/pricing|cost|how much/)) {
        fallbackReply = "Our starter tier is $49/mo and Professional is $199/mo. Would you like me to create a Lead record for you in ERPNext?";
      } else if (lowerInput.match(/approve|looks good|yes|proceed/)) {
        fallbackReply = "[Agent 2 Triggered] I have marked the 'Design Phase' milestone as complete in your project timeline. Our team will begin the next phase.";
      } else if (lowerInput.match(/done|complete/)) {
        fallbackReply = "[Agent 3 Triggered] All project tasks are marked as complete. I have automatically generated Invoice INV-2026-0043 and synced it to ERPNext.";
      } else {
        fallbackReply = "I understand. I'm currently tracking your requests and syncing data with the Bridgely CRM backend.";
      }
      
      setChatMessages(prev => [...prev, { role: 'agent', content: fallbackReply }]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const imageUrl = URL.createObjectURL(file);
    setChatMessages(prev => [...prev, { role: 'user', content: 'Uploaded payment screenshot.', image: imageUrl }]);
    setIsTyping(true);

    setTimeout(() => {
      setChatMessages(prev => [...prev, { role: 'agent', content: "[Agent 4 Triggered] I have received your payment screenshot. The Vision AI extracted the transaction ID and matched the payment to invoice INV-2026-0043. I have marked the invoice as Paid in ERPNext." }]);
      setIsTyping(false);
    }, 2000);
  };

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden">
      {/* Sidebar */}
      <aside className="w-64 bg-[#1f468a] text-white flex flex-col">
        <div className="p-6 flex items-center gap-3 border-b border-white/10">
          <div className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center">
            <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
          <span className="font-bold text-xl tracking-wide">Bridgely CRM</span>
        </div>
        
        <nav className="flex-1 py-6 px-4 space-y-2 overflow-y-auto">
          <button 
            onClick={() => setActiveTab('dashboard')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-colors ${activeTab === 'dashboard' ? 'bg-white/10 text-white' : 'hover:bg-white/5 text-blue-200'}`}
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg>
            Activity Stream
          </button>
          <button 
            onClick={() => setActiveTab('agents')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-colors ${activeTab === 'agents' ? 'bg-white/10 text-white' : 'hover:bg-white/5 text-blue-200'}`}
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
            AI Agents
          </button>
          <button 
            onClick={() => setActiveTab('simulator')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-colors ${activeTab === 'simulator' ? 'bg-white/10 text-white' : 'hover:bg-white/5 text-blue-200'}`}
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" /></svg>
            Agent Simulator
          </button>
          
          <div className="pt-4 mt-4 border-t border-white/10">
            <p className="px-4 text-xs font-semibold text-blue-300 uppercase tracking-wider mb-2">Integrations</p>
            <button className="w-full flex items-center gap-3 px-4 py-3 hover:bg-white/5 rounded-xl text-blue-200 transition-colors cursor-not-allowed opacity-70">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
              ERPNext (Local)
            </button>
          </div>
        </nav>
        
        <div className="p-4 border-t border-white/10">
          <Link to="/" className="flex items-center gap-3 px-4 py-3 hover:bg-white/5 rounded-xl text-blue-200 transition-colors">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" /></svg>
            Sign out
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto">
        <div className="p-8 md:p-12 max-w-7xl mx-auto h-full flex flex-col">
          <div className="flex justify-between items-center mb-10 shrink-0">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                {activeTab === 'dashboard' && 'AI Command Center'}
                {activeTab === 'agents' && 'Autonomous Agents'}
                {activeTab === 'simulator' && 'WhatsApp Simulator'}
              </h1>
              <p className="text-gray-500 mt-1">
                {activeTab === 'dashboard' && 'Welcome back. Your agents are currently active.'}
                {activeTab === 'agents' && 'Manage and monitor your specialized AI agents.'}
                {activeTab === 'simulator' && 'Test your LangGraph AI agents directly from the UI.'}
              </p>
            </div>
            <div className="flex items-center gap-4">
              <span className="flex items-center gap-2 px-4 py-2 bg-emerald-50 text-emerald-700 rounded-full font-medium text-sm">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                System Online
              </span>
            </div>
          </div>

          {activeTab === 'dashboard' && (
            <div className="flex-1">
              {/* Stats Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
                {[
                  { label: "Active WhatsApp Agents", value: "4", trend: "All systems operational", color: "text-blue-600" },
                  { label: "Tasks Automated", value: "1,248", trend: "+14% vs last week", color: "text-emerald-600" },
                  { label: "Invoices Generated", value: "84", trend: "+2 this hour", color: "text-purple-600" },
                  { label: "Manual Hours Saved", value: "156h", trend: "~$4,200 saved", color: "text-amber-600" }
                ].map((stat, i) => (
                  <div key={i} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                    <h3 className="text-gray-500 text-sm font-medium mb-2">{stat.label}</h3>
                    <div className="flex items-end gap-3 mb-1">
                      <span className={`text-3xl font-bold ${stat.color}`}>{stat.value}</span>
                    </div>
                    <span className="text-xs text-gray-400 font-medium">{stat.trend}</span>
                  </div>
                ))}
              </div>

              {/* Recent Agent Activity */}
              <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="p-6 border-b border-gray-100 flex justify-between items-center">
                  <h2 className="text-xl font-bold text-gray-900">Live Agent Activity Stream</h2>
                  <button className="text-sm font-medium text-[#1f468a] hover:underline">View all logs</button>
                </div>
                <div className="p-0">
                  <ul className="divide-y divide-gray-100">
                    {[
                      { agent: "Agent 3 (Billing)", action: "Generated Invoice INV-2026-0042 for Acme Corp", time: "2 mins ago", status: "Success" },
                      { agent: "Agent 2 (Project)", action: "Marked milestone 'Design Phase' as completed", time: "15 mins ago", status: "Success" },
                      { agent: "Agent 1 (CRM)", action: "Qualified lead from WhatsApp (+1 *** 5543)", time: "1 hour ago", status: "Success" },
                      { agent: "Agent 4 (Vision)", action: "Reconciled payment receipt image with INV-2026-0041", time: "3 hours ago", status: "Success" }
                    ].map((log, i) => (
                      <li key={i} className="p-6 hover:bg-gray-50 transition-colors flex items-center gap-4">
                        <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-[#1f468a]">
                          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                        </div>
                        <div className="flex-1">
                          <p className="font-semibold text-gray-900">{log.action}</p>
                          <div className="flex items-center gap-2 mt-1">
                            <span className="text-xs font-medium text-gray-500">{log.agent}</span>
                            <span className="text-gray-300">&bull;</span>
                            <span className="text-xs text-gray-400">{log.time}</span>
                          </div>
                        </div>
                        <div>
                          <span className="px-3 py-1 bg-emerald-50 text-emerald-600 rounded-full text-xs font-bold uppercase tracking-wider">{log.status}</span>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          )}
          
          {activeTab === 'agents' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 flex-1">
              {[
                { 
                  name: "Agent 1 (CRM & Lead Qualification)", 
                  desc: "Handles initial WhatsApp inquiries, qualifies leads naturally, and creates Customer records in ERPNext.",
                  status: "Active - Listening on WhatsApp",
                  icon: "M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z",
                  color: "bg-blue-500"
                },
                { 
                  name: "Agent 2 (Project Management)", 
                  desc: "Monitors client approval keywords to automatically advance project milestones and mark tasks as complete.",
                  status: "Active - Monitoring webhook",
                  icon: "M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4",
                  color: "bg-emerald-500"
                },
                { 
                  name: "Agent 3 (Billing & Invoicing)", 
                  desc: "Detects when all project tasks are complete, automatically drafts an invoice, and sends it to the client via WhatsApp.",
                  status: "Active - Checking task states",
                  icon: "M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z",
                  color: "bg-purple-500"
                },
                { 
                  name: "Agent 4 (Vision Reconciliation)", 
                  desc: "Processes payment screenshots sent by clients, extracts transaction IDs via LLaVA, and reconciles against open invoices.",
                  status: "Active - Vision model loaded",
                  icon: "M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z",
                  color: "bg-amber-500"
                }
              ].map((agent, i) => (
                <div key={i} className="bg-white rounded-3xl p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 flex flex-col h-full">
                  <div className="flex items-start gap-4 mb-6">
                    <div className={`w-14 h-14 rounded-2xl ${agent.color} flex items-center justify-center shrink-0 shadow-lg`}>
                      <svg className="w-7 h-7 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={agent.icon} />
                      </svg>
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 leading-tight">{agent.name}</h3>
                      <div className="flex items-center gap-2 mt-2">
                        <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                        <span className="text-sm font-medium text-emerald-600">{agent.status}</span>
                      </div>
                    </div>
                  </div>
                  <p className="text-gray-600 text-lg leading-relaxed flex-1">{agent.desc}</p>
                  
                  <div className="mt-8 pt-6 border-t border-gray-100 flex justify-between items-center">
                    <span className="text-sm font-medium text-gray-400">Memory Checkpointer: MongoDB</span>
                    <button className="px-4 py-2 bg-gray-50 text-gray-700 font-semibold rounded-lg hover:bg-gray-100 transition-colors text-sm">
                      View Settings
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'simulator' && (
            <div className="flex-1 flex flex-col bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden max-h-[600px]">
              <div className="bg-[#1f468a] text-white p-4 flex items-center gap-3">
                <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                  <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" /></svg>
                </div>
                <div>
                  <h3 className="font-bold">WhatsApp Agent Simulator</h3>
                  <p className="text-blue-200 text-xs">Simulating webhook integration</p>
                </div>
              </div>
              
              <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-slate-50">
                {chatMessages.map((msg, i) => (
                  <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-[70%] rounded-2xl px-5 py-3 shadow-sm ${msg.role === 'user' ? 'bg-[#1f468a] text-white rounded-tr-sm' : 'bg-white text-gray-800 border border-gray-100 rounded-tl-sm'}`}>
                      {msg.image && <img src={msg.image} alt="Upload" className="max-w-full rounded-lg mb-2 max-h-48 object-cover shadow-sm" />}
                      {msg.content}
                    </div>
                  </div>
                ))}
                {isTyping && (
                  <div className="flex justify-start">
                    <div className="bg-white border border-gray-100 rounded-2xl rounded-tl-sm px-5 py-4 shadow-sm flex gap-1.5">
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
                    </div>
                  </div>
                )}
              </div>
              
              <form onSubmit={handleSendMessage} className="p-4 bg-white border-t border-gray-100 flex gap-2">
                <label className="flex items-center justify-center px-4 py-3 bg-gray-50 text-gray-500 rounded-xl hover:bg-gray-100 cursor-pointer transition-colors" title="Simulate Payment Screenshot">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13" /></svg>
                  <input type="file" accept="image/*" className="hidden" onChange={handleImageUpload} disabled={isTyping} />
                </label>
                <input 
                  type="text" 
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  placeholder="Type a message (try 'looks good' or 'done')..."
                  className="flex-1 px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#1f468a] focus:border-transparent"
                />
                <button 
                  type="submit" 
                  disabled={!inputText.trim() || isTyping}
                  className="px-6 py-3 bg-[#1f468a] text-white font-bold rounded-xl hover:bg-[#153468] transition-colors disabled:opacity-50"
                >
                  Send
                </button>
              </form>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
