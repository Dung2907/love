import ValentineHero from '@/components/ValentineHero';
import PhotoGallery from '@/components/PhotoGallery';
import LoveStory from '@/components/LoveStory';
import ValentineLetter from '@/components/ValentineLetter';
import ClosingPromise from '@/components/ClosingPromise';
import FloatingHearts from '@/components/FloatingHearts';

export const metadata = {
  title: 'Happy Valentine 14/2 - Gửi em yêu',
  description: 'Một website quà tặng Valentine lãng mạn dành tặng người yêu',
};

export default function Home() {
  return (
    <main className="bg-background relative">
      <FloatingHearts />
      <div className="relative z-10">
        <ValentineHero />
        <PhotoGallery />
        <LoveStory />
        <ValentineLetter />
        <ClosingPromise />
      </div>
    </main>
  );
}
