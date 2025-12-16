import React from 'react';
import { Game } from '../types';
import { X, Star, Gamepad2, Monitor } from 'lucide-react';

interface GameDetailsModalProps {
  game: Game;
  onClose: () => void;
  onBookNow: () => void;
}

const GameDetailsModal: React.FC<GameDetailsModalProps> = ({ game, onClose, onBookNow }) => {
  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/80 backdrop-blur-sm"
        onClick={onClose}
      ></div>

      {/* Modal Content */}
      <div className="relative bg-dark-800 rounded-2xl border border-gray-700 w-full max-w-2xl overflow-hidden shadow-2xl animate-fade-in">
        <div className="absolute top-4 right-4 z-10">
          <button 
            onClick={onClose}
            className="p-2 bg-black/50 rounded-full text-white hover:bg-black/80 transition"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="h-64 overflow-hidden relative">
          <img src={game.image} alt={game.title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-dark-800 to-transparent"></div>
          <div className="absolute bottom-6 left-6">
            <h2 className="text-4xl font-black text-white mb-2">{game.title}</h2>
            <div className="flex items-center gap-4">
              <span className="flex items-center gap-1 bg-yellow-500/20 text-yellow-400 px-3 py-1 rounded-full text-sm font-bold border border-yellow-500/30">
                <Star className="w-4 h-4 fill-current" /> {game.rating} / 5.0
              </span>
              <span className="px-3 py-1 bg-neon-purple/20 text-neon-purple border border-neon-purple/30 rounded-full text-sm font-bold">
                {game.genre}
              </span>
            </div>
          </div>
        </div>

        <div className="p-8">
          <div className="flex items-center gap-4 mb-6">
             <div className="text-gray-400 text-sm font-bold uppercase tracking-wider">Available On:</div>
             <div className="flex gap-2">
               {game.platform.map(p => (
                 <div key={p} className="flex items-center gap-1 px-3 py-1 bg-dark-700 rounded text-sm text-gray-200">
                    {p.includes('PC') ? <Monitor className="w-3 h-3" /> : <Gamepad2 className="w-3 h-3" />}
                    {p}
                 </div>
               ))}
             </div>
          </div>
          
          <p className="text-gray-300 leading-relaxed text-lg mb-8">
            {game.description}
          </p>

          <div className="flex justify-end gap-4">
            <button 
              onClick={onClose}
              className="px-6 py-3 rounded-lg text-gray-400 hover:text-white font-bold transition"
            >
              Close
            </button>
            <button 
              onClick={() => {
                onClose();
                onBookNow();
              }}
              className="px-8 py-3 bg-neon-blue text-black font-bold rounded-lg hover:bg-cyan-400 transition shadow-[0_0_15px_rgba(0,243,255,0.4)]"
            >
              Book Station to Play
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GameDetailsModal;