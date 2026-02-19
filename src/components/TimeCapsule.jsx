import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Lock, Unlock, Clock, Image as ImageIcon, LogOut, Sparkles, Shield, Info, Calendar, Plus, Trash2, ArrowRight } from 'lucide-react';
import { useAuth } from './AuthContext';
import { useNavigate } from 'react-router-dom';
import { capsuleService } from '../services/capsuleService';

export default function TimeCapsule() {
  const { user, logOut } = useAuth();
  const navigate = useNavigate();
  const [capsules, setCapsules] = useState([]);
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const fetchCapsules = () => {
      const data = capsuleService.getUserCapsules(user.email);
      setCapsules(data);
    };
    fetchCapsules();

    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, [user.email]);

  const handleDelete = (id) => {
    capsuleService.deleteCapsule(id);
    setCapsules(capsules.filter(c => c.id !== id));
  };

  const handleLogout = () => {
    logOut();
    navigate('/signin');
  };

  return (
    <div className="min-h-screen bg-[#020617] text-slate-100 flex flex-col font-sans overflow-hidden relative">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-[50%] h-[50%] bg-indigo-600/5 blur-[150px] rounded-full" />
        <div className="absolute bottom-0 left-0 w-[50%] h-[50%] bg-violet-600/5 blur-[150px] rounded-full" />
      </div>

      <header className="relative z-50 p-6 flex justify-between items-center bg-slate-950/20 backdrop-blur-md border-b border-white/5">
        <div className="flex items-center gap-4">
          <div className="p-2 bg-indigo-600/20 rounded-xl border border-indigo-500/20">
            <Shield className="text-indigo-400" size={24} />
          </div>
          <div>
            <h1 className="text-lg font-bold tracking-tight text-white leading-tight">Quantum Vault</h1>
            <p className="text-xs text-slate-500">{capsules.length} Active Capsules</p>
          </div>
        </div>

        <div className="flex items-center gap-6">
          <button 
            onClick={() => navigate('/create')}
            className="flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-bold rounded-xl transition-all shadow-lg shadow-indigo-600/20"
          >
            <Plus size={18} /> Create New
          </button>
          <button onClick={handleLogout} className="p-2 text-slate-400 hover:text-red-400 rounded-xl transition-all">
            <LogOut size={22} />
          </button>
        </div>
      </header>

      <main className="flex-1 p-8 relative z-10 overflow-y-auto">
        <div className="max-w-7xl mx-auto">
          {capsules.length === 0 ? (
            <div className="h-[70vh] flex flex-col items-center justify-center space-y-6">
              <div className="w-24 h-24 bg-slate-900 rounded-[2rem] border border-white/5 flex items-center justify-center text-slate-600">
                <Shield size={40} />
              </div>
              <div className="text-center">
                <h2 className="text-2xl font-bold text-white">Your Vault is Empty</h2>
                <p className="text-slate-500 mt-2">Start sending messages to the future.</p>
              </div>
              <button 
                onClick={() => navigate('/create')}
                className="px-8 py-3 bg-white text-slate-950 rounded-2xl font-bold hover:scale-105 transition-transform"
              >
                Create your first capsule
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {capsules.map((capsule) => (
                <CapsuleCard 
                  key={capsule.id} 
                  capsule={capsule} 
                  currentTime={currentTime}
                  onDelete={() => handleDelete(capsule.id)}
                />
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

const CapsuleCard = ({ capsule, currentTime, onDelete }) => {
  const unlockDate = React.useMemo(() => new Date(capsule.unlockDate), [capsule.unlockDate]);
  const isUnlocked = currentTime >= unlockDate;
  
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    if (isUnlocked) return;
    const diff = unlockDate - currentTime;
    setTimeLeft({
      days: Math.floor(diff / (1000 * 60 * 60 * 24)),
      hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((diff / 1000 / 60) % 60),
      seconds: Math.floor((diff / 1000) % 60),
    });
  }, [currentTime, isUnlocked, unlockDate]);

  return (
    <motion.div 
      layout
      className={`glass-morphism p-6 rounded-[2rem] border border-white/10 relative overflow-hidden group ${isUnlocked ? 'ring-2 ring-indigo-500/30 shadow-2xl shadow-indigo-500/10' : ''}`}
    >
      <div className="absolute top-4 right-4 z-20">
        <button 
          onClick={onDelete}
          className="p-2 text-slate-600 hover:text-red-400 transition-colors"
        >
          <Trash2 size={16} />
        </button>
      </div>

      <div className="flex flex-col h-full space-y-6">
        <div className="flex items-center justify-between">
          <div className={`p-3 rounded-2xl ${isUnlocked ? 'bg-indigo-600/20 text-indigo-400' : 'bg-slate-800 text-slate-500'}`}>
            {isUnlocked ? <Unlock size={24} /> : <Lock size={24} />}
          </div>
          <div className="text-right">
             <div className="text-[10px] text-slate-500 font-black uppercase tracking-widest">Target Orbit</div>
             <div className="text-xs font-bold text-slate-300">{new Date(capsule.unlockDate).toLocaleDateString()}</div>
          </div>
        </div>

        <div className="flex-1">
          {isUnlocked ? (
            <div className="space-y-4">
              <h3 className="text-xl font-bold text-white">Message Unlocked</h3>
              <p className="text-slate-400 italic leading-relaxed line-clamp-4">"{capsule.message}"</p>
            </div>
          ) : (
            <div className="space-y-4">
               <h3 className="text-xl font-bold text-slate-400">Locked Archive</h3>
               <div className="flex gap-2">
                 {['D', 'H', 'M', 'S'].map((u, i) => (
                   <div key={i} className="flex-1 bg-slate-900/50 rounded-xl p-2 border border-white/5 text-center">
                     <span className="block text-lg font-mono font-bold text-white">
                       {i === 0 && timeLeft.days.toString().padStart(2, '0')}
                       {i === 1 && timeLeft.hours.toString().padStart(2, '0')}
                       {i === 2 && timeLeft.minutes.toString().padStart(2, '0')}
                       {i === 3 && timeLeft.seconds.toString().padStart(2, '0')}
                     </span>
                     <span className="text-[8px] text-slate-600 font-black">{u}</span>
                   </div>
                 ))}
               </div>
            </div>
          )}
        </div>

        {isUnlocked && (
          <button className="w-full mt-4 py-3 bg-white/5 hover:bg-white/10 rounded-xl flex items-center justify-center gap-2 text-sm font-bold transition-all border border-white/5">
            View Full Archive <ArrowRight size={14} />
          </button>
        )}
      </div>
    </motion.div>
  );
};
