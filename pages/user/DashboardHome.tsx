import React, { useEffect, useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { db } from '../../services/db';
import { Order } from '../../types';
import { Icon } from '../../components/Icons';
import { Link } from 'react-router-dom';

export const DashboardHome: React.FC = () => {
  const { user } = useAuth();
  const [orders, setOrders] = useState<Order[]>([]);

  useEffect(() => {
    if (user) {
      const userOrders = db.getOrders(user.id);
      setOrders(userOrders);
    }
  }, [user]);

  const totalOrders = orders.length;
  const totalSpent = orders.reduce((acc, curr) => acc + curr.charge, 0);
  const pendingOrders = orders.filter(o => o.status === 'Pending').length;

  const StatCard = ({ title, value, icon, color }: any) => (
    <div className="bg-dark-card border border-dark-border rounded-xl p-6 flex items-center justify-between">
      <div>
        <p className="text-gray-400 text-sm font-medium">{title}</p>
        <p className="text-2xl font-bold text-white mt-1">{value}</p>
      </div>
      <div className={`w-12 h-12 rounded-lg ${color} flex items-center justify-center text-white shadow-lg`}>
        <Icon name={icon} size={24} />
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard 
          title="Total Balance" 
          value={`$${user?.balance.toFixed(2)}`} 
          icon="dollar" 
          color="bg-emerald-600"
        />
        <StatCard 
          title="Total Orders" 
          value={totalOrders} 
          icon="order" 
          color="bg-blue-600"
        />
        <StatCard 
          title="Pending Orders" 
          value={pendingOrders} 
          icon="clock" 
          color="bg-amber-600"
        />
      </div>

      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-brand-900/50 to-purple-900/50 border border-brand-700/30 rounded-xl p-6 sm:p-8 relative overflow-hidden">
         <div className="relative z-10">
            <h2 className="text-2xl font-bold text-white mb-2">Welcome back, {user?.name}!</h2>
            <p className="text-gray-300 mb-6 max-w-xl">
              Ready to boost your social media presence? Check out our latest services or deposit funds to get started.
            </p>
            <Link to="/dashboard/new-order" className="inline-flex items-center px-5 py-2.5 rounded-lg bg-brand-600 hover:bg-brand-500 text-white font-medium transition-colors shadow-lg">
               Place New Order <Icon name="trending" size={18} className="ml-2" />
            </Link>
         </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-dark-card border border-dark-border rounded-xl overflow-hidden">
        <div className="p-4 border-b border-dark-border flex justify-between items-center">
          <h3 className="font-semibold text-white">Recent Orders</h3>
          <Link to="/dashboard/orders" className="text-xs text-brand-400 hover:text-brand-300">View All</Link>
        </div>
        <div className="overflow-x-auto">
           <table className="w-full text-left text-sm">
              <thead className="bg-gray-800/50 text-gray-400">
                 <tr>
                   <th className="p-4 font-medium">ID</th>
                   <th className="p-4 font-medium">Service</th>
                   <th className="p-4 font-medium">Charge</th>
                   <th className="p-4 font-medium">Status</th>
                 </tr>
              </thead>
              <tbody className="divide-y divide-dark-border">
                 {orders.slice(0, 5).map((order) => (
                    <tr key={order.id} className="hover:bg-gray-800/30">
                       <td className="p-4 text-gray-500">{order.id}</td>
                       <td className="p-4 text-gray-200 truncate max-w-[200px]">{order.serviceName}</td>
                       <td className="p-4 text-gray-300">${order.charge.toFixed(4)}</td>
                       <td className="p-4">
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                             order.status === 'Completed' ? 'bg-green-900/30 text-green-400' :
                             order.status === 'Pending' ? 'bg-amber-900/30 text-amber-400' :
                             'bg-gray-800 text-gray-400'
                          }`}>
                             {order.status}
                          </span>
                       </td>
                    </tr>
                 ))}
                 {orders.length === 0 && (
                    <tr><td colSpan={4} className="p-4 text-center text-gray-500">No recent orders</td></tr>
                 )}
              </tbody>
           </table>
        </div>
      </div>
    </div>
  );
};
