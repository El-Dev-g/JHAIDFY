import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function Contact() {
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Thanks for reaching out! We'll get back to you shortly.");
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
              <button onClick={() => navigate('/resources')} className="text-sm font-medium text-slate-300 hover:text-white transition-colors">Resources</button>
            </nav>
            <div className="flex items-center gap-4">
              <button onClick={() => navigate('/login')} className="text-sm font-medium text-slate-300 hover:text-white transition-colors">Sign In</button>
              <button onClick={() => navigate('/signup')} className="flex items-center justify-center rounded-lg bg-primary px-4 py-2 text-sm font-bold text-white shadow-lg shadow-primary/20 hover:bg-primary-dark transition-all">Sign Up</button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <section className="pt-32 pb-20 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Contact Info */}
          <div className="flex flex-col justify-center">
            <h1 className="text-4xl md:text-5xl font-black mb-6">Get in touch</h1>
            <p className="text-lg text-slate-400 mb-10 leading-relaxed">
              Have questions about our pricing, features, or need a custom enterprise plan? Our team is here to help.
            </p>
            
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-surface-dark border border-surface-border flex items-center justify-center text-primary">
                  <span className="material-symbols-outlined text-2xl">mail</span>
                </div>
                <div>
                  <h3 className="font-bold text-white">Chat with us</h3>
                  <p className="text-slate-400 text-sm">Our friendly team is here to help.</p>
                  <a href="mailto:hello@jhaidify.com" className="text-primary hover:underline font-medium">hello@jhaidify.com</a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-surface-dark border border-surface-border flex items-center justify-center text-primary">
                  <span className="material-symbols-outlined text-2xl">location_on</span>
                </div>
                <div>
                  <h3 className="font-bold text-white">Visit us</h3>
                  <p className="text-slate-400 text-sm">Come say hello at our office office HQ.</p>
                  <p className="text-slate-300 text-sm mt-1">100 AI Boulevard, San Francisco, CA 94103</p>
                </div>
              </div>

               <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-surface-dark border border-surface-border flex items-center justify-center text-primary">
                  <span className="material-symbols-outlined text-2xl">call</span>
                </div>
                <div>
                  <h3 className="font-bold text-white">Call us</h3>
                  <p className="text-slate-400 text-sm">Mon-Fri from 8am to 5pm.</p>
                  <p className="text-slate-300 text-sm mt-1">+1 (555) 000-0000</p>
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="bg-surface-dark border border-surface-border rounded-2xl p-8 lg:p-10 shadow-2xl">
            <form onSubmit={handleSubmit} className="flex flex-col gap-6">
              <div className="grid grid-cols-2 gap-6">
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-semibold text-white">First name</label>
                  <input type="text" placeholder="Jane" className="bg-[#111822] border border-surface-border rounded-lg h-12 px-4 text-white focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all" />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-semibold text-white">Last name</label>
                  <input type="text" placeholder="Doe" className="bg-[#111822] border border-surface-border rounded-lg h-12 px-4 text-white focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all" />
                </div>
              </div>
              
              <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold text-white">Email</label>
                <input type="email" placeholder="jane@company.com" className="bg-[#111822] border border-surface-border rounded-lg h-12 px-4 text-white focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all" />
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold text-white">Message</label>
                <textarea rows={4} placeholder="Tell us how we can help..." className="bg-[#111822] border border-surface-border rounded-lg p-4 text-white focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all resize-none"></textarea>
              </div>

              <button type="submit" className="bg-primary hover:bg-primary-dark text-white h-12 rounded-lg font-bold shadow-lg shadow-primary/20 transition-all mt-2">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="w-full bg-[#0b1016] border-t border-surface-border py-12 px-6 mt-10">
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