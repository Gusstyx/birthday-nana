
import React, { useState } from 'react';

const WishTicket: React.FC = () => {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <div 
      className="max-w-md mx-auto h-48 cursor-pointer perspective-1000 group"
      onClick={() => setIsFlipped(!isFlipped)}
    >
      <div className={`relative w-full h-full transition-transform duration-700 preserve-3d ${isFlipped ? 'rotate-y-180' : ''}`}>
        
        {/* Front */}
        <div className="absolute inset-0 backface-hidden flex flex-col items-center justify-center bg-[#FFE8E8] rounded-[24px] border-2 border-dashed border-pink-300 p-6 shadow-sm overflow-hidden">
          <div className="absolute -top-4 -left-4 w-12 h-12 bg-white rounded-full"></div>
          <div className="absolute -top-4 -right-4 w-12 h-12 bg-white rounded-full"></div>
          <div className="absolute -bottom-4 -left-4 w-12 h-12 bg-white rounded-full"></div>
          <div className="absolute -bottom-4 -right-4 w-12 h-12 bg-white rounded-full"></div>
          
          <h3 className="text-xs tracking-[0.2em] text-pink-400 uppercase font-medium mb-1">VERY LIMITED TICKET</h3>
          <h2 className="text-xl font-accent text-[#5D4E4E] mb-2">Free Wish</h2>
          <p className="text-[10px] text-gray-400 italic">Untuk Pacarku 💗 only for today</p>
        </div>

        {/* Back */}
        <div className="absolute inset-0 backface-hidden rotate-y-180 flex flex-col items-center justify-center bg-white rounded-[24px] border-2 border-dashed border-pink-100 p-8 shadow-sm">
          <p className="font-handwriting text-xl text-center text-[#5D4E4E] leading-relaxed">
            “tiketnya dipakai yaaa sayangkuu, tapi permintaannya yang masuk akalh yaaa, dan semisal kamu pingin ngelakuin hal yang gabisa dilakukan sekarang boleh kok, karena kita LDR hiks”
          </p>
        </div>
        
      </div>
      <style>{`
        .perspective-1000 { perspective: 1000px; }
        .preserve-3d { transform-style: preserve-3d; }
        .backface-hidden { backface-visibility: hidden; }
        .rotate-y-180 { transform: rotateY(180deg); }
      `}</style>
    </div>
  );
};

export default WishTicket;
