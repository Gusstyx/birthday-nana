
import React, { useState, useEffect } from 'react';
import { calculateTimeRemaining } from '../utils';
import { TimeRemaining } from '../types';

interface Props {
  targetDate: Date;
}

const LockedScreen: React.FC<Props> = ({ targetDate }) => {
  const [timeLeft, setTimeLeft] = useState<TimeRemaining>(calculateTimeRemaining(targetDate));

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeRemaining(targetDate));
    }, 1000);
    return () => clearInterval(timer);
  }, [targetDate]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-[#FDFBF7] text-[#5D4E4E]">
      <div className="max-w-md w-full p-10 bg-white rounded-[32px] shadow-sm text-center border border-pink-50 animate-fade-in">
        <h2 className="text-sm uppercase tracking-widest text-pink-300 font-medium mb-4">I LOVEEE YOUUU SAYANGGGGGG </h2>
        <h1 className="text-2xl font-accent mb-8">Sabar ya, Sayangg 💗</h1>
        
        <div className="grid grid-cols-4 gap-4 mb-8">
          <div className="flex flex-col">
            <span className="text-3xl font-light">{timeLeft.days}</span>
            <span className="text-[10px] uppercase text-gray-400">Hari</span>
          </div>
          <div className="flex flex-col">
            <span className="text-3xl font-light">{timeLeft.hours}</span>
            <span className="text-[10px] uppercase text-gray-400">Jam</span>
          </div>
          <div className="flex flex-col">
            <span className="text-3xl font-light">{timeLeft.minutes}</span>
            <span className="text-[10px] uppercase text-gray-400">Menit</span>
          </div>
          <div className="flex flex-col">
            <span className="text-3xl font-light">{timeLeft.seconds}</span>
            <span className="text-[10px] uppercase text-gray-400">Detik</span>
          </div>
        </div>

        <p className="text-sm text-gray-500 leading-relaxed font-light italic">
          "Hi Sayangku, emmm ini aku pacarmu yang gantengg xixixixixi, sabar yaa sekalian tunggu tahun baruu tauu semoga kamu happy yaaaa."
        </p>
      </div>
    </div>
  );
};

export default LockedScreen;
