
import React, { useState } from 'react';
import { User, Role } from '../types';
import { ROLE_BADGES } from '../constants';

interface Props {
  user: User;
  currentUser: User;
  onClose: () => void;
  onUpdateRole: (role: Role) => void;
  onSaveProfile: (data: Partial<User>) => void;
}

const ProfileModal: React.FC<Props> = ({ user, currentUser, onClose, onUpdateRole, onSaveProfile }) => {
  const isSelf = currentUser.id === user.id;
  const isFounder = [Role.FOUNDER, Role.ADMIN].includes(currentUser.role);
  
  const [editMode, setEditMode] = useState(false);
  const [formData, setFormData] = useState({
    displayName: user.displayName,
    avatar: user.avatar,
    bio: user.bio || ''
  });

  const handleSave = () => {
    onSaveProfile(formData);
    setEditMode(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md transition-all">
      <div className="w-full max-w-lg milles-glass rounded-[2.5rem] border border-white/10 overflow-hidden animate-in zoom-in-95 duration-300 shadow-[0_32px_64px_-12px_rgba(0,0,0,0.5)]">
        <div className="h-40 milles-gradient relative">
          <div className="absolute inset-0 bg-black/20"></div>
          <button onClick={onClose} className="absolute top-6 left-6 w-10 h-10 rounded-2xl bg-black/20 text-white flex items-center justify-center hover:bg-black/40 backdrop-blur-md transition-all z-10">
            <i className="fas fa-times"></i>
          </button>
        </div>
        
        <div className="px-8 pb-8 -mt-16 text-center relative">
          <div className="relative inline-block mb-6">
            <img 
              src={formData.avatar} 
              className="w-32 h-32 rounded-[2rem] border-8 border-[#0f0a1e] mx-auto shadow-2xl object-cover bg-[#0f0a1e]"
            />
            {isSelf && (
              <button 
                onClick={() => setEditMode(true)}
                className="absolute bottom-2 right-2 w-10 h-10 bg-purple-600 rounded-xl border-4 border-[#0f0a1e] flex items-center justify-center text-white text-xs hover:scale-110 transition-transform"
              >
                <i className="fas fa-camera"></i>
              </button>
            )}
          </div>

          {!editMode ? (
            <>
              <h2 className="text-2xl font-black mb-1">{user.displayName}</h2>
              <div className="flex justify-center mb-4">
                <span className={`text-[10px] px-4 py-1 rounded-full border uppercase tracking-wider font-bold ${ROLE_BADGES[user.role]}`}>
                  {user.role}
                </span>
              </div>
              <p className="text-gray-400 text-sm mb-8 px-4 leading-relaxed italic">
                {user.bio || "لا يوجد وصف متوفر لهذا المسؤول."}
              </p>
            </>
          ) : (
            <div className="space-y-4 mb-8 text-right">
              <div>
                <label className="block text-[10px] text-gray-500 mr-2 mb-1">الاسم المستعار</label>
                <input 
                  type="text" 
                  value={formData.displayName}
                  onChange={e => setFormData({...formData, displayName: e.target.value})}
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-4 py-3 text-sm focus:border-purple-500 outline-none transition-all"
                />
              </div>
              <div>
                <label className="block text-[10px] text-gray-500 mr-2 mb-1">رابط الصورة الشخصية</label>
                <input 
                  type="text" 
                  value={formData.avatar}
                  onChange={e => setFormData({...formData, avatar: e.target.value})}
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-4 py-3 text-sm focus:border-purple-500 outline-none transition-all"
                />
              </div>
              <div>
                <label className="block text-[10px] text-gray-500 mr-2 mb-1">السيرة الذاتية (Bio)</label>
                <textarea 
                  value={formData.bio}
                  onChange={e => setFormData({...formData, bio: e.target.value})}
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-4 py-3 text-sm focus:border-purple-500 outline-none transition-all h-24 resize-none"
                />
              </div>
            </div>
          )}

          <div className="grid grid-cols-2 gap-3">
            {editMode ? (
              <>
                <button onClick={handleSave} className="w-full py-4 milles-gradient text-white font-bold rounded-2xl shadow-lg shadow-purple-600/30 transition-all text-sm">حفظ التغييرات</button>
                <button onClick={() => setEditMode(false)} className="w-full py-4 bg-white/5 text-gray-400 font-bold rounded-2xl border border-white/5 transition-all text-sm">إلغاء</button>
              </>
            ) : (
              <>
                {isSelf && <button onClick={() => setEditMode(true)} className="w-full py-4 bg-purple-600/20 hover:bg-purple-600 text-white font-bold rounded-2xl border border-purple-500/30 transition-all text-sm">تعديل البروفايل</button>}
                <button onClick={onClose} className="w-full py-4 bg-white/5 text-gray-400 font-bold rounded-2xl border border-white/5 transition-all text-sm">إغلاق</button>
              </>
            )}
          </div>

          {isFounder && !isSelf && (
            <div className="mt-8 pt-6 border-t border-white/10">
              <p className="text-[10px] text-gray-500 mb-4 uppercase tracking-widest font-bold">صلاحيات الإدارة العليا</p>
              <div className="flex flex-wrap gap-2 justify-center">
                 {Object.values(Role).map(r => (
                   <button 
                     key={r}
                     onClick={() => onUpdateRole(r)}
                     className={`px-4 py-2 text-[10px] rounded-xl border border-white/10 hover:border-purple-500 transition-all font-bold ${user.role === r ? 'bg-purple-600 border-purple-500' : 'bg-white/5'}`}
                   >
                     {r}
                   </button>
                 ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProfileModal;
