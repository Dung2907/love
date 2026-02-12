'use client';

import { useEffect, useState } from 'react';

interface Heart {
  id: number;
  left: number;
  delay: number;
  duration: number;
  size: string;
  opacity: number;
}

export default function FloatingHearts() {
  const [hearts, setHearts] = useState<Heart[]>([]);

  useEffect(() => {
    const generateHearts = () => {
      const newHearts: Heart[] = Array.from({ length: 12 }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        delay: Math.random() * 1.5,
        duration: 4 + Math.random() * 3,
        size: ['text-2xl', 'text-3xl', 'text-4xl', 'text-5xl'][
          Math.floor(Math.random() * 4)
        ],
        opacity: 0.3 + Math.random() * 0.5,
      }));
      setHearts(newHearts);
    };

    generateHearts();
    const interval = setInterval(generateHearts, 6000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      <style>{`
        @keyframes float-gentle {
          0% {
            transform: translateY(100vh) translateX(0) scale(0.5);
            opacity: 0;
          }
          10% {
            opacity: var(--heart-opacity, 0.5);
          }
          90% {
            opacity: var(--heart-opacity, 0.5);
          }
          100% {
            transform: translateY(-100vh) translateX(50px) scale(0);
            opacity: 0;
          }
        }
        @keyframes gentle-drift {
          0%, 100% {
            transform: translateX(0);
          }
          50% {
            transform: translateX(30px);
          }
        }
        .floating-heart {
          position: fixed;
          animation: float-gentle linear forwards, gentle-drift 3s ease-in-out infinite;
          will-change: transform;
        }
      `}</style>

      {hearts.map((heart) => (
        <div
          key={`${heart.id}-${heart.delay}`}
          className={`floating-heart ${heart.size}`}
          style={{
            left: `${heart.left}%`,
            bottom: '-50px',
            animationDuration: `${heart.duration}s, 3s`,
            animationDelay: `${heart.delay}s, ${heart.delay}s`,
            '--heart-opacity': heart.opacity,
          } as React.CSSProperties}
        >
          ❤️
        </div>
      ))}
    </div>
  );
}
