
import React, { useState } from 'react';
import { AdminLog, MillesTask, MillesSuggestion } from '../types';

interface Props {
  logs: AdminLog[];
  tasks: MillesTask[];
  suggestions: MillesSuggestion[];
  onAddTask: (task: MillesTask) => void;
  onUpdateTask: (id: string, status: any) => void;
}

const FoundersSection: React.FC<Props> = ({ logs, tasks, suggestions, onAddTask, onUpdateTask }) => {
  const [tab, setTab] = useState<'audit' | 'tasks' | 'feedback'>('audit');

  return (
    <div className="space-y-6">
      <div className="flex gap-2 p-1 bg-black/20 rounded-2xl border border-white/5">
        {[
          { id: 'audit', label: 'سجل المراجعة', icon: 'fa-history' },
          { id: 'tasks', label: 'نظام المهام', icon: 'fa-tasks' },
          { id: 'feedback', label: 'اقتراحات اللاعبين', icon: 'fa-lightbulb' },
        ].map(t => (
          <button
            key={t.id}
            onClick={() => setTab(t.id as any)}
            className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-xs font-black transition-all ${
              tab === t.id ? 'bg-purple-600 text-white shadow-lg' : 'text-gray-500 hover:text-white'
            }`}
          >
            <i className={`fas ${t.icon}`}></i>
            <span className="hidden sm:inline">{t.label}</span>
          </button>
        ))}
      </div>

      <div className="milles-glass p-6 rounded-3xl border border-white/5 shadow-2xl min-h-[400px]">
        {tab === 'audit' && (
          <div className="space-y-3">
            <h3 className="text-sm font-black text-purple-400 mb-4 uppercase tracking-widest">تحركات الإدارة (Audit Trail)</h3>
            {logs.map(log => (
              <div key={log.id} className="p-4 bg-white/5 rounded-2xl border border-white/5 flex justify-between items-center group">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-[11px] font-black text-white">@{log.adminName}</span>
                    <span className="text-[10px] bg-blue-500/20 text-blue-400 px-2 py-0.5 rounded font-bold">{log.action}</span>
                  </div>
                  <p className="text-[10px] text-gray-500">الهدف: <span className="text-gray-300">{log.target}</span></p>
                </div>
                <span className="text-[9px] text-gray-600 font-bold">{log.timestamp}</span>
              </div>
            ))}
          </div>
        )}

        {tab === 'tasks' && (
          <div className="space-y-4">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-sm font-black text-blue-400 uppercase tracking-widest">توجيهات القيادة</h3>
              <button 
                onClick={() => onAddTask({ id: Date.now().toString(), title: 'مهمة إدارية جديدة', assignedTo: 'الكل', status: 'new', createdAt: new Date().toLocaleDateString() })}
                className="px-4 py-2 bg-blue-600 text-white rounded-xl text-[10px] font-black shadow-lg"
              >
                إضافة مهمة
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {tasks.map(task => (
                <div key={task.id} className="p-5 bg-white/5 rounded-2xl border border-white/5 border-r-4 border-r-blue-500">
                  <h4 className="text-sm font-bold mb-2">{task.title}</h4>
                  <div className="flex items-center justify-between mt-4">
                    <span className="text-[10px] text-gray-500">لـ: {task.assignedTo}</span>
                    <select 
                      value={task.status} 
                      onChange={(e) => onUpdateTask(task.id, e.target.value)}
                      className="bg-black/40 border border-white/10 rounded-lg px-2 py-1 text-[10px] outline-none"
                    >
                      <option value="new">جديد</option>
                      <option value="in-progress">جاري</option>
                      <option value="completed">مكتمل</option>
                    </select>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === 'feedback' && (
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <i className="fas fa-inbox text-5xl text-gray-700 mb-4"></i>
            <h4 className="text-lg font-black">صندوق الاقتراحات فارغ</h4>
            <p className="text-xs text-gray-500 max-w-xs mt-2">سيتم عرض اقتراحات اللاعبين والشكاوى المرسلة من التطبيق الأساسي هنا تلقائياً.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default FoundersSection;
