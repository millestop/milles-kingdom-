
import React, { useState } from 'react';

interface Props {
  onLogin: (email: string) => void;
}

const LandingPage: React.FC<Props> = ({ onLogin }) => {
  const [email, setEmail] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.includes('@')) {
      onLogin(email);
    } else {
      alert('يرجى إدخال بريد إلكتروني صحيح');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0a0515] relative overflow-hidden px-4">
      <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-[100px]"></div>
      <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-indigo-600/10 rounded-full blur-[100px]"></div>

      <div className="w-full max-w-md milles-glass p-10 rounded-[3rem] shadow-2xl z-10 border border-purple-500/20">
        <div className="text-center mb-8">
          <div className="w-24 h-24 bg-purple-600 rounded-[2rem] mx-auto mb-6 flex items-center justify-center shadow-2xl shadow-purple-500/50">
            <span className="text-4xl font-black text-white italic">M</span>
          </div>
          <h1 className="text-3xl font-black text-white mb-2 uppercase tracking-tight">منصة إدارة الميلس</h1>
          <p className="text-gray-400 text-sm leading-relaxed px-4">
            نظام متكامل لإدارة شؤون المملكة، مراقبة النشاطات، وتوجيه الكادر الإداري.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-gray-400 text-[10px] font-black uppercase tracking-widest mb-2 mr-2">البريد الإلكتروني الإداري</label>
            <input 
              type="email" 
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-white/5 border border-purple-500/30 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-purple-500 transition-all placeholder-gray-600 text-sm shadow-inner"
              placeholder="admin@milles.co"
            />
          </div>
          <button 
            type="submit"
            className="w-full milles-gradient hover:scale-[1.02] active:scale-[0.98] text-white font-black py-4 rounded-2xl shadow-xl shadow-purple-600/40 transition-all duration-300 uppercase tracking-widest text-xs"
          >
            تـسـجـيـل الـدخـول
          </button>
        </form>

        <div className="mt-10 pt-8 border-t border-white/5 text-center">
          <p className="text-[10px] text-gray-500 font-bold uppercase tracking-tighter">
            الدخول مقتصر على أعضاء الكادر المصرح لهم فقط
          </p>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;
