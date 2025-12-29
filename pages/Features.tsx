import React from 'react';
import { useNavigate } from 'react-router-dom';

const Features: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-background-dark text-white font-display min-h-screen overflow-x-hidden">
      {/* Navigation */}
      <header className="fixed top-0 z-50 w-full border-b border-surface-border bg-background-dark/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate('/')}>
              <div className="flex h-8 w-8 items-center justify-center rounded bg-primary text-white">
                <span className="material-symbols-outlined text-xl">smart_toy</span>
              </div>
              <span className="text-lg font-bold tracking-tight">JHAIDIFY</span>
            </div>
            <nav className="hidden md:flex items-center gap-8">
              <button onClick={() => navigate('/features')} className="text-sm font-medium text-white transition-colors">Features</button>
              <button onClick={() => navigate('/pricing')} className="text-sm font-medium text-slate-300 hover:text-white transition-colors">Pricing</button>
              <button onClick={() => navigate('/resources')} className="text-sm font-medium text-slate-300 hover:text-white transition-colors">Resources</button>
            </nav>
            <div className="flex items-center gap-4">
              <button onClick={() => navigate('/login')} className="text-sm font-medium text-slate-300 hover:text-white transition-colors">Sign In</button>
              <button onClick={() => navigate('/signup')} className="flex items-center justify-center rounded-lg bg-primary px-4 py-2 text-sm font-bold text-white shadow-lg shadow-primary/20 hover:bg-primary-dark transition-all">Sign Up</button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="pt-32 pb-20 px-4 text-center relative overflow-hidden">
         <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-blue-500/10 blur-[120px] rounded-full pointer-events-none"></div>
         <div className="max-w-4xl mx-auto relative z-10">
           <h1 className="text-4xl md:text-6xl font-black mb-6 leading-tight">Everything you need to <br/> <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">delight your customers</span></h1>
           <p className="text-lg text-slate-400 max-w-2xl mx-auto">From a unified inbox to powerful AI agents, Jhaidify provides the complete toolkit for modern customer support teams.</p>
         </div>
      </section>

      {/* Feature 1: Unified Inbox */}
      <section className="py-20 px-4 bg-surface-dark/30 border-y border-surface-border">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-16">
          <div className="lg:w-1/2 space-y-6">
            <div className="w-12 h-12 rounded-xl bg-blue-500/20 text-blue-400 flex items-center justify-center">
              <span className="material-symbols-outlined text-3xl">inbox</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold">One Inbox for All Channels</h2>
            <p className="text-slate-400 text-lg leading-relaxed">Stop switching tabs. Manage WhatsApp, Email, Instagram, and Webchat conversations from a single, beautifully designed interface.</p>
            <ul className="space-y-3">
              <li className="flex items-center gap-3 text-slate-300">
                <span className="material-symbols-outlined text-green-500">check</span> 
                Unified customer profiles across channels
              </li>
              <li className="flex items-center gap-3 text-slate-300">
                <span className="material-symbols-outlined text-green-500">check</span> 
                Real-time collaboration notes
              </li>
              <li className="flex items-center gap-3 text-slate-300">
                <span className="material-symbols-outlined text-green-500">check</span> 
                Automated assignment rules
              </li>
            </ul>
          </div>
          <div className="lg:w-1/2">
             <div className="rounded-xl overflow-hidden border border-surface-border shadow-2xl bg-[#111822] aspect-video relative group">
                <div className="absolute inset-0 bg-gradient-to-tr from-blue-500/20 to-transparent opacity-50"></div>
                <div className="absolute inset-4 bg-surface-dark rounded border border-surface-border flex items-center justify-center">
                   <div className="text-center">
                     <span className="material-symbols-outlined text-6xl text-slate-600 mb-2">chat</span>
                     <p className="text-slate-500 font-mono text-sm">Unified Inbox Interface Preview</p>
                   </div>
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* Feature 2: Visual Builder */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row-reverse items-center gap-16">
          <div className="lg:w-1/2 space-y-6">
            <div className="w-12 h-12 rounded-xl bg-purple-500/20 text-purple-400 flex items-center justify-center">
              <span className="material-symbols-outlined text-3xl">account_tree</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold">No-Code Bot Studio</h2>
            <p className="text-slate-400 text-lg leading-relaxed">Build complex conversational flows in minutes. Drag, drop, and connect blocks to create AI agents that handle refunds, order tracking, and more.</p>
             <ul className="space-y-3">
              <li className="flex items-center gap-3 text-slate-300">
                <span className="material-symbols-outlined text-green-500">check</span> 
                Visual drag-and-drop editor
              </li>
              <li className="flex items-center gap-3 text-slate-300">
                <span className="material-symbols-outlined text-green-500">check</span> 
                Pre-built industry templates
              </li>
              <li className="flex items-center gap-3 text-slate-300">
                <span className="material-symbols-outlined text-green-500">check</span> 
                One-click API integrations
              </li>
            </ul>
          </div>
          <div className="lg:w-1/2">
             <div className="rounded-xl overflow-hidden border border-surface-border shadow-2xl bg-[#111822] aspect-video relative">
                <div className="absolute inset-0 bg-gradient-to-bl from-purple-500/20 to-transparent opacity-50"></div>
                <div className="absolute inset-4 bg-surface-dark rounded border border-surface-border flex items-center justify-center">
                   <div className="text-center">
                     <span className="material-symbols-outlined text-6xl text-slate-600 mb-2">schema</span>
                     <p className="text-slate-500 font-mono text-sm">Visual Flow Builder Preview</p>
                   </div>
                </div>
             </div>
          </div>
        </div>
      </section>

       {/* Feature 3: Analytics */}
      <section className="py-20 px-4 bg-surface-dark/30 border-y border-surface-border">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-16">
          <div className="lg:w-1/2 space-y-6">
            <div className="w-12 h-12 rounded-xl bg-orange-500/20 text-orange-400 flex items-center justify-center">
              <span className="material-symbols-outlined text-3xl">analytics</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold">Deep Performance Insights</h2>
            <p className="text-slate-400 text-lg leading-relaxed">Measure what matters. Track CSAT, resolution times, and bot deflection rates to continuously improve your support quality.</p>
            <ul className="space-y-3">
              <li className="flex items-center gap-3 text-slate-300">
                <span className="material-symbols-outlined text-green-500">check</span> 
                Real-time dashboards
              </li>
              <li className="flex items-center gap-3 text-slate-300">
                <span className="material-symbols-outlined text-green-500">check</span> 
                Agent performance leaderboards
              </li>
              <li className="flex items-center gap-3 text-slate-300">
                <span className="material-symbols-outlined text-green-500">check</span> 
                Exportable reports
              </li>
            </ul>
          </div>
          <div className="lg:w-1/2">
             <div className="rounded-xl overflow-hidden border border-surface-border shadow-2xl bg-[#111822] aspect-video relative">
                <div className="absolute inset-0 bg-gradient-to-tr from-orange-500/20 to-transparent opacity-50"></div>
                <div className="absolute inset-4 bg-surface-dark rounded border border-surface-border flex items-center justify-center">
                   <div className="text-center">
                     <span className="material-symbols-outlined text-6xl text-slate-600 mb-2">monitoring</span>
                     <p className="text-slate-500 font-mono text-sm">Analytics Dashboard Preview</p>
                   </div>
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-4 text-center">
        <h2 className="text-3xl md:text-5xl font-black mb-6">Ready to upgrade your support?</h2>
        <button onClick={() => navigate('/signup')} className="bg-primary hover:bg-primary-dark text-white px-8 py-4 rounded-lg font-bold text-lg shadow-xl hover:-translate-y-1 transition-all">
          Get Started for Free
        </button>
      </section>

      {/* Footer */}
      <footer className="w-full bg-[#0b1016] border-t border-surface-border py-12 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between gap-8 text-sm">
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-2">
              <div className="flex h-6 w-6 items-center justify-center rounded bg-primary text-white">
                <span className="material-symbols-outlined text-sm">smart_toy</span>
              </div>
              <span className="text-base font-bold">JHAIDIFY</span>
            </div>
            <p className="text-slate-500">© 2024 JHAIDIFY Inc.</p>
          </div>
          <div className="flex flex-wrap gap-8 md:gap-16">
            <div className="flex flex-col gap-3">
              <h5 className="font-bold text-white">Product</h5>
              <button onClick={() => navigate('/features')} className="text-left text-slate-500 hover:text-primary">Features</button>
              <button onClick={() => navigate('/pricing')} className="text-left text-slate-500 hover:text-primary">Pricing</button>
            </div>
            <div className="flex flex-col gap-3">
              <h5 className="font-bold text-white">Company</h5>
              <button onClick={() => navigate('/about')} className="text-left text-slate-500 hover:text-primary">About</button>
              <button onClick={() => navigate('/contact')} className="text-left text-slate-500 hover:text-primary">Contact</button>
            </div>
            <div className="flex flex-col gap-3">
              <h5 className="font-bold text-white">Legal</h5>
              <button onClick={() => navigate('/terms')} className="text-left text-slate-500 hover:text-primary">Terms</button>
              <button onClick={() => navigate('/privacy')} className="text-left text-slate-500 hover:text-primary">Privacy</button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Features;