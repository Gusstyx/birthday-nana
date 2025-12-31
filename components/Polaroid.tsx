
import React from 'react';

interface Props {
  url: string;
  caption: string;
  rotation?: string;
}

const Polaroid: React.FC<Props> = ({ url, caption, rotation = "rotate-0" }) => {
  return (
    <div className={`inline-block p-3 pb-8 bg-white shadow-sm border border-gray-100 transition-all hover:scale-105 hover:shadow-lg ${rotation} cursor-pointer group`}>
      <div className="overflow-hidden mb-4">
        <img 
          src={url} 
          alt={caption} 
          className="w-full h-auto object-cover grayscale-[0.2] group-hover:grayscale-0 transition-all duration-700"
        />
      </div>
      <p className="font-handwriting text-lg text-[#5D4E4E] text-center px-2">{caption}</p>
    </div>
  );
};

export default Polaroid;
