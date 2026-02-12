'use client';

import { useRef, useState, useEffect } from 'react';

export default function ValentineHero() {
  const [daysCount, setDaysCount] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    const startDate = new Date('2025-09-18');
    const today = new Date();
    const timeDiff = today.getTime() - startDate.getTime();
    const days = Math.floor(timeDiff / (1000 * 60 * 60 * 24));
    setDaysCount(Math.max(0, days));
  }, []);

  const toggleMusic = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
        setIsPlaying(false);
      } else {
        audioRef.current.play().catch((error) => {
          console.log('Autoplay prevented:', error);
          // Browser autoplay policy prevented
        });
        setIsPlaying(true);
      }
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-background via-pink-50 to-rose-50 px-4">
      <style>{`
        @keyframes float-slow {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-30px) rotate(5deg); }
        }
        @keyframes glow-pulse {
          0%, 100% { filter: drop-shadow(0 0 8px rgba(220, 38, 38, 0.3)); }
          50% { filter: drop-shadow(0 0 20px rgba(220, 38, 38, 0.6)); }
        }
        @keyframes float-up {
          0% { opacity: 0; transform: translateY(100px); }
          10% { opacity: 1; }
          90% { opacity: 1; }
          100% { opacity: 0; transform: translateY(-100vh); }
        }
        @keyframes heartbeat {
          0%, 100% { transform: scale(1); }
          14% { transform: scale(1.3); }
          28% { transform: scale(1); }
          42% { transform: scale(1.3); }
          56% { transform: scale(1); }
        }
        @keyframes glow-grow {
          0%, 100% { filter: drop-shadow(0 0 10px rgba(220, 38, 38, 0.2)); }
          50% { filter: drop-shadow(0 0 30px rgba(220, 38, 38, 0.5)) drop-shadow(0 0 50px rgba(220, 38, 38, 0.3)); }
        }
        @keyframes drift-left-right {
          0%, 100% { transform: translateX(0) translateY(0); }
          25% { transform: translateX(20px) translateY(-15px); }
          50% { transform: translateX(0) translateY(-30px); }
          75% { transform: translateX(-20px) translateY(-15px); }
        }
        @keyframes scale-in-gentle {
          0% { opacity: 0; transform: scale(0.95) translateY(10px); }
          100% { opacity: 1; transform: scale(1) translateY(0); }
        }
        @keyframes word-slide-up {
          0% { opacity: 0; transform: translateY(20px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        @keyframes button-bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-5px); }
        }
        @keyframes divider-grow {
          0% { width: 0; opacity: 0; }
          100% { width: 100%; opacity: 1; }
        }
        .heart-float { animation: float-slow 4s ease-in-out infinite; }
        .heart-glow { animation: glow-grow 3s ease-in-out infinite; }
        .floating-heart { animation: float-up 3s ease-in forwards; }
        .heart-beat { animation: heartbeat 1.5s cubic-bezier(0.68, -0.55, 0.265, 1.55) infinite; }
        .drift-motion { animation: drift-left-right 5s ease-in-out infinite; }
        .subtitle-text { animation: word-slide-up 1s ease-out forwards; }
        .cta-button { animation: button-bounce 2s ease-in-out infinite; }
      `}</style>
      
      {/* Audio element - replace with your actual MP3 file URL */}
      <audio
        ref={audioRef}
        loop
        preload="auto"
      >
        <source src="/audio/Hơn Cả Yêu (Tropical).mp3" type="audio/mpeg" />
        {/* Alternative sources for browser compatibility */}
        <source src="/audio/Hơn Cả Yêu (Tropical).mp3" type="audio/ogg" />
        Your browser does not support the audio element.
      </audio>

      {/* Decorative floating hearts with glow */}
      <div className="absolute top-20 left-10 text-5xl heart-float heart-glow heart-beat">
        ❤️
      </div>
      <div className="absolute top-1/3 right-20 text-6xl heart-float heart-glow opacity-50 drift-motion" style={{ animationDelay: '0.5s' }}>
        💕
      </div>
      <div className="absolute bottom-32 left-1/4 text-5xl heart-float heart-glow heart-beat" style={{ animationDelay: '1s' }}>
        ❤️
      </div>
      <div className="absolute bottom-20 right-1/4 text-4xl heart-float drift-motion" style={{ animationDelay: '1.5s' }}>
        ✨
      </div>

      {/* Floating hearts background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(3)].map((_, i) => (
          <div
            key={i}
            className="absolute text-3xl floating-heart"
            style={{
              left: `${20 + i * 30}%`,
              bottom: '0',
              animationDelay: `${i * 0.6}s`,
            }}
          >
            ❤️
          </div>
        ))}
      </div>

      {/* Music button */}
      <button
        onClick={toggleMusic}
        className="fixed top-8 right-8 z-50 p-3 rounded-full bg-primary text-white hover:bg-primary/90 transition-all duration-300 shadow-md hover:scale-110"
        aria-label="Toggle background music"
        title={isPlaying ? 'Pause music' : 'Play music'}
      >
        {isPlaying ? (
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zM7 8a1 1 0 012 0v4a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v4a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
          </svg>
        ) : (
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
          </svg>
        )}
      </button>

      <div className="max-w-3xl mx-auto text-center z-10">
        {/* Main heading with staggered animation */}
        <div className="mb-8">
          <p className="text-primary font-light text-base tracking-widest uppercase mb-6 animate-in fade-in slide-in-from-bottom-8 duration-700 ease-out">
            Happy Valentine's Day
          </p>
          <h1 className="text-6xl md:text-7xl font-light text-foreground mb-4 leading-tight text-balance overflow-hidden">
            <span className="inline-block animate-in fade-in slide-in-from-bottom-8 duration-900 ease-out" style={{ animationDelay: '100ms' }}>
              Cảm ơn em
            </span>
            <br />
            <span className="inline-block animate-in fade-in slide-in-from-bottom-8 duration-900 ease-out" style={{ animationDelay: '200ms' }}>
              vì đã bước vào
            </span>
            <br />
            <span className="inline-block animate-in fade-in slide-in-from-bottom-8 duration-900 ease-out" style={{ animationDelay: '300ms' }}>
              cuộc đời anh
            </span>
          </h1>
        </div>

        {/* Subtitle with staggered effect */}
        <p className="subtitle-text text-lg md:text-xl text-foreground/70 font-light mb-12 leading-relaxed max-w-2xl mx-auto" style={{ animationDelay: '400ms' }}>
          Từ ngày 18/9/2025 đến bây giờ
        </p>

        {/* Days counter with enhanced animation */}
        <div className="mb-12 animate-in fade-in zoom-in duration-1000" style={{ animationDelay: '500ms' }}>
          <div className="inline-block px-8 py-6 rounded-2xl bg-gradient-to-br from-primary/10 to-secondary/10 border border-primary/20 backdrop-blur-sm hover:border-primary/40 hover:shadow-2xl transition-all duration-500 group" style={{
            animation: 'glow-grow 4s ease-in-out infinite'
          }}>
            <p className="text-6xl md:text-7xl font-light text-primary mb-2 group-hover:scale-110 transition-transform duration-300">
              {daysCount}
            </p>
            <p className="text-foreground/70 font-light text-base">ngày anh yêu em</p>
          </div>
        </div>

        {/* Divider with grow animation */}
        <div className="flex justify-center items-center gap-6 mb-12 animate-in fade-in duration-1000" style={{ animationDelay: '600ms' }}>
          <div className="h-px bg-primary/20" style={{ animation: 'divider-grow 1s ease-out 700ms forwards', width: 0 }}></div>
          <span className="text-2xl animate-in zoom-in duration-700" style={{ animationDelay: '700ms' }}>❤️</span>
          <div className="h-px bg-primary/20" style={{ animation: 'divider-grow 1s ease-out 700ms forwards reverse', width: 0 }}></div>
        </div>

        {/* CTA Button with bounce animation */}
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-1000" style={{ animationDelay: '800ms' }}>
          <a
            href="#story"
            className="inline-block px-8 py-3 bg-primary text-white font-light rounded-lg hover:bg-primary/90 transition-all duration-300 hover:shadow-lg cta-button"
          >
           Hành trình của chúng mình 
          </a>
        </div>
      </div>
    </section>
  );
}