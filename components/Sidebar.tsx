
import React from 'react';
import { User, Role, Category, Channel } from '../types';

interface Props {
  activeTab: string;
  setActiveTab: (tab: any) => void;
  activeChannelId: string;
  setActiveChannelId: (id: string) => void;
  categories: Category[];
  channels: Channel[];
  user: User;
  onLogout: () => void;
}

const Sidebar: React.FC<Props> = ({ activeTab, setActiveTab, activeChannelId, setActiveChannelId, categories, channels, user, onLogout }) => {
  const isFounder = [Role.FOUNDER, Role.ADMIN].includes(user.role);
  const isMod = [Role.MOD, Role.FOUNDER, Role.ADMIN].includes(user.role);

  const roleWeights: Record<string, number> = {
    [Role.USER]: 1,
    [Role.VIP]: 2,
    [Role.MOD]: 3,
    [Role.FOUNDER]: 4,
    [Role.ADMIN]: 5,
  };

  const canSeeChannel = (channel: Channel) => {
    return roleWeights[user.role] >= roleWeights[channel.minRole];
  };

  return (
    <aside className="w-64 bg-[#0a0515] border-l border-white/5 flex flex-col z-30 shadow-2xl overflow-hidden">
      {/* Header */}
      <div className="p-6 border-b border-white/5 bg-[#0a0515]">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 milles-gradient rounded-xl flex items-center justify-center shadow-lg shadow-purple-600/30">
            <i className="fas fa-bolt text-white"></i>
          </div>
          <div>
            <h1 className="text-sm font-black text-white uppercase tracking-tighter">Milles Unified</h1>
            <p className="text-[9px] text-purple-400 font-bold uppercase">مركز العمليات</p>
          </div>
        </div>
      </div>

      {/* Main Sections (Tabs) */}
      <div className="p-4 space-y-1 border-b border-white/5 bg-white/5">
        {[
          { id: 'chat', label: 'الدردشة العامة', icon: 'fa-comments' },
          { id: 'news', label: 'مركز الأخبار', icon: 'fa-newspaper' },
          { id: 'admin', label: 'إدارة الكادر', icon: 'fa-users-cog', hidden: !isMod },
          { id: 'founders', label: 'لوحة القيادة', icon: 'fa-microchip', hidden: !isFounder },
        ].map((tab) => !tab.hidden && (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-xl transition-all ${
              activeTab === tab.id ? 'bg-purple-600 text-white shadow-lg' : 'text-gray-400 hover:bg-white/5 hover:text-white'
            }`}
          >
            <i className={`fas ${tab.icon} text-sm`}></i>
            <span className="text-xs font-bold">{tab.label}</span>
          </button>
        ))}
      </div>

      {/* Discord Channels */}
      <div className="flex-1 overflow-y-auto p-4 space-y-6 scrollbar-custom">
        {categories.map((cat) => (
          <div key={cat.id} className="space-y-1">
            <h3 className="text-[10px] font-black text-gray-500 uppercase tracking-widest px-2 mb-2 flex justify-between items-center">
              {cat.name}
              {isFounder && <i className="fas fa-plus cursor-pointer hover:text-white transition-colors"></i>}
            </h3>
            {channels.filter(c => c.categoryId === cat.id).map((chan) => canSeeChannel(chan) && (
              <button
                key={chan.id}
                onClick={() => { setActiveTab('chat'); setActiveChannelId(chan.id); }}
                className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-all group ${
                  activeChannelId === chan.id && activeTab === 'chat'
                    ? 'bg-white/10 text-white'
                    : 'text-gray-500 hover:bg-white/5 hover:text-gray-300'
                }`}
              >
                <i className={`fas ${chan.type === 'voice' ? 'fa-volume-up' : 'fa-hashtag'} text-xs ${activeChannelId === chan.id && activeTab === 'chat' ? 'text-purple-400' : 'text-gray-600'}`}></i>
                <span className="text-xs font-bold truncate">{chan.name}</span>
                {chan.minRole !== Role.USER && (
                  <i className="fas fa-lock text-[8px] mr-auto opacity-50"></i>
                )}
              </button>
            ))}
          </div>
        ))}
      </div>

      {/* User Footer */}
      <div className="p-4 border-t border-white/5 bg-black/20">
        <div className="flex items-center gap-3 p-2 bg-white/5 rounded-2xl">
          <img src={user.avatar} className="w-8 h-8 rounded-lg" alt="" />
          <div className="flex-1 min-w-0">
            <p className="text-[10px] font-black text-white truncate">{user.displayName}</p>
            <p className="text-[8px] text-purple-400 font-bold uppercase">#{user.role}</p>
          </div>
          <button onClick={onLogout} className="text-gray-500 hover:text-red-500 transition-colors">
            <i className="fas fa-power-off text-xs"></i>
          </button>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
