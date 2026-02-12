'use client';

import { useState } from 'react';
import Image from 'next/image';

interface Photo {
  id: number;
  title: string;
  description: string;
  image: string;
}

const photos: Photo[] = [
  {
    id: 1,
    title: 'Khoảnh khắc đầu tiên',
    description: 'Lần đầu mình đi chơi cùng nhau',
    image: 'https://images.unsplash.com/photo-1518895949257-7621c3c786d7?w=500&h=500&fit=crop',
  },
  {
    id: 2,
    title: 'Em nhoài cười',
    description: 'Nụ cười em là thứ anh yêu nhất',
    image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=500&h=500&fit=crop',
  },
  {
    id: 3,
    title: 'Những lúc bình yên',
    description: 'Chỉ cần em bên cạnh là đủ',
    image: 'https://images.unsplash.com/photo-1511379938547-c1f69b13d835?w=500&h=500&fit=crop',
  },
  {
    id: 4,
    title: 'Khoảnh khắc anh nhận ra',
    description: 'Anh yêu em nhiều đến thế nào',
    image: 'https://images.unsplash.com/photo-1516982182228-1a5282752e6d?w=500&h=500&fit=crop',
  },
  {
    id: 5,
    title: 'Những lúc vui đùa',
    description: 'Tiếng cười chúng mình cùng nhau',
    image: 'https://images.unsplash.com/photo-1555864799-86d96f66d2fa?w=500&h=500&fit=crop',
  },
  {
    id: 6,
    title: 'Tương lai của chúng ta',
    description: 'Một đường dẫn tới những ngày tháng hạnh phúc',
    image: 'https://images.unsplash.com/photo-1506157786151-b8491531f063?w=500&h=500&fit=crop',
  },
];

export default function PhotoGallery() {
  const [selectedPhoto, setSelectedPhoto] = useState<Photo | null>(null);

  return (
    <section id="gallery" className="py-20 px-4 bg-gradient-to-b from-background to-pink-50">
      <style>{`
        @keyframes shine {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        @keyframes rotate-border {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        @keyframes scale-up-entrance {
          0% { transform: scale(0.8) translateY(30px); opacity: 0; }
          100% { transform: scale(1) translateY(0); opacity: 1; }
        }
        @keyframes float-rotate {
          0%, 100% { transform: translateY(0) rotateZ(0deg); }
          50% { transform: translateY(-10px) rotateZ(2deg); }
        }
        @keyframes gallery-stagger {
          0% { opacity: 0; transform: scale(0.9) translateY(20px); }
          100% { opacity: 1; transform: scale(1) translateY(0); }
        }
        @keyframes title-slide {
          0% { opacity: 0; transform: translateY(-15px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        .gallery-title { animation: title-slide 0.8s ease-out forwards; opacity: 0; }
        .gallery-subtitle { animation: title-slide 0.8s ease-out forwards; opacity: 0; animation-delay: 100ms; }
        .photo-shine {
          position: relative;
          overflow: hidden;
        }
        .photo-shine::after {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent);
          animation: shine 3s infinite;
          opacity: 0;
          transition: opacity 0.3s;
        }
        .photo-shine:hover::after {
          opacity: 1;
        }
        .photo-card {
          animation: scale-up-entrance 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) backwards;
        }
        .photo-card:hover {
          animation: float-rotate 2s ease-in-out infinite !important;
        }
      `}</style>
      
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="gallery-title text-4xl md:text-5xl font-light text-foreground mb-4">Khoảnh khắc của chúng ta</h2>
          <p className="gallery-subtitle text-foreground/60 font-light">Những ký niệm đẹp nhất của tình yêu chúng mình</p>
        </div>

        {/* Gallery grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {photos.map((photo, index) => (
            <div
              key={photo.id}
              onClick={() => setSelectedPhoto(photo)}
              className="group photo-card relative overflow-hidden rounded-lg aspect-square cursor-pointer photo-shine shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-3"
              style={{ 
                animation: 'gallery-stagger 0.7s cubic-bezier(0.34, 1.56, 0.64, 1) forwards',
                animationDelay: `${250 + index * 100}ms`,
                opacity: 0
              }}
            >
              <Image
                src={photo.image || "/placeholder.svg"}
                alt={photo.title}
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col items-end justify-end p-6">
                <div className="text-white text-right transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  <p className="font-light text-sm">{photo.title}</p>
                  <p className="text-xs text-white/90 font-light mt-1">{photo.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Modal */}
        {selectedPhoto && (
          <div
            className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 backdrop-blur-sm animate-in fade-in duration-300"
            onClick={() => setSelectedPhoto(null)}
          >
            <div
              className="bg-white rounded-xl max-w-2xl w-full overflow-hidden shadow-2xl animate-in zoom-in duration-300 transform"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative aspect-square overflow-hidden">
                <Image
                  src={selectedPhoto.image || "/placeholder.svg"}
                  alt={selectedPhoto.title}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-8 bg-gradient-to-b from-white to-pink-50">
                <h3 className="text-2xl font-light text-foreground mb-3">{selectedPhoto.title}</h3>
                <p className="text-foreground/70 font-light mb-6 leading-relaxed">{selectedPhoto.description}</p>
                <button
                  onClick={() => setSelectedPhoto(null)}
                  className="inline-block px-6 py-2 text-primary font-light border border-primary/30 rounded-lg hover:bg-primary/5 transition-all duration-300"
                >
                  Đóng
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
