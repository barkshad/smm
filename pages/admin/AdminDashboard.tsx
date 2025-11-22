import React, { useState, useEffect } from 'react';
import { db } from '../../services/db';
import { Order, Service, OrderStatus } from '../../types';
import { Icon } from '../../components/Icons';

export const AdminDashboard: React.FC = () => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [services, setServices] = useState<Service[]>([]);
  const [activeTab, setActiveTab] = useState<'stats' | 'orders' | 'services'>('stats');

  // Refresh data helper
  const loadData = () => {
    setOrders(db.getOrders());
    setServices(db.getServices());
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleStatusChange = (orderId: string, newStatus: OrderStatus) => {
     db.updateOrderStatus(orderId, newStatus);
     loadData();
  };

  const handleDeleteService = (id: string) => {
      if(window.confirm("Delete this service?")) {
          db.deleteService(id);
          loadData();
      }
  }

  return (
    <div className="space-y-6">
      <div className="flex space-x-4 mb-6 overflow-x-auto pb-2">
        <button onClick={() => setActiveTab('stats')} className={`px-4 py-2 rounded-lg font-medium transition-colors ${activeTab === 'stats' ? 'bg-brand-600 text-white' : 'text-gray-400 hover:text-white'}`}>Stats</button>
        <button onClick={() => setActiveTab('orders')} className={`px-4 py-2 rounded-lg font-medium transition-colors ${activeTab === 'orders' ? 'bg-brand-600 text-white' : 'text-gray-400 hover:text-white'}`}>Manage Orders</button>
        <button onClick={() => setActiveTab('services')} className={`px-4 py-2 rounded-lg font-medium transition-colors ${activeTab === 'services' ? 'bg-brand-600 text-white' : 'text-gray-400 hover:text-white'}`}>Manage Services</button>
      </div>

      {activeTab === 'stats' && (
         <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-fade-in">
            <div className="bg-dark-card border border-dark-border p-6 rounded-xl">
               <h3 className="text-gray-400">Total Revenue</h3>
               <p className="text-3xl font-bold text-white mt-2">${orders.reduce((acc, o) => acc + o.charge, 0).toFixed(2)}</p>
            </div>
            <div className="bg-dark-card border border-dark-border p-6 rounded-xl">
               <h3 className="text-gray-400">Total Orders</h3>
               <p className="text-3xl font-bold text-white mt-2">{orders.length}</p>
            </div>
            <div className="bg-dark-card border border-dark-border p-6 rounded-xl">
               <h3 className="text-gray-400">Services Active</h3>
               <p className="text-3xl font-bold text-white mt-2">{services.length}</p>
            </div>
         </div>
      )}

      {activeTab === 'orders' && (
         <div className="bg-dark-card border border-dark-border rounded-xl overflow-hidden animate-fade-in">
            <div className="overflow-x-auto">
               <table className="w-full text-left text-sm">
                  <thead className="bg-gray-800 text-gray-400 uppercase text-xs">
                     <tr>
                        <th className="p-4">ID</th>
                        <th className="p-4">Service</th>
                        <th className="p-4">Link</th>
                        <th className="p-4">Cost</th>
                        <th className="p-4">Status</th>
                        <th className="p-4">Action</th>
                     </tr>
                  </thead>
                  <tbody className="divide-y divide-dark-border">
                     {orders.map(order => (
                        <tr key={order.id} className="hover:bg-gray-800/30">
                           <td className="p-4 text-gray-500">{order.id}</td>
                           <td className="p-4 text-white">{order.serviceName}</td>
                           <td className="p-4 text-blue-400 truncate max-w-[150px]">{order.link}</td>
                           <td className="p-4 text-white">${order.charge.toFixed(3)}</td>
                           <td className="p-4">
                              <select 
                                value={order.status} 
                                onChange={(e) => handleStatusChange(order.id, e.target.value as OrderStatus)}
                                className="bg-dark-bg border border-dark-border text-xs rounded px-2 py-1 text-gray-300"
                              >
                                 {Object.values(OrderStatus).map(s => <option key={s} value={s}>{s}</option>)}
                              </select>
                           </td>
                           <td className="p-4">
                               <button className="text-red-400 hover:text-red-300" title="Cancel & Refund"><Icon name="close" size={16}/></button>
                           </td>
                        </tr>
                     ))}
                  </tbody>
               </table>
            </div>
         </div>
      )}

      {activeTab === 'services' && (
          <div className="space-y-4 animate-fade-in">
             <div className="flex justify-end">
                <button className="bg-brand-600 hover:bg-brand-500 text-white px-4 py-2 rounded text-sm font-medium">Add New Service</button>
             </div>
             <div className="bg-dark-card border border-dark-border rounded-xl overflow-hidden">
                 <table className="w-full text-left text-sm">
                    <thead className="bg-gray-800 text-gray-400 uppercase text-xs">
                       <tr>
                          <th className="p-4">ID</th>
                          <th className="p-4">Name</th>
                          <th className="p-4">Rate</th>
                          <th className="p-4">Actions</th>
                       </tr>
                    </thead>
                    <tbody className="divide-y divide-dark-border">
                       {services.map(service => (
                          <tr key={service.id} className="hover:bg-gray-800/30">
                             <td className="p-4 text-gray-500">{service.id}</td>
                             <td className="p-4 text-white">{service.name}</td>
                             <td className="p-4 text-white">${service.rate}</td>
                             <td className="p-4">
                                <button onClick={() => handleDeleteService(service.id)} className="text-red-500 hover:text-red-400">
                                   <Icon name="close" size={18} />
                                </button>
                             </td>
                          </tr>
                       ))}
                    </tbody>
                 </table>
             </div>
          </div>
      )}
    </div>
  );
};
