import React, { useState, useEffect } from 'react';
import { PublicLayout } from '../components/Layout';
import { db } from '../services/db';
import { Service } from '../types';
import { Icon } from '../components/Icons';

export const ServicesPage: React.FC = () => {
  const [services, setServices] = useState<Service[]>([]);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');

  useEffect(() => {
    setServices(db.getServices());
  }, []);

  const filteredServices = services.filter(s => {
    const matchesSearch = s.name.toLowerCase().includes(search.toLowerCase()) || s.category.toLowerCase().includes(search.toLowerCase());
    const matchesFilter = filter === 'All' || s.category === filter;
    return matchesSearch && matchesFilter;
  });

  const categories = ['All', ...Array.from(new Set(services.map(s => s.category)))];

  return (
    <PublicLayout>
      <div className="container mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-white mb-4">Our Services</h1>
          <p className="text-gray-400">Cheapest prices in the market.</p>
        </div>

        {/* Filters */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-8">
           <div className="flex gap-2 overflow-x-auto pb-2 w-full md:w-auto">
              {categories.map(cat => (
                <button 
                  key={cat}
                  onClick={() => setFilter(cat)}
                  className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${filter === cat ? 'bg-brand-600 text-white' : 'bg-dark-card text-gray-400 hover:bg-gray-800'}`}
                >
                  {cat.charAt(0).toUpperCase() + cat.slice(1)}
                </button>
              ))}
           </div>
           <div className="relative w-full md:w-64">
             <input 
               type="text" 
               placeholder="Search services..." 
               value={search}
               onChange={(e) => setSearch(e.target.value)}
               className="w-full bg-dark-card border border-dark-border rounded-lg pl-10 pr-4 py-2 text-white focus:outline-none focus:border-brand-500"
             />
             <div className="absolute left-3 top-2.5 text-gray-500">
               <Icon name="search" size={18} />
             </div>
           </div>
        </div>

        {/* Table */}
        <div className="bg-dark-card border border-dark-border rounded-xl overflow-hidden shadow-xl">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-gray-800/50 text-gray-400 text-xs uppercase tracking-wider border-b border-dark-border">
                  <th className="p-4 font-medium">ID</th>
                  <th className="p-4 font-medium">Service</th>
                  <th className="p-4 font-medium">Rate (per 1000)</th>
                  <th className="p-4 font-medium">Min / Max</th>
                  <th className="p-4 font-medium">Category</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-dark-border">
                {filteredServices.map((s) => (
                  <tr key={s.id} className="hover:bg-gray-800/30 transition-colors">
                    <td className="p-4 text-gray-500 text-sm">{s.id}</td>
                    <td className="p-4">
                      <div className="font-medium text-gray-200">{s.name}</div>
                      {s.description && <div className="text-xs text-gray-500 mt-1">{s.description}</div>}
                    </td>
                    <td className="p-4">
                      <span className="inline-block bg-brand-900/30 text-brand-400 px-2 py-1 rounded text-sm font-bold">
                        ${s.rate.toFixed(2)}
                      </span>
                    </td>
                    <td className="p-4 text-gray-400 text-sm">
                      {s.min} / {s.max}
                    </td>
                    <td className="p-4">
                       <span className="px-2 py-1 rounded text-xs font-medium bg-gray-800 text-gray-300 border border-gray-700 uppercase">
                         {s.category}
                       </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {filteredServices.length === 0 && (
            <div className="p-12 text-center text-gray-500">No services found matching your criteria.</div>
          )}
        </div>
      </div>
    </PublicLayout>
  );
};
