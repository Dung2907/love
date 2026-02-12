'use client';

import { useState, useEffect } from 'react';

interface DashboardProps {
  onNavigate: (page: 'dashboard' | 'diary' | 'album' | 'counter' | 'wishlist' | 'promises') => void;
}

export default function Dashboard({ onNavigate }: DashboardProps) {
  const [daysTogether, setDaysTogether] = useState(0);

  useEffect(() => {
    // Calculate days together (adjust the date as needed)
    const startDate = new Date('2023-03-15');
    const today = new Date();
    const days = Math.floor((today.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24));
    setDaysTogether(days);
  }, []);

  const features = [
    {
      id: 'diary',
      title: 'Love Diary',
      description: 'Write and remember our special moments together',
      icon: '📔',
      color: 'from-rose-50 to-pink-50',
    },
    {
      id: 'album',
      title: 'Photo Album',
      description: 'A gallery of our most precious memories',
      icon: '🖼️',
      color: 'from-amber-50 to-orange-50',
    },
    {
      id: 'counter',
      title: 'Days Together',
      description: 'Count every day we share',
      icon: '📅',
      color: 'from-blue-50 to-indigo-50',
    },
    {
      id: 'wishlist',
      title: 'Gift Wishlist',
      description: 'Things we dream of together',
      icon: '🎁',
      color: 'from-purple-50 to-violet-50',
    },
    {
      id: 'promises',
      title: 'Future Promises',
      description: 'Dreams and plans for our future',
      icon: '💫',
      color: 'from-green-50 to-emerald-50',
    },
  ];

  return (
    <div className="space-y-12">
      {/* Welcome Section */}
      <section className="text-center py-8">
        <h2 className="text-4xl font-light text-foreground mb-3">Welcome to Our Home</h2>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          A private space to celebrate our love, share memories, and dream about our future together.
        </p>
      </section>

      {/* Days Together Counter */}
      <section className="bg-card rounded-lg p-8 text-center border border-border">
        <p className="text-muted-foreground mb-2">We've been together for</p>
        <h3 className="text-5xl font-light text-primary mb-2">{daysTogether}</h3>
        <p className="text-lg text-muted-foreground">beautiful days</p>
      </section>

      {/* Features Grid */}
      <section>
        <h3 className="text-2xl font-light text-foreground mb-6">Our Spaces</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {features.map((feature) => (
            <button
              key={feature.id}
              onClick={() => onNavigate(feature.id as any)}
              className={`bg-gradient-to-br ${feature.color} rounded-lg p-6 text-left border border-border transition-all hover:shadow-md hover:scale-105`}
            >
              <div className="text-3xl mb-3">{feature.icon}</div>
              <h4 className="text-xl font-medium text-foreground mb-2">{feature.title}</h4>
              <p className="text-sm text-muted-foreground">{feature.description}</p>
            </button>
          ))}
        </div>
      </section>

      {/* Footer Quote */}
      <section className="text-center py-8 border-t border-border">
        <p className="text-lg font-light text-foreground italic">
          "Every moment with you is a treasure, and this is where we keep them safe."
        </p>
      </section>
    </div>
  );
}
