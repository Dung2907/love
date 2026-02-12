'use client';

import { useState, useEffect, useRef } from 'react';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

export default function TimelineSection() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });
  const [daysTogether, setDaysTogether] = useState(0);
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const meetingDate = new Date('2025-02-14').getTime();

    const timer = setInterval(() => {
      const now = new Date().getTime();
      const distance = meetingDate - now;

      if (distance > 0) {
        setTimeLeft({
          days: Math.floor(distance / (1000 * 60 * 60 * 24)),
          hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((distance % (1000 * 60)) / 1000),
        });
      }
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const startDate = new Date('2023-03-15').getTime();
    const now = new Date().getTime();
    const days = Math.floor((now - startDate) / (1000 * 60 * 60 * 24));
    setDaysTogether(days);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const TimeBox = ({ label, value, index }: { label: string; value: number; index?: number }) => (
    <div
      className="flex flex-col items-center animate-in fade-in slide-in-from-bottom-4 duration-500"
      style={{
        animationDelay: `${index ? index * 0.1 : 0}s`,
      }}
    >
      <div
        className="bg-gradient-to-br from-primary to-secondary text-primary-foreground rounded-xl p-6 min-w-24 md:min-w-32 flex items-center justify-center shadow-lg relative transition-all duration-500"
        style={{
          boxShadow: '0 10px 25px rgba(219, 39, 119, 0.2)',
        }}
      >
        <span className="text-4xl md:text-5xl font-light">{String(value).padStart(2, '0')}</span>
      </div>
      <p className="text-sm md:text-base text-muted-foreground font-light mt-3 uppercase tracking-wider">{label}</p>
    </div>
  );

  return (
    <section className="py-20 px-4 bg-gradient-to-b from-pink-50 to-white relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary opacity-5 rounded-full blur-3xl"></div>
      <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-secondary opacity-5 rounded-full blur-3xl"></div>

      <style>{`
        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translateY(-20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .timeline-divider {
          animation: slideDown 0.8s ease-out 0.5s forwards;
          opacity: 0;
        }

        .pulse-glow {
          animation: pulse-glow 2s ease-in-out infinite;
        }

        .heart-float {
          animation: heartFloat 3s ease-in-out infinite;
        }

        @keyframes pulse-glow {
          0%, 100% {
            box-shadow: 0 0 20px rgba(219, 39, 119, 0.3);
          }
          50% {
            box-shadow: 0 0 40px rgba(219, 39, 119, 0.6);
          }
        }

        @keyframes heartFloat {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-20px);
          }
        }
      `}</style>

      <div className="max-w-4xl mx-auto relative z-10" ref={sectionRef}>
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-light text-foreground mb-4 animate-in fade-in slide-in-from-bottom-4 duration-700">
            Khoảnh Khắc Đặc Biệt
          </h2>
          <div className="h-1 w-20 bg-primary mx-auto animate-in fade-in slide-in-from-bottom-4 duration-700 delay-200"></div>
        </div>

        {/* Days Together */}
        <div className="mb-16">
          <p className="text-center text-lg text-muted-foreground font-light mb-8 animate-in fade-in slide-in-from-bottom-2 duration-500">
            Chúng ta đã bên nhau
          </p>
          <div className="flex justify-center gap-2 md:gap-4 flex-wrap">
            {isVisible && <TimeBox label="Ngày" value={daysTogether} />}
          </div>
          <p className="text-center text-muted-foreground font-light mt-4 animate-in fade-in duration-700 delay-300">
            và mỗi ngày anh vẫn yêu em hơn.
          </p>
        </div>

        {/* Animated divider */}
        <div className="timeline-divider h-1 bg-gradient-to-r from-transparent via-primary to-transparent my-12"></div>

        {/* Countdown to Valentine's */}
        <div>
          <p className="text-center text-lg text-muted-foreground font-light mb-8 animate-in fade-in slide-in-from-bottom-2 duration-500 delay-100">
            Còn lại cho Lễ Tình Nhân
          </p>
          <div className="flex justify-center gap-2 md:gap-4 flex-wrap">
            {isVisible && (
              <>
                <TimeBox label="days" value={timeLeft.days} index={0} />
                <TimeBox label="hours" value={timeLeft.hours} index={1} />
                <TimeBox label="minutes" value={timeLeft.minutes} index={2} />
                <TimeBox label="seconds" value={timeLeft.seconds} index={3} />
              </>
            )}
          </div>
          <p className="text-center text-muted-foreground font-light mt-4 animate-in fade-in duration-700 delay-400">
            để anh tỏ tình yêu của anh cho em một lần nữa.
          </p>
        </div>

        {/* Animated hearts */}
        <div className="mt-16 text-center flex justify-center gap-4">
          {[...Array(3)].map((_, i) => (
            <div
              key={i}
              className="text-5xl pulse-glow heart-float animate-in fade-in duration-700"
              style={{
                animationDelay: `${0.5 + i * 0.2}s`,
              }}
            >
              💕
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
