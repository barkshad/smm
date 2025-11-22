import React from 'react';
import { 
  LayoutDashboard, 
  ShoppingCart, 
  List, 
  Settings, 
  LogOut, 
  TrendingUp, 
  DollarSign, 
  Users, 
  Package, 
  Menu, 
  X,
  Instagram,
  Facebook,
  Twitter,
  Youtube,
  Music,
  Twitch,
  Send,
  Music2,
  CheckCircle,
  AlertCircle,
  Clock,
  Play,
  CreditCard
} from 'lucide-react';

// Map string names to components for dynamic rendering
export const IconMap: Record<string, React.ElementType> = {
  'instagram': Instagram,
  'facebook': Facebook,
  'twitter': Twitter,
  'youtube': Youtube,
  'tiktok': Music, // Lucide doesn't have TikTok, using Music
  'music': Music,
  'twitch': Twitch,
  'send': Send, // Telegram
  'music-2': Music2, // Spotify
  'dashboard': LayoutDashboard,
  'order': ShoppingCart,
  'list': List,
  'settings': Settings,
  'logout': LogOut,
  'trending': TrendingUp,
  'dollar': DollarSign,
  'users': Users,
  'package': Package,
  'menu': Menu,
  'close': X,
  'check': CheckCircle,
  'alert': AlertCircle,
  'clock': Clock,
  'play': Play,
  'card': CreditCard
};

interface IconProps {
  name: string;
  className?: string;
  size?: number;
}

export const Icon: React.FC<IconProps> = ({ name, className, size = 24 }) => {
  const IconComponent = IconMap[name.toLowerCase()] || Package;
  return <IconComponent className={className} size={size} />;
};
