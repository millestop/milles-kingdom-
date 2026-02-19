
export enum Role {
  USER = 'عضو عادي',
  VIP = 'مميز',
  MOD = 'مشرف',
  FOUNDER = 'مؤسس',
  ADMIN = 'مالك التطبيق'
}

export type ChannelType = 'text' | 'voice';

export interface Channel {
  id: string;
  categoryId: string;
  name: string;
  type: ChannelType;
  minRole: Role;
  description?: string;
}

export interface Category {
  id: string;
  name: string;
}

export interface User {
  id: string;
  email: string;
  displayName: string;
  role: Role;
  points: number;
  level: number;
  avatar: string;
  bio?: string;
  isBanned: boolean;
  joinedAt: string;
}

export interface ChatMessage {
  id: string;
  channelId: string;
  userId: string;
  userName: string;
  role: Role;
  text: string;
  timestamp: string;
  attachment?: {
    name: string;
    type: 'image' | 'file';
    url: string;
  };
}

export interface NewsPost {
  id: string;
  title: string;
  content: string;
  category: string;
  author: string;
  date: string;
  imageUrl?: string;
}

export interface AdminLog {
  id: string;
  adminName: string;
  action: string;
  target: string;
  timestamp: string;
}

export interface MillesTask {
  id: string;
  title: string;
  assignedTo: string;
  status: 'new' | 'in-progress' | 'completed';
  createdAt: string;
}

export interface MillesSuggestion {
  id: string;
  userName: string;
  content: string;
  status: 'pending' | 'approved' | 'rejected';
}

// Added missing notification interface
export interface MillesNotification {
  title: string;
  message: string;
  type: 'success' | 'info' | 'warning' | 'error';
}
