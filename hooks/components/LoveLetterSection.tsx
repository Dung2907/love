'use client';

const letterParagraphs = [
  'Em yêu thương,',
  'Viết những dòng chữ này, anh muốn nói lên tất cả những gì anh cảm nhận mỗi khi nhìn vào mắt em.',
  'Em đã dạy anh rằng tình yêu không chỉ là những lời nói ngọt ngào, mà là những hành động nhỏ hàng ngày. Là cách em quan tâm, là sự kiên nhẫn em dành cho anh, là niềm tin em có với anh. Anh cảm ơn em vì tất cả, vì hàng triệu lần em lựa chọn anh mỗi sáng thức dậy.',
  'Anh biết ơn cuộc sống đã cho anh gặp em. Anh biết ơn vì những nỗi đau vì chúng làm chúng ta yêu thương nhau mãnh liệt hơn. Anh biết ơn vì mỗi lần em giữ tay anh khi anh yếu đuối.',
  'Anh hứa sẽ yêu em không phải vì em hoàn hảo, mà vì em là em. Anh hứa sẽ bên cạnh em trong mỗi bước đi. Anh hứa sẽ làm cho em cười, dỗ dành khi em buồn, và bao bọc em bằng tình yêu lãng mạn nhất.',
  'Cảm ơn em đã đến bên anh. Anh yêu em, hôm nay và mãi mãi.',
];

export default function LoveLetterSection() {
  return (
    <section className="py-20 px-4 bg-white relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary opacity-3 rounded-full blur-3xl -mr-40 -mt-40"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-secondary opacity-3 rounded-full blur-3xl -ml-40 -mb-40"></div>

      <style>{`
        @keyframes slideInLeft {
          from {
            opacity: 0;
            transform: translateX(-20px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes glow {
          0%, 100% {
            filter: drop-shadow(0 0 8px rgba(219, 39, 119, 0.4));
          }
          50% {
            filter: drop-shadow(0 0 20px rgba(219, 39, 119, 0.8));
          }
        }

        .letter-paragraph {
          animation: slideInLeft 0.6s ease-out forwards;
          opacity: 0;
        }

        .letter-card {
          transition: all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
        }

        .letter-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 20px 40px rgba(219, 39, 119, 0.2);
        }

        .glowing-text {
          animation: glow 2s ease-in-out infinite;
        }

        .quote-text {
          font-style: italic;
          background: linear-gradient(135deg, rgb(219, 39, 119), rgb(244, 63, 94));
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
      `}</style>

      <div className="max-w-3xl mx-auto relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-5xl md:text-6xl font-light text-foreground mb-4 animate-in fade-in slide-in-from-bottom-4 duration-700">
            Thư Tình Của Anh
          </h2>
          <div className="h-1 w-20 bg-primary mx-auto animate-in fade-in slide-in-from-bottom-4 duration-700 delay-200"></div>
        </div>

        <div className="letter-card bg-gradient-to-br from-pink-50 to-rose-50 rounded-3xl p-8 md:p-12 shadow-xl border-2 border-primary/20">
          {letterParagraphs.map((para, index) => (
            <p
              key={index}
              className={`text-lg text-foreground font-light leading-relaxed mb-6 letter-paragraph ${
                index === 0 || index === letterParagraphs.length - 2 ? 'font-semibold' : ''
              }`}
              style={{
                animationDelay: `${index * 0.15}s`,
              }}
            >
              {para}
            </p>
          ))}

          <p
            className="text-lg text-foreground font-light leading-relaxed mt-8 letter-paragraph"
            style={{
              animationDelay: `${letterParagraphs.length * 0.15}s`,
            }}
          >
            Với tất cả trái tim anh,
            <br />
            <span className="text-3xl inline-block mt-2 glowing-text">
              ❤️
            </span>
          </p>
        </div>

        <div className="mt-12 text-center">
          <p className="quote-text text-lg italic animate-in fade-in duration-1000 delay-500">
            "Tình yêu là khi bạn có thể nghe được tiếng trái tim của ai đó nhịp cùng với tiếng trái tim của bạn."
          </p>
        </div>
      </div>
    </section>
  );
}
