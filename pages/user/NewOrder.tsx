import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { db } from '../../services/db';
import { Service } from '../../types';
import { Icon } from '../../components/Icons';
import { useNavigate } from 'react-router-dom';

export const NewOrder: React.FC = () => {
  const { user, refreshUser } = useAuth();
  const navigate = useNavigate();
  const [services, setServices] = useState<Service[]>([]);
  
  // Form State
  const [category, setCategory] = useState('');
  const [serviceId, setServiceId] = useState('');
  const [link, setLink] = useState('');
  const [quantity, setQuantity] = useState<number | ''>('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    const allServices = db.getServices();
    setServices(allServices);
    if (allServices.length > 0) {
       // Default selections
       const cats = Array.from(new Set(allServices.map(s => s.category)));
       if (cats.length > 0) setCategory(cats[0]);
    }
  }, []);

  // Derived state
  const categories = Array.from(new Set(services.map(s => s.category)));
  const availableServices = services.filter(s => s.category === category);
  const selectedService = services.find(s => s.id === serviceId);

  useEffect(() => {
      if (availableServices.length > 0 && !availableServices.find(s => s.id === serviceId)) {
          setServiceId(availableServices[0].id);
      }
  }, [category, availableServices, serviceId]);

  const calculateCost = () => {
    if (!selectedService || !quantity) return 0;
    return (selectedService.rate * Number(quantity)) / 1000;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!user || !selectedService || !quantity) return;

    const qtyNum = Number(quantity);
    if (qtyNum < selectedService.min || qtyNum > selectedService.max) {
        setError(`Quantity must be between ${selectedService.min} and ${selectedService.max}`);
        return;
    }

    try {
        db.createOrder(user.id, selectedService.id, link, qtyNum);
        refreshUser(); // Update balance in UI
        setSuccess(`Order placed successfully! ID: #${Math.random().toString(36).substr(2,5)}`);
        setLink('');
        setQuantity('');
        // navigate('/dashboard/orders'); // Optional redirect
    } catch (err: any) {
        setError(err.message);
    }
  };

  const totalCost = calculateCost();

  return (
    <div className="max-w-3xl mx-auto">
       <h2 className="text-2xl font-bold text-white mb-6">New Order</h2>

       <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Form Area */}
          <div className="md:col-span-2">
            <div className="bg-dark-card border border-dark-border rounded-xl p-6 shadow-lg">
               {error && <div className="mb-4 p-3 bg-red-900/20 border border-red-900 text-red-300 rounded flex items-center"><Icon name="alert" size={18} className="mr-2"/> {error}</div>}
               {success && <div className="mb-4 p-3 bg-green-900/20 border border-green-900 text-green-300 rounded flex items-center"><Icon name="check" size={18} className="mr-2"/> {success}</div>}

               <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Category */}
                  <div>
                    <label className="block text-sm font-medium text-gray-400 mb-2">Category</label>
                    <div className="relative">
                       <select 
                         value={category}
                         onChange={(e) => setCategory(e.target.value)}
                         className="w-full bg-dark-bg border border-dark-border rounded-lg px-4 py-3 text-white appearance-none focus:outline-none focus:border-brand-500"
                       >
                         {categories.map(c => <option key={c} value={c}>{c.charAt(0).toUpperCase() + c.slice(1)}</option>)}
                       </select>
                       <div className="absolute right-4 top-3.5 text-gray-500 pointer-events-none">
                         <Icon name="list" size={16} />
                       </div>
                    </div>
                  </div>

                  {/* Service */}
                  <div>
                    <label className="block text-sm font-medium text-gray-400 mb-2">Service</label>
                     <div className="relative">
                       <select 
                         value={serviceId}
                         onChange={(e) => setServiceId(e.target.value)}
                         className="w-full bg-dark-bg border border-dark-border rounded-lg px-4 py-3 text-white appearance-none focus:outline-none focus:border-brand-500 text-sm"
                       >
                         {availableServices.map(s => (
                            <option key={s.id} value={s.id}>
                               {s.name} - ${s.rate.toFixed(2)} / 1000
                            </option>
                         ))}
                       </select>
                       <div className="absolute right-4 top-3.5 text-gray-500 pointer-events-none">
                         <Icon name="list" size={16} />
                       </div>
                    </div>
                    {selectedService && (
                        <div className="mt-2 p-3 bg-blue-900/20 border border-blue-900/30 rounded text-xs text-blue-200">
                           <span className="font-bold">Info:</span> {selectedService.description || "No description available."}
                        </div>
                    )}
                  </div>

                  {/* Link */}
                  <div>
                    <label className="block text-sm font-medium text-gray-400 mb-2">Link</label>
                    <input 
                       type="text"
                       value={link}
                       onChange={(e) => setLink(e.target.value)}
                       placeholder="https://instagram.com/username"
                       className="w-full bg-dark-bg border border-dark-border rounded-lg px-4 py-3 text-white focus:outline-none focus:border-brand-500"
                       required
                    />
                  </div>

                  {/* Quantity */}
                  <div>
                    <label className="block text-sm font-medium text-gray-400 mb-2">Quantity</label>
                    <input 
                       type="number"
                       value={quantity}
                       onChange={(e) => setQuantity(e.target.value === '' ? '' : Number(e.target.value))}
                       className="w-full bg-dark-bg border border-dark-border rounded-lg px-4 py-3 text-white focus:outline-none focus:border-brand-500"
                       placeholder={`Min: ${selectedService?.min} - Max: ${selectedService?.max}`}
                       required
                    />
                    {selectedService && (
                       <div className="mt-1 text-xs text-gray-500 text-right">
                          Min: {selectedService.min} | Max: {selectedService.max}
                       </div>
                    )}
                  </div>

                  {/* Submit */}
                  <button 
                     type="submit"
                     className="w-full py-4 bg-brand-600 hover:bg-brand-500 text-white font-bold rounded-lg shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                     disabled={!user || (totalCost > user.balance)}
                  >
                     Submit Order
                  </button>
               </form>
            </div>
          </div>

          {/* Summary Panel */}
          <div className="md:col-span-1">
             <div className="bg-dark-card border border-dark-border rounded-xl p-6 shadow-lg sticky top-6">
                <h3 className="font-bold text-white mb-4 border-b border-dark-border pb-2">Order Summary</h3>
                
                <div className="space-y-4 text-sm">
                   <div className="flex justify-between">
                      <span className="text-gray-400">Service Cost</span>
                      <span className="text-white">${selectedService?.rate.toFixed(2)}</span>
                   </div>
                   <div className="flex justify-between">
                      <span className="text-gray-400">Quantity</span>
                      <span className="text-white">{quantity || 0}</span>
                   </div>
                   
                   <div className="pt-4 border-t border-dark-border">
                      <div className="flex justify-between items-center mb-1">
                         <span className="text-gray-300 font-medium">Total Charge</span>
                         <span className="text-2xl font-bold text-brand-400">${totalCost.toFixed(2)}</span>
                      </div>
                   </div>

                   <div className="mt-4 p-3 bg-gray-900 rounded border border-gray-700">
                      <div className="text-xs text-gray-400 mb-1">Your Balance</div>
                      <div className={`font-bold ${user && totalCost > user.balance ? 'text-red-400' : 'text-white'}`}>
                         ${user?.balance.toFixed(2)}
                      </div>
                      {user && totalCost > user.balance && (
                         <div className="text-xs text-red-400 mt-1">Insufficient funds</div>
                      )}
                   </div>
                </div>
             </div>
          </div>
       </div>
    </div>
  );
};
