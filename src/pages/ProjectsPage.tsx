import { useEffect, useState } from 'react';
import { ArrowRight, ArrowUpRight, FolderGit2, GitFork, Star } from 'lucide-react';
import {
  FEATURED_PROJECTS,
  GITHUB_PROFILES,
  type PageRoute,
  type ProjectCategory,
} from '../data/portfolioData';

interface LiveRepo {
  id: number;
  name: string;
  full_name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
  fork: boolean;
}

interface ProjectsPageProps {
  onNavigate: (route: PageRoute) => void;
}

const FILTER_TABS: { id: 'all' | ProjectCategory; label: string }[] = [
  { id: 'all', label: 'All Work' },
  { id: 'web', label: 'Web & Apps' },
  { id: 'audio', label: 'Music & Video' },
  { id: 'security', label: 'Security & Learning' },
];

export function ProjectsPage({ onNavigate }: ProjectsPageProps) {
  const [filter, setFilter] = useState<'all' | ProjectCategory>('all');
  const [liveRepos, setLiveRepos] = useState<LiveRepo[]>([]);
  const [reposLoading, setReposLoading] = useState(true);

  useEffect(() => {
    let active = true;

    async function loadPublicRepos() {
      try {
        const requests = GITHUB_PROFILES.map((profile) =>
          fetch(
            `https://api.github.com/users/${encodeURIComponent(profile.username)}/repos?sort=updated&per_page=4`
          )
            .then((res) => (res.ok ? (res.json() as Promise<LiveRepo[]>) : []))
            .catch(() => [] as LiveRepo[])
        );
        const results = await Promise.all(requests);
        if (!active) return;

        const merged = results
          .flat()
          .filter((repo) => repo && !repo.fork)
          .sort(
            (a, b) =>
              new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime()
          )
          .slice(0, 6);

        setLiveRepos(merged);
      } catch {
        // Silent fallback: curated projects remain displayed
      } finally {
        if (active) setReposLoading(false);
      }
    }

    void loadPublicRepos();
    return () => {
      active = false;
    };
  }, []);

  const visibleProjects =
    filter === 'all'
      ? FEATURED_PROJECTS
      : FEATURED_PROJECTS.filter((p) => p.category === filter);

  return (
    <div className="mx-auto max-w-[1200px] px-5 pb-20 pt-10 md:px-8 md:pt-14">
      <div className="flex flex-col justify-between gap-6 border-b border-[#222530] pb-6 md:flex-row md:items-end">
        <div>
          <p className="text-xs font-medium text-[#94A3B8]">
            Selected Engineering &amp; Creative Builds
          </p>
          <h1 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#F1F5F9] md:text-4xl">
            Projects &amp; Case Studies
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#94A3B8]">
            Web applications, interactive audio tooling, UI architecture, and cybersecurity learning initiatives across my development accounts.
          </p>
        </div>

        {/* Interactive Category Filter Controls */}
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-[#222530] bg-[#10121A] p-1"
        >
          {FILTER_TABS.map((tab) => {
            const active = filter === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setFilter(tab.id)}
                className={`whitespace-nowrap rounded-lg px-3.5 py-2 text-xs font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6] ${
                  active
                    ? 'bg-[#3B82F6] text-white'
                    : 'text-[#94A3B8] hover:text-[#F1F5F9]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Featured Projects Grid */}
      <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {visibleProjects.map((project) => (
          <article
            key={project.id}
            className="flex flex-col justify-between rounded-xl border border-[#222530] bg-[#10121A] p-6 transition-colors duration-150 hover:border-[#3B82F6]/50"
          >
            <div>
              <div className="flex items-center justify-between text-xs text-[#94A3B8]">
                <span>
                  <span className="font-mono tabular-nums text-[#60A5FA]">
                    {project.index}
                  </span>
                  <span aria-hidden="true" className="mx-2">·</span>
                  <span>{project.categoryLabel}</span>
                </span>
                <span className="font-mono text-[11px] text-[#64748B]">
                  {project.githubHandle}
                </span>
              </div>

              <h2 className="mt-3 font-display text-xl font-semibold tracking-tight text-[#F1F5F9]">
                {project.title}
              </h2>

              <p className="mt-1.5 font-mono text-xs text-[#60A5FA]">
                {project.stack}
              </p>

              <p className="mt-3 text-sm leading-relaxed text-[#CBD5E1]">
                {project.summary}
              </p>

              <ul className="mt-4 space-y-1.5 border-t border-[#222530] pt-4 text-xs text-[#94A3B8]">
                {project.highlights.map((item) => (
                  <li key={item} className="leading-relaxed">
                    · {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#222530] pt-4">
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 whitespace-nowrap text-xs font-semibold text-[#60A5FA] hover:underline hover:underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6]"
              >
                <span>View Source / Release</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>

              {project.liveActionRoute && project.liveActionLabel && (
                <button
                  type="button"
                  onClick={() => onNavigate(project.liveActionRoute!)}
                  className="inline-flex items-center gap-1 whitespace-nowrap text-xs font-medium text-[#E2E8F0] hover:text-[#60A5FA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6]"
                >
                  <span>{project.liveActionLabel}</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              )}
            </div>
          </article>
        ))}
      </div>

      {/* Live Public GitHub Repositories Feed (when accessible) */}
      {(reposLoading || liveRepos.length > 0) && (
        <section aria-labelledby="live-repos-heading" className="mt-16">
          <div className="flex flex-col justify-between gap-2 border-b border-[#222530] pb-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-medium text-[#94A3B8]">
                Synchronized from GitHub
              </p>
              <h2
                id="live-repos-heading"
                className="mt-1 font-display text-2xl font-semibold text-[#F1F5F9]"
              >
                Recent Public Repositories
              </h2>
            </div>
            <p className="text-xs text-[#94A3B8]">
              Across @Rishishri0123 · @devilkali131-ux · @rishishrivastav16-design
            </p>
          </div>

          {reposLoading ? (
            <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
              {[0, 1, 2].map((skeleton) => (
                <div
                  key={skeleton}
                  className="h-36 rounded-xl border border-[#222530] bg-[#10121A]/60 p-5"
                >
                  <div className="h-3 w-24 rounded bg-[#1E2230]" />
                  <div className="mt-4 h-4 w-44 rounded bg-[#1E2230]" />
                  <div className="mt-3 h-3 w-full rounded bg-[#1E2230]" />
                </div>
              ))}
            </div>
          ) : (
            <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              {liveRepos.map((repo) => (
                <a
                  key={repo.id}
                  href={repo.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-col justify-between rounded-xl border border-[#222530] bg-[#10121A] p-5 transition-colors duration-150 hover:border-[#3B82F6]/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6]"
                >
                  <div>
                    <div className="flex items-center justify-between text-xs text-[#94A3B8]">
                      <span className="truncate font-mono">{repo.full_name}</span>
                      <FolderGit2 className="h-4 w-4 shrink-0 text-[#60A5FA]" aria-hidden="true" />
                    </div>
                    <h3 className="mt-2.5 font-display text-base font-semibold text-[#F1F5F9]">
                      {repo.name}
                    </h3>
                    <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#94A3B8]">
                      {repo.description || 'Web development and engineering repository.'}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-[#222530] pt-3 text-xs text-[#94A3B8]">
                    <span>{repo.language || 'Code'}</span>
                    <span className="flex items-center gap-3 font-mono tabular-nums">
                      <span className="inline-flex items-center gap-1">
                        <Star className="h-3 w-3" aria-hidden="true" />
                        {repo.stargazers_count}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <GitFork className="h-3 w-3" aria-hidden="true" />
                        {repo.forks_count}
                      </span>
                    </span>
                  </div>
                </a>
              ))}
            </div>
          )}
        </section>
      )}
    </div>
  );
}
