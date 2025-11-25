import { AnimatePresence } from 'framer-motion';
import { useAppStore } from './store/useAppStore';
import OceanBackground from './components/OceanBackground';
import Landing from './components/Landing';
import MainView from './components/MainView';
import AudioManager from './components/AudioManager';

function App() {
  const view = useAppStore((state) => state.view);

  return (
    <div className="relative w-full h-screen overflow-hidden text-sonder-text select-none">
      <OceanBackground />
      <AudioManager />

      <AnimatePresence mode="wait">
        {view === 'landing' && <Landing key="landing" />}
        {view === 'ocean' && <MainView key="ocean" />}
      </AnimatePresence>
    </div>
  );
}

export default App;
