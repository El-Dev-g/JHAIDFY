import React, { useState, useRef, useEffect } from 'react';

type SimMessage = {
  id: number;
  role: 'bot' | 'user';
  text: string;
};

const BotStudio: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'general' | 'persona' | 'knowledge'>('general');
  const [simMessages, setSimMessages] = useState<SimMessage[]>([
    { id: 1, role: 'bot', text: "Hello! I'm here to help you with any questions about our products or your account. How can I assist you today?" }
  ]);
  const [simInput, setSimInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const simEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    simEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [simMessages, isTyping]);

  const handleSendSim = () => {
    if (!simInput.trim()) return;
    
    const userMsg: SimMessage = { id: Date.now(), role: 'user', text: simInput };
    setSimMessages(prev => [...prev, userMsg]);
    setSimInput('');
    setIsTyping(true);

    // Simulate bot response
    setTimeout(() => {
      setIsTyping(false);
      setSimMessages(prev => [...prev, {
        id: Date.now() + 1,
        role: 'bot',
        text: "I can help with that! This is a simulated response based on your configuration. In a real scenario, I would query the knowledge base."
      }]);
    }, 1500);
  };

  const handleResetSim = () => {
    setSimMessages([{ id: 1, role: 'bot', text: "Hello! I'm here to help you with any questions about our products or your account. How can I assist you today?" }]);
    setSimInput('');
    setIsTyping(false);
  };

  const handleSave = () => {
    // In a real app, this would perform an API call
    alert("Configuration saved successfully!");
  };

  return (
    <div className="flex h-full overflow-hidden">
      {/* Configuration Area */}
      <main className="flex-1 overflow-y-auto relative p-8 pb-24">
        <div className="max-w-4xl mx-auto">
          <div className="mb-8">
            <h1 className="text-3xl font-bold tracking-tight text-white mb-2">Bot Configuration</h1>
            <p className="text-slate-400">Manage your bot's personality, knowledge base, and deployment settings.</p>
          </div>

          <div className="flex flex-col lg:flex-row gap-8">
            {/* Sidebar Config Nav */}
            <div className="w-full lg:w-56 flex-shrink-0">
              <div className="flex flex-col gap-1 sticky top-0">
                <button 
                  onClick={() => setActiveTab('general')}
                  className={`flex items-center gap-3 rounded-lg p-3 text-left transition-colors ${activeTab === 'general' ? 'bg-[#1e293b] border border-surface-border' : 'border border-transparent hover:bg-[#1e293b]/50'}`}
                >
                  <div className={`h-2 w-2 rounded-full ${activeTab === 'general' ? 'bg-primary' : 'border border-slate-500'}`}></div>
                  <span className={`text-sm font-medium ${activeTab === 'general' ? 'text-white' : 'text-slate-400 hover:text-white'}`}>General Settings</span>
                </button>
                <button 
                  onClick={() => setActiveTab('persona')}
                  className={`flex items-center gap-3 rounded-lg p-3 text-left transition-colors ${activeTab === 'persona' ? 'bg-[#1e293b] border border-surface-border' : 'border border-transparent hover:bg-[#1e293b]/50'}`}
                >
                  <div className={`h-2 w-2 rounded-full ${activeTab === 'persona' ? 'bg-primary' : 'border border-slate-500'}`}></div>
                  <span className={`text-sm font-medium ${activeTab === 'persona' ? 'text-white' : 'text-slate-400 hover:text-white'}`}>Persona & Tone</span>
                </button>
                <button 
                  onClick={() => setActiveTab('knowledge')}
                  className={`flex items-center gap-3 rounded-lg p-3 text-left transition-colors ${activeTab === 'knowledge' ? 'bg-[#1e293b] border border-surface-border' : 'border border-transparent hover:bg-[#1e293b]/50'}`}
                >
                  <div className={`h-2 w-2 rounded-full ${activeTab === 'knowledge' ? 'bg-primary' : 'border border-slate-500'}`}></div>
                  <span className={`text-sm font-medium ${activeTab === 'knowledge' ? 'text-white' : 'text-slate-400 hover:text-white'}`}>Knowledge Base</span>
                </button>
              </div>
            </div>

            {/* Config Form */}
            <div className="flex-1 min-w-0">
              <div className="bg-surface-dark rounded-xl border border-surface-border shadow-sm">
                
                {activeTab === 'general' && (
                  <>
                    <div className="px-6 py-5 border-b border-surface-border flex justify-between items-center">
                      <h3 className="text-lg font-bold text-white">General Configuration</h3>
                      <span className="text-xs text-slate-400 bg-surface-border px-2 py-1 rounded">Last edited 2m ago</span>
                    </div>
                    <div className="p-6 flex flex-col gap-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="flex flex-col gap-2">
                          <label className="text-sm font-medium text-slate-400">Bot Name</label>
                          <input className="h-10 rounded-lg bg-[#111822] border-surface-border text-white px-3 focus:ring-1 focus:ring-primary focus:border-primary w-full text-sm outline-none" type="text" defaultValue="Support_Agent_01"/>
                        </div>
                        <div className="flex flex-col gap-2">
                          <label className="text-sm font-medium text-slate-400">Role / Designation</label>
                          <input className="h-10 rounded-lg bg-[#111822] border-surface-border text-white px-3 focus:ring-1 focus:ring-primary focus:border-primary w-full text-sm outline-none" type="text" defaultValue="Customer Success Representative"/>
                        </div>
                      </div>

                      <div className="flex flex-col gap-2">
                        <label className="text-sm font-medium text-slate-400">Welcome Message</label>
                        <textarea className="h-24 rounded-lg bg-[#111822] border-surface-border text-white p-3 focus:ring-1 focus:ring-primary focus:border-primary w-full text-sm resize-none outline-none" defaultValue="Hello! I'm here to help you with any questions about our products or your account. How can I assist you today?"></textarea>
                      </div>

                      <div className="h-px bg-surface-border my-2"></div>

                      <div className="flex flex-col gap-4">
                        <h4 className="text-sm font-bold text-white">Security & Limits</h4>
                        <div className="flex items-center justify-between p-3 rounded-lg bg-[#111822] border border-surface-border">
                          <div className="flex flex-col">
                            <span className="text-sm font-medium text-white">Human Handoff</span>
                            <span className="text-xs text-slate-400">Automatically transfer if sentiment is negative</span>
                          </div>
                          <div className="relative inline-flex h-6 w-11 items-center rounded-full bg-primary cursor-pointer">
                            <span className="translate-x-6 inline-block h-4 w-4 transform rounded-full bg-white transition" />
                          </div>
                        </div>
                      </div>
                    </div>
                  </>
                )}

                {activeTab === 'persona' && (
                  <>
                    <div className="px-6 py-5 border-b border-surface-border flex justify-between items-center">
                      <h3 className="text-lg font-bold text-white">Persona & Tone</h3>
                      <button className="text-xs text-primary font-medium hover:underline">Reset to Default</button>
                    </div>
                    <div className="p-6 flex flex-col gap-8">
                       <div>
                        <h4 className="text-sm font-bold text-white mb-4">Response Style</h4>
                        <div className="grid grid-cols-1 gap-6">
                          <div className="flex flex-col gap-3">
                            <div className="flex justify-between items-center">
                              <label className="text-sm font-medium text-slate-400">Creativity / Temperature</label>
                              <span className="text-sm font-mono text-primary bg-primary/10 px-2 py-0.5 rounded">0.7</span>
                            </div>
                            <input className="w-full h-2 bg-surface-border rounded-lg appearance-none cursor-pointer accent-primary" type="range" min="0" max="1" step="0.1" defaultValue="0.7"/>
                            <div className="flex justify-between text-xs text-slate-500">
                              <span>Precise</span>
                              <span>Balanced</span>
                              <span>Creative</span>
                            </div>
                          </div>
                          
                          <div className="flex flex-col gap-2">
                            <label className="text-sm font-medium text-slate-400">Tone of Voice</label>
                            <div className="flex flex-wrap gap-2">
                              <button className="px-3 py-1.5 rounded-full border border-primary bg-primary/10 text-primary text-xs font-bold">Professional</button>
                              <button className="px-3 py-1.5 rounded-full border border-surface-border bg-transparent text-slate-400 hover:text-white text-xs font-medium transition-colors hover:border-slate-500">Friendly</button>
                              <button className="px-3 py-1.5 rounded-full border border-surface-border bg-transparent text-slate-400 hover:text-white text-xs font-medium transition-colors hover:border-slate-500">Concise</button>
                              <button className="px-3 py-1.5 rounded-full border border-surface-border bg-transparent text-slate-400 hover:text-white text-xs font-medium transition-colors hover:border-slate-500">Empathetic</button>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="h-px bg-surface-border"></div>

                      <div className="flex flex-col gap-2">
                         <label className="text-sm font-medium text-slate-400">System Instructions (Base Prompt)</label>
                         <p className="text-xs text-slate-500 mb-1">Define core behavioral rules for the AI.</p>
                         <textarea className="h-40 rounded-lg bg-[#111822] border-surface-border text-white p-3 focus:ring-1 focus:ring-primary focus:border-primary w-full text-sm resize-none outline-none font-mono leading-relaxed" defaultValue={`You are a helpful customer support agent for Acme Corp.\n- Always be polite and concise.\n- Do not make up facts about products.\n- If unsure, escalate to a human agent.\n- Use emojis sparingly.`}></textarea>
                      </div>
                    </div>
                  </>
                )}

                {activeTab === 'knowledge' && (
                  <>
                    <div className="px-6 py-5 border-b border-surface-border flex justify-between items-center">
                      <h3 className="text-lg font-bold text-white">Knowledge Base</h3>
                      <button className="bg-primary hover:bg-primary-dark text-white px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1 transition-colors">
                        <span className="material-symbols-outlined text-[16px]">add</span> Add Source
                      </button>
                    </div>
                    <div className="p-6 flex flex-col gap-6">
                      <div className="flex flex-col gap-3">
                         <div className="flex items-center justify-between p-4 rounded-lg bg-[#111822] border border-surface-border group hover:border-slate-500 transition-colors">
                           <div className="flex items-center gap-3">
                             <div className="h-10 w-10 rounded-lg bg-red-500/10 flex items-center justify-center text-red-500">
                               <span className="material-symbols-outlined">description</span>
                             </div>
                             <div>
                               <p className="text-sm font-bold text-white">Product_Manual_v2.pdf</p>
                               <p className="text-xs text-slate-500">2.4 MB • Uploaded 2 days ago</p>
                             </div>
                           </div>
                           <div className="flex items-center gap-4">
                             <span className="px-2 py-0.5 rounded-full bg-green-500/10 text-green-500 text-xs font-bold">Active</span>
                             <button className="text-slate-500 hover:text-white"><span className="material-symbols-outlined text-[20px]">delete</span></button>
                           </div>
                         </div>

                         <div className="flex items-center justify-between p-4 rounded-lg bg-[#111822] border border-surface-border group hover:border-slate-500 transition-colors">
                           <div className="flex items-center gap-3">
                             <div className="h-10 w-10 rounded-lg bg-blue-500/10 flex items-center justify-center text-blue-500">
                               <span className="material-symbols-outlined">link</span>
                             </div>
                             <div>
                               <p className="text-sm font-bold text-white">https://acme.com/faq</p>
                               <p className="text-xs text-slate-500">Website Crawl • Last synced 1h ago</p>
                             </div>
                           </div>
                           <div className="flex items-center gap-4">
                             <span className="px-2 py-0.5 rounded-full bg-green-500/10 text-green-500 text-xs font-bold">Active</span>
                             <button className="text-slate-500 hover:text-white"><span className="material-symbols-outlined text-[20px]">refresh</span></button>
                           </div>
                         </div>
                         
                         <div className="flex items-center justify-between p-4 rounded-lg bg-[#111822] border border-surface-border group hover:border-slate-500 transition-colors">
                           <div className="flex items-center gap-3">
                             <div className="h-10 w-10 rounded-lg bg-slate-700/30 flex items-center justify-center text-slate-400">
                               <span className="material-symbols-outlined">article</span>
                             </div>
                             <div>
                               <p className="text-sm font-bold text-white">Return_Policy_2024.docx</p>
                               <p className="text-xs text-slate-500">Waiting for processing...</p>
                             </div>
                           </div>
                           <div className="flex items-center gap-4">
                             <span className="px-2 py-0.5 rounded-full bg-yellow-500/10 text-yellow-500 text-xs font-bold">Processing</span>
                             <button className="text-slate-500 hover:text-white"><span className="material-symbols-outlined text-[20px]">close</span></button>
                           </div>
                         </div>
                      </div>
                    </div>
                  </>
                )}

                <div className="px-6 py-4 bg-[#161e2c] border-t border-surface-border rounded-b-xl flex justify-end gap-3">
                  <button className="px-4 py-2 rounded-lg text-white hover:bg-surface-border text-sm font-medium transition-colors">Discard</button>
                  <button 
                    onClick={handleSave}
                    className="px-4 py-2 rounded-lg bg-primary text-white hover:bg-blue-600 text-sm font-medium shadow-lg shadow-primary/20 transition-colors"
                  >
                    Save Changes
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Simulator Sidebar */}
      <aside className="w-96 flex-shrink-0 border-l border-surface-border bg-[#111822] flex flex-col z-10 shadow-xl hidden xl:flex">
        <div className="h-12 border-b border-surface-border flex items-center justify-between px-4 bg-[#161e2c]">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Live Preview</span>
          <button 
            onClick={handleResetSim}
            className="text-xs text-primary flex items-center gap-1 hover:text-blue-400 transition-colors"
          >
            <span className="material-symbols-outlined text-sm">refresh</span> Reset
          </button>
        </div>
        
        <div className="flex-1 p-4 overflow-y-auto flex flex-col gap-4 bg-[#0f151e]">
          <div className="flex justify-center">
            <span className="text-[10px] text-slate-400 font-medium bg-surface-border px-2 py-0.5 rounded-full">Session Started</span>
          </div>
          
          {simMessages.map((msg) => (
             <div key={msg.id} className={`flex items-start gap-3 max-w-[90%] ${msg.role === 'user' ? 'self-end flex-row-reverse' : ''}`}>
                <div className={`h-8 w-8 rounded-full flex items-center justify-center text-white flex-shrink-0 shadow-md ${msg.role === 'bot' ? 'bg-primary' : 'bg-indigo-500'}`}>
                  {msg.role === 'bot' ? <span className="material-symbols-outlined text-sm">smart_toy</span> : <span className="text-xs font-bold">ME</span>}
                </div>
                <div className={`text-sm p-3 shadow-sm ${msg.role === 'bot' ? 'bg-surface-dark text-white rounded-2xl rounded-tl-none border border-surface-border' : 'bg-primary text-white rounded-2xl rounded-tr-none shadow-md'}`}>
                  <p>{msg.text}</p>
                </div>
              </div>
          ))}
          
          {isTyping && (
             <div className="flex items-start gap-3 max-w-[90%]">
                <div className="h-8 w-8 rounded-full bg-primary flex items-center justify-center text-white flex-shrink-0 shadow-md">
                  <span className="material-symbols-outlined text-sm">smart_toy</span>
                </div>
                <div className="bg-surface-dark p-3 rounded-2xl rounded-tl-none shadow-sm border border-surface-border flex items-center gap-1 h-[42px]">
                  <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce"></span>
                  <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></span>
                  <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></span>
                </div>
              </div>
          )}
          <div ref={simEndRef} />
        </div>

        <div className="p-4 bg-[#161e2c] border-t border-surface-border">
          <div className="relative">
            <input 
              value={simInput}
              onChange={(e) => setSimInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') handleSendSim();
              }}
              className="w-full pl-4 pr-10 py-3 rounded-xl bg-[#111822] border-transparent focus:border-primary focus:bg-[#0f151e] focus:ring-0 text-sm text-white transition-all shadow-inner outline-none" 
              placeholder="Type a message to test..." 
              type="text"
            />
            <button 
              onClick={handleSendSim}
              className={`absolute right-2 top-1/2 -translate-y-1/2 p-1.5 rounded-lg transition-colors ${simInput.trim() ? 'text-primary hover:bg-primary/10' : 'text-slate-500 cursor-not-allowed'}`}
              disabled={!simInput.trim()}
            >
              <span className="material-symbols-outlined text-lg">send</span>
            </button>
          </div>
        </div>
      </aside>
    </div>
  );
};

export default BotStudio;