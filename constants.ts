import { Service, Category } from './types';

export const CATEGORIES: Category[] = [
  { id: 'instagram', name: 'Instagram', icon: 'instagram', color: 'from-pink-500 to-purple-600' },
  { id: 'tiktok', name: 'TikTok', icon: 'music', color: 'from-black to-gray-800 border-gray-700' },
  { id: 'youtube', name: 'YouTube', icon: 'youtube', color: 'from-red-600 to-red-500' },
  { id: 'facebook', name: 'Facebook', icon: 'facebook', color: 'from-blue-600 to-blue-500' },
  { id: 'twitter', name: 'Twitter / X', icon: 'twitter', color: 'from-slate-700 to-slate-900' },
  { id: 'spotify', name: 'Spotify', icon: 'music-2', color: 'from-green-500 to-green-600' },
  { id: 'telegram', name: 'Telegram', icon: 'send', color: 'from-sky-500 to-sky-600' },
  { id: 'twitch', name: 'Twitch', icon: 'twitch', color: 'from-purple-600 to-indigo-700' },
];

export const INITIAL_SERVICES: Service[] = [
  { id: '1', category: 'instagram', name: 'Instagram Followers [Mixed] [Max 10K]', type: 'Default', rate: 0.85, min: 10, max: 10000, description: 'Good for social proof. Instant start.' },
  { id: '2', category: 'instagram', name: 'Instagram Likes [Real] [No Drop]', type: 'Default', rate: 0.25, min: 50, max: 20000, description: 'High quality likes from real profiles.' },
  { id: '3', category: 'tiktok', name: 'TikTok Views [Instant]', type: 'Default', rate: 0.01, min: 1000, max: 1000000, description: 'Fastest views in the market.' },
  { id: '4', category: 'tiktok', name: 'TikTok Followers [HQ]', type: 'Default', rate: 4.50, min: 100, max: 10000, description: 'Profiles with pictures and posts.' },
  { id: '5', category: 'youtube', name: 'YouTube Views [Retention: 2-5 mins]', type: 'Default', rate: 2.50, min: 500, max: 500000, description: 'Non-drop views with high retention.' },
  { id: '6', category: 'twitter', name: 'Twitter Followers', type: 'Default', rate: 5.00, min: 50, max: 5000 },
];

export const MOCK_USERS = [
  { id: 'u1', email: 'user@flashfame.com', name: 'Demo User', role: 'USER', balance: 15.50, passwordHash: 'user' },
  { id: 'a1', email: 'admin@flashfame.com', name: 'Admin User', role: 'ADMIN', balance: 999.99, passwordHash: 'admin' },
];
