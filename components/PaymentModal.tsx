import React, { useState } from 'react';
import { X, CreditCard, ShieldCheck, Loader2 } from 'lucide-react';

interface PaymentModalProps {
  amount: number;
  onClose: () => void;
  onSuccess: () => void;
}

const PaymentModal: React.FC<PaymentModalProps> = ({ amount, onClose, onSuccess }) => {
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState<'method' | 'card' | 'upi'>('method');

  const handlePay = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      onSuccess();
    }, 2000);
  };

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/90 backdrop-blur-md" onClick={onClose}></div>

      <div className="relative bg-dark-800 w-full max-w-md rounded-2xl border border-gray-700 shadow-2xl overflow-hidden animate-fade-in">
        <div className="p-6 border-b border-gray-700 flex justify-between items-center">
          <h3 className="text-xl font-bold text-white">Secure Payment</h3>
          <button onClick={onClose} className="text-gray-400 hover:text-white">
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="p-6">
          <div className="flex justify-between items-center mb-8">
            <span className="text-gray-400">Total Amount</span>
            <span className="text-2xl font-bold text-neon-green">₹{amount}.00</span>
          </div>

          {step === 'method' && (
            <div className="space-y-4">
              <button 
                onClick={() => setStep('upi')}
                className="w-full p-4 border border-gray-700 rounded-xl flex items-center gap-4 hover:border-neon-blue hover:bg-dark-700 transition group"
              >
                <div className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center group-hover:bg-neon-blue/20">
                  <ShieldCheck className="w-5 h-5 text-white" />
                </div>
                <div className="text-left">
                  <div className="font-bold text-white">UPI / QR Code</div>
                  <div className="text-xs text-gray-500">GPay, PhonePe, Paytm</div>
                </div>
              </button>
              
              <button 
                onClick={() => setStep('card')}
                className="w-full p-4 border border-gray-700 rounded-xl flex items-center gap-4 hover:border-neon-blue hover:bg-dark-700 transition group"
              >
                <div className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center group-hover:bg-neon-blue/20">
                  <CreditCard className="w-5 h-5 text-white" />
                </div>
                <div className="text-left">
                  <div className="font-bold text-white">Credit / Debit Card</div>
                  <div className="text-xs text-gray-500">Visa, Mastercard, Rupay</div>
                </div>
              </button>
            </div>
          )}

          {step === 'card' && (
            <div className="space-y-4">
              <input type="text" placeholder="Card Number" className="w-full bg-dark-900 border border-gray-700 rounded-lg p-3 text-white focus:border-neon-blue outline-none" />
              <div className="flex gap-4">
                <input type="text" placeholder="MM/YY" className="w-1/2 bg-dark-900 border border-gray-700 rounded-lg p-3 text-white focus:border-neon-blue outline-none" />
                <input type="text" placeholder="CVV" className="w-1/2 bg-dark-900 border border-gray-700 rounded-lg p-3 text-white focus:border-neon-blue outline-none" />
              </div>
              <input type="text" placeholder="Cardholder Name" className="w-full bg-dark-900 border border-gray-700 rounded-lg p-3 text-white focus:border-neon-blue outline-none" />
              
              <button 
                onClick={handlePay}
                disabled={loading}
                className="w-full py-3 bg-neon-blue text-black font-bold rounded-lg hover:bg-cyan-400 transition mt-4 flex justify-center items-center gap-2"
              >
                {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : `Pay ₹${amount}`}
              </button>
              
              <button onClick={() => setStep('method')} className="w-full text-sm text-gray-400 hover:text-white mt-2">Change Method</button>
            </div>
          )}
          
          {step === 'upi' && (
             <div className="text-center py-4">
               <div className="bg-white p-4 inline-block rounded-lg mb-4">
                 {/* Placeholder for QR Code */}
                 <div className="w-48 h-48 bg-gray-200 flex items-center justify-center text-black font-mono text-xs">
                   [ FAKE QR CODE ]
                 </div>
               </div>
               <p className="text-sm text-gray-400 mb-6">Scan with any UPI app to pay</p>
               <button 
                onClick={handlePay}
                disabled={loading}
                className="w-full py-3 bg-neon-blue text-black font-bold rounded-lg hover:bg-cyan-400 transition flex justify-center items-center gap-2"
              >
                {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Simulate Payment Success'}
              </button>
               <button onClick={() => setStep('method')} className="w-full text-sm text-gray-400 hover:text-white mt-4">Change Method</button>
             </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PaymentModal;