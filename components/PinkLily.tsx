import React, { useState, useRef, useEffect } from 'react';
import { AFFIRMATIONS } from '../constants';

const PinkLily: React.FC = () => {
  const [message, setMessage] = useState<string | null>(null);
  const [bloomingLilies, setBloomingLilies] = useState<number[]>([]);
  const [hoveredLily, setHoveredLily] = useState<number | null>(null);
  const svgRef = useRef<SVGSVGElement>(null);

  const handleLilyClick = (lilyIndex: number) => {
    console.log('Clicked lily:', lilyIndex); // Debug log
    
    if (!bloomingLilies.includes(lilyIndex)) {
      // Set random message only when first lily is clicked
      if (bloomingLilies.length === 0) {
        const randomMsg = AFFIRMATIONS[Math.floor(Math.random() * AFFIRMATIONS.length)];
        setMessage(randomMsg);
      }
      
      // Add this lily to blooming list
      setBloomingLilies(prev => [...prev, lilyIndex]);
    }
  };

  // Reset all lilies after 5 seconds if all are bloomed
  useEffect(() => {
    if (bloomingLilies.length === lilyPositions.length) {
      const timer = setTimeout(() => {
        setBloomingLilies([]);
        setMessage(null);
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [bloomingLilies]);

  const handleReset = () => {
    setBloomingLilies([]);
    setMessage(null);
  };

  // Lily positions for the bouquet
  const lilyPositions = [
    { x: 30, y: 40, rotation: -10, size: 0.9 }, // Left lily
    { x: 50, y: 35, rotation: 0, size: 1.0 },   // Center lily (bigger)
    { x: 70, y: 40, rotation: 10, size: 0.9 },  // Right lily
    { x: 40, y: 55, rotation: -5, size: 0.8 },  // Bottom left (smaller)
    { x: 60, y: 55, rotation: 5, size: 0.8 },   // Bottom right (smaller)
  ];

  // Render single lily component
  const renderLily = (x: number, y: number, rotation: number, size: number, index: number) => {
    const isBlooming = bloomingLilies.includes(index);
    const isHovered = hoveredLily === index;
    
    return (
      <g 
        key={index}
        transform={`translate(${x}, ${y}) rotate(${rotation}) scale(${size})`}
        className="cursor-pointer transition-transform duration-300"
        onMouseEnter={() => setHoveredLily(index)}
        onMouseLeave={() => setHoveredLily(null)}
        onClick={(e) => {
          e.stopPropagation();
          handleLilyClick(index);
        }}
      >
        {/* Clickable area - invisible circle for better hit target */}
        <circle 
          cx="0" 
          cy="-15" 
          r="20" 
          fill="transparent" 
          className="hover:fill-pink-100/20"
        />
        
        {/* Lily petals */}
        <path 
          d="M0 0 Q-12 -20 0 -35 Q12 -20 0 0" 
          fill="#FFD1DC" 
          className={`transition-all duration-500 ${isBlooming ? 'opacity-100 scale-100' : 'opacity-60 scale-90'} ${isHovered && !isBlooming ? 'scale-95' : ''}`}
          style={{ filter: isBlooming ? 'drop-shadow(0 2px 3px rgba(255,182,193,0.3))' : 'none' }}
        />
        <path 
          d="M0 0 Q-20 -12 -35 0 Q-20 12 0 0" 
          fill="#FFC1CC" 
          className={`transition-all duration-500 delay-75 ${isBlooming ? 'opacity-100 scale-100' : 'opacity-60 scale-90'} ${isHovered && !isBlooming ? 'scale-95' : ''}`}
          style={{ filter: isBlooming ? 'drop-shadow(0 2px 3px rgba(255,182,193,0.3))' : 'none' }}
        />
        <path 
          d="M0 0 Q20 -12 35 0 Q20 12 0 0" 
          fill="#FFC1CC" 
          className={`transition-all duration-500 delay-100 ${isBlooming ? 'opacity-100 scale-100' : 'opacity-60 scale-90'} ${isHovered && !isBlooming ? 'scale-95' : ''}`}
          style={{ filter: isBlooming ? 'drop-shadow(0 2px 3px rgba(255,182,193,0.3))' : 'none' }}
        />
        
        {/* Lily center */}
        <circle 
          cx="0" 
          cy="0" 
          r={isBlooming ? "3.5" : "3"} 
          fill="#FFE5B4" 
          className={`transition-all duration-300 ${isBlooming ? 'animate-pulse' : ''}`}
          stroke={isBlooming ? "#FFD700" : "transparent"}
          strokeWidth="0.5"
        />
        
        {/* Stem for this lily */}
        <path 
          d={`M0 0 L0 ${20 + Math.random() * 8}`} 
          stroke="#7AA474" 
          strokeWidth={isBlooming ? "2" : "1.5"} 
          fill="none" 
          strokeLinecap="round"
          className={`transition-all duration-300 ${isBlooming ? 'opacity-100' : 'opacity-70'}`}
        />
        
        {/* Small leaf */}
        <path 
          d="M2 8 Q10 3 15 12" 
          fill="#8BB585" 
          fillOpacity={isBlooming ? "0.9" : "0.6"}
          className="transition-all duration-300"
        />
      </g>
    );
  };

  return (
    <>
      <style>{`
        .animate-petal { transition: all 0.8s ease; }
        .animate-fade-in { 
          animation: fadeIn 0.5s ease forwards;
          opacity: 0;
        }
        @keyframes fadeIn { 
          from { opacity: 0; transform: translateY(5px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .font-handwriting { 
          font-family: 'Dancing Script', cursive, system-ui;
        }
        .lily-container {
          position: relative;
          touch-action: manipulation;
        }
      `}</style>

      <div className="flex flex-col items-center justify-center p-6 bg-gradient-to-br from-pink-50/80 to-white/90 rounded-2xl border border-pink-100 shadow-lg">
        <div className="flex items-center gap-2 mb-4">
          <span className="text-xl animate-pulse">💐</span>
          <h3 className="text-sm text-pink-500 tracking-wider font-medium">Pink Lily Bouquet</h3>
          <span className="text-xl animate-pulse" style={{ animationDelay: '0.5s' }}>🌸</span>
        </div>
        
        <div 
          className="relative w-64 h-64 lily-container"
          onClick={() => console.log('Container clicked')}
        >
          <svg 
            ref={svgRef}
            viewBox="0 0 100 100" 
            className="w-full h-full select-none"
            onClick={(e) => {
              // Prevent svg click from interfering
              e.preventDefault();
              e.stopPropagation();
            }}
          >
            {/* Main stems gathering */}
            <path 
              d="M30 85 Q45 80 50 95 Q55 80 70 85" 
              stroke="#7AA474" 
              strokeWidth="3" 
              fill="none" 
              strokeLinecap="round"
              strokeOpacity="0.8"
            />
            
            {/* Additional foliage */}
            <path 
              d="M20 70 Q15 60 25 55 Q30 65 20 70" 
              fill="#8BB585" 
              fillOpacity="0.6"
            />
            <path 
              d="M80 70 Q85 60 75 55 Q70 65 80 70" 
              fill="#8BB585" 
              fillOpacity="0.6"
            />
            
            {/* Render all lilies */}
            {lilyPositions.map((pos, index) => 
              renderLily(pos.x, pos.y, pos.rotation, pos.size, index)
            )}
            
            {/* Decorative small flowers */}
            {bloomingLilies.length > 0 && (
              <>
                <circle cx="25" cy="75" r="2" fill="#FFB7C5" className="animate-ping" />
                <circle cx="75" cy="75" r="2" fill="#FFB7C5" className="animate-ping" style={{ animationDelay: '0.3s' }} />
              </>
            )}
            
            {/* Bouquet ribbon/bow */}
            <path 
              d="M45 90 Q50 85 55 90 Q60 95 55 100 Q50 95 45 100 Q40 95 45 90" 
              fill="#FF9EB5" 
              fillOpacity={bloomingLilies.length > 0 ? "0.8" : "0.4"}
              className="transition-all duration-500"
            />
            
            {/* Sparkle effects when all are bloomed */}
            {bloomingLilies.length === lilyPositions.length && (
              <>
                <circle cx="50" cy="95" r="1.5" fill="#FFD700" className="animate-ping" />
                <circle cx="48" cy="93" r="1" fill="#FFD700" className="animate-ping" style={{ animationDelay: '0.2s' }} />
                <circle cx="52" cy="93" r="1" fill="#FFD700" className="animate-ping" style={{ animationDelay: '0.4s' }} />
              </>
            )}
          </svg>
          
          {/* Instruction overlay */}
          {bloomingLilies.length === 0 && (
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <div className="bg-white/90 px-4 py-2 rounded-full shadow-sm mb-2">
                <p className="text-xs text-pink-500 font-medium">
                  Klik bunganya, Sayangku 💗
                </p>
              </div>
              <div className="flex gap-1">
                {[0, 1, 2].map(i => (
                  <div 
                    key={i}
                    className="w-1 h-1 rounded-full bg-pink-300 animate-pulse"
                    style={{ animationDelay: `${i * 0.2}s` }}
                  />
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Counter */}
        <div className="mt-3 flex items-center gap-3">
          <div className="flex">
            {lilyPositions.map((_, index) => (
              <div 
                key={index}
                className={`w-2 h-2 rounded-full mx-0.5 transition-all duration-300 ${bloomingLilies.includes(index) ? 'bg-pink-400 scale-110' : 'bg-pink-200'}`}
              />
            ))}
          </div>
          <span className="text-xs text-pink-500 font-medium">
            {bloomingLilies.length} / {lilyPositions.length}
          </span>
          {bloomingLilies.length > 0 && (
            <button 
              onClick={handleReset}
              className="text-xs text-pink-400 hover:text-pink-600 transition-colors px-2 py-0.5 border border-pink-200 rounded-full hover:bg-pink-50 ml-auto"
            >
              Reset
            </button>
          )}
        </div>

        {/* Message area */}
        <div className="min-h-[80px] mt-4 w-full px-2">
          {message ? (
            <div className="text-center">
              <p className="font-handwriting text-lg text-pink-600 animate-fade-in leading-tight">
                "{message}"
              </p>
              <div className="mt-3 flex items-center justify-center gap-2">
                <div className="text-xs text-pink-400">
                  {bloomingLilies.length === lilyPositions.length ? (
                    <span className="flex items-center gap-1">
                      <span className="animate-pulse">✨</span> Mekar semuaa yeayyyy
                    </span>
                  ) : (
                    `Click ${lilyPositions.length - bloomingLilies.length} more lily${lilyPositions.length - bloomingLilies.length > 1 ? 'ies' : ''}`
                  )}
                </div>
              </div>
            </div>
          ) : (
            <p className="text-sm text-pink-400 italic text-center animate-pulse">
              Pencet bunganyaa sayangkuu 💗
            </p>
          )}
        </div>
      </div>
    </>
  );
};

export default PinkLily;