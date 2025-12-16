import React from 'react';
import { Hardware } from '../types';
import { X, Cpu, Zap } from 'lucide-react';

interface HardwareModalProps {
  hardware: Hardware;
  onClose: () => void;
  onBookNow: () => void;
}

const HardwareModal: React.FC<HardwareModalProps> = ({ hardware, onClose, onBookNow }) => {
  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/80 backdrop-blur-sm"
        onClick={onClose}
      ></div>

      {/* Modal Content */}
      <div className="relative bg-dark-900 rounded-2xl border border-neon-purple/30 w-full max-w-xl overflow-hidden shadow-[0_0_50px_rgba(188,19,254,0.1)] animate-fade-in">
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 text-gray-400 hover:text-white transition"
        >
          <X className="w-6 h-6" />
        </button>

        <div className="p-1 bg-gradient-to-r from-neon-blue via-neon-purple to-neon-blue"></div>

        <div className="p-8">
          <div className="flex items-start gap-6 mb-6">
            <img 
              src={hardware.image} 
              alt={hardware.name} 
              className="w-24 h-24 rounded-lg object-cover border border-gray-700" 
            />
            <div>
              <h2 className="text-2xl font-bold text-white mb-2">{hardware.name}</h2>
              <div className="flex items-center gap-2 text-neon-purple text-sm font-bold">
                <Cpu className="w-4 h-4" />
                {hardware.type} STATION
              </div>
            </div>
          </div>

          <div className="bg-dark-800 p-4 rounded-lg mb-6 border border-gray-800">
            <h3 className="text-sm font-bold text-gray-400 uppercase mb-2">Technical Specifications</h3>
            <p className="text-white font-mono text-sm">{hardware.specs}</p>
          </div>

          <p className="text-gray-300 mb-8 leading-relaxed">
            {hardware.description}
          </p>

          <button 
            onClick={() => {
              onClose();
              onBookNow();
            }}
            className="w-full py-4 bg-neon-purple text-white font-bold rounded-lg hover:bg-purple-600 transition flex items-center justify-center gap-2 group"
          >
            <Zap className="w-5 h-5 group-hover:scale-110 transition" />
            Reserve This Gear
          </button>
        </div>
      </div>
    </div>
  );
};

export default HardwareModal;