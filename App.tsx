
import React, { useState, useEffect, useRef } from 'react';
import { TARGET_DATE } from './constants';
import { calculateTimeRemaining } from './utils';
import LockedScreen from './components/LockedScreen';
import OpeningPage from './components/OpeningPage';
import MainContent from './components/MainContent';
import AudioPlayer from './components/AudioPlayer';

const App: React.FC = () => {
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [hasEntered, setHasEntered] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const timer = setInterval(() => {
      const remaining = calculateTimeRemaining(TARGET_DATE);
      if (remaining.isExpired) {
        setIsUnlocked(true);
        clearInterval(timer);
      }
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const handleEnter = () => {
    setHasEntered(true);
    setIsPlaying(true);
    if (audioRef.current) {
      audioRef.current.play().catch(e => console.log("Audio play blocked", e));
    }
  };

  const toggleMusic = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  if (!isUnlocked) {
    return <LockedScreen targetDate={TARGET_DATE} />;
  }

  if (!hasEntered) {
    return <OpeningPage onEnter={handleEnter} />;
  }

  return (
    <div className="min-h-screen bg-[#FDFBF7] text-[#5D4E4E]">
      <AudioPlayer 
        ref={audioRef} 
        isPlaying={isPlaying} 
        onToggle={toggleMusic} 
      />
      <MainContent />
    </div>
  );
};

export default App;
