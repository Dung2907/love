'use client';

import { useState, useEffect } from 'react';

interface WishlistItem {
  id: string;
  title: string;
  description: string;
  priority: 'high' | 'medium' | 'low';
  link?: string;
  fulfilled: boolean;
  createdBy: 'me' | 'partner';
}

export default function GiftWishlist() {
  const [items, setItems] = useState<WishlistItem[]>([]);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState<'high' | 'medium' | 'low'>('medium');
  const [link, setLink] = useState('');
  const [filter, setFilter] = useState<'all' | 'me' | 'partner' | 'fulfilled'>('all');

  useEffect(() => {
    const saved = localStorage.getItem('wishlist');
    if (saved) setItems(JSON.parse(saved));
  }, []);

  const saveItems = (newItems: WishlistItem[]) => {
    setItems(newItems);
    localStorage.setItem('wishlist', JSON.stringify(newItems));
  };

  const handleAddItem = () => {
    if (title.trim()) {
      const newItem: WishlistItem = {
        id: Date.now().toString(),
        title,
        description,
        priority,
        link: link || undefined,
        fulfilled: false,
        createdBy: 'me',
      };
      saveItems([newItem, ...items]);
      setTitle('');
      setDescription('');
      setPriority('medium');
      setLink('');
    }
  };

  const handleToggleFulfilled = (id: string) => {
    saveItems(
      items.map((item) =>
        item.id === id ? { ...item, fulfilled: !item.fulfilled } : item
      )
    );
  };

  const handleDeleteItem = (id: string) => {
    saveItems(items.filter((item) => item.id !== id));
  };

  const filteredItems = items.filter((item) => {
    if (filter === 'fulfilled') return item.fulfilled;
    if (filter === 'me') return !item.fulfilled && item.createdBy === 'me';
    if (filter === 'partner') return !item.fulfilled && item.createdBy === 'partner';
    return true;
  });

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high':
        return 'border-red-300 bg-red-50';
      case 'medium':
        return 'border-yellow-300 bg-yellow-50';
      case 'low':
        return 'border-green-300 bg-green-50';
      default:
        return '';
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-light text-foreground mb-2">Gift Wishlist</h2>
        <p className="text-muted-foreground">
          Things we dream about and want to share together
        </p>
      </div>

      {/* Add New Item */}
      <div className="bg-card rounded-lg p-6 border border-border space-y-4">
        <input
          type="text"
          placeholder="What do you want?"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full px-4 py-2 bg-secondary border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
        />
        <textarea
          placeholder="Tell us more about it..."
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows={3}
          className="w-full px-4 py-2 bg-secondary border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary resize-none"
        />
        <div className="grid grid-cols-2 gap-3">
          <select
            value={priority}
            onChange={(e) => setPriority(e.target.value as any)}
            className="px-4 py-2 bg-secondary border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
          >
            <option value="low">Low Priority</option>
            <option value="medium">Medium Priority</option>
            <option value="high">High Priority</option>
          </select>
          <input
            type="url"
            placeholder="Link (optional)"
            value={link}
            onChange={(e) => setLink(e.target.value)}
            className="px-4 py-2 bg-secondary border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>
        <button
          onClick={handleAddItem}
          className="w-full bg-primary text-primary-foreground py-2 rounded-lg font-medium hover:opacity-90 transition-opacity"
        >
          Add to Wishlist
        </button>
      </div>

      {/* Filter Buttons */}
      <div className="flex gap-2 flex-wrap">
        {(['all', 'me', 'partner', 'fulfilled'] as const).map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              filter === f
                ? 'bg-primary text-primary-foreground'
                : 'bg-secondary text-secondary-foreground hover:bg-accent'
            }`}
          >
            {f === 'all' && 'All Items'}
            {f === 'me' && 'My Wishes'}
            {f === 'partner' && 'Their Wishes'}
            {f === 'fulfilled' && 'Completed'}
          </button>
        ))}
      </div>

      {/* Items List */}
      <div className="space-y-3">
        {filteredItems.length === 0 ? (
          <div className="text-center py-12 bg-card rounded-lg border border-border">
            <p className="text-muted-foreground">No items to show. Start creating your wishlist!</p>
          </div>
        ) : (
          filteredItems.map((item) => (
            <div
              key={item.id}
              className={`rounded-lg p-4 border ${getPriorityColor(item.priority)} ${
                item.fulfilled ? 'opacity-60' : ''
              }`}
            >
              <div className="flex items-start gap-3">
                <button
                  onClick={() => handleToggleFulfilled(item.id)}
                  className={`mt-1 w-5 h-5 rounded border-2 flex items-center justify-center flex-shrink-0 transition-all ${
                    item.fulfilled
                      ? 'bg-primary border-primary'
                      : 'border-muted-foreground hover:border-primary'
                  }`}
                >
                  {item.fulfilled && <span className="text-white text-sm">✓</span>}
                </button>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex-1">
                      <h4
                        className={`font-medium ${
                          item.fulfilled
                            ? 'line-through text-muted-foreground'
                            : 'text-foreground'
                        }`}
                      >
                        {item.title}
                      </h4>
                      {item.description && (
                        <p className="text-sm text-muted-foreground mt-1">
                          {item.description}
                        </p>
                      )}
                      {item.link && (
                        <a
                          href={item.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-sm text-primary hover:underline mt-1 inline-block"
                        >
                          View Item
                        </a>
                      )}
                    </div>
                    <button
                      onClick={() => handleDeleteItem(item.id)}
                      className="text-muted-foreground hover:text-destructive transition-colors flex-shrink-0"
                    >
                      ✕
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
