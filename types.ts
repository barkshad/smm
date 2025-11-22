export enum UserRole {
  USER = 'USER',
  ADMIN = 'ADMIN'
}

export enum OrderStatus {
  PENDING = 'Pending',
  PROCESSING = 'Processing',
  COMPLETED = 'Completed',
  CANCELED = 'Canceled',
  PARTIAL = 'Partial'
}

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  balance: number;
  passwordHash?: string; // In a real app, this wouldn't be here in frontend
  apiToken?: string;
}

export interface Service {
  id: string;
  category: string; // e.g., Instagram, TikTok
  name: string; // e.g., Instagram Likes (HQ)
  type: 'Default' | 'Custom Comments' | 'Package';
  rate: number; // Price per 1000
  min: number;
  max: number;
  description?: string;
}

export interface Order {
  id: string;
  userId: string;
  serviceId: string;
  serviceName: string; // Snapshot in case service changes
  link: string;
  quantity: number;
  charge: number; // Total cost
  status: OrderStatus;
  date: string;
  startCount?: number;
  remains?: number;
}

export interface Category {
  id: string;
  name: string;
  icon: string; // Lucide icon name or simple string identifier
  color: string;
}
