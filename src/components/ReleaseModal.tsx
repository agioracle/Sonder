import { motion } from 'framer-motion';
import { X } from 'lucide-react';
import { useState } from 'react';
import { useAppStore } from '../store/useAppStore';
import clsx from 'clsx';
import { bottleService } from '../services/bottleService';

const MOODS = ['Hopeful', 'Melancholy', 'Grateful', 'Anxious'];

const ReleaseModal = () => {
  const setModal = useAppStore((state) => state.setModal);
  const [text, setText] = useState('');
  const [selectedMood, setSelectedMood] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleRelease = async () => {
    if (!text.trim() || !selectedMood) return;

    setIsSubmitting(true);
    try {
      await bottleService.castBottle(text, selectedMood);
      console.log('Bottle released:', { text, mood: selectedMood });
    } catch (error) {
      console.error("Failed to release bottle", error);
    } finally {
      setIsSubmitting(false);
      setModal('none');
    }
  };

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#050814]/80 backdrop-blur-md"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <motion.div
        className="glass-panel w-full max-w-lg rounded-[2rem] p-10 relative overflow-hidden border-[0.5px] border-white/10 shadow-[0_0_50px_rgba(0,0,0,0.5)]"
        initial={{ scale: 0.95, y: 20, opacity: 0 }}
        animate={{ scale: 1, y: 0, opacity: 1 }}
        exit={{ scale: 0.95, y: 20, opacity: 0 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
      >
        <button
          onClick={() => setModal('none')}
          className="absolute top-6 right-6 text-sonder-text/30 hover:text-sonder-text transition-colors duration-300"
        >
          <X size={20} strokeWidth={1.5} />
        </button>

        <div className="text-center mb-10">
          <h3 className="text-xl font-serif tracking-[0.2em] text-sonder-text/90 mb-3">CAST A BOTTLE</h3>
          <p className="text-[10px] tracking-[0.3em] text-sonder-text/40 uppercase font-light">Your words will drift anonymously.</p>
        </div>

        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Write what weighs on your heart..."
          className="w-full h-48 bg-transparent border-none resize-none text-xl font-serif leading-relaxed text-sonder-text/90 placeholder:text-sonder-text/20 focus:ring-0 p-0 mb-10 text-center selection:bg-white/20"
        />

        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {MOODS.map((mood) => (
            <button
              key={mood}
              onClick={() => setSelectedMood(mood)}
              className={clsx(
                "px-5 py-2 rounded-full text-[10px] tracking-[0.2em] border transition-all duration-500 uppercase",
                selectedMood === mood
                  ? "bg-white/10 border-white/30 text-white shadow-[0_0_15px_rgba(255,255,255,0.05)]"
                  : "bg-transparent border-white/5 text-sonder-text/40 hover:border-white/20 hover:text-sonder-text/70"
              )}
            >
              {mood}
            </button>
          ))}
        </div>

        <button
          onClick={handleRelease}
          disabled={!text.trim() || !selectedMood || isSubmitting}
          className={clsx(
            "w-full py-4 rounded-full text-xs tracking-[0.3em] font-light uppercase transition-all duration-700 border",
            !text.trim() || !selectedMood || isSubmitting
              ? "bg-transparent border-white/5 text-white/10 cursor-not-allowed"
              : "bg-white/5 border-white/20 text-white/90 hover:bg-white/10 hover:border-white/40 hover:shadow-[0_0_20px_rgba(255,255,255,0.1)]"
          )}
        >
          {isSubmitting ? 'Releasing...' : 'Release Into The Ocean'}
        </button>
      </motion.div>
    </motion.div>
  );
};

export default ReleaseModal;
