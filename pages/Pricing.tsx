import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Pricing: React.FC = () => {
  const navigate = useNavigate();
  const [isAnnual, setIsAnnual] = useState(true);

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
              <button onClick={() => navigate('/pricing')} className="text-sm font-medium text-white transition-colors">Pricing</button>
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
      <section className="pt-32 pb-12 px-4 text-center">
        <h1 className="text-4xl md:text-5xl font-black mb-6">Simple, Transparent Pricing</h1>
        <p className="text-lg text-slate-400 max-w-2xl mx-auto mb-10">Start free, upgrade as you grow. No hidden fees.</p>
        
        {/* Toggle */}
        <div className="flex items-center justify-center gap-4 mb-12">
          <span className={`text-sm font-bold ${!isAnnual ? 'text-white' : 'text-slate-400'}`}>Monthly</span>
          <button 
            onClick={() => setIsAnnual(!isAnnual)}
            className="w-14 h-8 bg-surface-border rounded-full relative p-1 transition-colors hover:bg-slate-600"
          >
            <div className={`w-6 h-6 bg-white rounded-full shadow-md transform transition-transform duration-300 ${isAnnual ? 'translate-x-6' : 'translate-x-0'}`}></div>
          </button>
          <span className={`text-sm font-bold ${isAnnual ? 'text-white' : 'text-slate-400'}`}>Yearly <span className="text-green-400 text-xs ml-1 font-normal">(Save 20%)</span></span>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="px-4 pb-20">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Starter */}
          <div className="bg-surface-dark border border-surface-border rounded-2xl p-8 flex flex-col hover:border-slate-500 transition-colors">
            <h3 className="text-xl font-bold text-white mb-2">Starter</h3>
            <p className="text-slate-400 text-sm mb-6">For individuals and small tests.</p>
            <div className="flex items-baseline gap-1 mb-8">
              <span className="text-4xl font-black text-white">$0</span>
              <span className="text-slate-400">/mo</span>
            </div>
            <button onClick={() => navigate('/signup')} className="w-full py-3 rounded-lg border border-surface-border bg-transparent text-white font-bold hover:bg-surface-border transition-colors mb-8">Get Started</button>
            <ul className="space-y-4 flex-1">
              <li className="flex items-center gap-3 text-sm text-slate-300"><span className="material-symbols-outlined text-green-500 text-lg">check</span> 1 AI Agent</li>
              <li className="flex items-center gap-3 text-sm text-slate-300"><span className="material-symbols-outlined text-green-500 text-lg">check</span> 100 Conversations/mo</li>
              <li className="flex items-center gap-3 text-sm text-slate-300"><span className="material-symbols-outlined text-green-500 text-lg">check</span> Email Support</li>
            </ul>
          </div>

           {/* Pro */}
           <div className="bg-[#1a222d] border-2 border-primary rounded-2xl p-8 flex flex-col relative transform md:-translate-y-4 shadow-2xl shadow-primary/10">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-primary text-white text-xs font-bold px-3 py-1 rounded-full">MOST POPULAR</div>
            <h3 className="text-xl font-bold text-white mb-2">Pro</h3>
            <p className="text-slate-400 text-sm mb-6">For growing businesses.</p>
            <div className="flex items-baseline gap-1 mb-8">
              <span className="text-4xl font-black text-white">${isAnnual ? '39' : '49'}</span>
              <span className="text-slate-400">/mo</span>
            </div>
            <button onClick={() => navigate('/signup')} className="w-full py-3 rounded-lg bg-primary text-white font-bold hover:bg-primary-dark transition-colors mb-8">Start Free Trial</button>
            <ul className="space-y-4 flex-1">
              <li className="flex items-center gap-3 text-sm text-white"><span className="material-symbols-outlined text-green-400 text-lg">check</span> Unlimited AI Agents</li>
              <li className="flex items-center gap-3 text-sm text-white"><span className="material-symbols-outlined text-green-400 text-lg">check</span> 5,000 Conversations/mo</li>
              <li className="flex items-center gap-3 text-sm text-white"><span className="material-symbols-outlined text-green-400 text-lg">check</span> Advanced Analytics</li>
              <li className="flex items-center gap-3 text-sm text-white"><span className="material-symbols-outlined text-green-400 text-lg">check</span> WhatsApp Integration</li>
            </ul>
          </div>

           {/* Enterprise */}
           <div className="bg-surface-dark border border-surface-border rounded-2xl p-8 flex flex-col hover:border-slate-500 transition-colors">
            <h3 className="text-xl font-bold text-white mb-2">Enterprise</h3>
            <p className="text-slate-400 text-sm mb-6">For large scale operations.</p>
            <div className="flex items-baseline gap-1 mb-8">
              <span className="text-4xl font-black text-white">Custom</span>
            </div>
            <button 
              onClick={() => window.location.href = 'mailto:sales@jhaidify.com'}
              className="w-full py-3 rounded-lg border border-surface-border bg-transparent text-white font-bold hover:bg-surface-border transition-colors mb-8"
            >
              Contact Sales
            </button>
            <ul className="space-y-4 flex-1">
              <li className="flex items-center gap-3 text-sm text-slate-300"><span className="material-symbols-outlined text-green-500 text-lg">check</span> Unlimited Conversations</li>
              <li className="flex items-center gap-3 text-sm text-slate-300"><span className="material-symbols-outlined text-green-500 text-lg">check</span> Dedicated Success Manager</li>
              <li className="flex items-center gap-3 text-sm text-slate-300"><span className="material-symbols-outlined text-green-500 text-lg">check</span> SLA & SSO</li>
              <li className="flex items-center gap-3 text-sm text-slate-300"><span className="material-symbols-outlined text-green-500 text-lg">check</span> Custom Integrations</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Comparison Table (Simplified) */}
      <section className="py-20 px-4 bg-surface-dark/30 border-y border-surface-border">
         <div className="max-w-5xl mx-auto">
           <h2 className="text-3xl font-bold text-center mb-12">Feature Comparison</h2>
           <div className="overflow-x-auto">
             <table className="w-full text-left">
               <thead>
                 <tr className="border-b border-surface-border">
                   <th className="py-4 px-4 text-slate-400 font-medium">Features</th>
                   <th className="py-4 px-4 text-white font-bold text-center">Starter</th>
                   <th className="py-4 px-4 text-primary font-bold text-center">Pro</th>
                   <th className="py-4 px-4 text-white font-bold text-center">Enterprise</th>
                 </tr>
               </thead>
               <tbody className="divide-y divide-surface-border">
                 {[
                   ['Team Members', '1', '5', 'Unlimited'],
                   ['Chat History', '30 Days', 'Unlimited', 'Unlimited'],
                   ['File Uploads', '5 MB', '50 MB', '10 GB'],
                   ['Bot Training Sources', '1 Website', '10 Websites + Docs', 'Unlimited'],
                   ['API Access', '-', 'Included', 'Included']
                 ].map((row, i) => (
                   <tr key={i} className="hover:bg-surface-dark transition-colors">
                     <td className="py-4 px-4 text-sm font-medium text-white">{row[0]}</td>
                     <td className="py-4 px-4 text-sm text-slate-400 text-center">{row[1]}</td>
                     <td className="py-4 px-4 text-sm text-white font-bold text-center">{row[2]}</td>
                     <td className="py-4 px-4 text-sm text-slate-400 text-center">{row[3]}</td>
                   </tr>
                 ))}
               </tbody>
             </table>
           </div>
         </div>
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

export default Pricing;