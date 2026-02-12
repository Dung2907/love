'use client';

import { useState } from 'react';

interface Moment {
  id: number;
  title: string;
  emoji: string;
  color: string;
}

const moments: Moment[] = [
  {
    id: 1,
    title: 'Lần đầu gặp nhau',
    emoji: '✨',
    color: 'from-pink-200 to-rose-100',
  },
  {
    id: 2,
    title: 'Chuyến du lịch đầu tiên',
    emoji: '🌍',
    color: 'from-orange-200 to-pink-100',
  },
  {
    id: 3,
    title: 'Những buổi tối bên nhau',
    emoji: '🌙',
    color: 'from-purple-200 to-pink-100',
  },
  {
    id: 4,
    title: 'Hôn lễ anh em',
    emoji: '💍',
    color: 'from-rose-200 to-pink-100',
  },
  {
    id: 5,
    title: 'Những lúc cười tươi',
    emoji: '😄',
    color: 'from-yellow-200 to-pink-100',
  },
  {
    id: 6,
    title: 'Tình yêu vĩnh cửu',
    emoji: '❤️',
    color: 'from-red-200 to-pink-100',
  },
];

export default function MomentsGallery() {
  const [selectedMoment, setSelectedMoment] = useState<number | null>(null);

  return (
    <section className="py-20 px-4 bg-gradient-to-b from-pink-50 to-white">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16 animate-in fade-in slide-in-from-bottom-4 duration-700">
          <h2 className="text-4xl md:text-5xl font-light text-foreground mb-4">Bộ sưu tập khoảnh khắc yêu thương</h2>
          <p className="text-foreground/70 font-light">Mỗi hình ảnh chứa một câu chuyện về tình yêu</p>
          <div className="w-12 h-1 bg-primary mx-auto mt-4"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {moments.map((moment, index) => (
            <div
              key={moment.id}
              className="animate-in fade-in slide-in-from-bottom-4 duration-700"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <button
                onClick={() => setSelectedMoment(selectedMoment === moment.id ? null : moment.id)}
                className={`w-full aspect-square rounded-xl bg-gradient-to-br ${moment.color} shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 cursor-pointer flex items-center justify-center group relative overflow-hidden`}
              >
                <div className="relative z-10 text-center">
                  <div className="text-7xl mb-4 group-hover:scale-110 transition-transform duration-300">{moment.emoji}</div>
                  <h3 className="text-lg font-light text-foreground/80">{moment.title}</h3>
                </div>

                {/* Shimmer effect on hover */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-0 group-hover:opacity-100 transform -skew-x-12 group-hover:translate-x-full transition-all duration-700"></div>
              </button>

              {selectedMoment === moment.id && (
                <div className="mt-4 p-4 bg-white rounded-lg border border-primary/20 shadow-md animate-in fade-in duration-300">
                  <p className="text-foreground/70 font-light text-center">
                    {moment.title} - Một khoảnh khắc đẹp trong câu chuyện yêu thương của chúng ta
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <p className="text-foreground/60 font-light italic">
            Và còn vô số khoảnh khắc khác chưa kịp ghi lại trong những ngày tươi đẹp bên em...
          </p>
        </div>
      </div>
    </section>
  );
}
