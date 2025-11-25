import { motion, AnimatePresence } from 'framer-motion';
import { Volume2, VolumeX, PenLine, Waves } from 'lucide-react';
import { useAppStore } from '../store/useAppStore';
import ReleaseModal from './ReleaseModal';
import PickupModal from './PickupModal';

const MainView = () => {
  const modal = useAppStore((state) => state.modal);
  const setModal = useAppStore((state) => state.setModal);
  const isMuted = useAppStore((state) => state.isMuted);
  const toggleMute = useAppStore((state) => state.toggleMute);

  return (
    <>
      <motion.div
        className="absolute inset-0 flex flex-col z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 2 }}
      >
        {/* Header */}
        <header className="p-10 w-full flex justify-between items-start">
          <div className="flex-1 flex flex-col items-center mt-8">
            <h2 className="text-4xl font-serif tracking-[0.2em] mb-3 text-sonder-text/90 drop-shadow-lg">THE DRIFT</h2>
            <p className="text-[10px] tracking-[0.3em] text-sonder-text/40 uppercase font-light">1,240 Souls Drifted Today</p>
          </div>

          <button
            onClick={toggleMute}
            className="absolute top-8 right-8 p-4 rounded-full hover:bg-white/5 transition-all duration-500 text-sonder-text/50 hover:text-sonder-text border border-transparent hover:border-white/10"
          >
            {isMuted ? <VolumeX size={18} strokeWidth={1.5} /> : <Volume2 size={18} strokeWidth={1.5} />}
          </button>
        </header>

        {/* Main Content Area (Bottles will float here) */}
        <div className="flex-1 relative pointer-events-none">
          {/* Placeholder for floating bottles */}
        </div>

        {/* Footer Controls */}
        <footer className="pb-24 pt-12 px-6 flex justify-center gap-20 items-center">
          <div className="flex flex-col items-center gap-4 group cursor-pointer" onClick={() => setModal('release')}>
            <div className="w-20 h-20 rounded-full border-[0.5px] border-white/20 flex items-center justify-center group-hover:bg-white/5 group-hover:border-white/40 group-hover:shadow-[0_0_25px_rgba(255,255,255,0.1)] transition-all duration-500 relative overflow-hidden">
              <div className="absolute inset-0 bg-white/5 scale-0 group-hover:scale-100 transition-transform duration-500 rounded-full" />
              <PenLine size={22} strokeWidth={1} className="text-sonder-text/70 group-hover:text-white transition-colors relative z-10" />
            </div>
            <span className="text-[10px] tracking-[0.3em] text-sonder-text/40 group-hover:text-sonder-text/80 transition-colors uppercase font-light">Release</span>
          </div>

          <div className="flex flex-col items-center gap-4 group cursor-pointer" onClick={() => setModal('pickup')}>
            <div className="w-20 h-20 rounded-full border-[0.5px] border-white/20 flex items-center justify-center group-hover:bg-white/5 group-hover:border-white/40 group-hover:shadow-[0_0_25px_rgba(255,255,255,0.1)] transition-all duration-500 relative overflow-hidden">
               <div className="absolute inset-0 bg-white/5 scale-0 group-hover:scale-100 transition-transform duration-500 rounded-full" />
              <Waves size={22} strokeWidth={1} className="text-sonder-text/70 group-hover:text-white transition-colors relative z-10" />
            </div>
            <span className="text-[10px] tracking-[0.3em] text-sonder-text/40 group-hover:text-sonder-text/80 transition-colors uppercase font-light">Pick Up</span>
          </div>
        </footer>
      </motion.div>

      {/* Modals Layer */}
      <AnimatePresence>
        {modal === 'release' && <ReleaseModal key="release" />}
        {modal === 'pickup' && <PickupModal key="pickup" />}
      </AnimatePresence>
    </>
  );
};

export default MainView;
