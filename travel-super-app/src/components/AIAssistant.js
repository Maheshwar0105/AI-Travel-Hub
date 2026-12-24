import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, X, Send, MapPin, Calendar, Compass, CreditCard, ChevronDown, ChevronUp } from 'lucide-react';
import axios from 'axios';

const AIAssistant = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { sender: 'ai', text: 'Namaste! I am your AI Travel Planner. Tell me where you want to go or select one of the ideas below to generate a detailed itinerary instantly!', type: 'text' }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const chatEndRef = useRef(null);

  const suggestionChips = [
    "Plan 5 day Goa trip",
    "Best hotels in Hyderabad",
    "Budget trip to Kerala",
    "Suggest places near Delhi"
  ];

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  const handleSend = async (textToSend) => {
    const query = textToSend || input;
    if (!query.trim()) return;

    setMessages((prev) => [...prev, { sender: 'user', text: query, type: 'text' }]);
    if (!textToSend) setInput('');
    setLoading(true);

    try {
      const response = await axios.post('http://localhost:5000/api/ai/plan', { prompt: query });
      const data = response.data;
      
      setMessages((prev) => [
        ...prev,
        {
          sender: 'ai',
          type: 'itinerary',
          data: data
        }
      ]);
    } catch (err) {
      console.error(err);
      setMessages((prev) => [
        ...prev,
        { sender: 'ai', text: 'Oops! I encountered an error while planning. Please try again.', type: 'text' }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const ItineraryCard = ({ plan }) => {
    const [expandedDay, setExpandedDay] = useState(0);

    return (
      <div className="bg-white dark:bg-slate-900 rounded-xl p-4 border border-slate-200 dark:border-slate-800 shadow-lg text-slate-800 dark:text-slate-100 max-w-sm sm:max-w-md w-full">
        <div className="flex items-center gap-2 mb-3">
          <Sparkles className="w-5 h-5 text-amber-500 fill-amber-500" />
          <h3 className="font-extrabold text-sm text-blue-600 dark:text-blue-400 uppercase tracking-wider">AI Travel Itinerary</h3>
        </div>
        
        <h2 className="font-bold text-lg leading-tight mb-1">{plan.tripTitle}</h2>
        
        <div className="flex flex-wrap gap-2 text-xs mb-3 mt-2">
          <span className="bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-400 px-2 py-1 rounded-full font-semibold flex items-center gap-1">
            <Calendar className="w-3.5 h-3.5" /> {plan.duration}
          </span>
          <span className="bg-emerald-50 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 px-2 py-1 rounded-full font-semibold flex items-center gap-1">
            <CreditCard className="w-3.5 h-3.5" /> Est: ₹{plan.estimatedCost?.toLocaleString('en-IN')}
          </span>
          <span className="bg-purple-50 dark:bg-purple-950 text-purple-600 dark:text-purple-400 px-2 py-1 rounded-full font-semibold">
            Budget: {plan.budgetLevel}
          </span>
        </div>

        {/* Daily Itinerary breakdown */}
        <div className="space-y-2 max-h-60 overflow-y-auto mb-4 border-t border-slate-100 dark:border-slate-800 pt-3 pr-1">
          {plan.itinerary?.map((dayPlan, idx) => (
            <div key={idx} className="border border-slate-100 dark:border-slate-800 rounded-lg overflow-hidden">
              <button 
                onClick={() => setExpandedDay(expandedDay === idx ? -1 : idx)}
                className="w-full text-left px-3 py-2 flex justify-between items-center bg-slate-50 dark:bg-slate-800/40 hover:bg-slate-100 dark:hover:bg-slate-800/70 transition-colors font-bold text-xs"
              >
                <span>Day {dayPlan.day}: {dayPlan.title}</span>
                {expandedDay === idx ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
              </button>
              
              {expandedDay === idx && (
                <div className="p-3 bg-white dark:bg-slate-900 space-y-2 text-xs">
                  <div>
                    <h5 className="font-semibold text-blue-500 mb-1">Key Places:</h5>
                    <div className="flex flex-wrap gap-1">
                      {dayPlan.placesToVisit?.map((place, pIdx) => (
                        <span key={pIdx} className="bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded text-[10px] flex items-center gap-0.5">
                          <MapPin className="w-3 h-3 text-slate-500" /> {place}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <h5 className="font-semibold text-blue-500 mb-1">Activities:</h5>
                    <ul className="list-disc pl-4 space-y-1 text-slate-600 dark:text-slate-400">
                      {dayPlan.activities?.map((act, aIdx) => (
                        <li key={aIdx}>{act}</li>
                      ))}
                    </ul>
                  </div>
                  {dayPlan.mealSuggestions && (
                    <div className="text-[11px] text-slate-500 italic mt-1 border-t border-slate-100 dark:border-slate-800 pt-1">
                      🍴 {dayPlan.mealSuggestions}
                    </div>
                  )}
                  {dayPlan.tips && (
                    <div className="text-[10px] text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/20 p-2 rounded mt-2">
                      💡 {dayPlan.tips}
                    </div>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* AI Recommendations */}
        <div className="border-t border-slate-100 dark:border-slate-800 pt-3 text-xs space-y-2">
          {plan.recommendedHotels && plan.recommendedHotels.length > 0 && (
            <div>
              <span className="font-bold text-slate-500 block">Recommended Stays:</span>
              <p className="text-slate-600 dark:text-slate-400 mt-0.5">{plan.recommendedHotels.join(', ')}</p>
            </div>
          )}
          {plan.recommendedTransport && (
            <div>
              <span className="font-bold text-slate-500 block">Transport Option:</span>
              <p className="text-slate-600 dark:text-slate-400 mt-0.5">{plan.recommendedTransport}</p>
            </div>
          )}
        </div>
      </div>
    );
  };

  return (
    <>
      {/* Floating Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 w-14 h-14 bg-gradient-to-tr from-blue-600 to-indigo-600 text-white rounded-full shadow-2xl flex items-center justify-center cursor-pointer hover:scale-110 active:scale-95 transition-transform z-50 pulse-emerald"
        aria-label="Ask AI Assistant"
      >
        {isOpen ? <X className="w-6 h-6" /> : <Sparkles className="w-6 h-6 animate-pulse" />}
      </button>

      {/* Chat window panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.9 }}
            className="fixed bottom-24 right-6 w-96 max-w-[calc(100vw-2rem)] h-[550px] max-h-[80vh] glass rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 flex flex-col z-50 overflow-hidden"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-4 text-white flex justify-between items-center">
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-amber-300 fill-amber-300 animate-bounce" />
                <div>
                  <h3 className="font-bold text-sm">AI Travel Assistant</h3>
                  <span className="text-[10px] text-blue-100 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-ping"></span> Online
                  </span>
                </div>
              </div>
              <button onClick={() => setIsOpen(false)} className="text-white/80 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Chat Body */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50/50 dark:bg-slate-950/20">
              {messages.map((msg, idx) => (
                <div key={idx} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                  {msg.type === 'text' ? (
                    <div className={`max-w-[80%] rounded-2xl px-4 py-2 text-xs shadow-sm ${
                      msg.sender === 'user' 
                        ? 'bg-blue-600 text-white rounded-br-none' 
                        : 'bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-800 rounded-bl-none'
                    }`}>
                      {msg.text}
                    </div>
                  ) : (
                    <ItineraryCard plan={msg.data} />
                  )}
                </div>
              ))}
              
              {loading && (
                <div className="flex justify-start">
                  <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl rounded-bl-none px-4 py-3 text-xs flex items-center gap-2">
                    <Compass className="w-4 h-4 text-blue-500 animate-spin" />
                    <span>Planning custom itinerary, calculating rates...</span>
                  </div>
                </div>
              )}
              <div ref={chatEndRef} />
            </div>

            {/* Suggested Chips */}
            {messages.length === 1 && !loading && (
              <div className="px-4 py-2 bg-slate-100/50 dark:bg-slate-900/50 border-t border-slate-200/50 dark:border-slate-800/50">
                <span className="text-[10px] font-bold text-slate-400 block mb-1">SUGGESTIONS</span>
                <div className="flex flex-wrap gap-1.5">
                  {suggestionChips.map((chip, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleSend(chip)}
                      className="bg-white dark:bg-slate-800 hover:bg-blue-50 dark:hover:bg-blue-950 hover:text-blue-600 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 text-[11px] px-2.5 py-1 rounded-full text-left transition-all"
                    >
                      💡 {chip}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Input Bar */}
            <form 
              onSubmit={(e) => { e.preventDefault(); handleSend(); }} 
              className="p-3 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 flex gap-2"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask e.g. 'Plan 5 day Goa trip'..."
                className="flex-1 px-3 py-2 text-xs rounded-xl bg-slate-100 dark:bg-slate-800 border-0 focus:ring-2 focus:ring-blue-500 focus:outline-none dark:text-white"
                disabled={loading}
              />
              <button 
                type="submit"
                className="bg-blue-600 hover:bg-indigo-600 text-white p-2 rounded-xl flex items-center justify-center transition-all disabled:opacity-50"
                disabled={loading || !input.trim()}
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default AIAssistant;
