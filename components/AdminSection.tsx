
import React from 'react';
import { User, Role } from '../types';
import { ROLE_COLORS, ROLE_BADGES } from '../constants';

interface Props {
  currentUser: User;
  users: User[];
  onAction: (action: any, targetId: string, payload?: any) => void;
}

const AdminSection: React.FC<Props> = ({ currentUser, users, onAction }) => {
  const isFounder = [Role.FOUNDER, Role.ADMIN].includes(currentUser.role);

  return (
    <div className="space-y-6">
      <div className="milles-glass p-6 rounded-2xl border border-white/5">
        <h2 className="text-xl font-bold mb-6 flex items-center gap-3">
          <i className="fas fa-users-cog text-blue-500"></i>
          إدارة المستخدمين
        </h2>

        <div className="overflow-x-auto">
          <table className="w-full text-right">
            <thead>
              <tr className="text-xs text-gray-500 border-b border-white/5">
                <th className="pb-4 font-medium px-4">المستخدم</th>
                <th className="pb-4 font-medium px-4">الرتبة</th>
                <th className="pb-4 font-medium px-4">الحالة</th>
                <th className="pb-4 font-medium px-4">النقاط</th>
                <th className="pb-4 font-medium px-4">الإجراءات</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {users.map((user) => (
                <tr key={user.id} className="group hover:bg-white/5 transition-colors">
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-3">
                      <img src={user.avatar} className="w-8 h-8 rounded-lg" />
                      <div>
                        <p className="text-sm font-bold">{user.displayName}</p>
                        <p className="text-[10px] text-gray-500">{user.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <span className={`text-[10px] px-2 py-0.5 rounded-full border ${ROLE_BADGES[user.role]}`}>
                      {user.role}
                    </span>
                  </td>
                  <td className="py-4 px-4">
                    <span className={`text-[10px] ${user.isBanned ? 'text-red-500' : 'text-green-500'}`}>
                      {user.isBanned ? 'محظور' : 'نشط'}
                    </span>
                  </td>
                  <td className="py-4 px-4 text-xs font-bold text-purple-400">
                    {user.points}
                  </td>
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-2">
                      {!user.isBanned && (
                        <button 
                          onClick={() => onAction('ban', user.id)}
                          className="p-2 text-red-500 hover:bg-red-500/10 rounded-lg transition-all"
                          title="حظر"
                        >
                          <i className="fas fa-ban"></i>
                        </button>
                      )}
                      {isFounder && (
                        <select 
                          onChange={(e) => onAction('promote', user.id, e.target.value)}
                          className="bg-white/5 border border-white/10 rounded px-2 py-1 text-[10px] focus:outline-none"
                          value={user.role}
                        >
                          {Object.values(Role).map(r => (
                            <option key={r} value={r} className="bg-[#0f0a1e]">{r}</option>
                          ))}
                        </select>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminSection;
