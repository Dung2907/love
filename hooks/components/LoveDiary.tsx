'use client';

import { useState, useEffect } from 'react';

interface DiaryEntry {
  id: string;
  date: string;
  title: string;
  content: string;
}

export default function LoveDiary() {
  const [entries, setEntries] = useState<DiaryEntry[]>([]);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [selectedEntry, setSelectedEntry] = useState<string | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem('diaryEntries');
    if (saved) setEntries(JSON.parse(saved));
  }, []);

  const saveEntries = (newEntries: DiaryEntry[]) => {
    setEntries(newEntries);
    localStorage.setItem('diaryEntries', JSON.stringify(newEntries));
  };

  const handleAddEntry = () => {
    if (title.trim() || content.trim()) {
      const newEntry: DiaryEntry = {
        id: Date.now().toString(),
        date: new Date().toISOString().split('T')[0],
        title: title || 'Untitled',
        content,
      };
      saveEntries([newEntry, ...entries]);
      setTitle('');
      setContent('');
    }
  };

  const handleDeleteEntry = (id: string) => {
    saveEntries(entries.filter((e) => e.id !== id));
    setSelectedEntry(null);
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-light text-foreground mb-2">Love Diary</h2>
        <p className="text-muted-foreground">
          Write down our precious moments, feelings, and memories
        </p>
      </div>

      {/* New Entry Form */}
      <div className="bg-card rounded-lg p-6 border border-border space-y-4">
        <input
          type="text"
          placeholder="Give this memory a title..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full px-4 py-2 bg-secondary border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
        />
        <textarea
          placeholder="What happened today? What made you smile? How do you feel about us?"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          rows={5}
          className="w-full px-4 py-2 bg-secondary border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary resize-none"
        />
        <button
          onClick={handleAddEntry}
          className="w-full bg-primary text-primary-foreground py-2 rounded-lg font-medium hover:opacity-90 transition-opacity"
        >
          Save Memory
        </button>
      </div>

      {/* Entries List */}
      <div className="space-y-4">
        <h3 className="text-lg font-medium text-foreground">Our Memories</h3>
        {entries.length === 0 ? (
          <div className="text-center py-12 bg-card rounded-lg border border-border">
            <p className="text-muted-foreground">No memories yet. Start writing your first entry!</p>
          </div>
        ) : (
          <div className="space-y-3">
            {entries.map((entry) => (
              <div
                key={entry.id}
                className="bg-card rounded-lg p-4 border border-border cursor-pointer hover:shadow-md transition-shadow"
                onClick={() => setSelectedEntry(selectedEntry === entry.id ? null : entry.id)}
              >
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <p className="text-sm text-muted-foreground">{entry.date}</p>
                    <h4 className="text-lg font-medium text-foreground">{entry.title}</h4>
                  </div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDeleteEntry(entry.id);
                    }}
                    className="text-muted-foreground hover:text-destructive transition-colors"
                  >
                    ✕
                  </button>
                </div>
                {selectedEntry === entry.id && (
                  <p className="mt-3 text-foreground whitespace-pre-wrap">{entry.content}</p>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
