import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function About() {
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
              <button onClick={() => navigate('/login')} className="text-sm font-medium text-slate-300 hover:text-white transition-colors">Sign In</button>
              <button onClick={() => navigate('/signup')} className="flex items-center justify-center rounded-lg bg-primary px-4 py-2 text-sm font-bold text-white shadow-lg shadow-primary/20 hover:bg-primary-dark transition-all">Sign Up</button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="pt-40 pb-20 px-4 text-center">
        <h1 className="text-4xl md:text-6xl font-black mb-6">We are <span className="text-primary">Jhaidify</span></h1>
        <p className="text-lg text-slate-400 max-w-2xl mx-auto leading-relaxed">
          We believe that great customer support shouldn't be hard. Our mission is to democratize AI automation for businesses of all sizes, enabling instant, empathetic, and accurate responses for everyone.
        </p>
      </section>

      {/* Stats */}
      <section className="py-12 border-y border-surface-border bg-surface-dark/30">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div>
            <div className="text-4xl font-black text-white mb-2">500+</div>
            <div className="text-sm text-slate-400 uppercase tracking-wide">Customers Served</div>
          </div>
          <div>
            <div className="text-4xl font-black text-white mb-2">10M+</div>
            <div className="text-sm text-slate-400 uppercase tracking-wide">Messages Processed</div>
          </div>
          <div>
            <div className="text-4xl font-black text-white mb-2">24/7</div>
            <div className="text-sm text-slate-400 uppercase tracking-wide">System Uptime</div>
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="py-24 px-4 max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold mb-8">Our Story</h2>
        <div className="space-y-6 text-slate-300 text-lg leading-relaxed">
          <p>
            Founded in 2023, Jhaidify began with a simple observation: customer support teams were burning out, and customers were frustrated with long wait times. The existing chatbot solutions were clunky, robotic, and hard to set up.
          </p>
          <p>
            We set out to build something different. Using the latest breakthroughs in Large Language Models (LLMs), we created a platform that understands context, nuance, and brand voice right out of the box.
          </p>
          <p>
            Today, Jhaidify helps hundreds of fast-growing companies automate their support without sacrificing quality. We are a remote-first team of engineers, designers, and support specialists passionate about the future of AI.
          </p>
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
}