'use client';

import { useState, useEffect } from 'react';

interface Promise {
  id: string;
  title: string;
  description: string;
  targetDate?: string;
  category: 'adventure' | 'commitment' | 'dream' | 'milestone';
  createdDate: string;
}

export default function FuturePromises() {
  const [promises, setPromises] = useState<Promise[]>([]);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState<'adventure' | 'commitment' | 'dream' | 'milestone'>('dream');
  const [targetDate, setTargetDate] = useState('');
  const [expandedId, setExpandedId] = useState<string | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem('promises');
    if (saved) setPromises(JSON.parse(saved));
  }, []);

  const savePromises = (newPromises: Promise[]) => {
    setPromises(newPromises);
    localStorage.setItem('promises', JSON.stringify(newPromises));
  };

  const handleAddPromise = () => {
    if (title.trim()) {
      const newPromise: Promise = {
        id: Date.now().toString(),
        title,
        description,
        targetDate: targetDate || undefined,
        category,
        createdDate: new Date().toISOString().split('T')[0],
      };
      savePromises([newPromise, ...promises]);
      setTitle('');
      setDescription('');
      setCategory('dream');
      setTargetDate('');
    }
  };

  const handleDeletePromise = (id: string) => {
    savePromises(promises.filter((p) => p.id !== id));
    setExpandedId(null);
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'adventure':
        return 'from-blue-50 to-cyan-50 border-blue-200';
      case 'commitment':
        return 'from-rose-50 to-pink-50 border-rose-200';
      case 'dream':
        return 'from-purple-50 to-violet-50 border-purple-200';
      case 'milestone':
        return 'from-amber-50 to-yellow-50 border-amber-200';
      default:
        return '';
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'adventure':
        return '✈️';
      case 'commitment':
        return '💍';
      case 'dream':
        return '✨';
      case 'milestone':
        return '🎯';
      default:
        return '💫';
    }
  };

  const getCategoryLabel = (category: string) => {
    switch (category) {
      case 'adventure':
        return 'Adventure';
      case 'commitment':
        return 'Commitment';
      case 'dream':
        return 'Dream';
      case 'milestone':
        return 'Milestone';
      default:
        return '';
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-light text-foreground mb-2">Future Promises</h2>
        <p className="text-muted-foreground">
          The dreams we'll chase and promises we'll keep together
        </p>
      </div>

      {/* Add New Promise */}
      <div className="bg-card rounded-lg p-6 border border-border space-y-4">
        <input
          type="text"
          placeholder="What promise do we make?"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full px-4 py-2 bg-secondary border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
        />
        <textarea
          placeholder="Tell us about this dream..."
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows={3}
          className="w-full px-4 py-2 bg-secondary border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary resize-none"
        />
        <div className="grid grid-cols-2 gap-3">
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value as any)}
            className="px-4 py-2 bg-secondary border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
          >
            <option value="dream">Dream</option>
            <option value="adventure">Adventure</option>
            <option value="commitment">Commitment</option>
            <option value="milestone">Milestone</option>
          </select>
          <input
            type="date"
            value={targetDate}
            onChange={(e) => setTargetDate(e.target.value)}
            className="px-4 py-2 bg-secondary border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            placeholder="Target date (optional)"
          />
        </div>
        <button
          onClick={handleAddPromise}
          className="w-full bg-primary text-primary-foreground py-2 rounded-lg font-medium hover:opacity-90 transition-opacity"
        >
          Make a Promise
        </button>
      </div>

      {/* Promises List */}
      <div className="space-y-3">
        {promises.length === 0 ? (
          <div className="text-center py-12 bg-card rounded-lg border border-border">
            <p className="text-muted-foreground">No promises yet. Start dreaming together!</p>
          </div>
        ) : (
          promises.map((promise) => (
            <div
              key={promise.id}
              className={`bg-gradient-to-br ${getCategoryColor(promise.category)} rounded-lg border cursor-pointer transition-all hover:shadow-md`}
            >
              <div
                className="p-5"
                onClick={() =>
                  setExpandedId(expandedId === promise.id ? null : promise.id)
                }
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-2xl">
                        {getCategoryIcon(promise.category)}
                      </span>
                      <span className="text-xs font-semibold text-primary uppercase">
                        {getCategoryLabel(promise.category)}
                      </span>
                    </div>
                    <h4 className="text-lg font-medium text-foreground mb-1">
                      {promise.title}
                    </h4>
                    {promise.targetDate && (
                      <p className="text-sm text-muted-foreground">
                        Target: {new Date(promise.targetDate).toLocaleDateString()}
                      </p>
                    )}
                  </div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDeletePromise(promise.id);
                    }}
                    className="text-muted-foreground hover:text-destructive transition-colors flex-shrink-0"
                  >
                    ✕
                  </button>
                </div>

                {expandedId === promise.id && (
                  <div className="mt-4 pt-4 border-t border-current border-opacity-20">
                    <p className="text-foreground whitespace-pre-wrap">
                      {promise.description}
                    </p>
                    <p className="text-xs text-muted-foreground mt-3">
                      Created: {new Date(promise.createdDate).toLocaleDateString()}
                    </p>
                  </div>
                )}
              </div>
            </div>
          ))
        )}
      </div>

      {/* Inspiration Section */}
      {promises.length > 0 && (
        <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-lg p-6 border border-indigo-200">
          <p className="text-center text-foreground font-light text-lg italic">
            "The best promises are the ones we make to each other and keep forever."
          </p>
        </div>
      )}
    </div>
  );
}
