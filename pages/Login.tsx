import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const Login: React.FC = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    navigate('/app/dashboard');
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
          <h1 className="text-3xl md:text-4xl font-black text-white mb-3 tracking-tight">Welcome back</h1>
          <p className="text-slate-400">Please enter your details to sign in.</p>
        </div>

        <form onSubmit={handleLogin} className="flex flex-col gap-5">
          <div className="flex flex-col gap-2">
            <label className="text-sm font-semibold text-white">Email Address</label>
            <input 
              type="email" 
              placeholder="name@company.com" 
              className="bg-[#111822] border border-surface-border rounded-lg h-12 px-4 text-white focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
            />
          </div>
          <div className="flex flex-col gap-2">
            <label className="text-sm font-semibold text-white">Password</label>
            <div className="relative">
              <input 
                type={showPassword ? "text" : "password"} 
                placeholder="••••••••" 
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
          
          <div className="flex justify-between items-center text-sm">
            <label className="flex items-center gap-2 text-slate-400 cursor-pointer">
              <input type="checkbox" className="rounded bg-[#111822] border-surface-border text-primary focus:ring-primary" />
              Remember me
            </label>
            <Link to="/forgot-password" className="text-primary hover:text-blue-400 font-medium">Forgot password?</Link>
          </div>

          <button type="submit" className="bg-primary hover:bg-primary-dark text-white h-12 rounded-lg font-bold shadow-lg shadow-primary/20 transition-all mt-2">
            Sign In
          </button>
        </form>

        <div className="mt-8 text-center text-sm text-slate-400">
          Don't have an account? <Link to="/signup" className="text-white hover:underline font-bold">Sign up</Link>
        </div>
      </div>

      {/* Right: Visual */}
      <div className="hidden lg:flex flex-1 relative bg-[#0f1115] overflow-hidden items-center justify-center">
        <div className="absolute inset-0 bg-gradient-to-br from-[#111822] to-black z-0"></div>
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-primary/10 rounded-full blur-[120px] animate-pulse"></div>
        
        <div className="relative z-10 p-12 max-w-lg">
          <div className="bg-surface-dark/50 backdrop-blur-xl border border-white/10 rounded-2xl p-8 shadow-2xl">
            <div className="flex gap-1 mb-4 text-yellow-400">
              {[1,2,3,4,5].map(i => <span key={i} className="material-symbols-outlined text-sm icon-filled">star</span>)}
            </div>
            <blockquote className="text-xl font-medium text-white mb-6 leading-relaxed">
              "This AI tool saved our support team <span className="text-primary font-bold">20 hours a week</span>. It's like magic for customer satisfaction."
            </blockquote>
            <div className="flex items-center gap-4">
              <div className="h-12 w-12 rounded-full bg-cover bg-center border-2 border-primary/50" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAi2N0ef9eatu_XgHNaHRaQ07yNUm2TraOoMVttHjVPvjRlN7ADmxr1-dzQKDQM5MVEzTqa1-0xjcI-ZvjLngJb_dyigni3OYfTNhJ4y7Bgjg9VUzQBt1hvSwZJ2Nc6m3cJFh76BZjkv3Wg7yw8zJrxv12iKXniVDjZkDy4mDIKNfNgjEyr_kjI28oXr4QwlpwnVsiR2WY6aICa46ETtjAW8Q1Ioi5105EX7rxEoSSfiGANDtwY1-q04POvTTbbVlw5mjiCB9z76JNj")' }}></div>
              <div>
                <div className="font-bold text-white">Jane D.</div>
                <div className="text-sm text-slate-400">Support Lead at TechFlow</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;