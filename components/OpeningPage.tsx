
import React from 'react';

interface Props {
  onEnter: () => void;
}

const OpeningPage: React.FC<Props> = ({ onEnter }) => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-[#FDFBF7]">
      <div className="text-center animate-fade-in-up">
        <h1 className="text-4xl md:text-5xl font-accent text-[#5D4E4E] mb-4">
          Happy Birthday,<br/>Sayangg 💗
        </h1>
        <p className="text-sm text-pink-400 font-light tracking-wide mb-12">
          1 Januari 2004 — hari lahir pacarkuu yang paling aku cintaiii 
        </p>
        <button 
          onClick={onEnter}
          className="px-10 py-3 bg-white border border-pink-100 rounded-full text-[#5D4E4E] text-sm tracking-widest hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 active:scale-95"
        >
          MASUK
        </button>
      </div>
    </div>
  );
};

export default OpeningPage;
