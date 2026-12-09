import { useEffect, useState } from 'react';
import { Menu, X, Youtube } from 'lucide-react';
import type { PageRoute } from '../data/portfolioData';

interface TopNavProps {
  activeRoute: PageRoute;
  onNavigate: (route: PageRoute) => void;
  onOpenYouTubeModal: () => void;
}

const NAV_ITEMS: { id: PageRoute; label: string; subtitle: string }[] = [
  { id: 'home', label: 'Home', subtitle: 'Overview & Featured Work' },
  { id: 'projects', label: 'Projects', subtitle: 'Builds & Repositories' },
  { id: 'music', label: 'AI Music', subtitle: 'Video Release & FreshTunes' },
  { id: 'github', label: 'GitHub & Path', subtitle: '3 Profiles & Cybersecurity' },
  { id: 'connect', label: 'Contact & Social', subtitle: 'Email, Instagram & YouTube' },
];

export function TopNav({
  activeRoute,
  onNavigate,
  onOpenYouTubeModal,
}: TopNavProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleSelect = (route: PageRoute) => {
    onNavigate(route);
    setMenuOpen(false);
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const currentItem = NAV_ITEMS.find((item) => item.id === activeRoute) ?? NAV_ITEMS[0];

  return (
    <header className="sticky top-0 z-30 border-b border-[#222530] bg-[#08090D]/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-6 px-5 md:px-8">
        {/* Left: Single-line brand wordmark */}
        <a
          href="#/"
          onClick={(e) => {
            e.preventDefault();
            handleSelect('home');
          }}
          className="shrink-0 whitespace-nowrap font-display text-lg font-semibold tracking-tight text-[#F1F5F9] transition-colors duration-150 hover:text-[#60A5FA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6]"
        >
          Rishi Shrivastav
        </a>

        {/* Center: Active Page Label */}
        <p className="hidden truncate text-xs font-medium text-[#94A3B8] sm:block">
          {currentItem.label}
        </p>

        {/* Right: YouTube Popup Trigger + Three-Line Menu Button */}
        <div className="flex shrink-0 items-center gap-3">
          <button
            type="button"
            onClick={onOpenYouTubeModal}
            className="hidden h-10 shrink-0 items-center gap-2 whitespace-nowrap rounded-lg bg-[#3B82F6] px-4 py-2 text-xs font-semibold text-white transition-colors duration-150 hover:bg-[#2563EB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6] focus-visible:ring-offset-2 focus-visible:ring-offset-[#08090D] sm:inline-flex"
          >
            <Youtube className="h-4 w-4" aria-hidden="true" />
            <span>Watch Release</span>
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="site-navigation-drawer"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open three-line navigation menu'}
            className="inline-flex h-10 items-center gap-2 rounded-lg border border-[#222530] bg-[#10121A] px-3 text-xs font-medium text-[#F1F5F9] transition-colors duration-150 hover:border-[#3B82F6]/70 hover:text-[#60A5FA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6]"
          >
            {menuOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
            <span className="hidden sm:inline">Menu</span>
          </button>
        </div>
      </div>

      {/* Three-Line Navigation Drawer */}
      {menuOpen && (
        <nav
          id="site-navigation-drawer"
          aria-label="Site page navigation"
          className="border-t border-[#222530] bg-[#0B0D14]"
        >
          <div className="mx-auto max-w-[1200px] px-5 py-5 md:px-8">
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-5">
              {NAV_ITEMS.map((item) => {
                const isActive = activeRoute === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleSelect(item.id)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`flex flex-col items-start rounded-xl border p-3.5 text-left transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6] ${
                      isActive
                        ? 'border-[#3B82F6] bg-[#3B82F6]/15 text-[#F1F5F9]'
                        : 'border-[#222530] bg-[#10121A] text-[#CBD5E1] hover:border-[#334155] hover:text-[#F1F5F9]'
                    }`}
                  >
                    <span
                      className={`text-sm font-semibold ${
                        isActive ? 'text-[#60A5FA]' : 'text-[#F1F5F9]'
                      }`}
                    >
                      {item.label}
                    </span>
                    <span className="mt-0.5 text-xs text-[#94A3B8]">
                      {item.subtitle}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="mt-4 flex sm:hidden">
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  onOpenYouTubeModal();
                }}
                className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#3B82F6] px-4 text-sm font-semibold text-white"
              >
                <Youtube className="h-4 w-4" aria-hidden="true" />
                <span>Watch Release on YouTube</span>
              </button>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
