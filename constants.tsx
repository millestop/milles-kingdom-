
import { Role, NewsPost, User } from './types';

export const INITIAL_NEWS: NewsPost[] = [
  {
    id: '1',
    title: 'افتتاح ماب الصحراء الكبير',
    content: 'تم إطلاق ماب الصحراء الجديد بمغامرات وتحديات لم يسبق لها مثيل. انضم الآن واكتشف الأسرار!',
    category: 'مابات',
    author: 'مؤسس الميلس',
    date: '2024-05-20',
    imageUrl: 'https://picsum.photos/800/400?random=1'
  },
  {
    id: '2',
    title: 'فعالية الصيف الكبرى',
    content: 'استعدوا لفعالية الصيف التي ستبدأ الأسبوع القادم مع جوائز نقدية ورتب مميزة للفائزين.',
    category: 'فعاليات',
    author: 'فريق الإدارة',
    date: '2024-05-18',
    imageUrl: 'https://picsum.photos/800/400?random=2'
  }
];

export const ROLE_COLORS: Record<Role, string> = {
  [Role.USER]: 'text-gray-400',
  [Role.VIP]: 'text-purple-400',
  [Role.MOD]: 'text-blue-400',
  [Role.FOUNDER]: 'text-yellow-400 font-bold',
  [Role.ADMIN]: 'text-red-500 font-extrabold shadow-sm'
};

export const ROLE_BADGES: Record<Role, string> = {
  [Role.USER]: 'bg-gray-800 text-gray-400 border-gray-700',
  [Role.VIP]: 'bg-purple-900/30 text-purple-400 border-purple-500/50',
  [Role.MOD]: 'bg-blue-900/30 text-blue-400 border-blue-500/50',
  [Role.FOUNDER]: 'bg-yellow-900/30 text-yellow-500 border-yellow-500/50',
  [Role.ADMIN]: 'bg-red-900/30 text-red-500 border-red-500/50'
};
