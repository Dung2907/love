'use client';

import { useEffect, useState, useRef } from 'react';

interface Particle {
  id: number;
  left: string;
  delay: number;
  duration: number;
  size: string;
}

export default function EndingSection() {
  const [particles] = useState<Particle[]>(() =>
    [...Array(30)].map((_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      delay: Math.random() * 1,
      duration: 6 + Math.random() * 4,
      size: ['text-3xl', 'text-4xl', 'text-5xl'][Math.floor(Math.random() * 3)],
    }))
  );
  const sectionRef = useRef<HTMLDivElement>(null);

  const createConfetti = (x: number, y: number) => {
    // Create CSS-based confetti animation
    const heart = document.createElement('div');
    heart.innerHTML = '❤️';
    heart.style.position = 'fixed';
    heart.style.left = x + 'px';
    heart.style.top = y + 'px';
    heart.style.fontSize = '20px';
    heart.style.pointerEvents = 'none';
    heart.style.zIndex = '9999';
    
    document.body.appendChild(heart);
    
    // Animate using CSS
    heart.style.animation = 'confetti-fall 2s ease-out forwards';
    
    setTimeout(() => heart.remove(), 2000);
  };

  return (
    <section
      ref={sectionRef}
      className="py-20 px-4 bg-gradient-to-b from-white via-pink-50 to-rose-100 relative overflow-hidden min-h-screen flex items-center justify-center"
    >
      {/* Floating heart particles */}
      {particles.map((particle) => (
        <div
          key={particle.id}
          className={`absolute ${particle.size} animate-rise pointer-events-none`}
          style={{
            left: particle.left,
            bottom: '-50px',
            opacity: 0.3,
            animation: `rise ${particle.duration}s ease-in infinite`,
            animationDelay: `${particle.delay}s`,
          }}
        >
          ❤️
        </div>
      ))}

      {/* Decorative gradient orbs */}
      <div className="absolute -top-40 -right-40 w-96 h-96 bg-primary opacity-5 rounded-full blur-3xl"></div>
      <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-secondary opacity-5 rounded-full blur-3xl"></div>



      <style>{`
        @keyframes rise {
          to {
            transform: translateY(-150vh) rotate(360deg);
            opacity: 0;
          }
        }

        @keyframes confetti-fall {
          0% {
            transform: translateY(0) rotate(0deg);
            opacity: 1;
          }
          100% {
            transform: translateY(100vh) rotate(720deg);
            opacity: 0;
          }
        }

        @keyframes heartBounceEnding {
          0%, 100% {
            transform: scale(1);
          }
          50% {
            transform: scale(1.2);
          }
        }

        @keyframes glow-strong {
          0%, 100% {
            filter: drop-shadow(0 0 15px rgba(219, 39, 119, 0.5));
          }
          50% {
            filter: drop-shadow(0 0 30px rgba(219, 39, 119, 0.8));
          }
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

        @keyframes slideIn {
          from {
            opacity: 0;
            transform: scale(0.9);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }

        .ending-title {
          animation: fadeInUp 0.8s ease-out;
        }

        .ending-subtitle {
          animation: fadeInUp 0.8s ease-out 0.2s forwards;
          opacity: 0;
        }

        .ending-heart {
          animation: heartBounceEnding 1.5s ease-in-out infinite, glow-strong 2s ease-in-out infinite;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .ending-heart:hover {
          transform: scale(1.3);
          filter: drop-shadow(0 0 40px rgba(219, 39, 119, 1));
        }

        .ending-content {
          animation: slideIn 0.8s ease-out 0.4s forwards;
          opacity: 0;
        }

        .quote-highlight {
          background: linear-gradient(135deg, rgb(219, 39, 119), rgb(244, 63, 94));
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          font-weight: 600;
        }

        .button-ending {
          transition: all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
        }

        .button-ending:hover {
          transform: translateY(-4px);
          box-shadow: 0 15px 35px rgba(219, 39, 119, 0.4);
        }

        .confetti-piece {
          width: 10px;
          height: 10px;
          background-color: rgba(255, 255, 255, 0.8);
          border-radius: 50%;
        }
      `}</style>

      <div className="max-w-3xl mx-auto relative z-10 text-center">
        <h2 className="text-5xl md:text-6xl font-light text-foreground mb-8 ending-title">
          Cảm ơn em đã đến bên anh
        </h2>

        <p className="text-4xl md:text-5xl font-light text-primary mb-12 ending-subtitle">
          Anh yêu em, hôm nay và mãi mãi.
        </p>

        <div className="h-1 w-20 bg-primary mx-auto mb-12 ending-subtitle" style={{ animationDelay: '0.3s' }}></div>

        <p className="text-lg text-muted-foreground font-light leading-relaxed max-w-xl mx-auto mb-12 ending-subtitle" style={{ animationDelay: '0.4s' }}>
          Bây giờ, khi em nhìn lại những dòng chữ này, anh muốn em biết rằng mỗi từ đều chân thành. Em là tình yêu lớn nhất của anh, là điều anh cảm ơn cuộc sống mỗi ngày.
        </p>

        <div className="flex flex-col items-center gap-8 ending-content">
          <div
            className="text-8xl ending-heart"
            onClick={(e) => createConfetti(e.currentTarget.getBoundingClientRect().left + 50, e.currentTarget.getBoundingClientRect().top + 50)}
            role="button"
            tabIndex={0}
          >
            ❤️
          </div>

          <p className="text-xl text-foreground font-light italic quote-highlight">
            "Trong tình yêu, anh chỉ cần duy nhất là em"
          </p>
        </div>

        <div className="mt-16 text-center">
          <button
            onClick={() => {
              window.scrollTo({
                top: 0,
                behavior: 'smooth',
              });
            }}
            className="button-ending px-8 py-3 bg-primary text-primary-foreground rounded-full font-light relative overflow-hidden group"
          >
            <span className="relative z-10">Quay lại đầu trang</span>
            <div className="absolute inset-0 bg-secondary opacity-0 group-hover:opacity-100 transition-opacity"></div>
          </button>
        </div>

        <div className="mt-12 text-muted-foreground font-light text-sm ending-content" style={{ animationDelay: '0.6s' }}>
          <p className="text-base">Tạo với tình yêu vô hạn</p>
          <div className="flex justify-center gap-2 mt-2 text-lg">
            <span>❤️</span>
            <span>💕</span>
            <span>❤️</span>
          </div>
          <p className="mt-4">Happy Valentine's Day, em yêu!</p>
        </div>
      </div>
    </section>
  );
}
