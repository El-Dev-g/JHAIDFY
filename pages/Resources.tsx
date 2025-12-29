import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Resources() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && searchQuery.trim()) {
      alert(`Searching for: "${searchQuery}"... (This is a demo)`);
    }
  };

  const handleCardClick = (title: string) => {
    alert(`Opening resource: ${title}`);
  };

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
              <button onClick={() => navigate('/features')} className="text-sm font-medium text-slate-300 hover:text-white transition-colors">Features</button>
              <button onClick={() => navigate('/pricing')} className="text-sm font-medium text-slate-300 hover:text-white transition-colors">Pricing</button>
              <button onClick={() => navigate('/resources')} className="text-sm font-medium text-white transition-colors">Resources</button>
            </nav>
            <div className="flex items-center gap-4">
              <button onClick={() => navigate('/login')} className="text-sm font-medium text-slate-300 hover:text-white transition-colors">Sign In</button>
              <button onClick={() => navigate('/signup')} className="flex items-center justify-center rounded-lg bg-primary px-4 py-2 text-sm font-bold text-white shadow-lg shadow-primary/20 hover:bg-primary-dark transition-all">Sign Up</button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="pt-32 pb-20 px-4 bg-surface-dark border-b border-surface-border">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-primary font-bold mb-4 tracking-wide uppercase text-sm">Help Center & Docs</p>
          <h1 className="text-4xl md:text-5xl font-black mb-8">How can we help you today?</h1>
          <div className="relative max-w-2xl mx-auto">
             <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
               <span className="material-symbols-outlined text-slate-400">search</span>
             </div>
             <input 
               type="text" 
               className="w-full bg-[#111822] border border-surface-border rounded-xl py-4 pl-12 pr-4 text-white focus:ring-2 focus:ring-primary focus:border-transparent outline-none shadow-xl transition-all" 
               placeholder="Search guides, API docs, or articles..." 
               value={searchQuery}
               onChange={(e) => setSearchQuery(e.target.value)}
               onKeyDown={handleSearch}
             />
          </div>
        </div>
      </section>

      {/* Main Categories */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { title: 'Getting Started', icon: 'rocket_launch', desc: 'Setup guide, first steps, and basics.' },
            { title: 'API Reference', icon: 'api', desc: 'Detailed endpoints for developers.' },
            { title: 'Integrations', icon: 'extension', desc: 'Connect WhatsApp, Shopify, and more.' },
            { title: 'Community', icon: 'forum', desc: 'Join the discussion with other users.' },
          ].map((item, i) => (
             <div 
               key={i} 
               onClick={() => handleCardClick(item.title)}
               className="bg-surface-dark border border-surface-border rounded-xl p-6 hover:border-primary/50 transition-all cursor-pointer group hover:-translate-y-1"
             >
               <div className="w-12 h-12 rounded-lg bg-[#111822] border border-surface-border flex items-center justify-center mb-4 group-hover:bg-primary/10 group-hover:text-primary transition-colors">
                 <span className="material-symbols-outlined text-2xl">{item.icon}</span>
               </div>
               <h3 className="text-lg font-bold text-white mb-2">{item.title}</h3>
               <p className="text-slate-400 text-sm">{item.desc}</p>
             </div>
          ))}
        </div>
      </section>

      {/* Featured Articles */}
      <section className="py-12 px-4 max-w-7xl mx-auto">
        <h2 className="text-2xl font-bold mb-8">Popular Articles</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
           {[
             { title: 'How to train your bot on PDF documents', category: 'Guides', read: '5 min' },
             { title: 'Setting up WhatsApp Business API', category: 'Integrations', read: '8 min' },
             { title: 'Understanding Sentiment Analysis Scores', category: 'Analytics', read: '3 min' },
           ].map((article, i) => (
             <div 
               key={i} 
               onClick={() => handleCardClick(article.title)}
               className="flex flex-col gap-3 group cursor-pointer"
             >
               <div className="h-48 rounded-xl bg-surface-dark border border-surface-border overflow-hidden relative group-hover:border-primary/30 transition-colors">
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  <div className="absolute bottom-4 left-4">
                    <span className="text-xs font-bold text-primary bg-primary/10 px-2 py-1 rounded mb-2 inline-block">{article.category}</span>
                  </div>
               </div>
               <h3 className="text-lg font-bold text-white group-hover:text-primary transition-colors">{article.title}</h3>
               <p className="text-xs text-slate-500">{article.read} read</p>
             </div>
           ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="w-full bg-[#0b1016] border-t border-surface-border py-12 px-6 mt-20">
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
}