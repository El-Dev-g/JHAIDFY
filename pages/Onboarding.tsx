import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Onboarding: React.FC = () => {
  const [step, setStep] = useState(0);
  const navigate = useNavigate();

  const nextStep = () => setStep(step + 1);
  const prevStep = () => setStep(step - 1);

  return (
    <div className="min-h-screen bg-background-dark text-white flex flex-col">
      {/* Header */}
      <header className="w-full border-b border-surface-border bg-[#111822] px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="h-8 w-8 rounded-lg bg-primary/20 flex items-center justify-center text-primary">
            <span className="material-symbols-outlined text-xl">smart_toy</span>
          </div>
          <span className="font-bold text-lg">JHAIDIFY</span>
        </div>
        <div className="text-sm text-slate-400">Step {step + 1} of 4</div>
      </header>

      {/* Content */}
      <main className="flex-1 flex items-center justify-center p-4">
        <div className="w-full max-w-3xl">
          {/* Progress Bar */}
          <div className="h-1 w-full bg-surface-border rounded-full mb-12 overflow-hidden">
            <div 
              className="h-full bg-primary transition-all duration-500 ease-out" 
              style={{ width: `${((step + 1) / 4) * 100}%` }}
            ></div>
          </div>

          {step === 0 && (
            <div className="bg-surface-dark border border-surface-border rounded-2xl p-8 md:p-12 text-center animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="relative w-full h-64 mb-8 bg-[#111822] rounded-xl overflow-hidden group">
                <div 
                  className="absolute inset-0 bg-cover bg-center opacity-60" 
                  style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCJentSKVP6-OpkFMp_0wdwO7rrzka03CtPAKKTOLWbfM7n0Y_7rE0u8t0OsNUmUxe_SFRrDVxCJbva4b1cxxzqVKRhhDmhN93J6tYw0vekr0bXkSI3btYAbGx5bai5FlCxeY8iQdj2DGvw8qSB3X2WDN_bAyaInlaXnfEkRHnbXhbQbdaTibPpLxh7wUooqREKtg4tymYUREPrvCf4Q87ZoBNUpfto44EWDCW1I7NalhaRL_LLh27J-HZnFNwVJZX9tkTGBuv4cMw0")' }}
                ></div>
                <div className="absolute inset-0 bg-gradient-to-t from-surface-dark to-transparent"></div>
                <div className="absolute top-4 right-4 bg-white/10 backdrop-blur-md px-3 py-1 rounded-lg flex items-center gap-2 border border-white/10">
                  <span className="material-symbols-outlined text-primary text-sm">smart_toy</span>
                  <span className="text-xs font-bold">AI Agent Ready</span>
                </div>
              </div>
              <h1 className="text-3xl md:text-4xl font-black mb-4">Welcome to Your New <span className="text-primary">Support Hub</span></h1>
              <p className="text-slate-400 text-lg mb-8 max-w-lg mx-auto">
                Automate your customer service with our intelligent AI agents. We'll guide you through connecting your data, training your model, and going live.
              </p>
              <button 
                onClick={nextStep}
                className="bg-primary hover:bg-primary-dark text-white px-8 py-4 rounded-xl font-bold text-lg shadow-lg shadow-primary/30 transition-all hover:scale-105 flex items-center gap-2 mx-auto"
              >
                Start Setup Wizard
                <span className="material-symbols-outlined">arrow_forward</span>
              </button>
              <div className="mt-6">
                <button onClick={() => navigate('/login')} className="text-slate-400 hover:text-white text-sm font-medium transition-colors">
                  Already have an account? <span className="text-primary">Sign In</span>
                </button>
              </div>
            </div>
          )}

          {step === 1 && (
            <div className="bg-surface-dark border border-surface-border rounded-2xl p-8 md:p-12 animate-in fade-in slide-in-from-right-8 duration-500">
              <h2 className="text-3xl font-bold mb-2">Tell us about your business</h2>
              <p className="text-slate-400 mb-8">We use this to customize your AI agent's personality.</p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-medium text-slate-300">Company Name</label>
                  <input type="text" placeholder="e.g. Acme Corp" className="bg-[#111822] border border-surface-border rounded-lg p-3 text-white focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all" />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-medium text-slate-300">Industry</label>
                  <select className="bg-[#111822] border border-surface-border rounded-lg p-3 text-white focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all appearance-none">
                    <option>Select an industry</option>
                    <option>E-commerce</option>
                    <option>SaaS</option>
                    <option>Fintech</option>
                  </select>
                </div>
                <div className="col-span-full flex flex-col gap-2">
                  <label className="text-sm font-medium text-slate-300">Website URL</label>
                  <input type="url" placeholder="https://www.example.com" className="bg-[#111822] border border-surface-border rounded-lg p-3 text-white focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all" />
                  <p className="text-xs text-slate-500 flex items-center gap-1"><span className="material-symbols-outlined text-sm text-primary">auto_awesome</span> We'll scan this to auto-train your bot.</p>
                </div>
              </div>

              <div className="flex justify-between pt-6 border-t border-surface-border">
                <button onClick={prevStep} className="text-slate-400 hover:text-white font-medium px-4">Back</button>
                <button onClick={nextStep} className="bg-primary hover:bg-primary-dark text-white px-6 py-2 rounded-lg font-bold transition-colors">Continue</button>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="bg-surface-dark border border-surface-border rounded-2xl p-8 md:p-12 animate-in fade-in slide-in-from-right-8 duration-500">
              <h2 className="text-3xl font-bold mb-2">Connect Channels</h2>
              <p className="text-slate-400 mb-8">Choose where your AI agent will interact with customers.</p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                {[
                  { name: 'Website Widget', icon: 'language', desc: 'Embed chat on your site' },
                  { name: 'WhatsApp', icon: 'chat', desc: 'Automate chat replies' },
                  { name: 'Email', icon: 'mail', desc: 'Draft email responses' }
                ].map((channel, i) => (
                  <div key={i} className={`p-4 rounded-xl border-2 cursor-pointer transition-all ${i === 0 ? 'border-primary bg-primary/5' : 'border-surface-border hover:border-slate-500 bg-[#111822]'}`}>
                    <div className="flex justify-between items-start mb-3">
                      <div className={`p-2 rounded-lg ${i === 0 ? 'bg-primary/20 text-primary' : 'bg-surface-border text-slate-400'}`}>
                        <span className="material-symbols-outlined">{channel.icon}</span>
                      </div>
                      {i === 0 && <span className="material-symbols-outlined text-primary text-xl">check_circle</span>}
                    </div>
                    <h3 className="font-bold text-white mb-1">{channel.name}</h3>
                    <p className="text-xs text-slate-400">{channel.desc}</p>
                  </div>
                ))}
              </div>

              <div className="flex justify-between pt-6 border-t border-surface-border">
                <button onClick={prevStep} className="text-slate-400 hover:text-white font-medium px-4">Back</button>
                <button onClick={nextStep} className="bg-primary hover:bg-primary-dark text-white px-6 py-2 rounded-lg font-bold transition-colors">Continue</button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="bg-surface-dark border border-surface-border rounded-2xl p-8 md:p-12 text-center animate-in fade-in zoom-in duration-500">
              <div className="mb-6 flex justify-center">
                <div className="h-24 w-24 rounded-full bg-primary/10 border border-primary/30 flex items-center justify-center text-primary relative">
                  <span className="material-symbols-outlined text-6xl">check_circle</span>
                  <div className="absolute inset-0 bg-primary/20 blur-xl rounded-full -z-10"></div>
                </div>
              </div>
              <h2 className="text-3xl font-black mb-4">Setup Complete!</h2>
              <p className="text-slate-400 mb-8 max-w-md mx-auto">
                Your AI agent has been successfully configured. It is now active and ready to handle customer queries.
              </p>
              
              <div className="grid grid-cols-3 gap-4 mb-8 max-w-lg mx-auto">
                <div className="bg-[#111822] p-4 rounded-xl border border-surface-border">
                  <span className="block text-2xl font-bold text-white mb-1">Professional</span>
                  <span className="text-xs text-slate-500 uppercase tracking-wider">Tone</span>
                </div>
                <div className="bg-[#111822] p-4 rounded-xl border border-surface-border">
                  <span className="block text-2xl font-bold text-white mb-1">Website</span>
                  <span className="text-xs text-slate-500 uppercase tracking-wider">Channel</span>
                </div>
                <div className="bg-[#111822] p-4 rounded-xl border border-surface-border">
                  <span className="block text-2xl font-bold text-white mb-1">Scanning...</span>
                  <span className="text-xs text-slate-500 uppercase tracking-wider">Docs</span>
                </div>
              </div>

              <div className="flex justify-center gap-4">
                <button 
                  onClick={() => navigate('/app/dashboard')}
                  className="bg-primary hover:bg-primary-dark text-white px-8 py-3 rounded-xl font-bold transition-colors flex items-center gap-2"
                >
                  <span className="material-symbols-outlined">dashboard</span>
                  Go to Dashboard
                </button>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default Onboarding;