import { useEffect, useRef, useCallback } from 'react';
import { useAppStore } from '../store/useAppStore';

const AudioManager = () => {
  const isMuted = useAppStore((state) => state.isMuted);
  const view = useAppStore((state) => state.view);
  const audioContext = useRef<AudioContext | null>(null);
  const masterGain = useRef<GainNode | null>(null);
  // Use Oscillator as a simpler alternative to deprecated ScriptProcessor for noise
  // For true brown noise without audio worklets (which require separate files),
  // we can approximate with low-passed white noise or multiple oscillators.
  // Here we'll use a buffer source for noise to avoid ScriptProcessor.

  const startOceanSound = useCallback(async () => {
    if (!audioContext.current) {
      const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      audioContext.current = new AudioContextClass();
      masterGain.current = audioContext.current.createGain();
      masterGain.current.connect(audioContext.current.destination);
    }

    if (audioContext.current.state === 'suspended') {
      await audioContext.current.resume();
    }

    // Create Noise Buffer
    const bufferSize = audioContext.current.sampleRate * 2; // 2 seconds buffer
    const buffer = audioContext.current.createBuffer(1, bufferSize, audioContext.current.sampleRate);
    const data = buffer.getChannelData(0);

    // Brown noise approximation
    let lastOut = 0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      data[i] = (lastOut + (0.02 * white)) / 1.02;
      lastOut = data[i];
      data[i] *= 3.5; // compensate for gain
    }

    const noiseSource = audioContext.current.createBufferSource();
    noiseSource.buffer = buffer;
    noiseSource.loop = true;

    // Lowpass filter for "underwater" muffling
    const filter = audioContext.current.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 400; // Deep rumble

    // LFO for waves
    const lfo = audioContext.current.createOscillator();
    lfo.type = 'sine';
    lfo.frequency.value = 0.1; // Very slow waves
    const lfoGain = audioContext.current.createGain();
    lfoGain.gain.value = 200; // Modulate filter frequency

    lfo.connect(lfoGain);
    lfoGain.connect(filter.frequency);

    noiseSource.connect(filter);
    filter.connect(masterGain.current!);
    lfo.start();
    noiseSource.start();

    // Store ref to stop later
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    (window as any).oceanAudio = { noiseSource, lfo, filter };

    // Set volume
    if (masterGain.current) {
      masterGain.current.gain.value = 0.3;
    }
  }, []);

  const stopOceanSound = useCallback(() => {
    if (audioContext.current) {
      audioContext.current.suspend();
    }
  }, []);

  useEffect(() => {
    if (view === 'ocean' && !isMuted) {
      startOceanSound();
    } else {
      stopOceanSound();
    }

    return () => {
      stopOceanSound();
    };
  }, [view, isMuted, startOceanSound, stopOceanSound]);

  return null;
};

export default AudioManager;
