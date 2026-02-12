'use client';

const paragraphs = [
  {
    title: 'Chúng ta gặp nhau',
    content: 'Từ ngày 18/9/2025, anh gặp em và biết ngay rằng cuộc sống anh sắp thay đổi. Có thứ gì đó trong ánh mắt em, trong nụ cười em, khiến anh cảm thấy như tim mình vừa tìm được nơi nó thuộc về. Khoảnh khắc ấy, anh biết em là người em đang tìm kiếm suốt cuộc đời.',
  },
  {
    title: 'Cảm xúc khi yêu em',
    content: 'Tình yêu anh với em không phải là một cơn bão đột ngột, mà là ánh nắng len lỏi từ từ vào tâm hồn. Mỗi ngày với em, anh cảm thấy mình trở nên tốt hơn, nhân hậu hơn, yêu thương hơn. Hình ảnh em luôn ở đầu tiên khi anh tỉnh dậy, và em là lý do anh muốn mỗi ngày tiếp theo sẽ tốt hơn.',
  },
  {
    title: 'Em mang lại những thay đổi',
    content: 'Trước khi gặp em, anh không biết tình yêu có thể khiến trái tim đập nhanh thế nào. Em dạy anh thế nào là yêu thương thật sự - không chỉ là lời nói ngọt ngào, mà là những hành động nhỏ mỗi ngày. Em khiến anh tin vào những giấc mơ, tin vào một tương lai đầy hy vọng, tin vào sự may mắn của cuộc sống.',
  },
  {
    title: 'Hành trình tiếp theo',
    content: 'Anh không biết tương lai sẽ mang lại những gì, nhưng anh biết chắc chắn rằng anh muốn em ở bên cạnh. Chúng mình sẽ đi qua những khoảnh khắc vui vẻ, những lúc khó khăn, nhưng tình yêu này sẽ là ngọn hải đăng chiếu sáng con đường của chúng ta. Anh yêu em - không phải vì hoàn hảo, mà vì em là em.',
  },
];

export default function LoveStory() {
  return (
    <section id="love-story" className="py-20 px-4 bg-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-20 right-10 w-40 h-40 bg-pink-100 rounded-full opacity-20 blur-3xl"></div>
      <div className="absolute bottom-20 left-10 w-40 h-40 bg-rose-100 rounded-full opacity-20 blur-3xl"></div>

      <style>{`
        @keyframes slideInLeft {
          from {
            opacity: 0;
            transform: translateX(-40px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes slideInRight {
          from {
            opacity: 0;
            transform: translateX(40px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes glow-text {
          0%, 100% { text-shadow: 0 0 5px rgba(220, 38, 38, 0.2); }
          50% { text-shadow: 0 0 20px rgba(220, 38, 38, 0.4), 0 0 30px rgba(220, 38, 38, 0.2); }
        }

        @keyframes border-pulse-glow {
          0%, 100% { 
            border-color: rgba(220, 38, 38, 0.2);
            box-shadow: inset 0 0 10px rgba(220, 38, 38, 0.1);
          }
          50% { 
            border-color: rgba(220, 38, 38, 0.5);
            box-shadow: inset 0 0 20px rgba(220, 38, 38, 0.2), 0 0 15px rgba(220, 38, 38, 0.15);
          }
        }

        @keyframes slide-up-fade {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes underline-grow {
          from {
            width: 0;
          }
          to {
            width: 100%;
          }
        }

        @keyframes stagger-in {
          0% {
            opacity: 0;
            transform: translateY(20px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes fade-in-scale {
          0% {
            opacity: 0;
            transform: scale(0.98);
          }
          100% {
            opacity: 1;
            transform: scale(1);
          }
        }

        .story-title {
          animation: glow-text 3s ease-in-out infinite;
          position: relative;
          display: inline-block;
        }

        .story-title::after {
          content: '';
          position: absolute;
          bottom: -8px;
          left: 0;
          height: 2px;
          background: linear-gradient(90deg, rgba(220, 38, 38, 0.5), transparent);
          animation: underline-grow 0.8s ease-out forwards;
        }

        .story-section {
          border-left: 3px solid rgba(220, 38, 38, 0.2);
          padding-left: 24px;
          animation: border-pulse-glow 4s ease-in-out infinite, stagger-in 0.8s ease-out forwards;
          transition: all 0.3s ease;
          opacity: 0;
        }

        .story-section:hover {
          border-left-color: rgba(220, 38, 38, 0.6);
          padding-left: 28px;
          transform: translateX(4px);
        }

        .story-paragraph {
          animation: slideInLeft 0.8s ease-out forwards;
          opacity: 0;
        }

        .heart-accent {
          animation: slideInRight 0.8s ease-out forwards;
          opacity: 0;
        }
      `}</style>

      <div className="max-w-3xl mx-auto relative z-10">
        <div className="text-center mb-16 animate-in fade-in slide-in-from-bottom-8 duration-1000">
          <h2 className="text-4xl md:text-5xl font-light text-foreground mb-4">Câu chuyện tình yêu</h2>
          <div className="h-px w-20 bg-primary/30 mx-auto animate-in grow duration-1000 origin-left"></div>
        </div>

        <div className="space-y-10 text-lg text-foreground/70 font-light leading-relaxed">
          {paragraphs.map((section, index) => (
            <div 
              key={index} 
              className="story-section" 
              style={{ 
                animationDelay: `${200 + index * 150}ms`,
                opacity: 0
              }}
            >
              <h3 className="story-title text-2xl font-light text-foreground mb-3">{section.title}</h3>
              <p className="text-lg text-foreground/70 font-light leading-relaxed">
                {section.content}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center animate-in fade-in slide-in-from-bottom-4 duration-1000" style={{ animationDelay: '800ms' }}>
          <div className="inline-block px-6 py-4 border border-primary/20 rounded-lg hover:border-primary/50 hover:shadow-lg transition-all duration-300">
            <p className="text-2xl text-primary font-light italic">
              "Em là điều tốt nhất mà cuộc sống từng mang lại cho anh"
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
