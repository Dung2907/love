'use client';

import { useState, useRef, useEffect } from 'react';

const memories = [
  {
    id: 1,
    title: 'Lần đầu gặp nhau',
    description: 'Ngày hôm ấy, mọi thứ thay đổi vào đơn giản vì có em',
    color: 'from-rose-400 to-pink-300',
    emoji: '✨',
  },
  {
    id: 2,
    title: 'Chuyến du lịch đầu tiên',
    description: 'Chúng ta cùng khám phá những điều mới, tay nắm tay',
    color: 'from-pink-400 to-rose-300',
    emoji: '🌍',
  },
  {
    id: 3,
    title: 'Những buổi tối nhẹ nhàng',
    description: 'Chỉ cần em bên cạnh là đủ rồi',
    color: 'from-red-400 to-pink-300',
    emoji: '🌙',
  },
  {
    id: 4,
    title: 'Giấc mơ chung',
    description: 'Chúng ta cùng lên kế hoạch cho tương lai',
    color: 'from-pink-500 to-rose-400',
    emoji: '💫',
  },
  {
    id: 5,
    title: 'Những lúc khó khăn',
    description: 'Anh biết em luôn ở đó, yêu anh dù em ngã',
    color: 'from-rose-500 to-pink-400',
    emoji: '🌸',
  },
  {
    id: 6,
    title: 'Hôm nay và mãi mãi',
    description: 'Anh yêu em, hôm nay và mãi mãi',
    color: 'from-red-500 to-rose-400',
    emoji: '💝',
  },
];

export default function MemoryGallery() {
  const [selectedMemory, setSelectedMemory] = useState<number | null>(null);
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  return (
    <section className="py-20 px-4 bg-gradient-to-b from-pink-50 to-white relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-10 right-20 w-64 h-64 bg-primary opacity-5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-10 left-20 w-64 h-64 bg-secondary opacity-5 rounded-full blur-3xl"></div>

      <style>{`
        @keyframes scaleUp {
          from {
            opacity: 0;
            transform: scale(0.8);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }

        @keyframes floatCard {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-8px);
          }
        }

        @keyframes shimmerBorder {
          0%, 100% {
            box-shadow: 0 0 20px rgba(219, 39, 119, 0.3), inset 0 0 20px rgba(219, 39, 119, 0.1);
          }
          50% {
            box-shadow: 0 0 40px rgba(219, 39, 119, 0.6), inset 0 0 30px rgba(219, 39, 119, 0.2);
          }
        }

        .memory-card {
          transition: all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
          position: relative;
        }

        .memory-card:hover {
          animation: floatCard 2s ease-in-out infinite;
        }

        .memory-card.selected {
          animation: shimmerBorder 2s ease-in-out infinite;
        }

        .memory-overlay {
          animation: scaleUp 0.4s ease-out;
        }

        .memory-description {
          animation: slideInUp 0.5s ease-out forwards;
          opacity: 0;
        }

        @keyframes slideInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .emoji-bounce {
          animation: emojiBounce 0.6s ease-out;
        }

        @keyframes emojiBounce {
          0% {
            transform: scale(0) rotate(0deg);
            opacity: 0;
          }
          50% {
            transform: scale(1.2);
          }
          100% {
            transform: scale(1);
            opacity: 1;
          }
        }
      `}</style>

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-light text-foreground mb-4 animate-in fade-in slide-in-from-bottom-4 duration-700">
            Bộ Sưu Tập Kỷ Niệm
          </h2>
          <p className="text-lg text-muted-foreground font-light animate-in fade-in slide-in-from-bottom-4 duration-700 delay-100">
            Mỗi hình ảnh chứa một câu chuyện yêu thương
          </p>
          <div className="h-1 w-20 bg-primary mx-auto mt-4 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-200"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {memories.map((memory, index) => (
            <div
              key={memory.id}
              ref={(el) => {
                cardRefs.current[index] = el;
              }}
              onMouseEnter={() => setHoveredCard(memory.id)}
              onMouseLeave={() => setHoveredCard(null)}
              onClick={() => setSelectedMemory(selectedMemory === memory.id ? null : memory.id)}
              className={`memory-card cursor-pointer group relative ${selectedMemory === memory.id ? 'selected' : ''}`}
              style={{
                animation: `scaleUp 0.6s ease-out ${index * 0.1}s forwards`,
                opacity: 0,
              }}
            >
              <div
                className={`h-64 rounded-2xl bg-gradient-to-br ${memory.color} shadow-lg overflow-hidden relative transition-all duration-300 ${
                  hoveredCard === memory.id ? 'scale-105' : 'scale-100'
                }`}
              >
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/20 group-hover:bg-black/40 transition-all duration-300">
                  <div
                    className={`text-4xl mb-3 ${hoveredCard === memory.id ? 'emoji-bounce' : ''}`}
                    style={{
                      filter: hoveredCard === memory.id ? 'drop-shadow(0 0 10px rgba(255,255,255,0.8))' : 'none',
                    }}
                  >
                    {memory.emoji}
                  </div>
                  <div className="text-center text-white">
                    <p className="text-xl font-light">{memory.title}</p>
                  </div>
                </div>

                {/* Shimmer effect on hover */}
                {hoveredCard === memory.id && (
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-20 animate-shimmer"></div>
                )}
              </div>

              {selectedMemory === memory.id && (
                <div className="memory-description mt-4">
                  <p className="text-center text-muted-foreground font-light italic px-2 py-3 bg-gradient-to-r from-primary/5 to-secondary/5 rounded-lg">
                    {memory.description}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-20 text-center">
          <p className="text-lg text-muted-foreground font-light animate-in fade-in duration-700 delay-300">
            Và còn vô số khoảnh khắc đắt giá khác chưa kịp ghi lại...
          </p>
          <div className="flex justify-center gap-3 mt-8 flex-wrap">
            {[...Array(3)].map((_, i) => (
              <span
                key={i}
                className="text-3xl animate-bounce"
                style={{ animationDelay: `${i * 0.2}s` }}
              >
                💕
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
