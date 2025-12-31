
import React, { forwardRef } from 'react';

interface Props {
  isPlaying: boolean;
  onToggle: () => void;
}

const AudioPlayer = forwardRef<HTMLAudioElement, Props>(({ isPlaying, onToggle }, ref) => {
  return (
    <div className="fixed bottom-8 left-8 z-40 flex items-center space-x-3 bg-white/80 backdrop-blur-sm p-2 px-4 rounded-full border border-pink-50 shadow-sm transition-all hover:shadow-md">
      <audio 
        ref={ref} 
        loop 
        src="https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3" // Placeholder for Tell Her - Bruno Major
      />
      <button 
        onClick={onToggle}
        className="text-pink-400 hover:text-pink-600 transition-colors p-1"
      >
        {isPlaying ? (
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>
        ) : (
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
        )}
      </button>
      <div className="text-[10px] text-[#5D4E4E] tracking-tight pr-2">
        <span className="font-medium">Tell Her</span> • Bruno Major
      </div>
    </div>
  );
});

export default AudioPlayer;
