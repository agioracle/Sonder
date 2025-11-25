import { motion } from 'framer-motion';
import { X, Heart, Sun, Hand } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useAppStore } from '../store/useAppStore';
import clsx from 'clsx';
import { bottleService } from '../services/bottleService';
import type { Bottle } from '../services/bottleService';

const PickupModal = () => {
  const setModal = useAppStore((state) => state.setModal);
  const [reacted, setReacted] = useState<string | null>(null);
  const [bottle, setBottle] = useState<Bottle | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBottle = async () => {
      try {
        const data = await bottleService.pickUpBottle();
        setBottle(data);
      } catch (error) {
        console.error("Failed to pick up bottle", error);
      } finally {
        setLoading(false);
      }
    };
    fetchBottle();
  }, []);

  const handleReaction = async (type: 'heart' | 'hug' | 'light') => {
    if (reacted || !bottle) return;
    setReacted(type);
    await bottleService.reactToBottle(bottle.id, type);
  };

  const formatTime = (timestamp: number) => {
    const diff = Date.now() - timestamp;
    const hours = Math.floor(diff / (1000 * 60 * 60));
    if (hours < 1) return 'Just now';
    if (hours > 24) return `${Math.floor(hours / 24)}d ago`;
    return `${hours}h ago`;
  };

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#050814]/80 backdrop-blur-md"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <motion.div
        className="glass-panel w-full max-w-lg rounded-[2rem] p-10 relative overflow-hidden min-h-[350px] flex flex-col justify-center border-[0.5px] border-white/10 shadow-[0_0_50px_rgba(0,0,0,0.5)]"
        initial={{ scale: 0.95, y: 20, opacity: 0 }}
        animate={{ scale: 1, y: 0, opacity: 1 }}
        exit={{ scale: 0.95, y: 20, opacity: 0 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
      >
        <button
          onClick={() => setModal('none')}
          className="absolute top-6 right-6 text-sonder-text/30 hover:text-sonder-text transition-colors duration-300 z-10"
        >
          <X size={20} strokeWidth={1.5} />
        </button>

        {loading ? (
          <div className="flex flex-col items-center gap-4 text-sonder-text/30">
             <div className="w-10 h-10 border-[0.5px] border-white/10 border-t-white/60 rounded-full animate-spin" />
             <p className="text-[10px] tracking-[0.3em] uppercase">Listening...</p>
          </div>
        ) : bottle ? (
          <>
            <div className="flex justify-between items-center mb-8 text-[10px] tracking-[0.2em] text-sonder-text/40 absolute top-8 left-10 right-10 uppercase font-light">
              <div className="flex items-center gap-2">
                 <span>{bottle.location}</span>
              </div>
              <span className="px-3 py-1 rounded-full bg-white/5 border border-white/5 text-sonder-text/60">
                {bottle.mood}
              </span>
            </div>

            <div className="mb-12 mt-12 min-h-[120px] flex items-center justify-center">
              <p className="text-2xl md:text-3xl font-serif leading-relaxed text-center text-sonder-text/90 drop-shadow-lg">
                {bottle.text}
              </p>
            </div>

            <div className="flex justify-between items-end mt-auto pt-8 border-t border-white/5">
              <div className="text-[10px] tracking-widest text-sonder-text/30 italic">
                {formatTime(bottle.createdAt)}
              </div>

              <div className="flex gap-8">
                <ReactionButton
                  icon={<Heart size={20} strokeWidth={1.5} />}
                  label="Warmth"
                  active={reacted === 'heart'}
                  onClick={() => handleReaction('heart')}
                />
                <ReactionButton
                  icon={<Hand size={20} className="rotate-45" strokeWidth={1.5} />}
                  label="Hug"
                  active={reacted === 'hug'}
                  onClick={() => handleReaction('hug')}
                />
                <ReactionButton
                  icon={<Sun size={20} strokeWidth={1.5} />}
                  label="Light"
                  active={reacted === 'light'}
                  onClick={() => handleReaction('light')}
                />
              </div>
            </div>
          </>
        ) : (
           <div className="text-center text-sonder-text/50">
             <p>The ocean is silent today.</p>
           </div>
        )}
      </motion.div>
    </motion.div>
  );
};

const ReactionButton = ({ icon, label, active, onClick }: { icon: React.ReactNode, label: string, active: boolean, onClick: () => void }) => (
  <button
    onClick={onClick}
    className="group flex flex-col items-center gap-3"
  >
    <div className={clsx(
      "p-3 rounded-full transition-all duration-500 border-[0.5px]",
      active
        ? "text-white bg-white/10 border-white/40 shadow-[0_0_15px_rgba(255,255,255,0.1)]"
        : "text-sonder-text/30 border-transparent group-hover:text-sonder-text/80 group-hover:bg-white/5 group-hover:border-white/20"
    )}>
      {icon}
    </div>
    <span className={clsx(
      "text-[9px] tracking-[0.2em] uppercase transition-colors duration-500",
      active ? "text-sonder-text/70" : "text-transparent group-hover:text-sonder-text/30"
    )}>{label}</span>
  </button>
);

export default PickupModal;
