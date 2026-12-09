import { ArrowRight, ArrowUpRight, Code2, FolderGit2, ShieldCheck } from 'lucide-react';
import { FeaturedReleaseCard } from '../components/FeaturedReleaseCard';
import {
  FEATURED_PROJECTS,
  PORTFOLIO_OWNER,
  type PageRoute,
} from '../data/portfolioData';

interface HomePageProps {
  onNavigate: (route: PageRoute) => void;
  onOpenYouTubeModal: () => void;
}

export function HomePage({ onNavigate, onOpenYouTubeModal }: HomePageProps) {
  const highlightedProjects = FEATURED_PROJECTS.slice(0, 3);

  return (
    <div className="mx-auto max-w-[1200px] px-5 pb-20 pt-8 md:px-8 md:pt-12">
      {/* Executive Hero Split */}
      <section
        aria-labelledby="hero-heading"
        className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12"
      >
        {/* Left Column: Identity, Bio & Primary CTAs */}
        <div className="flex flex-col justify-between rounded-xl border border-[#222530] bg-[#10121A] p-7 md:p-10 lg:col-span-6">
          <div>
            <p className="text-xs font-medium tracking-wide text-[#94A3B8]">
              {PORTFOLIO_OWNER.kicker}
            </p>

            <h1
              id="hero-heading"
              className="mt-4 max-w-xl text-balance font-display text-4xl font-semibold tracking-tight text-[#F1F5F9] sm:text-5xl lg:text-[3.25rem] lg:leading-[1.08]"
            >
              {PORTFOLIO_OWNER.name}
            </h1>

            <p className="mt-2 font-mono text-sm text-[#60A5FA]">
              {PORTFOLIO_OWNER.handle} · {PORTFOLIO_OWNER.futureGoal}
            </p>

            <p className="mt-6 max-w-prose text-[15px] leading-relaxed text-[#CBD5E1] md:text-base">
              {PORTFOLIO_OWNER.bio}
            </p>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3 pt-4">
            <button
              type="button"
              onClick={() => onNavigate('projects')}
              className="inline-flex h-11 items-center gap-2 whitespace-nowrap rounded-lg bg-[#3B82F6] px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#2563EB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6] focus-visible:ring-offset-2 focus-visible:ring-offset-[#10121A]"
            >
              <FolderGit2 className="h-4 w-4" aria-hidden="true" />
              <span>Explore Projects</span>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('github')}
              className="inline-flex h-11 items-center gap-2 whitespace-nowrap rounded-lg border border-[#222530] px-5 py-2.5 text-sm font-medium text-[#E2E8F0] transition-colors duration-150 hover:border-[#3B82F6]/60 hover:text-[#60A5FA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6]"
            >
              <Code2 className="h-4 w-4" aria-hidden="true" />
              <span>3 GitHub Profiles</span>
            </button>
          </div>
        </div>

        {/* Right Column: Featured YouTube Music Video Card */}
        <div className="lg:col-span-6">
          <FeaturedReleaseCard onOpenYouTubeModal={onOpenYouTubeModal} />
        </div>
      </section>

      {/* Full-Width Key Capabilities Strip */}
      <div className="mt-6 grid grid-cols-2 divide-y divide-[#222530] rounded-xl border border-[#222530] bg-[#10121A] sm:grid-cols-4 sm:divide-x sm:divide-y-0">
        <div className="px-6 py-4">
          <p className="text-xs text-[#94A3B8]">Portfolio Builds</p>
          <p className="mt-1 font-mono text-sm font-medium tabular-nums text-[#F1F5F9]">
            06 Featured Projects
          </p>
        </div>
        <div className="px-6 py-4">
          <p className="text-xs text-[#94A3B8]">Developer Accounts</p>
          <p className="mt-1 font-mono text-sm font-medium tabular-nums text-[#F1F5F9]">
            03 GitHub Profiles
          </p>
        </div>
        <div className="px-6 py-4">
          <p className="text-xs text-[#94A3B8]">Video &amp; Distribution</p>
          <p className="mt-1 text-sm font-medium text-[#F1F5F9]">
            YouTube · FreshTunes
          </p>
        </div>
        <div className="px-6 py-4">
          <p className="text-xs text-[#94A3B8]">Career Track</p>
          <p className="mt-1 text-sm font-medium text-[#60A5FA]">
            Cybersecurity Expert
          </p>
        </div>
      </div>

      {/* Selected Projects Preview (Zero Instagram on Main Page) */}
      <section aria-labelledby="selected-projects-heading" className="mt-16">
        <div className="flex flex-col justify-between gap-3 border-b border-[#222530] pb-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-medium text-[#94A3B8]">Selected Work</p>
            <h2
              id="selected-projects-heading"
              className="mt-1 font-display text-2xl font-semibold tracking-tight text-[#F1F5F9]"
            >
              Featured Projects
            </h2>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('projects')}
            className="inline-flex items-center gap-1.5 self-start text-sm font-medium text-[#60A5FA] hover:underline hover:underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6] sm:self-auto"
          >
            <span>View All Projects</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          {highlightedProjects.map((project) => (
            <article
              key={project.id}
              className="flex flex-col justify-between rounded-xl border border-[#222530] bg-[#10121A] p-6 transition-colors duration-150 hover:border-[#3B82F6]/50"
            >
              <div>
                <p className="text-xs text-[#94A3B8]">
                  <span className="font-mono tabular-nums text-[#60A5FA]">
                    {project.index}
                  </span>
                  <span aria-hidden="true" className="mx-2">·</span>
                  <span>{project.categoryLabel}</span>
                </p>

                <h3 className="mt-3 font-display text-lg font-semibold text-[#F1F5F9]">
                  {project.title}
                </h3>

                <p className="mt-1.5 font-mono text-xs text-[#60A5FA]">
                  {project.stack}
                </p>

                <p className="mt-3 text-sm leading-relaxed text-[#94A3B8]">
                  {project.summary}
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-[#222530] pt-4">
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-medium text-[#60A5FA] hover:underline hover:underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6]"
                >
                  <span>{project.githubHandle}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>

                <button
                  type="button"
                  onClick={() => onNavigate('projects')}
                  className="text-xs font-medium text-[#CBD5E1] hover:text-[#F1F5F9]"
                >
                  Details
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Cybersecurity Career Direction Callout */}
      <section
        aria-labelledby="vision-heading"
        className="mt-16 rounded-xl border border-[#222530] bg-[#10121A] p-7 md:p-10"
      >
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 text-xs font-medium text-[#60A5FA]">
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              <span>Career Objective</span>
            </div>
            <h2
              id="vision-heading"
              className="mt-2 font-display text-2xl font-semibold tracking-tight text-[#F1F5F9]"
            >
              Advancing Toward Becoming a Cybersecurity Expert
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#94A3B8]">
              Every website, application, and media project I build strengthens my engineering discipline as I progress into ethical hacking, application security, and defensive systems engineering.
            </p>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('github')}
            className="inline-flex h-11 shrink-0 items-center gap-2 whitespace-nowrap rounded-lg border border-[#222530] px-5 text-sm font-medium text-[#E2E8F0] transition-colors duration-150 hover:border-[#3B82F6]/60 hover:text-[#60A5FA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6]"
          >
            <span>Explore GitHub &amp; Path</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </section>
    </div>
  );
}
