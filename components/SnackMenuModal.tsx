import React, { useState } from 'react';
import { FOOD_MENU } from '../constants';
import { X, Coffee, Pizza, UtensilsCrossed } from 'lucide-react';

interface SnackMenuModalProps {
  onClose: () => void;
}

const SnackMenuModal: React.FC<SnackMenuModalProps> = ({ onClose }) => {
  const [filter, setFilter] = useState<'All' | 'Drinks' | 'Snacks' | 'Meals'>('All');

  const filteredItems = filter === 'All' ? FOOD_MENU : FOOD_MENU.filter(item => item.category === filter);

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={onClose}></div>

      <div className="relative bg-dark-900 rounded-2xl w-full max-w-3xl overflow-hidden shadow-2xl border border-gray-800 animate-fade-in flex flex-col max-h-[90vh]">
        <div className="p-6 border-b border-gray-800 flex justify-between items-center bg-dark-900 z-10">
          <div>
            <h2 className="text-3xl font-black italic text-white tracking-tighter">
              FUEL <span className="text-neon-green">STATION</span>
            </h2>
            <p className="text-gray-400 text-sm">Refuel while you play. Ordered directly to your desk.</p>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-gray-800 rounded-full transition">
            <X className="w-6 h-6 text-gray-400" />
          </button>
        </div>

        <div className="p-4 bg-dark-800 flex gap-2 justify-center border-b border-gray-800">
          {['All', 'Drinks', 'Meals', 'Snacks'].map((cat) => (
             <button
               key={cat}
               onClick={() => setFilter(cat as any)}
               className={`px-6 py-2 rounded-full text-sm font-bold transition flex items-center gap-2 ${
                 filter === cat ? 'bg-neon-green text-black' : 'bg-dark-700 text-gray-400 hover:text-white'
               }`}
             >
               {cat === 'Drinks' && <Coffee className="w-4 h-4" />}
               {cat === 'Meals' && <Pizza className="w-4 h-4" />}
               {cat === 'Snacks' && <UtensilsCrossed className="w-4 h-4" />}
               {cat}
             </button>
          ))}
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {filteredItems.map((item) => (
              <div key={item.id} className="bg-dark-800 rounded-xl overflow-hidden border border-gray-800 group hover:border-neon-green/50 transition">
                <div className="h-40 overflow-hidden">
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover group-hover:scale-110 transition duration-500" />
                </div>
                <div className="p-4">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-bold text-white text-lg leading-tight">{item.name}</h3>
                    <span className="font-mono text-neon-green font-bold">₹{item.price}</span>
                  </div>
                  <button className="w-full mt-2 py-2 rounded border border-gray-600 text-sm text-gray-300 hover:bg-neon-green hover:text-black hover:border-neon-green transition font-bold">
                    Add to Order
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        <div className="p-4 border-t border-gray-800 text-center text-xs text-gray-500">
           * Availability may vary. Please inform staff of any allergies.
        </div>
      </div>
    </div>
  );
};

export default SnackMenuModal;