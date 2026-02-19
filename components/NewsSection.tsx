
import React, { useState } from 'react';
// Removed NewsCategory from imports as it doesn't exist in types.ts
import { NewsPost, Role, User } from '../types';

interface Props {
  news: NewsPost[];
  currentUser: User;
  onNewsAction: (action: 'add' | 'delete' | 'edit', post: NewsPost) => void;
}

const NewsSection: React.FC<Props> = ({ news, currentUser, onNewsAction }) => {
  // Changed filter state type from NewsCategory to string
  const [filter, setFilter] = useState<string>('الكل');
  const [modalMode, setModalMode] = useState<'add' | 'edit' | null>(null);
  const [currentPost, setCurrentPost] = useState<Partial<NewsPost>>({});

  const isFounder = [Role.FOUNDER, Role.ADMIN].includes(currentUser.role);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const postData = {
      id: currentPost.id || Date.now().toString(),
      title: currentPost.title || '',
      content: currentPost.content || '',
      category: currentPost.category || 'تحديثات',
      imageUrl: currentPost.imageUrl || `https://picsum.photos/seed/${Math.random()}/800/400`,
      author: currentPost.author || currentUser.displayName,
      date: currentPost.date || new Date().toLocaleDateString('ar-EG')
    };
    onNewsAction(modalMode === 'add' ? 'add' : 'edit', postData as NewsPost);
    setModalMode(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <h2 className="text-2xl font-black flex items-center gap-3">
          <i className="fas fa-newspaper text-purple-500"></i> المركز الإعلامي
        </h2>
        <div className="flex items-center gap-3">
          {isFounder && (
            <button onClick={() => { setCurrentPost({ category: 'تحديثات' }); setModalMode('add'); }} className="px-6 py-2 milles-gradient text-white rounded-xl text-xs font-black shadow-lg">خبر جديد</button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {news.filter(n => filter === 'الكل' || n.category === filter).map((item) => (
          <div key={item.id} className="milles-glass rounded-[2rem] border border-white/5 overflow-hidden group hover:border-purple-500/40 transition-all shadow-xl">
            <div className="h-48 overflow-hidden relative">
              <img src={item.imageUrl} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" />
              <div className="absolute top-4 right-4 bg-purple-600 px-3 py-1 rounded-full text-[9px] font-black uppercase border border-white/20">{item.category}</div>
              {isFounder && (
                <div className="absolute top-4 left-4 flex gap-2">
                  <button onClick={() => { setCurrentPost(item); setModalMode('edit'); }} className="w-8 h-8 bg-blue-500/80 backdrop-blur rounded-lg flex items-center justify-center text-xs"><i className="fas fa-edit"></i></button>
                  <button onClick={() => onNewsAction('delete', item)} className="w-8 h-8 bg-red-500/80 backdrop-blur rounded-lg flex items-center justify-center text-xs"><i className="fas fa-trash"></i></button>
                </div>
              )}
            </div>
            <div className="p-6">
              <h3 className="text-xl font-black mb-2 line-clamp-1">{item.title}</h3>
              <p className="text-sm text-gray-400 line-clamp-2 mb-4">{item.content}</p>
              <div className="flex items-center justify-between">
                <span className="text-[10px] text-purple-400 font-bold">@{item.author}</span>
                <span className="text-[10px] text-gray-600 font-bold">{item.date}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {modalMode && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/90 backdrop-blur-sm">
          <div className="w-full max-w-lg milles-glass rounded-[2.5rem] p-8 border border-white/10 shadow-2xl">
            <h3 className="text-2xl font-black mb-6 text-center">{modalMode === 'add' ? 'نشر خبر' : 'تعديل خبر'}</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <input type="text" required placeholder="العنوان" className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 outline-none focus:border-purple-500" value={currentPost.title || ''} onChange={e => setCurrentPost({...currentPost, title: e.target.value})} />
              <textarea required placeholder="المحتوى" className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 h-32 outline-none focus:border-purple-500" value={currentPost.content || ''} onChange={e => setCurrentPost({...currentPost, content: e.target.value})} />
              <div className="grid grid-cols-2 gap-4">
                <button type="submit" className="w-full py-4 milles-gradient text-white rounded-2xl font-black">حفظ</button>
                <button type="button" onClick={() => setModalMode(null)} className="w-full py-4 bg-white/5 rounded-2xl font-black text-gray-400">إلغاء</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default NewsSection;
