import React, { useState } from 'react';
import { TOURNAMENTS } from '../constants';
import { Tournament } from '../types';
import { Trophy, Calendar, Users, ArrowRight, CheckCircle } from 'lucide-react';
import TournamentRegistrationModal from './TournamentRegistrationModal';
import PaymentModal from './PaymentModal';

const TournamentsSection: React.FC = () => {
  const [selectedTournament, setSelectedTournament] = useState<Tournament | null>(null);
  const [showRegModal, setShowRegModal] = useState(false);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [registrationSuccess, setRegistrationSuccess] = useState(false);
  const [registeredTeam, setRegisteredTeam] = useState('');

  const handleRegisterClick = (t: Tournament) => {
    setSelectedTournament(t);
    setShowRegModal(true);
    setRegistrationSuccess(false);
  };

  const handleProceedToPay = (details: any) => {
    setRegisteredTeam(details.teamName);
    setShowRegModal(false);
    setShowPaymentModal(true);
  };

  const handlePaymentSuccess = () => {
    setShowPaymentModal(false);
    setRegistrationSuccess(true);
    // In a real app, we would save the registration data here
    setTimeout(() => {
      setRegistrationSuccess(false);
      setSelectedTournament(null);
    }, 5000);
  };

  return (
    <section className="py-20 bg-dark-800 border-t border-gray-800 relative">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
          <div>
            <h2 className="text-3xl md:text-5xl font-bold mb-4">
              UPCOMING <span className="text-yellow-500">TOURNAMENTS</span>
            </h2>
            <p className="text-gray-400">Prove your skills, win cash prizes, and earn glory.</p>
          </div>
          <button className="flex items-center gap-2 text-yellow-500 font-bold hover:text-yellow-400 transition">
            View All Events <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TOURNAMENTS.map((t) => (
            <div key={t.id} className="bg-dark-900 rounded-2xl overflow-hidden border border-gray-800 hover:border-yellow-500/50 transition-all group hover:-translate-y-2 duration-300 relative">
              <div className="h-48 overflow-hidden relative">
                <img src={t.image} alt={t.gameTitle} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition duration-500" />
                <div className="absolute top-4 right-4 bg-yellow-500 text-black font-bold px-3 py-1 rounded-full text-xs flex items-center gap-1">
                   <Trophy className="w-3 h-3" /> {t.prizePool}
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-bold text-white mb-4">{t.gameTitle}</h3>
                
                <div className="space-y-3 mb-6">
                  <div className="flex items-center gap-3 text-gray-400 text-sm">
                    <Calendar className="w-4 h-4 text-gray-500" />
                    <span>{t.date} @ {t.time}</span>
                  </div>
                  <div className="flex items-center gap-3 text-gray-400 text-sm">
                    <Users className="w-4 h-4 text-gray-500" />
                    <span>Entry: {t.entryFee}</span>
                  </div>
                  <div className="flex items-center gap-3 text-gray-400 text-sm">
                     <div className={`w-2 h-2 rounded-full ${t.spotsLeft < 5 ? 'bg-red-500 animate-pulse' : 'bg-green-500'}`}></div>
                     <span className={t.spotsLeft < 5 ? 'text-red-400' : 'text-gray-400'}>
                       {t.spotsLeft} spots remaining
                     </span>
                  </div>
                </div>

                <button 
                  onClick={() => handleRegisterClick(t)}
                  className="w-full py-3 bg-white/5 border border-gray-700 rounded-lg text-white font-bold hover:bg-yellow-500 hover:text-black hover:border-yellow-500 transition"
                >
                  Register Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Success Notification */}
      {registrationSuccess && (
        <div className="fixed top-24 right-4 z-[100] bg-dark-800 border border-green-500 p-4 rounded-xl shadow-2xl animate-fade-in flex items-center gap-4">
          <div className="bg-green-500/20 p-2 rounded-full">
            <CheckCircle className="text-green-500 w-6 h-6" />
          </div>
          <div>
            <h4 className="font-bold text-white">Registration Confirmed!</h4>
            <p className="text-sm text-gray-400">
              Good luck to <span className="text-yellow-500 font-bold">{registeredTeam}</span> for the tournament!
            </p>
          </div>
          <button onClick={() => setRegistrationSuccess(false)} className="text-gray-500 hover:text-white">
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Registration Modal */}
      {showRegModal && selectedTournament && (
        <TournamentRegistrationModal 
          tournament={selectedTournament}
          onClose={() => setShowRegModal(false)}
          onProceedToPay={handleProceedToPay}
        />
      )}

      {/* Payment Modal */}
      {showPaymentModal && selectedTournament && (
        <PaymentModal 
          amount={selectedTournament.entryFeeAmount}
          onClose={() => setShowPaymentModal(false)}
          onSuccess={handlePaymentSuccess}
        />
      )}
    </section>
  );
};

export default TournamentsSection;