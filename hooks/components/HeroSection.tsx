'use client';

interface HeroSectionProps {
  onMusicToggle: () => void;
  isMusicPlaying: boolean;
}

export default function HeroSection({ onMusicToggle, isMusicPlaying }: HeroSectionProps) {
  const createParticles = () => {
    const hearts = document.querySelectorAll('.hero-floating-heart');
    hearts.forEach((heart) => {
      const el = heart as HTMLElement;
      el.style.animation = 'none';
      setTimeout(() => {
        el.style.animation = '';
      }, 10);
    });
  };

  const words = 'Gửi em – người anh yêu nhất ❤️'.split(' ');

  return (
    <section className="min-h-screen bg-gradient-to-br from-background via-white to-pink-50 flex items-center justify-center relative overflow-hidden px-4">
      {/* Animated background orbs */}
      <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary opacity-5 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-secondary opacity-5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>

      {/* Floating hearts animation background */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(15)].map((_, i) => (
          <div
            key={i}
            className="absolute text-5xl opacity-10 hero-floating-heart"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animation: `float ${4 + i * 0.5}s ease-in-out infinite`,
            }}
          >
            ❤️
          </div>
        ))}
      </div>

      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); opacity: 0.1; }
          50% { transform: translateY(-30px) rotate(8deg); opacity: 0.2; }
        }
        
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes heartPulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.15); }
        }

        @keyframes glow {
          0%, 100% { filter: drop-shadow(0 0 5px rgba(219, 39, 119, 0.3)); }
          50% { filter: drop-shadow(0 0 20px rgba(219, 39, 119, 0.6)); }
        }

        @keyframes slideInRight {
          from {
            opacity: 0;
            transform: translateX(30px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        .word-animate {
          animation: fadeInUp 0.8s ease-out forwards;
          display: inline-block;
        }

        .heart-pulse {
          animation: heartPulse 1.2s ease-in-out infinite;
          filter: drop-shadow(0 0 10px rgba(219, 39, 119, 0.4));
        }

        .button-hover {
          transition: all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
        }

        .button-hover:hover {
          transform: translateY(-3px);
          box-shadow: 0 10px 25px rgba(219, 39, 119, 0.3);
        }

        .description-text {
          animation: fadeInUp 1.2s ease-out 0.3s forwards;
          opacity: 0;
        }
      `}</style>

      <div className="relative z-10 text-center max-w-2xl">
        <h1 className="text-5xl md:text-7xl font-light leading-tight mb-8 text-foreground">
          {words.map((word, index) => (
            <span
              key={index}
              className="word-animate inline-block mr-3 md:mr-4"
              style={{
                animationDelay: `${index * 0.15}s`,
              }}
            >
              {word}
            </span>
          ))}
        </h1>

        <p className="text-lg md:text-xl text-muted-foreground mb-12 font-light leading-relaxed max-w-xl mx-auto description-text">
          Nhân dịp Lễ Tình Nhân, anh muốn kể lại câu chuyện tình yêu đẹp nhất của cuộc đời anh
        </p>

        <div className="flex gap-4 justify-center flex-wrap" style={{ animation: 'fadeInUp 1s ease-out 0.6s forwards', opacity: 0 }}>
          <a
            href="#love-story"
            className="button-hover px-8 py-3 bg-primary text-primary-foreground rounded-full font-light relative overflow-hidden group"
          >
            <span className="relative z-10">Khám phá câu chuyện</span>
            <div className="absolute inset-0 bg-secondary opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </a>
          <button
            onClick={() => {
              onMusicToggle();
              createParticles();
            }}
            onMouseEnter={createParticles}
            className="button-hover px-8 py-3 border-2 border-primary text-primary rounded-full font-light hover:bg-primary hover:text-primary-foreground"
          >
            {isMusicPlaying ? '♫ Tắt nhạc' : '♪ Bật nhạc'}
          </button>
        </div>

        {/* Animated heart with glow */}
        <div className="mt-16 heart-pulse text-6xl inline-block cursor-pointer" onClick={createParticles} role="button" tabIndex={0}>
          ❤️
        </div>
      </div>
    </section>
  );
}
