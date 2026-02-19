
import React, { useEffect } from 'react';
import { MillesNotification } from '../types';

interface Props {
  notification: MillesNotification | null;
  onClose: () => void;
}

const Toaster: React.FC<Props> = ({ notification, onClose }) => {
  useEffect(() => {
    if (notification) {
      const timer = setTimeout(onClose, 4000);
      return () => clearTimeout(timer);
    }
  }, [notification, onClose]);

  if (!notification) return null;

  const bgColors = {
    success: 'bg-green-600',
    error: 'bg-red-600',
    warning: 'bg-yellow-600',
    info: 'bg-purple-600'
  };

  const icons = {
    success: 'fa-check-circle',
    error: 'fa-exclamation-triangle',
    warning: 'fa-exclamation-circle',
    info: 'fa-info-circle'
  };

  return (
    <div className="fixed top-6 left-1/2 -translate-x-1/2 z-[100] w-[90%] max-w-sm animate-in fade-in slide-in-from-top-4 duration-300">
      <div className={`${bgColors[notification.type]} p-4 rounded-2xl shadow-2xl flex items-center gap-4 text-white border border-white/20`}>
        <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center text-xl shrink-0">
          <i className={`fas ${icons[notification.type]}`}></i>
        </div>
        <div className="flex-1">
          <p className="font-bold text-sm">{notification.title}</p>
          <p className="text-xs opacity-90">{notification.message}</p>
        </div>
        <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-lg">
          <i className="fas fa-times"></i>
        </button>
      </div>
    </div>
  );
};

export default Toaster;
