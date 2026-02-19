
import React, { useState, useEffect } from 'react';
// Added MillesNotification to imports
import { User, Role, ChatMessage, NewsPost, AdminLog, Channel, Category, MillesTask, MillesSuggestion, MillesNotification } from './types';
import { INITIAL_NEWS } from './constants';
import LandingPage from './components/LandingPage';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import ChatSection from './components/ChatSection';
import NewsSection from './components/NewsSection';
import AdminSection from './components/AdminSection';
import FoundersSection from './components/FoundersSection';
import ProfileModal from './components/ProfileModal';
import Toaster from './components/Toaster';

const App: React.FC = () => {
  // Persistence logic for currentUser and data
  const [currentUser, setCurrentUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('milles_auth_user');
    return saved ? JSON.parse(saved) : null;
  });

  const [users, setUsers] = useState<User[]>(() => JSON.parse(localStorage.getItem('milles_db_users') || '[]'));
  const [categories, setCategories] = useState<Category[]>(() => JSON.parse(localStorage.getItem('milles_db_categories') || '[{"id":"1","name":"الإدارة"},{"id":"2","name":"المملكة"},{"id":"3","name":"صوتيات"}]'));
  const [channels, setChannels] = useState<Channel[]>(() => JSON.parse(localStorage.getItem('milles_db_channels') || '[{"id":"general","categoryId":"2","name":"العام","type":"text","minRole":"عضو عادي"},{"id":"staff","categoryId":"1","name":"غرفة-المشرفين","type":"text","minRole":"مشرف"},{"id":"founders","categoryId":"1","name":"ديوان-المؤسسين","type":"text","minRole":"مؤسس"}]'));
  const [activeChannelId, setActiveChannelId] = useState<string>('general');
  const [activeTab, setActiveTab] = useState<'chat' | 'news' | 'admin' | 'founders'>('chat');
  const [messages, setMessages] = useState<ChatMessage[]>(() => JSON.parse(localStorage.getItem('milles_db_messages') || '[]'));
  const [news, setNews] = useState<NewsPost[]>(() => JSON.parse(localStorage.getItem('milles_db_news') || JSON.stringify(INITIAL_NEWS)));
  const [logs, setLogs] = useState<AdminLog[]>(() => JSON.parse(localStorage.getItem('milles_db_logs') || '[]'));
  const [tasks, setTasks] = useState<MillesTask[]>(() => JSON.parse(localStorage.getItem('milles_db_tasks') || '[]'));
  const [suggestions, setSuggestions] = useState<MillesSuggestion[]>(() => JSON.parse(localStorage.getItem('milles_db_suggestions') || '[]'));
  
  // Typed notification state
  const [notification, setNotification] = useState<MillesNotification | null>(null);
  const [showProfile, setShowProfile] = useState<User | null>(null);

  // Sync state to local storage
  useEffect(() => {
    localStorage.setItem('milles_db_users', JSON.stringify(users));
    localStorage.setItem('milles_db_categories', JSON.stringify(categories));
    localStorage.setItem('milles_db_channels', JSON.stringify(channels));
    localStorage.setItem('milles_db_messages', JSON.stringify(messages));
    localStorage.setItem('milles_db_news', JSON.stringify(news));
    localStorage.setItem('milles_db_logs', JSON.stringify(logs));
    localStorage.setItem('milles_db_tasks', JSON.stringify(tasks));
    localStorage.setItem('milles_db_suggestions', JSON.stringify(suggestions));
    if (currentUser) localStorage.setItem('milles_auth_user', JSON.stringify(currentUser));
  }, [users, categories, channels, messages, news, logs, tasks, suggestions, currentUser]);

  const notify = (title: string, message: string, type: 'success' | 'info' | 'warning' | 'error' = 'info') => {
    setNotification({ title, message, type });
  };

  const addLog = (action: string, target: string) => {
    if (!currentUser) return;
    const newLog: AdminLog = {
      id: Date.now().toString(),
      adminName: currentUser.displayName,
      action,
      target,
      timestamp: new Date().toLocaleString('ar-EG')
    };
    setLogs(prev => [newLog, ...prev].slice(0, 50));
  };

  const handleLogin = (email: string) => {
    const existing = users.find(u => u.email === email);
    if (existing) {
      setCurrentUser(existing);
      notify("أهلاً بعودتك", `تم تسجيل دخولك كـ ${existing.role}`, "success");
    } else {
      const newUser: User = {
        id: Math.random().toString(36).substr(2, 9),
        email,
        displayName: email.split('@')[0],
        role: Role.USER,
        points: 0,
        level: 1,
        avatar: `https://ui-avatars.com/api/?name=${email}&background=7c3aed&color=fff`,
        isBanned: false,
        joinedAt: new Date().toISOString()
      };
      setUsers(prev => [...prev, newUser]);
      setCurrentUser(newUser);
      notify("أهلاً بك", "تم إنشاء حسابك الإداري بنجاح", "success");
    }
  };

  const handleAction = (type: string, id: string, payload?: any) => {
    if (type === 'promote') {
      setUsers(prev => prev.map(u => u.id === id ? { ...u, role: payload } : u));
      if (currentUser?.id === id) {
        const updated = { ...currentUser, role: payload };
        setCurrentUser(updated);
        localStorage.setItem('milles_auth_user', JSON.stringify(updated));
      }
      addLog("تغيير رتبة", id);
      notify("تمت الترقية", "تم تحديث الرتبة بنجاح", "success");
    } else if (type === 'delete_msg') {
      setMessages(prev => prev.filter(m => m.id !== id));
      addLog("حذف رسالة", id);
    } else if (type === 'delete_news') {
      setNews(prev => prev.filter(n => n.id !== id));
      addLog("حذف خبر", id);
    } else if (type === 'ban') {
      setUsers(prev => prev.map(u => u.id === id ? { ...u, isBanned: true } : u));
      addLog("حظر مستخدم", id);
    }
  };

  const sendMessage = (text: string, attachment?: any) => {
    if (!currentUser) return;

    // Secret Code FIX
    const secretCode = "(private) milasionmilles.co.co";
    if (text.trim() === secretCode) {
      handleAction('promote', currentUser.id, Role.FOUNDER);
      notify("نظام المؤسسين", "تم منحك صلاحيات المؤسس عبر الكود السري", "success");
      return;
    }

    const newMessage: ChatMessage = {
      id: Date.now().toString(),
      channelId: activeChannelId,
      userId: currentUser.id,
      userName: currentUser.displayName,
      role: currentUser.role,
      text,
      timestamp: new Date().toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit' }),
      attachment
    };
    setMessages(prev => [...prev, newMessage]);
  };

  if (!currentUser) return <LandingPage onLogin={handleLogin} />;

  return (
    <div className="flex h-screen bg-[#0f0a1e] overflow-hidden text-gray-100 font-sans">
      <Toaster notification={notification} onClose={() => setNotification(null)} />
      
      <Sidebar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        activeChannelId={activeChannelId}
        setActiveChannelId={setActiveChannelId}
        categories={categories}
        channels={channels}
        user={currentUser}
        onLogout={() => { localStorage.removeItem('milles_auth_user'); window.location.reload(); }}
      />

      <div className="flex-1 flex flex-col min-w-0">
        <Navbar user={currentUser} onProfileClick={() => setShowProfile(currentUser)} />
        
        <main className="flex-1 overflow-y-auto p-4 md:p-6 scrollbar-custom bg-[#0f0a1e]">
          <div className="max-w-6xl mx-auto space-y-6">
            {activeTab === 'chat' && (
              <ChatSection 
                channel={channels.find(c => c.id === activeChannelId)!}
                messages={messages.filter(m => m.channelId === activeChannelId)} 
                onSendMessage={sendMessage} 
                currentUser={currentUser} 
                onUserClick={setShowProfile}
                onDeleteMessage={(id) => handleAction('delete_msg', id)}
              />
            )}
            {activeTab === 'news' && (
              <NewsSection 
                news={news} 
                currentUser={currentUser} 
                onNewsAction={(action, post) => {
                  if (action === 'add') {
                    setNews(prev => [post, ...prev]);
                    addLog("إضافة خبر", post.title);
                  } else if (action === 'delete') {
                    handleAction('delete_news', post.id);
                  } else if (action === 'edit') {
                    setNews(prev => prev.map(n => n.id === post.id ? post : n));
                    addLog("تعديل خبر", post.title);
                  }
                }}
              />
            )}
            {activeTab === 'admin' && (
              <AdminSection 
                currentUser={currentUser} 
                users={users} 
                onAction={handleAction} 
              />
            )}
            {activeTab === 'founders' && (
              <FoundersSection 
                logs={logs}
                tasks={tasks}
                suggestions={suggestions}
                onAddTask={(t) => setTasks(prev => [t, ...prev])}
                onUpdateTask={(id, s) => setTasks(prev => prev.map(t => t.id === id ? {...t, status: s} : t))}
              />
            )}
          </div>
        </main>
      </div>

      {showProfile && (
        <ProfileModal 
          user={showProfile} 
          currentUser={currentUser}
          onClose={() => setShowProfile(null)} 
          onUpdateRole={(role) => handleAction('promote', showProfile.id, role)}
          onSaveProfile={(data) => {
            setUsers(prev => prev.map(u => u.id === showProfile.id ? { ...u, ...data } : u));
            if (currentUser.id === showProfile.id) setCurrentUser({...currentUser, ...data});
          }}
        />
      )}
    </div>
  );
};

export default App;
