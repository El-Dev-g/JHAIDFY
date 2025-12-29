import React from 'react';
import { useNavigate } from 'react-router-dom';

const LandingPage: React.FC = () => {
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
              <button onClick={() => navigate('/features')} className="text-sm font-medium text-slate-300 hover:text-white transition-colors">Features</button>
              <button onClick={() => navigate('/pricing')} className="text-sm font-medium text-slate-300 hover:text-white transition-colors">Pricing</button>
              <button onClick={() => navigate('/resources')} className="text-sm font-medium text-slate-300 hover:text-white transition-colors">Resources</button>
            </nav>
            <div className="flex items-center gap-4">
              <button 
                onClick={() => navigate('/login')} 
                className="text-sm font-medium text-slate-300 hover:text-white transition-colors"
              >
                Sign In
              </button>
              <button 
                onClick={() => navigate('/signup')}
                className="flex items-center justify-center rounded-lg bg-primary px-4 py-2 text-sm font-bold text-white shadow-lg shadow-primary/20 hover:bg-primary-dark transition-all"
              >
                Sign Up
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative w-full pt-32 pb-20 lg:pt-40 lg:pb-32 overflow-hidden">
        {/* Glow Effect */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-primary/20 blur-[120px] rounded-full pointer-events-none opacity-40"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          <div className="flex flex-col gap-6 lg:w-1/2 z-10 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 self-center lg:self-start rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
              <span className="flex h-2 w-2 rounded-full bg-primary animate-pulse"></span>
              New: GPT-4o Integration Live
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black leading-tight tracking-tight">
              Automate <span className="text-primary">80%</span> of your Support Tickets instantly.
            </h1>
            <p className="text-lg text-slate-400 leading-relaxed max-w-xl mx-auto lg:mx-0">
              Connect AI chatbots to WhatsApp, Instagram, and your Website in minutes. Train on your own data. No coding required.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 mt-4 justify-center lg:justify-start">
              <button 
                onClick={() => navigate('/signup')}
                className="flex items-center justify-center gap-2 rounded-lg bg-primary h-12 px-6 text-base font-bold text-white shadow-lg shadow-primary/25 hover:scale-105 transition-all duration-200"
              >
                Start Free Trial
                <span className="material-symbols-outlined text-sm">arrow_forward</span>
              </button>
              <button 
                onClick={() => alert("Demo video modal would appear here.")}
                className="flex items-center justify-center gap-2 rounded-lg border border-surface-border bg-surface-dark h-12 px-6 text-base font-bold text-white hover:bg-surface-border transition-all"
              >
                <span className="material-symbols-outlined text-primary">play_circle</span>
                View Demo
              </button>
            </div>
            <p className="text-xs text-slate-500 mt-2">No credit card required · 14-day free trial</p>
          </div>

          {/* Hero Visual */}
          <div className="lg:w-1/2 w-full z-10 relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-primary to-purple-600 rounded-xl blur opacity-20 group-hover:opacity-40 transition duration-1000"></div>
            <div className="relative rounded-xl bg-surface-dark border border-surface-border shadow-2xl overflow-hidden aspect-video">
              <div className="absolute inset-0 bg-slate-900/80 backdrop-blur-sm flex items-center justify-center p-8">
                <div className="w-full h-full bg-[#111822] border border-surface-border rounded-lg flex flex-col overflow-hidden shadow-inner">
                  <div className="h-10 border-b border-surface-border bg-surface-dark flex items-center px-4 gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-500"></div>
                    <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                    <div className="w-3 h-3 rounded-full bg-green-500"></div>
                  </div>
                  <div className="flex-1 p-6 flex flex-col gap-4">
                    <div className="flex gap-3">
                      <div className="w-8 h-8 rounded-full bg-slate-700 flex-shrink-0"></div>
                      <div className="bg-slate-700 rounded-lg rounded-tl-none p-3 max-w-[80%] text-sm text-gray-300">
                        How do I reset my password?
                      </div>
                    </div>
                    <div className="flex gap-3 flex-row-reverse">
                      <div className="w-8 h-8 rounded-full bg-primary flex-shrink-0 flex items-center justify-center">
                        <span className="material-symbols-outlined text-white text-xs">smart_toy</span>
                      </div>
                      <div className="bg-primary/20 border border-primary/30 rounded-lg rounded-tr-none p-3 max-w-[80%] text-sm text-white">
                        I can help with that! Go to Settings &gt; Security and click "Reset Password".
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Social Proof */}
      <section className="w-full py-10 border-y border-surface-border bg-surface-dark/30">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-sm font-semibold text-slate-500 mb-8 uppercase tracking-wider">Trusted by 500+ forward-thinking businesses</p>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-60">
            <div className="flex items-center gap-2 font-bold text-xl text-white"><span className="material-symbols-outlined">diamond</span> Acme Corp</div>
            <div className="flex items-center gap-2 font-bold text-xl text-white"><span className="material-symbols-outlined">rocket_launch</span> RocketShip</div>
            <div className="flex items-center gap-2 font-bold text-xl text-white"><span className="material-symbols-outlined">eco</span> EcoLife</div>
            <div className="flex items-center gap-2 font-bold text-xl text-white"><span className="material-symbols-outlined">bolt</span> EnergyInc</div>
            <div className="flex items-center gap-2 font-bold text-xl text-white"><span className="material-symbols-outlined">cloud</span> CloudSystems</div>
          </div>
        </div>
      </section>

      {/* Omnichannel Support (New Layout) */}
      <section className="w-full py-24 px-4 relative overflow-hidden">
        {/* Background Gradients */}
        <div className="absolute inset-0 bg-gradient-to-b from-background-dark via-[#0f1219] to-background-dark pointer-events-none"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[100px] pointer-events-none"></div>

        <div className="max-w-7xl mx-auto relative z-10 flex flex-col items-center">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-3xl md:text-5xl font-black text-white mb-6">Omnichannel Support</h2>
            <p className="text-lg text-slate-400">
              Your customers are everywhere. Your support should be too. <br className="hidden md:block"/> 
              Connect all your communication channels to one unified intelligence.
            </p>
          </div>

          {/* Orbit Visual */}
          <div className="relative w-full max-w-[600px] aspect-square mx-auto">
            
            {/* Concentric Circles (Orbits) */}
            <div className="absolute inset-0 rounded-full border border-slate-800/60"></div> {/* Outer */}
            <div className="absolute inset-[18%] rounded-full border border-slate-800/60"></div> {/* Middle */}
            <div className="absolute inset-[36%] rounded-full border border-slate-800/60"></div> {/* Inner */}

            {/* Central Hub */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 rounded-full bg-[#111822] border-4 border-surface-border flex items-center justify-center shadow-[0_0_50px_rgba(19,109,236,0.25)] z-20">
               <div className="w-full h-full rounded-full overflow-hidden flex items-center justify-center bg-gradient-to-br from-primary/20 to-primary/5">
                 <span className="material-symbols-outlined text-6xl text-primary">smart_toy</span>
               </div>
            </div>

            {/* Icons - Inner Orbit */}
            <IconNode icon="chat" color="text-green-500" bg="bg-green-500/10" top="14%" left="50%" size="w-12 h-12" iconSize="text-xl" />
            <IconNode icon="mail" color="text-blue-500" bg="bg-blue-500/10" top="65%" left="20%" size="w-12 h-12" iconSize="text-xl" />
            <IconNode icon="sms" color="text-purple-500" bg="bg-purple-500/10" top="65%" right="20%" size="w-12 h-12" iconSize="text-xl" />

            {/* Icons - Middle Orbit */}
            <IconNode icon="language" color="text-cyan-400" bg="bg-cyan-400/10" top="50%" left="6%" size="w-14 h-14" iconSize="text-2xl" />
            <IconNode icon="forum" color="text-pink-500" bg="bg-pink-500/10" top="50%" right="6%" size="w-14 h-14" iconSize="text-2xl" />
            <IconNode icon="support_agent" color="text-orange-400" bg="bg-orange-400/10" bottom="6%" left="50%" size="w-14 h-14" iconSize="text-2xl" />
            <IconNode icon="api" color="text-slate-300" bg="bg-slate-500/10" top="15%" left="20%" size="w-14 h-14" iconSize="text-2xl" />
            <IconNode icon="database" color="text-indigo-400" bg="bg-indigo-400/10" top="15%" right="20%" size="w-14 h-14" iconSize="text-2xl" />

            {/* Icons - Outer Orbit (Decorative mainly) */}
            <IconNode icon="webhook" color="text-yellow-400" bg="bg-yellow-400/10" top="0%" left="50%" size="w-16 h-16" iconSize="text-3xl" />
            <IconNode icon="cloud" color="text-sky-400" bg="bg-sky-400/10" top="50%" left="0%" size="w-16 h-16" iconSize="text-3xl" />
            <IconNode icon="security" color="text-emerald-400" bg="bg-emerald-400/10" top="50%" right="0%" size="w-16 h-16" iconSize="text-3xl" />
            <IconNode icon="analytics" color="text-rose-400" bg="bg-rose-400/10" bottom="0%" left="50%" size="w-16 h-16" iconSize="text-3xl" />

          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 px-4 bg-surface-dark/30 border-y border-surface-border">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-black text-white mb-6">Loved by Support Teams</h2>
            <p className="text-lg text-slate-400 max-w-2xl mx-auto">Don't just take our word for it. Here's what our customers have to say about Jhaidify.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                quote: "The AI responses are indistinguishable from our best agents. It's transformed how we handle peak volume.",
                author: "Sarah Jenkins",
                role: "Head of CX, TechFlow",
                image: "https://i.pravatar.cc/150?u=sarah"
              },
              {
                quote: "Setup took literally 5 minutes. We connected our Shopify store and the bot was handling refunds immediately.",
                author: "Michael Chen",
                role: "Founder, GearUp",
                image: "https://i.pravatar.cc/150?u=michael"
              },
              {
                quote: "Our support costs dropped by 40% in the first month. The analytics features are also a game changer.",
                author: "Jessica Doe",
                role: "Ops Manager, CloudScale",
                image: "https://i.pravatar.cc/150?u=jessica"
              }
            ].map((t, i) => (
              <div key={i} className="bg-[#111822] border border-surface-border p-8 rounded-2xl relative hover:border-primary/50 transition-colors">
                <span className="material-symbols-outlined text-4xl text-primary/20 absolute top-8 right-8">format_quote</span>
                <p className="text-slate-300 text-lg leading-relaxed mb-6 relative z-10">"{t.quote}"</p>
                <div className="flex items-center gap-4">
                  <div className="h-12 w-12 rounded-full bg-cover bg-center border border-surface-border" style={{ backgroundImage: `url(${t.image})` }}></div>
                  <div>
                    <div className="font-bold text-white">{t.author}</div>
                    <div className="text-sm text-slate-500">{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="w-full py-24 px-4 bg-primary text-white text-center relative overflow-hidden">
        <div className="absolute top-0 left-0 w-64 h-64 bg-white/10 rounded-full -translate-x-1/2 -translate-y-1/2 blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-500/30 rounded-full translate-x-1/2 translate-y-1/2 blur-3xl"></div>
        <div className="max-w-4xl mx-auto relative z-10 flex flex-col items-center gap-6">
          <h2 className="text-3xl md:text-5xl font-black tracking-tight">Ready to scale your support?</h2>
          <p className="text-lg md:text-xl text-blue-100 max-w-2xl">Join 500+ businesses automating their customer service today.</p>
          <button 
            onClick={() => navigate('/signup')}
            className="bg-white text-primary hover:bg-slate-100 px-8 py-4 rounded-lg font-bold text-lg shadow-xl transition-transform hover:-translate-y-1 mt-4"
          >
            Start 14-Day Free Trial
          </button>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-24 px-4">
        <div className="max-w-4xl mx-auto bg-gradient-to-br from-primary/10 to-purple-600/10 border border-surface-border rounded-3xl p-8 md:p-12 text-center relative overflow-hidden">
          <div className="relative z-10">
             <span className="inline-block p-3 rounded-xl bg-primary/20 text-primary mb-6">
               <span className="material-symbols-outlined text-3xl">mail</span>
             </span>
             <h2 className="text-3xl md:text-4xl font-black text-white mb-4">Stay ahead of the curve</h2>
             <p className="text-lg text-slate-300 max-w-xl mx-auto mb-8">Get the latest AI customer support trends, tips, and product updates delivered straight to your inbox.</p>
             
             <form className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto" onSubmit={(e) => { e.preventDefault(); alert('Subscribed!'); }}>
               <input 
                 type="email" 
                 placeholder="Enter your email address" 
                 className="flex-1 h-12 rounded-xl bg-[#111822] border border-surface-border text-white px-6 focus:ring-1 focus:ring-primary focus:border-primary outline-none transition-all placeholder-slate-500"
                 required 
               />
               <button type="submit" className="h-12 px-8 rounded-xl bg-primary hover:bg-primary-dark text-white font-bold shadow-lg transition-transform hover:scale-105">
                 Subscribe
               </button>
             </form>
             <p className="text-xs text-slate-500 mt-4">We respect your privacy. Unsubscribe at any time.</p>
          </div>
          
          {/* Decorative blobs */}
          <div className="absolute top-0 left-0 w-64 h-64 bg-primary/20 blur-[80px] rounded-full pointer-events-none -translate-x-1/2 -translate-y-1/2"></div>
          <div className="absolute bottom-0 right-0 w-64 h-64 bg-purple-500/20 blur-[80px] rounded-full pointer-events-none translate-x-1/2 translate-y-1/2"></div>
        </div>
      </section>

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

// Helper for positioning icons
const IconNode = ({ icon, color, bg, top, left, right, bottom, size, iconSize }: any) => {
  return (
    <div 
      className={`absolute ${size} rounded-2xl ${bg} border border-surface-border flex items-center justify-center shadow-lg z-10 hover:scale-110 transition-transform duration-300`}
      style={{ top, left, right, bottom, transform: 'translate(-50%, -50%)' }}
    >
      <span className={`material-symbols-outlined ${color} ${iconSize}`}>{icon}</span>
    </div>
  );
};

export default LandingPage;