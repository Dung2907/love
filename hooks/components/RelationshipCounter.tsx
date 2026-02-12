'use client';

import { useState, useEffect } from 'react';

export default function RelationshipCounter() {
  const [startDate, setStartDate] = useState('2023-03-15');
  const [timeData, setTimeData] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    totalDays: 0,
  });
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('relationshipStartDate');
    if (saved) setStartDate(saved);
  }, []);

  useEffect(() => {
    const updateCounts = () => {
      const start = new Date(startDate);
      const now = new Date();
      const diff = now.getTime() - start.getTime();

      const totalDays = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((diff % (1000 * 60)) / 1000);

      setTimeData({ days: 0, hours, minutes, seconds, totalDays });
    };

    updateCounts();
    const interval = setInterval(updateCounts, 1000);
    return () => clearInterval(interval);
  }, [startDate]);

  const handleSaveDate = (newDate: string) => {
    setStartDate(newDate);
    localStorage.setItem('relationshipStartDate', newDate);
    setIsEditing(false);
  };

  const milestones = [
    { days: 30, emoji: '🌙', label: '1 Month' },
    { days: 100, emoji: '💯', label: '100 Days' },
    { days: 365, emoji: '🎉', label: '1 Year' },
    { days: 730, emoji: '💕', label: '2 Years' },
    { days: 1095, emoji: '👑', label: '3 Years' },
  ];

  const nextMilestone = milestones.find((m) => m.days > timeData.totalDays);

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-light text-foreground mb-2">Relationship Timeline</h2>
        <p className="text-muted-foreground">
          Celebrating every moment we've spent together
        </p>
      </div>

      {/* Edit Start Date */}
      {isEditing ? (
        <div className="bg-card rounded-lg p-6 border border-border space-y-3">
          <label className="block text-sm font-medium text-foreground">
            When did we start?
          </label>
          <input
            type="date"
            value={startDate}
            onChange={(e) => handleSaveDate(e.target.value)}
            className="w-full px-4 py-2 bg-secondary border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>
      ) : (
        <button
          onClick={() => setIsEditing(true)}
          className="text-sm text-muted-foreground hover:text-foreground underline"
        >
          Started: {new Date(startDate).toLocaleDateString()}
        </button>
      )}

      {/* Main Counter */}
      <div className="bg-gradient-to-br from-rose-50 to-pink-50 rounded-lg p-8 border border-border">
        <p className="text-center text-muted-foreground mb-4">We've been together for</p>
        <div className="text-center mb-6">
          <h3 className="text-6xl font-light text-primary mb-2">{timeData.totalDays}</h3>
          <p className="text-2xl text-muted-foreground">days and counting</p>
        </div>

        {/* Live Counter */}
        <div className="grid grid-cols-4 gap-2">
          <div className="bg-white rounded-lg p-3 text-center border border-border">
            <p className="text-2xl font-light text-primary">{timeData.hours}</p>
            <p className="text-xs text-muted-foreground">hours</p>
          </div>
          <div className="bg-white rounded-lg p-3 text-center border border-border">
            <p className="text-2xl font-light text-primary">{timeData.minutes}</p>
            <p className="text-xs text-muted-foreground">minutes</p>
          </div>
          <div className="bg-white rounded-lg p-3 text-center border border-border">
            <p className="text-2xl font-light text-primary">{timeData.seconds}</p>
            <p className="text-xs text-muted-foreground">seconds</p>
          </div>
          <div className="bg-white rounded-lg p-3 text-center border border-border">
            <p className="text-2xl font-light text-primary">∞</p>
            <p className="text-xs text-muted-foreground">forever</p>
          </div>
        </div>
      </div>

      {/* Milestones */}
      <div className="space-y-4">
        <h3 className="text-lg font-medium text-foreground">Our Milestones</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {milestones.map((milestone) => {
            const achieved = timeData.totalDays >= milestone.days;
            return (
              <div
                key={milestone.days}
                className={`rounded-lg p-4 border transition-all ${
                  achieved
                    ? 'bg-accent border-accent-foreground'
                    : 'bg-card border-border'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-2xl">{milestone.emoji}</p>
                    <p className="text-sm text-muted-foreground">Day {milestone.days}</p>
                  </div>
                  <p className="text-lg font-medium text-foreground">{milestone.label}</p>
                  <div className="text-2xl">
                    {achieved ? '✓' : '→'}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {nextMilestone && (
          <div className="text-center mt-4 p-4 bg-secondary rounded-lg">
            <p className="text-muted-foreground">Next milestone:</p>
            <p className="text-lg font-medium text-foreground">
              {nextMilestone.label} in {nextMilestone.days - timeData.totalDays} days
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
