import React, { useEffect, useState } from 'react';
import { PHOTOS, SECRET_MESSAGE } from '../constants';
import PinkLily from './PinkLily';
import Polaroid from './Polaroid';
import LoveLetter from './LoveLetter';
import WishTicket from './WishTicket';
import VideoMemory from './VideoMemory'; // Import komponen VideoMemory

const MainContent: React.FC = () => {
  const [showSecret, setShowSecret] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.innerHeight + window.scrollY;
      const bodyHeight = document.body.offsetHeight;
      if (scrollPosition >= bodyHeight - 100) {
        setShowSecret(true);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <main className="relative max-w-4xl mx-auto py-20 px-6 space-y-48 overflow-visible">
      
      {/* 4. Birthday Header Status */}
      <section className="relative text-center space-y-4 animate-fade-in z-10">
        <h2 className="text-xs tracking-[0.3em] uppercase text-pink-300 font-medium">Happy Birthday Sayangg and Happy New Year</h2>
        <h1 className="text-3xl md:text-4xl font-accent leading-tight">Kamu Lagi Dirayakann Sama Semua Orangg sayanggg 💗</h1>
        <div className="w-12 h-0.5 bg-pink-100 mx-auto"></div>
        
        {/* Placeholder Photo Background for Header */}
        <div className="absolute -top-20 -left-20 w-64 h-64 bg-cover bg-center opacity-10 rounded-full blur-xl section-bg-animate -z-10" 
             style={{ backgroundImage: 'url("https://picsum.photos/seed/s1/400/400")' }}></div>
      </section>

      {/* 5. Pink Lily Section */}
      <section className="relative reveal z-10">
        <PinkLily />
        <div className="absolute -bottom-10 -right-10 w-48 h-48 bg-cover bg-center opacity-10 rounded-3xl blur-lg rotate-12 section-bg-animate -z-10"
             style={{ backgroundImage: 'url("https://picsum.photos/seed/s2/400/400")' }}></div>
      </section>

      {/* 6. Birthday Message */}
      <section className="relative bg-white/80 backdrop-blur-sm p-10 md:p-16 rounded-[32px] border border-pink-50 shadow-sm reveal z-10">
        <div className="max-w-2xl mx-auto text-center space-y-6">
          <p className="font-handwriting text-2xl md:text-3xl text-[#5D4E4E] leading-relaxed overflow-hidden border-r-2 border-pink-300 pr-2 whitespace-pre-wrap animate-typing inline-block">
            Terimakasih Yaaa aku bahagia banget punya pacar imut lucu dan menggemaskann, semogaaa kamu diberikan banyak kesehatan, kebahagiaan, rejeki yang melimpah, dan segala hal baik di dunia ini. Semogaa kamu dapetin semua resolusi di tahun baru ini dan umur baru ini sayangkuu. Aku sayangg kamuuu 💗 
          </p>
        </div>
        {/* Large BG Placeholder for Message Section */}
        <div className="absolute inset-0 w-full h-full bg-cover bg-center opacity-[0.03] rounded-[32px] -z-10"
             style={{ backgroundImage: 'url("https://picsum.photos/seed/s3/800/600")' }}></div>
      </section>

      {/* 7. Photo Gallery */}
      <section className="relative grid grid-cols-1 md:grid-cols-2 gap-12 py-10 reveal z-10">
        <div className="space-y-12">
           <Polaroid url={PHOTOS[0].url} caption={PHOTOS[0].caption} rotation="-rotate-2" />
           <Polaroid url={PHOTOS[2].url} caption={PHOTOS[2].caption} rotation="rotate-3" />
        </div>
        <div className="space-y-12 md:mt-24">
           <Polaroid url={PHOTOS[1].url} caption={PHOTOS[1].caption} rotation="rotate-2" />
           <Polaroid url={PHOTOS[3].url} caption={PHOTOS[3].caption} rotation="-rotate-1" />
        </div>
        {/* Floating Decorative BG Photo */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-full bg-cover bg-center opacity-[0.04] -rotate-3 blur-md -z-20 pointer-events-none"
             style={{ backgroundImage: 'url("https://picsum.photos/seed/s4/1000/1000")' }}></div>
      </section>

      {/* 8. Memory Video - DIPERBARUI */}
      <section className="relative reveal z-10">
        {/* Gunakan komponen VideoMemory */}
        <VideoMemory
          videoUrl="/img/Vid1.mp4" // Ganti dengan path video Anda
          thumbnailUrl="/images/video-thumbnail.jpg" // Opsional: thumbnail kustom
          title="Diputar ya videonyaaa sayangg"
          message="Happy Birthday Sayangg!, Semoga Abis liat video ini kamu jadi tambah happy."
          autoPlay={false}
          loop={true}
          showControls={true}
          className="shadow-xl" // Tambahkan shadow ekstra
        />
        
        {/* Background decorative element */}
        <div className="absolute -bottom-8 -right-8 w-56 h-56 bg-cover bg-center opacity-10 rounded-full blur-lg section-bg-animate -z-10"
             style={{ backgroundImage: 'url("https://picsum.photos/seed/s8/400/400")' }}></div>
      </section>

      {/* 9. Love Letter */}
      <section className="relative reveal z-10">
        <h3 className="text-center text-sm uppercase tracking-widest text-pink-300 mb-10"> Surat Buat Cantikku</h3>
        <LoveLetter />
        {/* Background photo behind the letter */}
        <div className="absolute top-0 right-0 w-72 h-96 bg-cover bg-center opacity-10 rounded-[40px] blur-sm rotate-6 section-bg-animate -z-10"
             style={{ backgroundImage: 'url("https://picsum.photos/seed/s5/400/600")' }}></div>
      </section>

      {/* 10. Wish Ticket */}
      <section className="relative text-center space-y-8 reveal z-10">
        <h3 className="text-sm uppercase tracking-widest text-pink-300">Hadiah Kecil</h3>
        <WishTicket />
        <div className="absolute -bottom-20 -left-10 w-56 h-56 bg-cover bg-center opacity-10 rounded-full blur-xl section-bg-animate -z-10"
             style={{ backgroundImage: 'url("https://picsum.photos/seed/s6/400/400")' }}></div>
      </section>

      {/* 11. Secret Message */}
      <section 
        className={`relative transition-all duration-1000 p-12 bg-pink-50/40 backdrop-blur-md rounded-[40px] border border-white text-center z-10
        ${showSecret ? 'opacity-100 scale-100 translate-y-0' : 'opacity-0 scale-95 translate-y-10'}`}
      >
        <span className="text-xl mb-4 block">✨</span>
        <h3 className="font-accent text-xl mb-4">Yeayyy sudah sampai ujungg...
          (diucapin jenoo)
        </h3>
        <p className="font-handwriting text-2xl text-pink-500 max-w-lg mx-auto leading-relaxed">
          {SECRET_MESSAGE}
        </p>
        {/* Full cover background photo for the secret section */}
        <div className="absolute inset-0 w-full h-full bg-cover bg-center opacity-[0.18] rounded-[40px] -z-10"
             style={{ backgroundImage: 'url("https://i.pinimg.com/736x/b3/c3/4d/b3c34d8724fe36f3767be13338ab3d09.jpg")' }}></div>
      </section>

      {/* 12. Closing */}
      <footer className="relative text-center pb-20 space-y-6 z-10">
        <p className="text-sm text-gray-400 tracking-widest uppercase">Love, Always</p>
        <h2 className="text-2xl font-accent italic">Terima kasih sudah lahir dan memilih tetap di sini, Sayangg 💗</h2>
        <div className="flex justify-center space-x-1 opacity-50">
          <span className="text-pink-300">❤</span>
          <span className="text-pink-300">❤</span>
          <span className="text-pink-300">❤</span>
        </div>
        {/* Final background photo fade */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-lg h-64 bg-gradient-to-t from-pink-100/20 to-transparent blur-3xl -z-10"></div>
      </footer>

      <style>{`
        .reveal {
          opacity: 1;
          animation: fade-in-up linear both;
          animation-timeline: view();
          animation-range: entry 15% cover 30%;
        }

        @keyframes typing {
          from { width: 0 }
          to { width: 100% }
        }

        @keyframes fade-in-up {
          from { opacity: 0; transform: translateY(50px) scale(0.95); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }

        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        .animate-typing {
          animation: typing 3s steps(40, end);
        }

        .animate-fade-in {
          animation: fade-in 1.5s ease-out forwards;
        }

        .animate-fade-in-up {
          animation: fade-in-up 1s ease-out forwards;
        }

        /* Float background animation class */
        .section-bg-animate {
          animation: float-bg 15s ease-in-out infinite;
        }

        @keyframes float-bg {
          0%, 100% { transform: translateY(0) rotate(0deg) scale(1); }
          50% { transform: translateY(-20px) rotate(3deg) scale(1.05); }
        }
      `}</style>
    </main>
  );
};

export default MainContent;