import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const SignUp: React.FC = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);

  const handleSignUp = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate registration success and move to onboarding
    navigate('/onboarding');
  };

  return (
    <div className="min-h-screen w-full flex bg-background-dark">
      {/* Left: Form */}
      <div className="flex flex-1 flex-col justify-center px-6 py-12 lg:px-20 xl:px-24 w-full lg:w-1/2 max-w-xl mx-auto lg:mx-0 bg-surface-dark border-r border-surface-border z-10 relative">
        <div className="mb-10">
          <div className="flex items-center gap-3 text-primary mb-6 cursor-pointer" onClick={() => navigate('/')}>
            <div className="h-8 w-8 rounded-lg bg-primary/20 flex items-center justify-center">
              <span className="material-symbols-outlined text-xl">smart_toy</span>
            </div>
            <h2 className="text-white text-xl font-bold">JHAIDIFY</h2>
          </div>
          <h1 className="text-3xl md:text-4xl font-black text-white mb-3 tracking-tight">Create an account</h1>
          <p className="text-slate-400">Start your 14-day free trial. No credit card required.</p>
        </div>

        <form onSubmit={handleSignUp} className="flex flex-col gap-5">
          <div className="flex flex-col gap-2">
            <label className="text-sm font-semibold text-white">Full Name</label>
            <input 
              type="text" 
              placeholder="John Doe" 
              required
              className="bg-[#111822] border border-surface-border rounded-lg h-12 px-4 text-white focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
            />
          </div>
          <div className="flex flex-col gap-2">
            <label className="text-sm font-semibold text-white">Work Email</label>
            <input 
              type="email" 
              placeholder="name@company.com" 
              required
              className="bg-[#111822] border border-surface-border rounded-lg h-12 px-4 text-white focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
            />
          </div>
          <div className="flex flex-col gap-2">
            <label className="text-sm font-semibold text-white">Password</label>
            <div className="relative">
              <input 
                type={showPassword ? "text" : "password"} 
                placeholder="Create a password (min. 8 chars)" 
                required
                minLength={8}
                className="bg-[#111822] border border-surface-border rounded-lg h-12 pl-4 pr-12 text-white focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all w-full"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white transition-colors focus:outline-none"
              >
                <span className="material-symbols-outlined text-[20px]">
                  {showPassword ? 'visibility' : 'visibility_off'}
                </span>
              </button>
            </div>
          </div>
          
          <div className="text-xs text-slate-500 leading-relaxed my-2">
            By creating an account, you agree to our <Link to="/terms" className="text-primary hover:underline">Terms of Service</Link> and <Link to="/privacy" className="text-primary hover:underline">Privacy Policy</Link>.
          </div>

          <button type="submit" className="bg-primary hover:bg-primary-dark text-white h-12 rounded-lg font-bold shadow-lg shadow-primary/20 transition-all">
            Get Started
          </button>
        </form>

        <div className="mt-8 text-center text-sm text-slate-400">
          Already have an account? <Link to="/login" className="text-white hover:underline font-bold">Sign in</Link>
        </div>
      </div>

      {/* Right: Visual */}
      <div className="hidden lg:flex flex-1 relative bg-[#0f1115] overflow-hidden items-center justify-center">
        <div className="absolute inset-0 bg-gradient-to-bl from-[#111822] to-black z-0"></div>
        <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-primary/20 to-transparent opacity-50"></div>
        
        {/* Abstract shapes */}
        <div className="absolute top-20 right-20 w-32 h-32 rounded-full border border-primary/20 animate-pulse"></div>
        <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-[100px]"></div>

        <div className="relative z-10 p-12 max-w-lg">
          <div className="flex flex-col gap-8">
             <div className="bg-surface-dark/80 backdrop-blur-xl border border-surface-border rounded-2xl p-6 shadow-2xl transform translate-x-8 hover:translate-x-6 transition-transform duration-500">
               <div className="flex items-center gap-3 mb-3">
                 <div className="h-8 w-8 rounded-full bg-green-500/20 text-green-500 flex items-center justify-center"><span className="material-symbols-outlined text-sm">trending_up</span></div>
                 <span className="text-white font-bold">Resolution Rate</span>
               </div>
               <div className="text-3xl font-black text-white mb-1">94%</div>
               <p className="text-xs text-slate-400">Average automated resolution rate for Jhaidify users.</p>
             </div>

             <div className="bg-surface-dark/80 backdrop-blur-xl border border-surface-border rounded-2xl p-6 shadow-2xl transform -translate-x-8 hover:-translate-x-6 transition-transform duration-500">
               <div className="flex items-center gap-3 mb-3">
                 <div className="h-8 w-8 rounded-full bg-blue-500/20 text-blue-500 flex items-center justify-center"><span className="material-symbols-outlined text-sm">schedule</span></div>
                 <span className="text-white font-bold">Setup Time</span>
               </div>
               <div className="text-3xl font-black text-white mb-1">&lt; 5 mins</div>
               <p className="text-xs text-slate-400">To get your first AI agent live and trained.</p>
             </div>
          </div>
          
          <div className="mt-12 text-center">
            <h3 className="text-xl font-bold text-white mb-2">Join the future of support</h3>
            <p className="text-slate-400">Trusted by over 500+ companies worldwide.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignUp;