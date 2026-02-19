
import React from 'react';
import { User } from '../types';

interface Props {
  user: User;
  onProfileClick: () => void;
}

const Navbar: React.FC<Props> = ({ user, onProfileClick }) => {
  return (
    <header className="h-24 border-b border-white/5 bg-[#0f0a1e]/60 backdrop-blur-2xl flex items-center justify-between px-8 z-40 sticky top-0 shadow-sm">
      <div className="flex items-center gap-5">
        <div className="w-12 h-12 milles-gradient rounded-2xl flex items-center justify-center font-black text-white italic shadow-2xl shadow-purple-600/30 text-xl border border-white/10">M</div>
        <div className="hidden sm:block">
          <h2 className="text-lg font-black text-white tracking-tight uppercase">Milles HQ Platform</h2>
          <div className="flex items-center gap-2 mt-1">
            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse shadow-[0_0_8px_rgba(34,197,94,0.6)]"></span>
            <span className="text-[10px] text-gray-500 font-black uppercase tracking-[0.2em]">Secure Connection Active</span>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <div className="hidden lg:flex items-center gap-6 ml-6 text-[10px] font-black text-gray-500 uppercase tracking-widest">
           <div className="flex items-center gap-2 bg-white/5 px-4 py-2 rounded-xl border border-white/5">
              <i className="fas fa-clock text-purple-500"></i>
              <span>GMT +3 14:22</span>
           </div>
        </div>

        <button className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/10 transition-all relative border border-white/5 shadow-inner">
          <i className="fas fa-bell"></i>
          <span className="absolute top-3 right-3 w-2.5 h-2.5 bg-purple-600 rounded-full border-2 border-[#0f0a1e]"></span>
        </button>
        
        <div 
          onClick={onProfileClick}
          className="flex items-center gap-4 cursor-pointer bg-white/5 hover:bg-purple-600/10 p-2 pr-5 rounded-2xl border border-white/5 transition-all active:scale-95 group shadow-lg"
        >
          <div className="text-right hidden xs:block">
            <p className="text-sm font-black text-white leading-none group-hover:text-purple-400 transition-colors">{user.displayName}</p>
            <p className="text-[9px] text-purple-500 font-black mt-1.5 uppercase tracking-widest">{user.role}</p>
          </div>
          <img 
            src={user.avatar} 
            alt="avatar" 
            className="w-12 h-12 rounded-2xl border-2 border-purple-500/40 shadow-2xl object-cover"
          />
        </div>
      </div>
    </header>
  );
};

export default Navbar;
