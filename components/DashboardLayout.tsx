import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Icon } from './Icons';

interface NavItem {
  label: string;
  path: string;
  icon: string;
  role?: 'USER' | 'ADMIN';
}

const NAV_ITEMS: NavItem[] = [
  { label: 'Overview', path: '/dashboard', icon: 'dashboard', role: 'USER' },
  { label: 'New Order', path: '/dashboard/new-order', icon: 'package', role: 'USER' },
  { label: 'Order History', path: '/dashboard/orders', icon: 'list', role: 'USER' },
  { label: 'Add Funds', path: '/dashboard/add-funds', icon: 'dollar', role: 'USER' },
  { label: 'Admin Stats', path: '/admin', icon: 'trending', role: 'ADMIN' },
  { label: 'Users', path: '/admin/users', icon: 'users', role: 'ADMIN' },
  { label: 'Services', path: '/admin/services', icon: 'list', role: 'ADMIN' },
  { label: 'All Orders', path: '/admin/orders', icon: 'order', role: 'ADMIN' },
];

export const DashboardLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [isSidebarOpen, setSidebarOpen] = useState(true);

  if (!user) {
      // Safe fallback if accessing protected route directly
      navigate('/login');
      return null;
  }

  const filteredNav = NAV_ITEMS.filter(item => !item.role || item.role === user.role);

  return (
    <div className="flex h-screen bg-dark-bg text-gray-100 overflow-hidden">
      {/* Sidebar */}
      <aside className={`${isSidebarOpen ? 'w-64' : 'w-20'} bg-dark-card border-r border-dark-border transition-all duration-300 flex flex-col fixed md:relative z-20 h-full`}>
        <div className="h-16 flex items-center justify-center border-b border-dark-border">
           {isSidebarOpen ? (
              <span className="font-bold text-xl tracking-tight text-white">Flash <span className="text-brand-400">Fame</span></span>
           ) : (
             <div className="w-8 h-8 bg-brand-600 rounded-lg flex items-center justify-center">
                <span className="font-bold text-white text-xl">F</span>
              </div>
           )}
        </div>

        <div className="flex-1 overflow-y-auto py-4">
          <nav className="px-2 space-y-2">
            {filteredNav.map((item) => {
              const active = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center px-4 py-3 rounded-lg transition-colors ${
                    active 
                      ? 'bg-brand-600/10 text-brand-400 border border-brand-600/20' 
                      : 'text-gray-400 hover:bg-gray-800 hover:text-white'
                  }`}
                >
                  <Icon name={item.icon} className={`${active ? 'text-brand-400' : 'text-gray-400'}`} />
                  {isSidebarOpen && <span className="ml-3 font-medium">{item.label}</span>}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="p-4 border-t border-dark-border">
          <div className={`flex items-center ${!isSidebarOpen && 'justify-center'}`}>
             <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-brand-500 to-purple-500 flex items-center justify-center text-xs font-bold">
                {user.name.charAt(0)}
             </div>
             {isSidebarOpen && (
               <div className="ml-3 overflow-hidden">
                 <p className="text-sm font-medium truncate">{user.name}</p>
                 <p className="text-xs text-gray-500 truncate">${user.balance.toFixed(2)}</p>
               </div>
             )}
          </div>
          <button 
            onClick={logout}
            className={`mt-4 flex items-center w-full px-2 py-2 text-sm text-red-400 hover:text-red-300 hover:bg-red-900/20 rounded-md transition-colors ${!isSidebarOpen && 'justify-center'}`}
          >
            <Icon name="logout" size={18} />
            {isSidebarOpen && <span className="ml-2">Logout</span>}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="h-16 bg-dark-card/50 backdrop-blur border-b border-dark-border flex items-center justify-between px-6">
          <button onClick={() => setSidebarOpen(!isSidebarOpen)} className="text-gray-400 hover:text-white">
            <Icon name="menu" />
          </button>
          <div className="flex items-center space-x-4">
             <div className="hidden md:block px-4 py-1 bg-brand-900/30 border border-brand-500/30 rounded-full text-sm text-brand-300">
                Balance: <span className="font-bold text-white">${user.balance.toFixed(2)}</span>
             </div>
             <Link to="/dashboard/add-funds" className="bg-brand-600 hover:bg-brand-500 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors">
                Add Funds
             </Link>
          </div>
        </header>
        
        <main className="flex-1 overflow-y-auto bg-dark-bg p-6">
           <div className="max-w-6xl mx-auto">
             {children}
           </div>
        </main>
      </div>
    </div>
  );
};
