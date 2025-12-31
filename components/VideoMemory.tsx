import React, { useState, useRef, useEffect } from 'react';

interface VideoMemoryProps {
  videoUrl?: string;
  videoType?: 'local' | 'youtube' | 'vimeo';
  thumbnailUrl?: string;
  title?: string;
  message?: string;
  autoPlay?: boolean;
  loop?: boolean;
  muted?: boolean;
  showControls?: boolean;
  className?: string;
}

const VideoMemory: React.FC<VideoMemoryProps> = ({
  videoUrl = "/img/Vid1.mp4",
  videoType = 'local',
  thumbnailUrl = "/img/video-thumbnail.jpg",
  title = "Diputar ya videonyaaa sayangg",
  message = "Happy Birthday Sayangg, My Love! May this video bring you even more joy.",
  autoPlay = false,
  loop = true,
  muted = false,
  showControls = true,
  className = ""
}) => {
  const [isPlaying, setIsPlaying] = useState(autoPlay);
  const [isMuted, setIsMuted] = useState(muted);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);
  const [showThumbnail, setShowThumbnail] = useState(true);
  
  const videoRef = useRef<HTMLVideoElement>(null);
  const youtubeRef = useRef<HTMLIFrameElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  // Fungsi untuk video lokal
  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
        setShowThumbnail(false);
      }
      setIsPlaying(!isPlaying);
    }
  };

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !videoRef.current.muted;
      setIsMuted(videoRef.current.muted);
    }
  };

  const handleTimeUpdate = () => {
    if (videoRef.current) {
      const current = videoRef.current.currentTime;
      const total = videoRef.current.duration;
      setCurrentTime(current);
      setProgress((current / total) * 100);
    }
  };

  const handleLoadedMetadata = () => {
    if (videoRef.current) {
      setDuration(videoRef.current.duration);
      setIsLoaded(true);
    }
  };

  const handleProgressClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (videoRef.current && progressRef.current) {
      const rect = progressRef.current.getBoundingClientRect();
      const pos = (e.clientX - rect.left) / rect.width;
      videoRef.current.currentTime = pos * duration;
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  const restartVideo = () => {
    if (videoRef.current) {
      videoRef.current.currentTime = 0;
      videoRef.current.play();
      setIsPlaying(true);
      setShowThumbnail(false);
    }
  };

  // Auto play effect
  useEffect(() => {
    if (autoPlay && videoRef.current) {
      videoRef.current.play().catch(() => {
        // Auto play mungkin diblokir browser
        console.log("Auto-play was prevented by browser");
      });
    }
  }, [autoPlay]);

  // Render berdasarkan tipe video
  const renderVideo = () => {
    switch (videoType) {
      case 'youtube':
        return (
          <div className="relative w-full h-full">
            <iframe
              ref={youtubeRef}
              src={`${videoUrl}?autoplay=${isPlaying ? 1 : 0}&mute=${isMuted ? 1 : 0}&loop=${loop ? 1 : 0}&controls=${showControls ? 1 : 0}`}
              className="w-full h-full"
              title="Birthday Video Memory"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
            {!isPlaying && showThumbnail && (
              <div 
                className="absolute inset-0 bg-cover bg-center cursor-pointer"
                style={{ backgroundImage: `url(${thumbnailUrl})` }}
                onClick={() => setIsPlaying(true)}
              >
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                  <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-gradient-to-br from-pink-500 to-rose-600 flex items-center justify-center transform transition-transform hover:scale-110 shadow-2xl">
                    <svg className="w-8 h-8 md:w-10 md:h-10 text-white ml-1" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z"/>
                    </svg>
                  </div>
                </div>
              </div>
            )}
          </div>
        );

      case 'vimeo':
        return (
          <div className="relative w-full h-full">
            <iframe
              src={`${videoUrl}?autoplay=${isPlaying ? 1 : 0}&muted=${isMuted ? 1 : 0}&loop=${loop ? 1 : 0}&controls=${showControls ? 1 : 0}`}
              className="w-full h-full"
              title="Birthday Video Memory"
              frameBorder="0"
              allow="autoplay; fullscreen; picture-in-picture"
              allowFullScreen
            />
          </div>
        );

      default: // local
        return (
          <div className="relative w-full h-full group">
            {/* Video Element */}
            <video
              ref={videoRef}
              className="w-full h-full object-cover"
              onTimeUpdate={handleTimeUpdate}
              onLoadedMetadata={handleLoadedMetadata}
              onEnded={() => setIsPlaying(false)}
              onPlay={() => setIsPlaying(true)}
              onPause={() => setIsPlaying(false)}
              loop={loop}
              muted={isMuted}
              preload="metadata"
            >
              <source src={videoUrl} type="video/mp4" />
              <source src={videoUrl.replace('.mp4', '.webm')} type="video/webm" />
              Browser Anda tidak mendukung pemutar video.
            </video>

            {/* Thumbnail Overlay */}
            {showThumbnail && !isPlaying && (
              <div 
                className="absolute inset-0 bg-cover bg-center cursor-pointer"
                style={{ backgroundImage: `url(${thumbnailUrl})` }}
                onClick={togglePlay}
              >
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/30 to-transparent flex flex-col items-center justify-center p-4">
                  <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-gradient-to-br from-pink-500 to-rose-600 flex items-center justify-center transform transition-transform hover:scale-110 shadow-2xl mb-4">
                    <svg className="w-8 h-8 md:w-10 md:h-10 text-white ml-1" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z"/>
                    </svg>
                  </div>
                  <p className="text-white text-sm md:text-base font-medium text-center max-w-md">
                    Klik untuk memutar video spesial
                  </p>
                </div>
              </div>
            )}

            {/* Custom Controls untuk video lokal */}
            {showControls && videoType === 'local' && isLoaded && (
              <>
                {/* Progress Bar */}
                <div 
                  ref={progressRef}
                  className="absolute bottom-14 left-4 right-4 h-1 bg-white/30 rounded-full overflow-hidden cursor-pointer hidden group-hover:block"
                  onClick={handleProgressClick}
                >
                  <div 
                    className="h-full bg-gradient-to-r from-pink-500 to-rose-500 transition-all duration-150"
                    style={{ width: `${progress}%` }}
                  />
                </div>

                {/* Controls Bar */}
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 via-black/50 to-transparent p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      {/* Play/Pause Button */}
                      <button 
                        onClick={togglePlay}
                        className="text-white hover:text-pink-300 transition-colors p-2 rounded-full hover:bg-white/10"
                        aria-label={isPlaying ? "Pause" : "Play"}
                      >
                        {isPlaying ? (
                          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/>
                          </svg>
                        ) : (
                          <svg className="w-6 h-6 ml-1" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M8 5v14l11-7z"/>
                          </svg>
                        )}
                      </button>

                      {/* Restart Button */}
                      <button 
                        onClick={restartVideo}
                        className="text-white hover:text-pink-300 transition-colors p-2 rounded-full hover:bg-white/10"
                        aria-label="Restart"
                      >
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M17.65 6.35C16.2 4.9 14.21 4 12 4c-4.42 0-7.99 3.58-7.99 8s3.57 8 7.99 8c3.73 0 6.84-2.55 7.73-6h-2.08c-.82 2.33-3.04 4-5.65 4-3.31 0-6-2.69-6-6s2.69-6 6-6c1.66 0 3.14.69 4.22 1.78L13 11h7V4l-2.35 2.35z"/>
                        </svg>
                      </button>

                      {/* Mute/Unmute Button */}
                      <button 
                        onClick={toggleMute}
                        className="text-white hover:text-pink-300 transition-colors p-2 rounded-full hover:bg-white/10"
                        aria-label={isMuted ? "Unmute" : "Mute"}
                      >
                        {isMuted ? (
                          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51C20.63 14.91 21 13.5 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06c1.38-.31 2.63-.95 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4L9.91 6.09 12 8.18V4z"/>
                          </svg>
                        ) : (
                          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/>
                          </svg>
                        )}
                      </button>
                    </div>

                    {/* Time Display */}
                    <div className="text-white text-sm font-medium">
                      {formatTime(currentTime)} / {formatTime(duration)}
                    </div>
                  </div>
                </div>
              </>
            )}
          </div>
        );
    }
  };

  return (
    <section className={`relative bg-white/90 backdrop-blur-sm rounded-[32px] overflow-hidden border border-pink-50 shadow-xl reveal z-10 ${className}`}>
      {/* Header Section */}
      <div className="p-6 md:p-8 text-center bg-gradient-to-r from-pink-50/80 to-rose-50/80">
        <div className="inline-flex items-center justify-center mb-3">
          <div className="w-2 h-2 rounded-full bg-pink-400 animate-pulse mr-2"></div>
          <h3 className="text-xs md:text-sm uppercase tracking-widest text-pink-500 font-semibold">
            {title}
          </h3>
          <div className="w-2 h-2 rounded-full bg-rose-400 animate-pulse ml-2" style={{ animationDelay: '0.3s' }}></div>
        </div>
        <p className="font-['Dancing_Script',cursive] text-lg md:text-xl text-gray-800">
          {message}
        </p>
      </div>

      {/* Video Container */}
      <div className="aspect-video bg-gradient-to-br from-gray-100 to-pink-50/30">
        {renderVideo()}
      </div>

      {/* Decorative Footer */}
      <div className="py-4 px-6 bg-gradient-to-r from-pink-50/50 to-transparent text-center">
        <div className="inline-flex items-center space-x-2">
          <span className="text-pink-400 animate-bounce" style={{ animationDelay: '0.1s' }}>❤️</span>
          <span className="text-xs text-gray-600 italic">
            Made with love just for you, Sayangg
          </span>
          <span className="text-pink-400 animate-bounce" style={{ animationDelay: '0.3s' }}>🎬</span>
        </div>
      </div>

      {/* Floating Hearts Animation */}
      {isPlaying && (
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(5)].map((_, i) => (
            <div 
              key={i}
              className="absolute text-pink-300/50"
              style={{
                left: `${15 + i * 15}%`,
                top: `${10 + i * 5}%`,
                fontSize: `${20 + i * 5}px`,
                animation: `float 4s ease-in-out ${i * 0.7}s infinite`
              }}
            >
              {i % 2 === 0 ? '❤️' : '💖'}
            </div>
          ))}
        </div>
      )}

      {/* Inline CSS untuk animasi */}
      <style dangerouslySetInnerHTML={{
        __html: `
          @keyframes float {
            0%, 100% { 
              transform: translateY(0px) rotate(0deg) scale(1); 
              opacity: 0.5;
            }
            50% { 
              transform: translateY(-30px) rotate(15deg) scale(1.2); 
              opacity: 0.8;
            }
          }
        `
      }} />
    </section>
  );
};

export default VideoMemory;