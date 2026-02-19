
import React, { useState, useRef, useEffect } from 'react';
import { ChatMessage, User, Role, Channel } from '../types';
import { ROLE_COLORS, ROLE_BADGES } from '../constants';

interface Props {
  channel: Channel;
  messages: ChatMessage[];
  onSendMessage: (text: string, attachment?: any) => void;
  currentUser: User;
  onUserClick: (user: any) => void;
  onDeleteMessage: (id: string) => void;
}

const ChatSection: React.FC<Props> = ({ channel, messages, onSendMessage, currentUser, onUserClick, onDeleteMessage }) => {
  const [inputText, setInputText] = useState('');
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [messages, channel]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputText.trim()) {
      onSendMessage(inputText);
      setInputText('');
    }
  };

  const isMod = [Role.MOD, Role.FOUNDER, Role.ADMIN].includes(currentUser.role);

  return (
    <div className="h-[calc(100vh-12rem)] flex flex-col milles-glass rounded-3xl border border-white/5 overflow-hidden shadow-2xl">
      {/* Channel Header */}
      <div className="p-4 border-b border-white/5 bg-white/5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <i className="fas fa-hashtag text-purple-500 text-lg"></i>
          <div>
            <h3 className="text-sm font-black text-white">{channel.name}</h3>
            {channel.description && <p className="text-[10px] text-gray-500">{channel.description}</p>}
          </div>
        </div>
      </div>

      {/* Messages */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-custom bg-black/10">
        {messages.map((msg) => (
          <div key={msg.id} className="flex gap-3 group animate-in slide-in-from-bottom-2 duration-300">
            <img 
              src={msg.userId === currentUser.id ? currentUser.avatar : `https://ui-avatars.com/api/?name=${msg.userName}&background=random`} 
              className="w-10 h-10 rounded-xl cursor-pointer" 
              onClick={() => onUserClick({ id: msg.userId, displayName: msg.userName, role: msg.role })} 
            />
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <span className={`text-xs font-black ${ROLE_COLORS[msg.role]}`}>{msg.userName}</span>
                <span className={`text-[8px] px-1.5 py-0.5 rounded-md border font-bold uppercase ${ROLE_BADGES[msg.role]}`}>{msg.role}</span>
                <span className="text-[8px] text-gray-600 mr-auto font-bold">{msg.timestamp}</span>
              </div>
              <div className="bg-white/5 p-3 rounded-2xl rounded-tr-none text-xs leading-relaxed border border-white/5 text-gray-300 relative">
                {msg.text}
                {(isMod || msg.userId === currentUser.id) && (
                  <button 
                    onClick={() => onDeleteMessage(msg.id)} 
                    className="absolute -left-8 top-2 opacity-0 group-hover:opacity-100 text-red-500 transition-all p-1.5 bg-red-500/10 rounded-lg"
                  >
                    <i className="fas fa-trash-alt text-[10px]"></i>
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Input */}
      <form onSubmit={handleSubmit} className="p-4 bg-black/40 border-t border-white/5">
        <div className="relative flex items-center gap-3">
          <input 
            type="text" 
            value={inputText} 
            onChange={(e) => setInputText(e.target.value)} 
            className="flex-1 bg-white/5 border border-white/10 rounded-2xl px-5 py-3.5 text-xs focus:outline-none focus:border-purple-500 transition-all placeholder:text-gray-600" 
            placeholder={`إرسال رسالة إلى #${channel.name}...`} 
          />
          <button type="submit" className="w-12 h-12 milles-gradient rounded-2xl flex items-center justify-center text-white shadow-lg">
            <i className="fas fa-paper-plane text-xs"></i>
          </button>
        </div>
      </form>
    </div>
  );
};

export default ChatSection;
