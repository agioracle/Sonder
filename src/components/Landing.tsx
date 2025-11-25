import { motion } from 'framer-motion';
import { useAppStore } from '../store/useAppStore';

const Landing = () => {
  const setView = useAppStore((state) => state.setView);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.4,
        delayChildren: 0.6,
      },
    },
    exit: {
      opacity: 0,
      transition: { duration: 1.5, ease: "easeInOut" },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 1.2, ease: "easeOut" },
    },
  };

  return (
    <motion.div
      className="absolute inset-0 flex flex-col items-center justify-center text-center z-10 p-6"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
    >
      <motion.h1
        variants={itemVariants}
        className="text-7xl md:text-9xl font-serif tracking-[0.15em] mb-12 text-sonder-text/95 drop-shadow-[0_0_25px_rgba(255,255,255,0.15)] mix-blend-overlay"
      >
        SONDER
      </motion.h1>

      <motion.p
        variants={itemVariants}
        className="text-lg md:text-2xl font-light italic max-w-3xl mb-24 text-sonder-text/70 font-serif leading-loose"
      >
        "Every random passerby is living a life as vivid and unique as your own."
      </motion.p>

      <motion.button
        variants={itemVariants}
        onClick={() => setView('ocean')}
        className="px-12 py-4 border-[0.5px] border-white/30 rounded-full text-xs tracking-[0.3em] hover:bg-white/5 hover:border-white/60 hover:shadow-[0_0_30px_rgba(255,255,255,0.1)] transition-all duration-700 ease-out uppercase text-sonder-text/80 group"
      >
        <span className="relative z-10 group-hover:text-white transition-colors duration-500">Enter The Ocean</span>
      </motion.button>

      <motion.div
        variants={itemVariants}
        className="absolute bottom-12 text-[10px] tracking-[0.4em] text-sonder-text/30 font-light uppercase"
      >
        Anonymity • Empathy • Connection
      </motion.div>
    </motion.div>
  );
};

export default Landing;
