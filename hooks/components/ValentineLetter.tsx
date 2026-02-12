'use client';

export default function ValentineLetter() {
  return (
    <section className="py-20 px-4 bg-white relative overflow-hidden">
      <style>{`
        @keyframes card-glow {
          0%, 100% { box-shadow: 0 10px 40px rgba(220, 38, 38, 0.1), inset 0 1px 0 rgba(255,255,255,0.6); }
          50% { box-shadow: 0 20px 50px rgba(220, 38, 38, 0.2), inset 0 1px 0 rgba(255,255,255,0.8); }
        }
        @keyframes card-hover-lift {
          0% { transform: translateY(0px); }
          100% { transform: translateY(-8px); }
        }
        @keyframes text-appear {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes paragraph-slide {
          from {
            opacity: 0;
            transform: translateX(-20px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        @keyframes heart-beat-subtle {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.15); }
        }
        .letter-card {
          animation: card-glow 4s ease-in-out infinite;
          transition: all 0.5s cubic-bezier(0.34, 1.56, 0.64, 1);
        }
        .letter-card:hover {
          animation: card-hover-lift 0.6s ease-out forwards;
        }
        .letter-paragraph {
          animation: paragraph-slide 0.8s ease-out forwards;
          opacity: 0;
        }
        .letter-heart {
          animation: heart-beat-subtle 1.5s ease-in-out infinite;
          display: inline-block;
        }
      `}</style>

      <div className="absolute -top-40 right-0 w-80 h-80 bg-primary/5 rounded-full blur-3xl"></div>
      <div className="absolute -bottom-40 left-0 w-80 h-80 bg-secondary/5 rounded-full blur-3xl"></div>

      <div className="max-w-3xl mx-auto relative z-10">
        <div className="text-center mb-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
          <h2 className="text-4xl md:text-5xl font-light text-foreground mb-4">Lời nhắn từ trái tim anh</h2>
          <div className="w-12 h-1 bg-primary mx-auto"></div>
        </div>

        <div className="letter-card bg-gradient-to-br from-pink-50 via-white to-rose-50 rounded-2xl p-8 md:p-12 shadow-lg border border-primary/20 relative overflow-hidden animate-in fade-in slide-in-from-bottom-6 duration-1000">
          {/* Decorative corner */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full -mr-16 -mt-16"></div>
          <div className="absolute bottom-0 left-0 w-40 h-40 bg-primary/5 rounded-full -ml-20 -mb-20"></div>

          <div className="relative z-10 space-y-6 text-foreground font-light leading-relaxed">
            <p className="letter-paragraph text-lg" style={{ animationDelay: '0.1s' }}>
              <span className="text-primary font-semibold">Em yêu thương,</span>
            </p>

            <p className="letter-paragraph text-lg" style={{ animationDelay: '0.2s' }}>
              Viết những dòng chữ này, anh muốn bạn biết rằng mỗi ngày khi anh thức dậy, điều đầu tiên anh suy nghĩ là em. Em không chỉ là tình yêu của anh, em là lý do để anh muốn trở thành phiên bản tốt nhất của chính mình.
            </p>

            <p className="letter-paragraph text-lg" style={{ animationDelay: '0.3s' }}>
              Cảm ơn em vì đã ở bên anh trong những ngày nắng đẹp lẫn giông bão. Cảm ơn em vì đã lựa chọn anh, mỗi sáng thức dậy. Cảm ơn em vì những lúc em nắm lấy tay anh khi anh yếu đuối, và những lúc em cười khiến anh quên đi tất cả những buồn phiền.
            </p>

            <p className="letter-paragraph text-lg" style={{ animationDelay: '0.4s' }}>
              Dù thế giới có thay đổi thế nào, anh vẫn chọn nắm tay em đến cuối con đường. Anh hứa sẽ yêu em không phải vì em hoàn hảo, mà vì em là em – với tất cả những điều anh yêu ở em.
            </p>

            <p className="letter-paragraph text-lg" style={{ animationDelay: '0.5s' }}>
              Những kỷ niệm quý giá mà chúng ta chia sẻ – những chuyến đi, những giây phút im lặng, những lần cười tươi – đó chính là kho báu lớn nhất của anh. Anh muốn tạo vô số khoảnh khắc như vậy cùng em.
            </p>

            <div className="pt-6 border-t border-primary/20 letter-paragraph" style={{ animationDelay: '0.6s' }}>
              <p className="text-lg mb-4">
                Anh yêu em – không chỉ hôm nay, mà là mãi mãi.
              </p>
              <p className="text-3xl text-center letter-heart">❤️</p>
            </div>

            <div className="pt-6 text-center letter-paragraph" style={{ animationDelay: '0.7s' }}>
              <p className="italic text-foreground/70">
                "Tình yêu là khi bạn có thể nghe được tiếng trái tim của ai đó nhịp cùng với tiếng trái tim của bạn."
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
