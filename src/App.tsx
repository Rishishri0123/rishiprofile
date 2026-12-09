import { useCallback, useEffect, useState } from 'react';
import { TopNav } from './components/TopNav';
import { YouTubeModal } from './components/YouTubeModal';
import {
  GITHUB_PROFILES,
  PORTFOLIO_OWNER,
  type PageRoute,
} from './data/portfolioData';
import { ConnectPage } from './pages/ConnectPage';
import { GithubPage } from './pages/GithubPage';
import { HomePage } from './pages/HomePage';
import { MusicPage } from './pages/MusicPage';
import { ProjectsPage } from './pages/ProjectsPage';

function parseRouteFromHash(): PageRoute {
  const hash = window.location.hash.replace(/^#\/?/, '').toLowerCase();
  if (hash === 'projects') return 'projects';
  if (hash === 'music') return 'music';
  if (hash === 'github') return 'github';
  if (hash === 'connect') return 'connect';
  return 'home';
}

export default function App() {
  const [activeRoute, setActiveRoute] = useState<PageRoute>(() => parseRouteFromHash());
  const [ytModalOpen, setYtModalOpen] = useState(false);
  const [ytAutoOpened, setYtAutoOpened] = useState(false);

  const openYouTubeModalManually = useCallback(() => {
    setYtAutoOpened(false);
    setYtModalOpen(true);
  }, []);

  // Sync URL hash changes
  useEffect(() => {
    const onHashChange = () => {
      setActiveRoute(parseRouteFromHash());
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleNavigate = useCallback((route: PageRoute) => {
    const targetHash = route === 'home' ? '#/' : `#/${route}`;
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    } else {
      setActiveRoute(route);
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, []);

  const currentYear = new Date().getFullYear();

  return (
    <div id="top" className="flex min-h-screen flex-col bg-[#08090D] text-[#F1F5F9]">
      <TopNav
        activeRoute={activeRoute}
        onNavigate={handleNavigate}
        onOpenYouTubeModal={openYouTubeModalManually}
      />

      <main className="flex-1">
        {activeRoute === 'home' && (
          <HomePage
            onNavigate={handleNavigate}
            onOpenYouTubeModal={openYouTubeModalManually}
          />
        )}

        {activeRoute === 'projects' && <ProjectsPage onNavigate={handleNavigate} />}

        {activeRoute === 'music' && (
          <MusicPage
            isModalOpen={ytModalOpen}
            onOpenYouTubeModal={openYouTubeModalManually}
          />
        )}

        {activeRoute === 'github' && <GithubPage />}

        {activeRoute === 'connect' && <ConnectPage />}
      </main>

      {/* Clean Footer (Instagram hidden from Home Page; accessible via Contact & Social page) */}
      <footer className="border-t border-[#222530] bg-[#08090D]">
        <div className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-4 px-5 py-8 text-xs text-[#94A3B8] md:flex-row md:items-center md:px-8">
          <p>
            &copy; {currentYear} {PORTFOLIO_OWNER.name} ({PORTFOLIO_OWNER.handle}) · Web &amp; App Developer · Future Cybersecurity Expert
          </p>

          <div className="flex flex-wrap items-center gap-5">
            <button
              type="button"
              onClick={() => handleNavigate('projects')}
              className="whitespace-nowrap transition-colors duration-150 hover:text-[#F1F5F9]"
            >
              Projects
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('music')}
              className="whitespace-nowrap transition-colors duration-150 hover:text-[#F1F5F9]"
            >
              AI Music
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('connect')}
              className="whitespace-nowrap transition-colors duration-150 hover:text-[#F1F5F9]"
            >
              Contact &amp; Social
            </button>
            {GITHUB_PROFILES.map((gh) => (
              <a
                key={gh.handle}
                href={gh.url}
                target="_blank"
                rel="noopener noreferrer"
                className="whitespace-nowrap transition-colors duration-150 hover:text-[#F1F5F9]"
              >
                {gh.handle}
              </a>
            ))}
          </div>
        </div>
      </footer>

      {/* Privacy-Enhanced YouTube Embedded Video Player Popup */}
      <YouTubeModal
        isOpen={ytModalOpen}
        autoOpened={ytAutoOpened}
        onClose={() => setYtModalOpen(false)}
      />
    </div>
  );
}
