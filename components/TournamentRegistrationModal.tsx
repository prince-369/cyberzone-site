import React, { useState } from 'react';
import { Tournament } from '../types';
import { X, Trophy, Users, Mail, Phone, Gamepad2 } from 'lucide-react';

interface TournamentRegistrationModalProps {
  tournament: Tournament;
  onClose: () => void;
  onProceedToPay: (details: any) => void;
}

const TournamentRegistrationModal: React.FC<TournamentRegistrationModalProps> = ({ tournament, onClose, onProceedToPay }) => {
  const [formData, setFormData] = useState({
    teamName: '',
    captainName: '',
    email: '',
    phone: '',
    discordId: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onProceedToPay(formData);
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={onClose}></div>

      <div className="relative bg-dark-900 rounded-2xl w-full max-w-lg overflow-hidden shadow-2xl border border-yellow-500/30 animate-fade-in">
        {/* Header */}
        <div className="bg-gradient-to-r from-yellow-600/20 to-black p-6 border-b border-gray-800 flex justify-between items-center">
          <div>
            <h2 className="text-2xl font-black italic text-white flex items-center gap-2">
              <Trophy className="text-yellow-500 w-6 h-6" />
              REGISTER
            </h2>
            <p className="text-yellow-500/80 text-sm font-bold">{tournament.gameTitle}</p>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-full transition text-gray-400 hover:text-white">
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-gray-400 text-xs font-bold uppercase mb-2">
              {tournament.entryFee.includes('Team') ? 'Team Name' : 'In-Game Name (IGN)'}
            </label>
            <div className="relative">
              <Gamepad2 className="absolute left-3 top-3 text-gray-500 w-5 h-5" />
              <input
                type="text"
                name="teamName"
                required
                value={formData.teamName}
                onChange={handleChange}
                placeholder={tournament.entryFee.includes('Team') ? "e.g. Cyber Warriors" : "e.g. NoobMaster69"}
                className="w-full bg-dark-800 border border-gray-700 rounded-lg py-3 pl-10 pr-4 text-white focus:border-yellow-500 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-gray-400 text-xs font-bold uppercase mb-2">Captain / Player Name</label>
            <div className="relative">
              <Users className="absolute left-3 top-3 text-gray-500 w-5 h-5" />
              <input
                type="text"
                name="captainName"
                required
                value={formData.captainName}
                onChange={handleChange}
                placeholder="Full Name"
                className="w-full bg-dark-800 border border-gray-700 rounded-lg py-3 pl-10 pr-4 text-white focus:border-yellow-500 focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-gray-400 text-xs font-bold uppercase mb-2">Email</label>
              <div className="relative">
                <Mail className="absolute left-3 top-3 text-gray-500 w-5 h-5" />
                <input
                  type="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="name@email.com"
                  className="w-full bg-dark-800 border border-gray-700 rounded-lg py-3 pl-10 pr-4 text-white focus:border-yellow-500 focus:outline-none"
                />
              </div>
            </div>
            <div>
              <label className="block text-gray-400 text-xs font-bold uppercase mb-2">Phone</label>
              <div className="relative">
                <Phone className="absolute left-3 top-3 text-gray-500 w-5 h-5" />
                <input
                  type="tel"
                  name="phone"
                  required
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+91 98765..."
                  className="w-full bg-dark-800 border border-gray-700 rounded-lg py-3 pl-10 pr-4 text-white focus:border-yellow-500 focus:outline-none"
                />
              </div>
            </div>
          </div>

          <div className="bg-dark-800 p-4 rounded-lg flex justify-between items-center border border-gray-700 mt-4">
            <span className="text-gray-400 text-sm">Entry Fee</span>
            <span className="text-2xl font-bold text-yellow-500">₹{tournament.entryFeeAmount}</span>
          </div>

          <button
            type="submit"
            className="w-full py-4 bg-yellow-500 text-black font-bold rounded-lg hover:bg-yellow-400 transition mt-6 shadow-[0_0_20px_rgba(234,179,8,0.3)]"
          >
            Proceed to Payment
          </button>
        </form>
      </div>
    </div>
  );
};

export default TournamentRegistrationModal;