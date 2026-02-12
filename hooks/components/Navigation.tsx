'use client';

interface NavigationProps {
  currentPage: string;
  onPageChange: (page: 'dashboard' | 'diary' | 'album' | 'counter' | 'wishlist' | 'promises') => void;
}

export default function Navigation({ currentPage, onPageChange }: NavigationProps) {
  const navItems = [
    { id: 'dashboard', label: 'Home', icon: '🏠' },
    { id: 'diary', label: 'Diary', icon: '📔' },
    { id: 'album', label: 'Album', icon: '🖼️' },
    { id: 'counter', label: 'Counter', icon: '📅' },
    { id: 'wishlist', label: 'Wishlist', icon: '🎁' },
    { id: 'promises', label: 'Promises', icon: '💫' },
  ];

  return (
    <nav className="sticky top-0 z-40 bg-card border-b border-border">
      <div className="max-w-4xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-2xl font-light text-foreground">Our Home</h1>
          <span className="text-sm text-muted-foreground">A space just for us</span>
        </div>
        <div className="flex gap-2 overflow-x-auto pb-2">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => onPageChange(item.id as any)}
              className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-all ${
                currentPage === item.id
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-secondary text-secondary-foreground hover:bg-accent'
              }`}
            >
              <span className="mr-1">{item.icon}</span>
              {item.label}
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
}
