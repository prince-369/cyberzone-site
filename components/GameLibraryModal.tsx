import React, { useState, useMemo } from 'react';
import { GAMES } from '../constants';
import { Game } from '../types';
import { X, Search, Gamepad2, Monitor, Star, Filter } from 'lucide-react';

interface GameLibraryModalProps {
  onClose: () => void;
  onSelectGame: (game: Game) => void;
}

const GameLibraryModal: React.FC<GameLibraryModalProps> = ({ onClose, onSelectGame }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedPlatform, setSelectedPlatform] = useState<'ALL' | 'PC' | 'PS5' | 'PS4'>('ALL');

  const filteredGames = useMemo(() => {
    return GAMES.filter(game => {
      const matchesSearch = game.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                            game.genre.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesPlatform = selectedPlatform === 'ALL' || game.platform.some(p => p.includes(selectedPlatform));
      return matchesSearch && matchesPlatform;
    });
  }, [searchTerm, selectedPlatform]);

  return (
    <div className="fixed inset-0 z-[55] bg-dark-900/95 backdrop-blur-xl flex flex-col animate-fade-in">
      {/* Header */}
      <div className="p-4 md:p-6 border-b border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 bg-dark-900 sticky top-0 z-10">
        <div className="flex items-center gap-3">
          <Gamepad2 className="text-neon-blue w-8 h-8" />
          <h2 className="text-2xl md:text-3xl font-black italic tracking-tighter text-white">
            FULL LIBRARY <span className="text-neon-purple text-lg not-italic font-normal">({filteredGames.length})</span>
          </h2>
        </div>

        <div className="flex flex-1 max-w-xl w-full gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input 
              type="text" 
              placeholder="Search games, genres..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              autoFocus
              className="w-full bg-dark-800 border border-gray-700 rounded-lg py-3 pl-10 pr-4 text-white focus:outline-none focus:border-neon-blue transition"
            />
          </div>
          
          <div className="flex gap-1 bg-dark-800 p-1 rounded-lg border border-gray-700">
            {['ALL', 'PC', 'PS5'].map((platform) => (
              <button
                key={platform}
                onClick={() => setSelectedPlatform(platform as any)}
                className={`px-3 py-2 rounded-md text-sm font-bold transition ${
                  selectedPlatform === platform 
                    ? 'bg-neon-blue text-black' 
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                {platform}
              </button>
            ))}
          </div>
        </div>

        <button 
          onClick={onClose}
          className="p-3 bg-dark-800 rounded-full hover:bg-red-500 hover:text-white transition group border border-gray-700"
        >
          <X className="w-6 h-6 group-hover:rotate-90 transition duration-300" />
        </button>
      </div>

      {/* Grid */}
      <div className="flex-1 overflow-y-auto p-4 md:p-8">
        {filteredGames.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
            {filteredGames.map((game) => (
              <div 
                key={game.id} 
                onClick={() => onSelectGame(game)}
                className="group relative rounded-xl overflow-hidden cursor-pointer bg-dark-800 border border-transparent hover:border-neon-blue transition-all duration-300 hover:scale-105 shadow-lg"
              >
                <div className="aspect-[3/4] relative">
                  <img 
                    src={game.image} 
                    alt={game.title} 
                    className="w-full h-full object-cover" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent opacity-80"></div>
                  
                  <div className="absolute top-2 right-2 bg-black/60 backdrop-blur-md px-2 py-1 rounded text-xs text-yellow-400 font-bold flex items-center gap-1">
                    <Star className="w-3 h-3 fill-current" /> {game.rating}
                  </div>
                </div>

                <div className="absolute bottom-0 inset-x-0 p-4">
                  <h3 className="text-white font-bold leading-tight mb-2 truncate">{game.title}</h3>
                  <div className="flex flex-wrap gap-1">
                    {game.platform.slice(0, 2).map(p => (
                      <span key={p} className="text-[10px] px-1.5 py-0.5 bg-white/20 rounded text-white backdrop-blur-sm">
                        {p}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="absolute inset-0 bg-neon-blue/20 opacity-0 group-hover:opacity-100 transition duration-300 flex items-center justify-center backdrop-blur-[2px]">
                   <span className="bg-black text-neon-blue px-4 py-2 font-bold rounded-full border border-neon-blue transform translate-y-4 group-hover:translate-y-0 transition duration-300">
                     View Details
                   </span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="h-full flex flex-col items-center justify-center text-gray-500">
            <Search className="w-16 h-16 mb-4 opacity-20" />
            <p className="text-xl font-bold">No games found</p>
            <p>Try searching for something else or change filters.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default GameLibraryModal;