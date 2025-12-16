import React, { useState } from 'react';
import { STATIONS } from '../constants';
import { Monitor, Gamepad2, Clock, Calendar, CheckCircle, CreditCard } from 'lucide-react';
import PaymentModal from './PaymentModal';

const TIME_SLOTS = [
  "10:00 AM", "11:00 AM", "12:00 PM", "01:00 PM", 
  "02:00 PM", "03:00 PM", "04:00 PM", "05:00 PM", 
  "06:00 PM", "07:00 PM", "08:00 PM", "09:00 PM"
];

const BookingSystem: React.FC = () => {
  const [selectedDate, setSelectedDate] = useState<string>(new Date().toISOString().split('T')[0]);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [selectedStation, setSelectedStation] = useState<string | null>(null);
  const [step, setStep] = useState<number>(1);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleInitiatePayment = () => {
    setShowPaymentModal(true);
  };

  const handlePaymentSuccess = () => {
    setShowPaymentModal(false);
    setSuccess(true);
  };

  const getStationIcon = (type: string) => {
    switch (type) {
      case 'PC': return <Monitor className="w-6 h-6" />;
      case 'PS5': 
      case 'PS4': return <Gamepad2 className="w-6 h-6" />;
      default: return <Monitor className="w-6 h-6" />;
    }
  };

  const reset = () => {
    setSuccess(false);
    setStep(1);
    setSelectedTime(null);
    setSelectedStation(null);
  };

  if (success) {
    return (
      <div className="bg-dark-800 p-8 rounded-xl border border-neon-green/50 text-center animate-fade-in">
        <div className="flex justify-center mb-4">
          <CheckCircle className="w-16 h-16 text-neon-green" />
        </div>
        <h3 className="text-2xl font-bold text-white mb-2">Booking Confirmed!</h3>
        <p className="text-gray-400 mb-6">Your station has been reserved. Check your email for the QR code.</p>
        <button 
          onClick={reset}
          className="bg-neon-green text-black font-bold py-2 px-6 rounded hover:bg-green-400 transition"
        >
          Book Another
        </button>
      </div>
    );
  }

  return (
    <>
      <div className="bg-dark-800/80 backdrop-blur-md rounded-2xl p-6 border border-gray-700 shadow-2xl">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold text-white flex items-center gap-2">
            <Clock className="text-neon-blue" />
            Reserve Your Station
          </h2>
          <div className="flex gap-2">
            <span className={`h-2 w-8 rounded-full ${step >= 1 ? 'bg-neon-blue' : 'bg-gray-700'}`}></span>
            <span className={`h-2 w-8 rounded-full ${step >= 2 ? 'bg-neon-blue' : 'bg-gray-700'}`}></span>
            <span className={`h-2 w-8 rounded-full ${step >= 3 ? 'bg-neon-blue' : 'bg-gray-700'}`}></span>
          </div>
        </div>

        {step === 1 && (
          <div className="space-y-6 animate-fade-in">
            <div>
              <label className="block text-gray-400 mb-2 font-mono text-sm">SELECT DATE</label>
              <div className="relative">
                <Calendar className="absolute left-3 top-3 text-neon-blue w-5 h-5" />
                <input 
                  type="date" 
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  className="w-full bg-dark-900 text-white border border-gray-700 rounded-lg py-3 pl-12 pr-4 focus:border-neon-blue focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-gray-400 mb-2 font-mono text-sm">SELECT TIME SLOT</label>
              <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
                {TIME_SLOTS.map((time) => (
                  <button
                    key={time}
                    onClick={() => setSelectedTime(time)}
                    className={`py-2 px-3 rounded text-sm font-medium transition-all ${
                      selectedTime === time 
                        ? 'bg-neon-blue text-black shadow-[0_0_10px_#00f3ff]' 
                        : 'bg-dark-900 text-gray-300 hover:bg-gray-700'
                    }`}
                  >
                    {time}
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-4 flex justify-end">
              <button 
                disabled={!selectedTime}
                onClick={() => setStep(2)}
                className="bg-white text-black font-bold py-3 px-8 rounded hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed transition"
              >
                Next: Select Station
              </button>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-6 animate-fade-in">
            <p className="text-gray-400">Showing availability for <span className="text-neon-blue">{selectedDate}</span> at <span className="text-neon-blue">{selectedTime}</span></p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {STATIONS.map((station) => (
                <button
                  key={station.id}
                  disabled={station.status !== 'available'}
                  onClick={() => setSelectedStation(station.id)}
                  className={`relative p-4 rounded-xl border-2 flex items-center gap-4 transition-all group ${
                    selectedStation === station.id 
                      ? 'border-neon-blue bg-neon-blue/10' 
                      : station.status === 'available'
                        ? 'border-gray-700 bg-dark-900 hover:border-gray-500'
                        : 'border-red-900/50 bg-red-900/10 cursor-not-allowed opacity-60'
                  }`}
                >
                  <div className={`p-3 rounded-full ${
                    selectedStation === station.id ? 'bg-neon-blue text-black' : 'bg-gray-800 text-gray-400'
                  }`}>
                    {getStationIcon(station.type)}
                  </div>
                  <div className="text-left">
                    <h4 className="font-bold text-white">{station.name}</h4>
                    <div className="flex items-center gap-2 mt-1">
                      <span className={`w-2 h-2 rounded-full ${
                        station.status === 'available' ? 'bg-neon-green' : station.status === 'maintenance' ? 'bg-yellow-500' : 'bg-red-500'
                      }`}></span>
                      <span className="text-xs text-gray-400 uppercase">{station.status}</span>
                    </div>
                  </div>
                </button>
              ))}
            </div>

            <div className="pt-4 flex justify-between">
              <button 
                onClick={() => setStep(1)}
                className="text-gray-400 hover:text-white transition"
              >
                Back
              </button>
              <button 
                disabled={!selectedStation}
                onClick={() => setStep(3)}
                className="bg-white text-black font-bold py-3 px-8 rounded hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed transition"
              >
                Next: Payment
              </button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-6 animate-fade-in">
            <div className="bg-dark-900 p-6 rounded-xl border border-gray-700">
              <h3 className="text-xl font-bold mb-4">Booking Summary</h3>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between border-b border-gray-800 pb-2">
                  <span className="text-gray-400">Date</span>
                  <span className="text-white">{selectedDate}</span>
                </div>
                <div className="flex justify-between border-b border-gray-800 pb-2">
                  <span className="text-gray-400">Time</span>
                  <span className="text-white">{selectedTime}</span>
                </div>
                <div className="flex justify-between border-b border-gray-800 pb-2">
                  <span className="text-gray-400">Station</span>
                  <span className="text-white">
                    {STATIONS.find(s => s.id === selectedStation)?.name}
                  </span>
                </div>
                <div className="flex justify-between pt-2">
                  <span className="text-gray-400 text-lg">Total</span>
                  <span className="text-neon-green text-xl font-bold font-mono">₹100.00</span>
                </div>
              </div>
            </div>

            <div className="pt-4 flex justify-between">
               <button 
                onClick={() => setStep(2)}
                className="text-gray-400 hover:text-white transition"
              >
                Back
              </button>
              <button 
                onClick={handleInitiatePayment}
                className="bg-neon-purple text-white font-bold py-3 px-8 rounded shadow-[0_0_15px_#bc13fe] hover:bg-purple-600 transition w-full ml-4 flex justify-center items-center gap-2"
              >
                <CreditCard className="w-5 h-5" />
                Proceed to Pay
              </button>
            </div>
          </div>
        )}
      </div>

      {showPaymentModal && (
        <PaymentModal 
          amount={100} 
          onClose={() => setShowPaymentModal(false)} 
          onSuccess={handlePaymentSuccess} 
        />
      )}
    </>
  );
};

export default BookingSystem;