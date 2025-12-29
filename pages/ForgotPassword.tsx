import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

export default function ForgotPassword() {
  const navigate = useNavigate();
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen w-full flex bg-background-dark items-center justify-center p-4">
       <div className="w-full max-w-md bg-surface-dark border border-surface-border rounded-2xl p-8 shadow-2xl animate-in fade-in zoom-in-95 duration-300">
         <div className="text-center mb-8">
            <div className="flex justify-center mb-4 cursor-pointer" onClick={() => navigate('/')}>
               <div className="h-10 w-10 rounded-lg bg-primary/20 flex items-center justify-center">
                 <span className="material-symbols-outlined text-primary text-xl">smart_toy</span>
               </div>
            </div>
            <h1 className="text-2xl font-bold text-white mb-2">Reset your password</h1>
            <p className="text-slate-400 text-sm">Enter your email address and we'll send you instructions to reset your password.</p>
         </div>

         {!submitted ? (
           <form onSubmit={handleSubmit} className="flex flex-col gap-4">
             <div className="flex flex-col gap-2">
               <label className="text-sm font-semibold text-white">Email Address</label>
               <input 
                 type="email" 
                 placeholder="name@company.com" 
                 required
                 className="bg-[#111822] border border-surface-border rounded-lg h-12 px-4 text-white focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
               />
             </div>
             <button type="submit" className="bg-primary hover:bg-primary-dark text-white h-12 rounded-lg font-bold shadow-lg shadow-primary/20 transition-all mt-2">
               Send Reset Link
             </button>
           </form>
         ) : (
           <div className="text-center animate-in fade-in zoom-in duration-300">
             <div className="w-16 h-16 bg-green-500/10 text-green-500 rounded-full flex items-center justify-center mx-auto mb-4 border border-green-500/20">
               <span className="material-symbols-outlined text-3xl">mark_email_read</span>
             </div>
             <h3 className="text-white font-bold text-lg mb-2">Check your email</h3>
             <p className="text-slate-400 text-sm mb-6">We have sent a password reset link to your email address.</p>
             <button 
               onClick={() => setSubmitted(false)} 
               className="text-primary hover:text-white text-sm font-medium transition-colors"
             >
               Click to resend
             </button>
           </div>
         )}

         <div className="mt-8 text-center pt-6 border-t border-surface-border">
           <Link to="/login" className="text-slate-400 hover:text-white text-sm font-medium flex items-center justify-center gap-2 transition-colors">
             <span className="material-symbols-outlined text-sm">arrow_back</span> Back to Sign In
           </Link>
         </div>
       </div>
    </div>
  );
}