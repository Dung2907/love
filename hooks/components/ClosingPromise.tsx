'use client';

import { useState } from 'react';
import RomanticConfetti from './RomanticConfetti';

export default function ClosingPromise() {
  const [handHolding, setHandHolding] = useState(false);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-primary/10 via-pink-50 to-white px-4 py-20">
      {handHolding && <RomanticConfetti />}
      <style>{`
        @keyframes float-heart {
          0% { transform: translateY(0) translateX(0) scale(1) rotate(0deg); opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 1; }
          100% { transform: translateY(-100vh) translateX(30px) scale(0.3) rotate(360deg); opacity: 0; }
        }
        @keyframes pulse-glow {
          0%, 100% { box-shadow: 0 0 20px rgba(220, 38, 38, 0.3), 0 0 40px rgba(220, 38, 38, 0.1); }
          50% { box-shadow: 0 0 40px rgba(220, 38, 38, 0.6), 0 0 80px rgba(220, 38, 38, 0.3); }
        }
        @keyframes text-shimmer {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        @keyframes ring-pulse {
          0%, 100% { transform: scale(1) rotate(0deg); filter: drop-shadow(0 0 5px rgba(220, 38, 38, 0.3)); }
          50% { transform: scale(1.1) rotate(5deg); filter: drop-shadow(0 0 20px rgba(220, 38, 38, 0.5)); }
        }
        @keyframes gentle-sway {
          0%, 100% { transform: translateX(0) translateY(0); }
          25% { transform: translateX(-5px) translateY(-3px); }
          50% { transform: translateX(5px) translateY(3px); }
          75% { transform: translateX(-3px) translateY(5px); }
        }
        @keyframes closing-fade-in {
          0% { opacity: 0; transform: translateY(20px) scale(0.95); }
          100% { opacity: 1; transform: translateY(0) scale(1); }
        }
        @keyframes subtitle-glow {
          0%, 100% { filter: drop-shadow(0 0 5px rgba(220, 38, 38, 0.2)); }
          50% { filter: drop-shadow(0 0 15px rgba(220, 38, 38, 0.4)); }
        }
        .heart-rain { animation: float-heart 3s ease-in forwards; }
        .ring-icon { animation: ring-pulse 2s ease-in-out infinite; }
        .heading-shimmer {
          background: linear-gradient(90deg, #dc2626, #991b1b, #dc2626);
          background-size: 200% 100%;
          animation: text-shimmer 4s ease-in-out infinite, closing-fade-in 1s ease-out forwards;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          opacity: 0;
        }
        .closing-subtitle {
          animation: closing-fade-in 1s ease-out forwards, subtitle-glow 2s ease-in-out infinite;
          opacity: 0;
          animation-delay: 100ms, 500ms;
        }
        .closing-ring {
          animation: closing-fade-in 0.8s ease-out forwards;
          opacity: 0;
          animation-delay: 300ms;
        }
        .button-interactive {
          transition: all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
          animation: closing-fade-in 1s ease-out forwards;
          opacity: 0;
          animation-delay: 500ms;
        }
        .button-interactive:hover {
          animation: gentle-sway 1s ease-in-out infinite !important;
        }
      `}</style>
      
      {/* Floating hearts animation */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(8)].map((_, i) => (
          <div
            key={i}
            className="absolute text-5xl heart-rain"
            style={{
              left: `${10 + Math.random() * 80}%`,
              bottom: '0',
              animationDelay: `${i * 0.4}s`,
            }}
          >
            ❤️
          </div>
        ))}
      </div>

      <div className="max-w-2xl mx-auto text-center z-10">
        <div className="mb-12">
          <h2 className="heading-shimmer text-5xl md:text-6xl font-light mb-6 leading-tight">
            Anh yêu em
          </h2>
          <p className="closing-subtitle text-2xl md:text-3xl font-light text-primary mb-4">
            Không chỉ hôm nay, mà là mãi mãi
          </p>
        </div>

        <div className="my-12 closing-ring">
          <div className="text-6xl mb-4 ring-icon animate-in fade-in duration-700" style={{ animationDelay: '300ms' }}>💍</div>
          <div className="inline-block w-px h-16 bg-gradient-to-b from-primary/30 to-transparent"></div>
        </div>

        <button
          onClick={() => setHandHolding(!handHolding)}
          className={`button-interactive px-8 py-6 rounded-full font-light text-lg transition-all duration-500 transform hover:scale-110 ${
            handHolding
              ? 'bg-primary text-white shadow-2xl scale-100'
              : 'border-2 border-primary text-primary hover:bg-primary/5 hover:shadow-lg'
          }`}
          style={handHolding ? { boxShadow: '0 0 40px rgba(220, 38, 38, 0.7), 0 0 60px rgba(220, 38, 38, 0.4)' } : {}}
        >
          {handHolding ? '💕 Em đã nắm tay anh' : 'Em đồng ý nắm tay anh lần nữa không? 💍'}
        </button>

        {handHolding && (
          <div className="mt-12 animate-in fade-in duration-500">
            <p className="text-2xl text-primary font-light mb-4">Cảm ơn em! 💕</p>
            <p className="text-foreground/70 font-light leading-relaxed max-w-xl mx-auto">
              Anh sẽ yêu em với tất cả trái tim của mình, và sẽ dành hết cuộc đời để làm em hạnh phúc. 
              Hôm nay là Valentine, nhưng mỗi ngày bên em đều là ngày của anh.
            </p>
          </div>
        )}

        <div className="mt-20 text-center space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-1000 delay-500">
          <p className="text-foreground/70 font-light">Happy Valentine's Day, em yêu! 🌹</p>
          <p className="text-sm text-foreground/50">Tạo với tình yêu vô hạn ❤️</p>
        </div>
      </div>
    </section>
  );
}
