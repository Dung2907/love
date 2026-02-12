'use client';

import { useState } from 'react';

interface StoryMilestone {
  id: number;
  title: string;
  description: string;
  date: string;
  emoji: string;
}

const milestones: StoryMilestone[] = [
  {
    id: 1,
    title: 'Ngày tình yêu bắt đầu',
    description: 'Từ ngày 18/9, em bước vào cuộc đời anh và làm thay đổi tất cả. Anh chưa từng tưởng tượng rằng tình yêu lại có thể quá tươi sáng như vậy. Mỗi lần gặp em, anh lại cảm thấy như lần đầu tiên yêu.',
    date: '18/9 - Khởi đầu',
    emoji: '✨',
  },
  {
    id: 2,
    title: 'Hàng ngày bên em',
    description: 'Từ đó đến bây giờ, anh đã trải qua bao nhiêu tháng hạnh phúc bên em. Từ những nụ cười nhỏ nhất, những lúc im lặng thoải mái, cho tới những khoảnh khắc cười vỡ oà. Đó là những quý báu nhất trong đời anh.',
    date: 'Ngày qua ngày',
    emoji: '💕',
  },
  {
    id: 3,
    title: 'Những ước mơ chung',
    description: 'Anh muốn xây dựng một tương lai với em. Là lúc em tin tưởng anh, tin rằng anh sẽ bên cạnh em mãi mãi. Cùng nhau vượt qua mọi khó khăn, cùng nhau tạo nên những kỷ niệm đẹp.',
    date: 'Hiện tại và mãi',
    emoji: '🌍',
  },
  {
    id: 4,
    title: 'Mãi yêu em',
    description: 'Anh hứa sẽ yêu em không phải vì em hoàn hảo, mà vì em là em. Yêu từng khía cạnh của em, từng giây phút chúng ta ở bên nhau. Anh yêu em, hôm nay và mãi mãi.',
    date: 'Mãi mãi',
    emoji: '❤️',
  },
];

export default function LoveStoryTimeline() {
  const [expandedId, setExpandedId] = useState<number | null>(null);

  return (
    <section id="story" className="py-20 px-4 bg-white">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-16 animate-in fade-in slide-in-from-bottom-4 duration-700">
          <h2 className="text-4xl md:text-5xl font-light text-foreground mb-4">Câu chuyện của chúng mình</h2>
          <div className="w-12 h-1 bg-primary mx-auto"></div>
        </div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-primary/20"></div>

          {/* Milestones */}
          <div className="space-y-12">
            {milestones.map((milestone, index) => (
              <div key={milestone.id} className={`flex items-center gap-8 ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}>
                {/* Left/Right content */}
                <div className="w-1/2 text-right" style={{ direction: index % 2 === 0 ? 'ltr' : 'rtl' }}>
                  <button
                    onClick={() => setExpandedId(expandedId === milestone.id ? null : milestone.id)}
                    className="block w-full p-6 bg-gradient-to-br from-pink-50 to-white rounded-lg border border-primary/20 hover:border-primary/50 transition-all duration-300 hover:shadow-lg text-left"
                  >
                    <p className="text-sm text-primary font-light tracking-wider uppercase mb-2">{milestone.date}</p>
                    <h3 className="text-xl font-light text-foreground mb-3">{milestone.title}</h3>
                    {expandedId === milestone.id && (
                      <p className="text-foreground/70 font-light leading-relaxed animate-in fade-in duration-300">{milestone.description}</p>
                    )}
                  </button>
                </div>

                {/* Timeline dot */}
                <div className="w-16 flex justify-center relative z-10">
                  <div className="w-14 h-14 rounded-full bg-white border-4 border-primary flex items-center justify-center text-2xl hover:scale-110 transition-transform duration-300 cursor-pointer">
                    {milestone.emoji}
                  </div>
                </div>

                {/* Placeholder for opposite side */}
                <div className="w-1/2"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
