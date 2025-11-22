import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { db } from '../../services/db';
import { Icon } from '../../components/Icons';

export const AddFunds: React.FC = () => {
  const { user, refreshUser } = useAuth();
  const [amount, setAmount] = useState(10);
  const [method, setMethod] = useState('card');
  const [success, setSuccess] = useState(false);

  const handleDeposit = (e: React.FormEvent) => {
    e.preventDefault();
    if (user) {
        // Simulate API delay
        setTimeout(() => {
            db.addFunds(user.id, Number(amount));
            refreshUser();
            setSuccess(true);
            setTimeout(() => setSuccess(false), 3000);
        }, 1000);
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
        <h2 className="text-2xl font-bold text-white mb-6">Add Funds</h2>

        {success && (
            <div className="mb-6 p-4 bg-green-500/20 border border-green-500/50 rounded-lg flex items-center text-green-200 animate-fade-in">
                <Icon name="check" className="mr-3" />
                Funds added successfully!
            </div>
        )}

        <div className="bg-dark-card border border-dark-border rounded-xl p-6 sm:p-8">
            <form onSubmit={handleDeposit} className="space-y-6">
                 <div>
                    <label className="block text-sm font-medium text-gray-400 mb-3">Payment Method</label>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                        {['card', 'paypal', 'bitcoin'].map((m) => (
                            <button 
                              key={m}
                              type="button"
                              onClick={() => setMethod(m)}
                              className={`flex items-center justify-center py-3 px-4 rounded-lg border transition-all ${
                                  method === m 
                                  ? 'bg-brand-600/20 border-brand-500 text-brand-400' 
                                  : 'bg-dark-bg border-dark-border text-gray-400 hover:border-gray-600'
                              }`}
                            >
                                <span className="capitalize font-medium">{m}</span>
                            </button>
                        ))}
                    </div>
                 </div>

                 <div>
                    <label className="block text-sm font-medium text-gray-400 mb-2">Amount (USD)</label>
                    <div className="relative">
                        <span className="absolute left-4 top-3.5 text-gray-500">$</span>
                        <input 
                           type="number" 
                           min="5"
                           value={amount}
                           onChange={(e) => setAmount(Number(e.target.value))}
                           className="w-full bg-dark-bg border border-dark-border rounded-lg pl-8 pr-4 py-3 text-white focus:outline-none focus:border-brand-500 font-bold text-lg"
                        />
                    </div>
                    <p className="text-xs text-gray-500 mt-2">Minimum deposit: $5.00</p>
                 </div>

                 <div className="pt-4">
                     <button 
                       type="submit"
                       className="w-full py-4 bg-brand-600 hover:bg-brand-500 text-white font-bold rounded-lg shadow-lg transition-transform transform active:scale-95"
                     >
                        Pay ${amount}
                     </button>
                 </div>
            </form>

            <div className="mt-8 border-t border-dark-border pt-6">
                <h4 className="text-sm font-semibold text-gray-300 mb-2">Transaction History</h4>
                <div className="text-center text-gray-500 text-sm py-4">
                    No recent transactions found.
                </div>
            </div>
        </div>
    </div>
  );
};
