import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, Clock, Send, ArrowLeft, MessageSquare, Sparkles } from 'lucide-react';
import { useAuth } from './AuthContext';
import { capsuleService } from '../services/capsuleService';

export default function CreateCapsule() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [message, setMessage] = useState('');
  const [unlockDate, setUnlockDate] = useState('');
  const [unlockTime, setUnlockTime] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    const combinedDate = new Date(`${unlockDate}T${unlockTime}`);
    
    const newCapsule = {
      userEmail: user.email,
      message,
      unlockDate: combinedDate.toISOString(),
      label: 'Personal Memory'
    };

    capsuleService.createCapsule(newCapsule);
    
    // Simulate some "ritual" delay for premium feel
    setTimeout(() => {
      setIsSubmitting(false);
      navigate('/dashboard');
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-[#020617] text-slate-100 flex flex-col relative overflow-hidden">
      {/* Background Blurs */}
      <div className="absolute top-0 right-0 w-[40%] h-[40%] bg-indigo-600/10 blur-[120px] rounded-full px-4" />
      <div className="absolute bottom-0 left-0 w-[40%] h-[40%] bg-emerald-600/10 blur-[120px] rounded-full px-4" />

      <header className="relative z-10 p-6 flex items-center justify-between border-b border-white/5 bg-slate-950/20 backdrop-blur-md">
        <button 
          onClick={() => navigate('/dashboard')}
          className="p-2 hover:bg-white/5 rounded-xl transition-colors text-slate-400 hover:text-white"
        >
          <ArrowLeft size={24} />
        </button>
        <h1 className="text-xl font-bold tracking-tight text-white">Create New Capsule</h1>
        <div className="w-10 h-10" /> {/* Spacer */}
      </header>

      <main className="flex-1 flex items-center justify-center p-6 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-2xl"
        >
          <div className="glass-morphism p-8 rounded-[2.5rem] border border-white/10 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-8 opacity-10">
              <Sparkles size={120} className="text-indigo-500" />
            </div>

            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Message Section */}
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-indigo-600/20 rounded-lg text-indigo-400">
                    <MessageSquare size={20} />
                  </div>
                  <h2 className="text-lg font-bold text-white">Your Message</h2>
                </div>
                <textarea 
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Write something to your future self..."
                  className="w-full h-48 bg-slate-900/50 border border-slate-700 text-white p-6 rounded-3xl focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all placeholder:text-slate-600 resize-none leading-relaxed text-lg"
                />
              </div>

              {/* Temporal Locking Section */}
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-emerald-600/20 rounded-lg text-emerald-400">
                    <Clock size={20} />
                  </div>
                  <h2 className="text-lg font-bold text-white">Temporal Lock</h2>
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="relative group">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-500 group-focus-within:text-emerald-400">
                      <Calendar size={18} />
                    </div>
                    <input 
                      type="date" 
                      required
                      value={unlockDate}
                      onChange={(e) => setUnlockDate(e.target.value)}
                      className="w-full bg-slate-900/50 border border-slate-700 text-white pl-11 pr-4 py-4 rounded-2xl focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500 transition-all [color-scheme:dark]"
                    />
                  </div>
                  <div className="relative group">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-500 group-focus-within:text-emerald-400">
                      <Clock size={18} />
                    </div>
                    <input 
                      type="time" 
                      required
                      value={unlockTime}
                      onChange={(e) => setUnlockTime(e.target.value)}
                      className="w-full bg-slate-900/50 border border-slate-700 text-white pl-11 pr-4 py-4 rounded-2xl focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500 transition-all [color-scheme:dark]"
                    />
                  </div>
                </div>
                <p className="text-xs text-slate-500 italic ml-2">
                  * Once sealed, this message cannot be read until the specified time.
                </p>
              </div>

              {/* Submit Button */}
              <motion.button 
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-gradient-to-r from-indigo-600 to-indigo-500 hover:from-indigo-500 hover:to-indigo-400 disabled:opacity-50 text-white py-5 rounded-[2rem] flex items-center justify-center gap-3 font-bold text-lg shadow-xl shadow-indigo-600/20 transition-all group overflow-hidden relative"
              >
                {isSubmitting ? (
                  <div className="flex items-center gap-3 relative z-10">
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    <span>Sealing Archive...</span>
                  </div>
                ) : (
                  <div className="flex items-center gap-3 relative z-10">
                    <Send size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                    <span>Seal in Temporal Vault</span>
                  </div>
                )}
                
                <AnimatePresence>
                  {isSubmitting && (
                    <motion.div 
                      key="shimmer"
                      initial={{ left: '-100%' }}
                      animate={{ left: '100%' }}
                      transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
                      className="absolute inset-y-0 w-1/2 bg-white/20 skew-x-12 blur-xl"
                    />
                  )}
                </AnimatePresence>
              </motion.button>
            </form>
          </div>
        </motion.div>
      </main>
    </div>
  );
}
