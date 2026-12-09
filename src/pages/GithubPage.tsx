import { ArrowUpRight, Github, ShieldCheck } from 'lucide-react';
import { CRAFT_PILLARS, GITHUB_PROFILES } from '../data/portfolioData';

export function GithubPage() {
  return (
    <div className="mx-auto max-w-[1200px] px-5 pb-20 pt-10 md:px-8 md:pt-14">
      <div className="border-b border-[#222530] pb-6">
        <p className="text-xs font-medium text-[#94A3B8]">
          Software Development · Future Cybersecurity Expert
        </p>
        <h1 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#F1F5F9] md:text-4xl">
          GitHub Profiles &amp; Engineering Path
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#94A3B8]">
          All three of my GitHub accounts hosting web builds, interface experiments, and ongoing coding practice as I work toward becoming a Cybersecurity Expert.
        </p>
      </div>

      {/* Three GitHub Profiles Grid */}
      <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
        {GITHUB_PROFILES.map((profile) => (
          <article
            key={profile.handle}
            className="flex flex-col justify-between rounded-xl border border-[#222530] bg-[#10121A] p-6 transition-colors duration-150 hover:border-[#3B82F6]/50"
          >
            <div>
              <div className="flex items-center justify-between text-xs text-[#94A3B8]">
                <span>
                  <span className="font-mono tabular-nums text-[#60A5FA]">
                    {profile.index}
                  </span>
                  <span aria-hidden="true" className="mx-2">·</span>
                  <span>{profile.role}</span>
                </span>
                <Github className="h-4 w-4 text-[#94A3B8]" aria-hidden="true" />
              </div>

              <h2 className="mt-3 font-display text-xl font-semibold tracking-tight text-[#F1F5F9]">
                {profile.handle}
              </h2>

              <p className="mt-3 text-sm leading-relaxed text-[#94A3B8]">
                {profile.description}
              </p>
            </div>

            <div className="mt-6 border-t border-[#222530] pt-4">
              <a
                href={profile.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 whitespace-nowrap text-sm font-medium text-[#60A5FA] transition-colors duration-150 hover:text-[#93C5FD] hover:underline hover:underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6]"
              >
                <span>Visit {profile.handle}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </article>
        ))}
      </div>

      {/* Craft & Cybersecurity Roadmap */}
      <section aria-labelledby="roadmap-heading" className="mt-16">
        <div className="flex items-center justify-between border-b border-[#222530] pb-4">
          <div>
            <p className="text-xs font-medium text-[#94A3B8]">Growth &amp; Direction</p>
            <h2
              id="roadmap-heading"
              className="mt-1 font-display text-2xl font-semibold text-[#F1F5F9]"
            >
              What I’m Building &amp; Future Goal
            </h2>
          </div>
          <ShieldCheck className="h-5 w-5 text-[#60A5FA]" aria-hidden="true" />
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          {CRAFT_PILLARS.map((pillar) => (
            <article
              key={pillar.index}
              className="rounded-xl border border-[#222530] bg-[#10121A] p-6"
            >
              <p className="font-mono text-xs tabular-nums text-[#60A5FA]">
                {pillar.index}
              </p>
              <h3 className="mt-2 font-display text-xl font-semibold text-[#F1F5F9]">
                {pillar.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#94A3B8]">
                {pillar.description}
              </p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
