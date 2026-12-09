import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Instagram, Mail, Youtube } from 'lucide-react';
import { INSTAGRAM_PROFILES, PORTFOLIO_OWNER, YOUTUBE_CHANNELS } from '../data/portfolioData';

export function ConnectPage() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO_OWNER.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="mx-auto max-w-[1200px] px-5 pb-20 pt-10 md:px-8 md:pt-14">
      <div className="border-b border-[#222530] pb-6">
        <p className="text-xs font-medium text-[#94A3B8]">
          Contact &amp; Social Channels
        </p>
        <h1 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#F1F5F9] md:text-4xl">
          Contact, Instagram &amp; YouTube
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#94A3B8]">
          Reach out directly by email, connect with both my personal and Music Studio Instagram accounts, or explore devotional music uploads on YouTube.
        </p>
      </div>

      {/* Direct Email Contact */}
      <section aria-labelledby="email-heading" className="mt-10">
        <h2
          id="email-heading"
          className="font-display text-xl font-semibold tracking-tight text-[#F1F5F9]"
        >
          Direct Email
        </h2>

        <article className="mt-5 flex flex-col justify-between gap-6 rounded-xl border border-[#222530] bg-[#10121A] p-6 md:flex-row md:items-center">
          <div>
            <div className="flex items-center gap-2 text-xs text-[#94A3B8]">
              <Mail className="h-4 w-4 text-[#60A5FA]" aria-hidden="true" />
              <span>Official Contact Email</span>
            </div>
            <p className="mt-2 font-mono text-lg font-medium text-[#F1F5F9] sm:text-xl">
              {PORTFOLIO_OWNER.email}
            </p>
            <p className="mt-1.5 text-sm text-[#94A3B8]">
              For music collaborations, web/app builds, and cybersecurity learning inquiries.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${PORTFOLIO_OWNER.email}`}
              className="inline-flex h-11 items-center gap-2 whitespace-nowrap rounded-lg bg-[#3B82F6] px-5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#2563EB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6]"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>Send Email</span>
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex h-11 items-center gap-2 whitespace-nowrap rounded-lg border border-[#222530] px-4 text-sm font-medium text-[#E2E8F0] transition-colors duration-150 hover:border-[#3B82F6]/60 hover:text-[#60A5FA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6]"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-[#60A5FA]" aria-hidden="true" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" aria-hidden="true" />
                  <span>Copy Email</span>
                </>
              )}
            </button>
          </div>
        </article>
      </section>

      {/* Instagram Profiles (Hidden from Main Page, Dedicated Here) */}
      <section aria-labelledby="ig-heading" className="mt-14">
        <h2
          id="ig-heading"
          className="font-display text-xl font-semibold tracking-tight text-[#F1F5F9]"
        >
          Instagram Profiles
        </h2>

        <div className="mt-5 grid grid-cols-1 gap-6 md:grid-cols-2">
          {INSTAGRAM_PROFILES.map((ig) => (
            <article
              key={ig.handle}
              className="flex flex-col justify-between rounded-xl border border-[#222530] bg-[#10121A] p-6 transition-colors duration-150 hover:border-[#3B82F6]/50"
            >
              <div>
                <div className="flex items-center justify-between text-xs text-[#94A3B8]">
                  <span>
                    <span className="font-mono tabular-nums text-[#60A5FA]">
                      {ig.index}
                    </span>
                    <span aria-hidden="true" className="mx-2">·</span>
                    <span>{ig.platform}</span>
                  </span>
                  <Instagram className="h-4 w-4 text-[#60A5FA]" aria-hidden="true" />
                </div>

                <h3 className="mt-3 font-display text-xl font-semibold text-[#F1F5F9]">
                  {ig.label}
                </h3>
                <p className="mt-1 font-mono text-xs text-[#CBD5E1]">{ig.handle}</p>
                <p className="mt-3 text-sm leading-relaxed text-[#94A3B8]">
                  {ig.description}
                </p>
              </div>

              <div className="mt-6 border-t border-[#222530] pt-4">
                <a
                  href={ig.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#60A5FA] hover:underline hover:underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6]"
                >
                  <span>{ig.ctaLabel}</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* YouTube Channels */}
      <section aria-labelledby="yt-heading" className="mt-14">
        <h2
          id="yt-heading"
          className="font-display text-xl font-semibold tracking-tight text-[#F1F5F9]"
        >
          YouTube Presence
        </h2>

        <div className="mt-5 grid grid-cols-1 gap-6 md:grid-cols-2">
          {YOUTUBE_CHANNELS.map((yt) => (
            <article
              key={yt.index}
              className="flex flex-col justify-between rounded-xl border border-[#222530] bg-[#10121A] p-6 transition-colors duration-150 hover:border-[#3B82F6]/50"
            >
              <div>
                <div className="flex items-center justify-between text-xs text-[#94A3B8]">
                  <span>
                    <span className="font-mono tabular-nums text-[#60A5FA]">
                      {yt.index}
                    </span>
                    <span aria-hidden="true" className="mx-2">·</span>
                    <span>{yt.platform}</span>
                  </span>
                  <Youtube className="h-4 w-4 text-[#60A5FA]" aria-hidden="true" />
                </div>

                <h3 className="mt-3 font-display text-xl font-semibold text-[#F1F5F9]">
                  {yt.label}
                </h3>
                <p className="mt-1 font-mono text-xs text-[#CBD5E1]">{yt.handle}</p>
                <p className="mt-3 text-sm leading-relaxed text-[#94A3B8]">
                  {yt.description}
                </p>
              </div>

              <div className="mt-6 border-t border-[#222530] pt-4">
                <a
                  href={yt.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#60A5FA] hover:underline hover:underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6]"
                >
                  <span>{yt.ctaLabel}</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
