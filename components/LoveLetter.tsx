import React, { useState } from 'react';
import { LOVE_LETTER_CONTENT } from '../constants';

const LoveLetter: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative max-w-lg mx-auto py-12 px-4">
      <div 
        className="relative w-full h-64 cursor-pointer mb-8"
        onClick={() => setIsOpen(!isOpen)}
      >
        {/* Envelope Base */}
        <div 
          className={`absolute inset-0 bg-[#F5E6E8] rounded-b-lg shadow-lg z-10 border border-pink-100 transition-all duration-1000 ${
            isOpen ? 'shadow-xl scale-105' : 'shadow-md'
          }`}
          style={{
            clipPath: isOpen 
              ? 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)' 
              : 'polygon(0% 0%, 100% 0%, 100% 85%, 50% 100%, 0% 85%)'
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-pink-50/50 to-rose-50/50 opacity-60"></div>
        </div>
        
        {/* Envelope Flap */}
        <div 
          className={`absolute top-0 left-0 right-0 h-1/2 bg-gradient-to-b from-[#F5E6E8] to-[#F0D4D8] border-b border-pink-200 z-30 rounded-t-lg transition-all duration-1000 ease-out origin-top ${
            isOpen ? 'opacity-0 -translate-y-full' : 'opacity-100'
          }`}
          style={{
            transformStyle: 'preserve-3d',
            clipPath: 'polygon(0% 0%, 100% 0%, 100% 85%, 50% 100%, 0% 85%)'
          }}
        >
          <div className="absolute inset-0 flex items-center justify-center">
            <div className={`w-12 h-12 rounded-full bg-gradient-to-br from-pink-300 to-rose-400 shadow-lg flex items-center justify-center transition-all duration-500 ${
              isOpen ? 'scale-0 opacity-0' : 'scale-100 opacity-100'
            }`}>
              <span className="text-white text-lg" style={{
                animation: !isOpen ? 'pulse 2s ease-in-out infinite' : 'none'
              }}>💌</span>
            </div>
          </div>
        </div>

        {/* The Letter */}
        <div 
          className={`absolute left-4 right-4 bg-white shadow-2xl z-20 rounded-lg overflow-hidden transition-all duration-1000 ease-out ${
            isOpen 
              ? 'top-0 opacity-100 scale-100 translate-y-0 h-auto min-h-[300px] max-h-[400px] overflow-y-auto' 
              : 'top-1/2 opacity-0 scale-95 translate-y-4 h-0'
          }`}
          style={{
            transformOrigin: 'top center'
          }}
        >
          <div className="p-8">
            {/* Decorative Letter Header */}
            <div className="flex items-center justify-between mb-6 pb-4 border-b border-pink-100">
              <div className="flex items-center space-x-3">
                <div className="w-3 h-3 rounded-full bg-pink-400"></div>
                <div className="w-3 h-3 rounded-full bg-rose-300"></div>
                <div className="w-3 h-3 rounded-full bg-pink-300"></div>
              </div>
              <div className="text-pink-400 text-sm italic">Buat Ananda Rizqi Rachmawati</div>
            </div>
            
            {/* Letter Content */}
            <div className="font-[\'Dancing_Script\',\'Segoe_Print\',cursive] text-lg leading-relaxed text-gray-800 whitespace-pre-wrap transition-all duration-700" style={{
              opacity: isOpen ? 1 : 0,
              transform: isOpen ? 'translateY(0)' : 'translateY(-16px)',
              transitionDelay: isOpen ? '300ms' : '0ms'
            }}>
              {LOVE_LETTER_CONTENT}
            </div>
            
            {/* Decorative Letter Footer */}
            <div className="mt-8 pt-6 border-t border-pink-100 text-right">
              <div className="inline-block px-4 py-2 bg-gradient-to-r from-pink-50 to-rose-50 rounded-full">
                <span className="text-pink-400 text-sm italic">Pacar Kamu yng paling ganteng,</span>
              </div>
            </div>
          </div>
        </div>

        {/* Open/Close Button */}

        {/* Floating Hearts when open */}
        {isOpen && (
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            {[...Array(3)].map((_, i) => (
              <div 
                key={i}
                className="absolute text-pink-300"
                style={{
                  left: `${20 + i * 30}%`,
                  top: '10%',
                  animation: `float 3s ease-in-out ${i * 0.5}s infinite`
                }}
              >
                ❤️
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Inline CSS untuk animasi */}
      <style dangerouslySetInnerHTML={{
        __html: `
          @keyframes float {
            0%, 100% { transform: translateY(0px) rotate(0deg); }
            50% { transform: translateY(-20px) rotate(10deg); }
          }
          @keyframes pulse {
            0%, 100% { transform: scale(1); opacity: 1; }
            50% { transform: scale(1.1); opacity: 0.8; }
          }
        `
      }} />
    </div>
  );
};

export default LoveLetter;