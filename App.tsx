import React, { useState, useRef, useEffect } from 'react';
import { GAMES, HARDWARE, PRICING, MEMBERSHIP_TIERS, FAQS } from './constants';
import { Game, Hardware } from './types';
import BookingSystem from './components/BookingSystem';
import GameDetailsModal from './components/GameDetailsModal';
import HardwareModal from './components/HardwareModal';
import GameLibraryModal from './components/GameLibraryModal';
import TournamentsSection from './components/TournamentsSection';
import { getGameRecommendation } from './services/geminiService';
import { 
  Cpu, 
  MapPin, 
  Phone, 
  MessageSquare, 
  Send, 
  X,
  Menu,
  ChevronRight,
  Star,
  Zap,
  Bot,
  Crown,
  HelpCircle,
  ChevronDown,
  ChevronUp
} from 'lucide-react';

const App: React.FC = () => {
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [chatMessage, setChatMessage] = useState('');
  const [chatHistory, setChatHistory] = useState<{role: 'user' | 'ai', text: string}[]>([
    { role: 'ai', text: 'Hey gamer! Need a recommendation or help booking?' }
  ]);
  const [isAiThinking, setIsAiThinking] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  // Modals State
  const [selectedGame, setSelectedGame] = useState<Game | null>(null);
  const [selectedHardware, setSelectedHardware] = useState<Hardware | null>(null);
  const [isLibraryOpen, setIsLibraryOpen] = useState(false);
  
  // FAQ State
  const [openFAQ, setOpenFAQ] = useState<number | null>(null);

  const chatEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [chatHistory, isChatOpen]);

  const handleSendMessage = async () => {
    if (!chatMessage.trim()) return;
    
    const userMsg = chatMessage;
    setChatHistory(prev => [...prev, { role: 'user', text: userMsg }]);
    setChatMessage('');
    setIsAiThinking(true);

    const response = await getGameRecommendation(userMsg);
    
    setChatHistory(prev => [...prev, { role: 'ai', text: response }]);
    setIsAiThinking(false);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSendMessage();
    }
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setMobileMenuOpen(false);
  };

  const handleSelectPlan = (planTitle: string) => {
    scrollToSection('booking');
    alert(`You selected the ${planTitle}. Please reserve your slot below.`);
  };

  return (
    <div className="min-h-screen bg-dark-900 text-white font-sans selection:bg-neon-purple selection:text-white overflow-x-hidden">
      
      {/* Navbar */}
      <nav className="fixed top-0 w-full z-50 bg-black/50 backdrop-blur-lg border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <div className="flex items-center gap-2 cursor-pointer" onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}>
              <Zap className="text-neon-blue w-8 h-8" />
              <span className="text-2xl font-black tracking-tighter italic bg-clip-text text-transparent bg-gradient-to-r from-neon-blue to-neon-purple">
                CYBERZONE
              </span>
            </div>
            
            <div className="hidden md:flex items-center space-x-8">
              {['Games', 'Hardware', 'Pricing', 'Booking'].map((item) => (
                <button 
                  key={item} 
                  onClick={() => scrollToSection(item.toLowerCase())}
                  className="text-gray-300 hover:text-neon-blue transition font-medium uppercase text-sm tracking-widest"
                >
                  {item}
                </button>
              ))}
            </div>

            <button 
              className="md:hidden text-white"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              <Menu />
            </button>
          </div>
        </div>
        
        {/* Mobile Menu */}
        {mobileMenuOpen && (
           <div className="md:hidden bg-dark-800 border-b border-white/10 absolute w-full z-50">
             {['Games', 'Hardware', 'Pricing', 'Booking'].map((item) => (
                <button 
                  key={item} 
                  onClick={() => scrollToSection(item.toLowerCase())}
                  className="block w-full text-left px-4 py-3 text-gray-300 hover:bg-dark-700 hover:text-neon-blue uppercase text-sm tracking-widest"
                >
                  {item}
                </button>
              ))}
           </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=2070" 
            alt="Gaming Setup" 
            className="w-full h-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-dark-900 via-dark-900/80 to-transparent"></div>
          <div className="absolute inset-0 cyber-grid"></div>
        </div>

        <div className="relative z-10 text-center max-w-4xl px-4 mt-16 animate-fade-in-up">
          <div className="inline-block px-3 py-1 mb-4 border border-neon-green/30 rounded-full bg-neon-green/10 text-neon-green text-xs font-bold tracking-widest uppercase animate-pulse">
            RTX 5070 Available Now
          </div>
          <h1 className="text-5xl md:text-8xl font-black mb-6 leading-tight">
            LEVEL UP <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-blue to-neon-purple">YOUR REALITY</span>
          </h1>
          <p className="text-gray-300 text-lg md:text-xl mb-8 max-w-2xl mx-auto">
            Experience gaming like never before. High-end rigs, next-gen consoles, and an immersive atmosphere designed for champions.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={() => scrollToSection('booking')}
              className="px-8 py-4 bg-neon-blue text-black font-bold uppercase tracking-wide rounded-sm hover:bg-cyan-400 transition shadow-[0_0_20px_rgba(0,243,255,0.4)]"
            >
              Book a Seat
            </button>
            <button 
              onClick={() => setIsLibraryOpen(true)}
              className="px-8 py-4 border border-white text-white font-bold uppercase tracking-wide rounded-sm hover:bg-white hover:text-black transition"
            >
              View Library
            </button>
          </div>
        </div>
      </section>

      {/* Hardware Section */}
      <section id="hardware" className="py-20 bg-dark-900">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">ELITE <span className="text-neon-purple">GEAR</span></h2>
            <p className="text-gray-400">Powered by the latest tech for zero lag and maximum fps.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {HARDWARE.map((item) => (
              <div 
                key={item.id} 
                onClick={() => setSelectedHardware(item)}
                className="group relative overflow-hidden rounded-xl bg-dark-800 border border-gray-800 hover:border-neon-purple transition-all duration-300 cursor-pointer hover:shadow-[0_0_20px_rgba(188,19,254,0.2)]"
              >
                <div className="aspect-video overflow-hidden">
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover group-hover:scale-110 transition duration-500" />
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition flex items-center justify-center">
                    <span className="px-4 py-2 border border-white text-white font-bold uppercase tracking-wider">View Specs</span>
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-xl font-bold">{item.name}</h3>
                    <Cpu className="text-neon-purple w-5 h-5" />
                  </div>
                  <p className="text-gray-400 text-sm">{item.specs}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Games Section */}
      <section id="games" className="py-20 bg-dark-800 relative">
        <div className="absolute top-0 left-0 w-full h-20 bg-gradient-to-b from-dark-900 to-transparent"></div>
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl md:text-5xl font-bold">GAME <span className="text-neon-blue">LIBRARY</span></h2>
              <p className="text-gray-400 mt-2">AAA Titles installed and ready to play.</p>
            </div>
            <button 
              onClick={() => setIsLibraryOpen(true)}
              className="hidden md:flex items-center gap-2 text-neon-blue font-bold hover:underline"
            >
              View All Games <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {GAMES.slice(0, 6).map((game) => (
              <div 
                key={game.id} 
                onClick={() => setSelectedGame(game)}
                className="group relative rounded-lg overflow-hidden cursor-pointer shadow-lg hover:shadow-neon-blue/20 transition-all"
              >
                <img src={game.image} alt={game.title} className="w-full h-[300px] object-cover transition duration-300 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-90"></div>
                
                {/* Overlay on Hover */}
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition duration-300 flex items-center justify-center">
                  <span className="bg-neon-blue text-black font-bold px-3 py-1 rounded-sm uppercase text-xs">Details</span>
                </div>

                <div className="absolute bottom-0 left-0 p-4 w-full">
                   <h3 className="font-bold text-white leading-tight truncate">{game.title}</h3>
                   <div className="flex items-center justify-between mt-2">
                     <div className="flex items-center gap-1 text-yellow-400 text-xs">
                       <Star className="w-3 h-3 fill-current" /> {game.rating}
                     </div>
                   </div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-8 flex justify-center md:hidden">
            <button 
              onClick={() => setIsLibraryOpen(true)}
              className="px-6 py-3 bg-dark-700 border border-gray-600 rounded-lg text-white font-bold"
            >
              View Full Library
            </button>
          </div>
        </div>
      </section>

      {/* Tournaments Section */}
      <TournamentsSection />

      {/* Pricing Section */}
      <section id="pricing" className="py-20 bg-dark-900">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl md:text-5xl font-bold text-center mb-16">CHOOSE YOUR <span className="text-neon-green">PLAN</span></h2>
          
          {/* Pay Per Play */}
          <div className="mb-20">
            <h3 className="text-2xl font-bold text-gray-400 mb-8 border-l-4 border-neon-blue pl-4">CASUAL & DAY PASSES</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              {PRICING.map((plan) => (
                <div 
                  key={plan.id} 
                  className={`relative p-8 rounded-2xl border transition-all duration-300 ${
                    plan.recommended 
                      ? 'bg-dark-800 border-neon-green shadow-[0_0_30px_rgba(10,255,0,0.1)] scale-105 z-10 hover:shadow-[0_0_50px_rgba(10,255,0,0.2)]' 
                      : 'bg-dark-800/50 border-gray-800 hover:border-gray-600 hover:bg-dark-800'
                  }`}
                >
                  {plan.recommended && (
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-neon-green text-black text-xs font-bold px-4 py-1 rounded-full uppercase">
                      Most Popular
                    </div>
                  )}
                  <h3 className="text-xl font-bold text-gray-300 mb-2">{plan.title}</h3>
                  <div className="flex items-baseline gap-1 mb-6">
                    <span className="text-4xl font-bold text-white">₹{plan.price}</span>
                    <span className="text-sm text-gray-500">{plan.duration}</span>
                  </div>
                  <ul className="space-y-4 mb-8">
                    {plan.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center gap-3 text-sm text-gray-400">
                        <Zap className={`w-4 h-4 ${plan.recommended ? 'text-neon-green' : 'text-gray-600'}`} />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <button 
                    onClick={() => handleSelectPlan(plan.title)}
                    className={`w-full py-3 rounded-lg font-bold transition ${
                    plan.recommended 
                      ? 'bg-neon-green text-black hover:bg-green-400' 
                      : 'bg-white/10 text-white hover:bg-white/20'
                  }`}>
                    Select Plan
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Membership Tiers */}
          <div>
            <div className="flex items-center gap-4 mb-8">
               <h3 className="text-2xl font-bold text-gray-400 border-l-4 border-neon-purple pl-4">MONTHLY MEMBERSHIPS</h3>
               <span className="px-3 py-1 bg-neon-purple/20 text-neon-purple text-xs font-bold rounded-full uppercase border border-neon-purple/50">Best Value</span>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              {MEMBERSHIP_TIERS.map((plan) => (
                <div 
                  key={plan.id} 
                  className={`relative p-8 rounded-2xl border transition-all duration-300 flex flex-col ${
                    plan.recommended 
                      ? 'bg-gradient-to-b from-dark-800 to-dark-900 border-neon-purple shadow-[0_0_30px_rgba(188,19,254,0.15)] scale-105 z-10' 
                      : 'bg-dark-800/30 border-gray-800 hover:border-gray-600'
                  }`}
                >
                  {plan.recommended && (
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-neon-purple text-white text-xs font-bold px-4 py-1 rounded-full uppercase flex items-center gap-1">
                      <Crown className="w-3 h-3" /> Recommended
                    </div>
                  )}
                  <h3 className="text-xl font-bold text-white mb-2 flex items-center gap-2">
                    {plan.title}
                    {plan.title.includes('Platinum') && <Crown className="w-5 h-5 text-yellow-400" />}
                  </h3>
                  <div className="flex items-baseline gap-1 mb-6">
                    <span className="text-4xl font-bold text-neon-blue">₹{plan.price}</span>
                    <span className="text-sm text-gray-500">{plan.duration}</span>
                  </div>
                  <ul className="space-y-4 mb-8 flex-1">
                    {plan.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center gap-3 text-sm text-gray-300">
                        <div className={`w-1.5 h-1.5 rounded-full ${plan.recommended ? 'bg-neon-purple' : 'bg-gray-600'}`}></div>
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <button 
                    onClick={() => handleSelectPlan(plan.title)}
                    className={`w-full py-3 rounded-lg font-bold transition border ${
                    plan.recommended 
                      ? 'bg-neon-purple border-neon-purple text-white hover:bg-purple-600' 
                      : 'bg-transparent border-gray-600 text-gray-300 hover:border-white hover:text-white'
                  }`}>
                    Join {plan.title.split(' ')[0]}
                  </button>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* Booking Section */}
      <section id="booking" className="py-20 bg-[url('https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&q=80&w=2071')] bg-cover bg-fixed relative">
        <div className="absolute inset-0 bg-dark-900/90"></div>
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <BookingSystem />
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-dark-800">
         <div className="max-w-3xl mx-auto px-4">
           <div className="text-center mb-12">
             <HelpCircle className="w-10 h-10 text-gray-500 mx-auto mb-4" />
             <h2 className="text-3xl font-bold text-white">FREQUENTLY ASKED <span className="text-neon-blue">QUESTIONS</span></h2>
           </div>
           
           <div className="space-y-4">
             {FAQS.map((faq, idx) => (
               <div key={idx} className="bg-dark-900 rounded-lg border border-gray-800 overflow-hidden">
                 <button 
                   onClick={() => setOpenFAQ(openFAQ === idx ? null : idx)}
                   className="w-full flex justify-between items-center p-4 text-left font-bold text-gray-200 hover:bg-dark-800 transition"
                 >
                   {faq.question}
                   {openFAQ === idx ? <ChevronUp className="w-5 h-5 text-neon-blue" /> : <ChevronDown className="w-5 h-5 text-gray-500" />}
                 </button>
                 {openFAQ === idx && (
                   <div className="p-4 pt-0 text-gray-400 text-sm leading-relaxed border-t border-gray-800/50">
                     {faq.answer}
                   </div>
                 )}
               </div>
             ))}
           </div>
         </div>
      </section>

      {/* Footer */}
      <footer className="bg-black py-12 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Zap className="text-neon-blue w-6 h-6" />
              <span className="text-xl font-bold italic text-white">CYBERZONE</span>
            </div>
            <p className="text-gray-500 text-sm max-w-xs">
              The ultimate destination for gamers. Open 24/7. High-speed internet. Snacks & Drinks.
            </p>
          </div>
          
          <div className="flex gap-8">
            <div className="text-center md:text-right">
              <h4 className="text-white font-bold mb-2 flex items-center justify-center md:justify-end gap-2">
                <MapPin className="w-4 h-4 text-neon-purple" /> Location
              </h4>
              <p className="text-gray-500 text-sm">Sector 5, Tech City<br/>Mumbai, India</p>
            </div>
            <div className="text-center md:text-right">
              <h4 className="text-white font-bold mb-2 flex items-center justify-center md:justify-end gap-2">
                <Phone className="w-4 h-4 text-neon-purple" /> Contact
              </h4>
              <p className="text-gray-500 text-sm">+91 98765 43210<br/>support@cyberzone.com</p>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 mt-8 pt-8 border-t border-gray-900 text-center text-gray-700 text-xs">
          © 2024 CyberZone Gaming Lounge. All rights reserved.
        </div>
      </footer>

      {/* AI Chat Widget */}
      <div className="fixed bottom-6 right-6 z-40">
        {!isChatOpen && (
          <button 
            onClick={() => setIsChatOpen(true)}
            className="bg-neon-blue hover:bg-cyan-400 text-black p-4 rounded-full shadow-[0_0_20px_rgba(0,243,255,0.5)] transition-all transform hover:scale-110 flex items-center gap-2 font-bold"
          >
            <MessageSquare className="w-6 h-6" />
            <span className="hidden sm:inline">Ask AI</span>
          </button>
        )}

        {isChatOpen && (
          <div className="bg-dark-800 border border-gray-700 rounded-2xl w-[90vw] sm:w-96 shadow-2xl overflow-hidden flex flex-col max-h-[600px] animate-fade-in-up">
            {/* Chat Header */}
            <div className="bg-gradient-to-r from-neon-blue/20 to-neon-purple/20 p-4 border-b border-gray-700 flex justify-between items-center">
              <div className="flex items-center gap-2">
                <Bot className="text-neon-blue w-6 h-6" />
                <h3 className="font-bold text-white">Cyber Assistant</h3>
              </div>
              <button 
                onClick={() => setIsChatOpen(false)}
                className="text-gray-400 hover:text-white transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Chat Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 h-80 bg-dark-900/50">
              {chatHistory.map((msg, idx) => (
                <div 
                  key={idx} 
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div 
                    className={`max-w-[85%] p-3 rounded-lg text-sm ${
                      msg.role === 'user' 
                        ? 'bg-neon-blue text-black font-medium rounded-tr-none' 
                        : 'bg-dark-700 text-gray-200 border border-gray-700 rounded-tl-none'
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}
              {isAiThinking && (
                <div className="flex justify-start">
                  <div className="bg-dark-700 text-gray-400 p-3 rounded-lg text-xs italic border border-gray-700 rounded-tl-none flex gap-2 items-center">
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-100"></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-200"></div>
                  </div>
                </div>
              )}
              <div ref={chatEndRef} />
            </div>

            {/* Chat Input */}
            <div className="p-4 bg-dark-800 border-t border-gray-700">
              <div className="flex gap-2">
                <input 
                  type="text" 
                  value={chatMessage}
                  onChange={(e) => setChatMessage(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Ask about games or PCs..."
                  className="flex-1 bg-dark-900 border border-gray-700 rounded-lg px-4 py-2 text-sm focus:outline-none focus:border-neon-blue text-white"
                />
                <button 
                  onClick={handleSendMessage}
                  disabled={!chatMessage.trim() || isAiThinking}
                  className="bg-neon-purple text-white p-2 rounded-lg hover:bg-purple-600 transition disabled:opacity-50"
                >
                  <Send className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Modals */}
      {selectedGame && (
        <GameDetailsModal 
          game={selectedGame} 
          onClose={() => setSelectedGame(null)} 
          onBookNow={() => scrollToSection('booking')}
        />
      )}

      {selectedHardware && (
        <HardwareModal 
          hardware={selectedHardware} 
          onClose={() => setSelectedHardware(null)} 
          onBookNow={() => scrollToSection('booking')}
        />
      )}

      {isLibraryOpen && (
        <GameLibraryModal 
          onClose={() => setIsLibraryOpen(false)}
          onSelectGame={(game) => {
            setSelectedGame(game);
            setIsLibraryOpen(false);
          }}
        />
      )}

    </div>
  );
};

export default App;