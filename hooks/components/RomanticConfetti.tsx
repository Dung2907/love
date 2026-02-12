'use client';

import { useEffect, useState } from 'react';

interface Confetti {
  id: number;
  left: number;
  delay: number;
  duration: number;
  emoji: string;
}

export default function RomanticConfetti() {
  const [confetti, setConfetti] = useState<Confetti[]>([]);
  const emojis = ['❤️', '💕', '✨', '💖', '🌹', '💝'];

  useEffect(() => {
    const generateConfetti = () => {
      const newConfetti: Confetti[] = Array.from({ length: 20 }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        delay: Math.random() * 0.5,
        duration: 3 + Math.random() * 2,
        emoji: emojis[Math.floor(Math.random() * emojis.length)],
      }));
      setConfetti(newConfetti);
    };

    generateConfetti();
    const interval = setInterval(generateConfetti, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden">
      <style>{`
        @keyframes confetti-fall {
          0% {
            transform: translateY(-100px) rotate(0deg) scale(1);
            opacity: 1;
          }
          10% {
            opacity: 1;
          }
          90% {
            opacity: 1;
          }
          100% {
            transform: translateY(100vh) rotate(720deg) scale(0.5);
            opacity: 0;
          }
        }
        @keyframes confetti-sway {
          0%, 100% {
            transform: translateX(0);
          }
          25% {
            transform: translateX(30px);
          }
          75% {
            transform: translateX(-30px);
          }
        }
        .confetti-piece {
          position: fixed;
          font-size: 2rem;
          animation: confetti-fall linear forwards, confetti-sway 2s ease-in-out infinite;
        }
      `}</style>

      {confetti.map((piece) => (
        <div
          key={`${piece.id}-${piece.delay}`}
          className="confetti-piece"
          style={{
            left: `${piece.left}%`,
            top: '-50px',
            animationDuration: `${piece.duration}s`,
            animationDelay: `${piece.delay}s`,
          }}
        >
          {piece.emoji}
        </div>
      ))}
    </div>
  );
}
