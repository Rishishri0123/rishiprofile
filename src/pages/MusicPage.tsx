import { ArrowUpRight, Disc3, Youtube } from 'lucide-react';
import { FeaturedReleaseCard } from '../components/FeaturedReleaseCard';
import { FEATURED_TRACK, YOUTUBE_CHANNELS } from '../data/portfolioData';

interface MusicPageProps {
  onOpenYouTubeModal: () => void;
  isModalOpen: boolean;
}

export function MusicPage({ onOpenYouTubeModal, isModalOpen }: MusicPageProps) {
  return (
    <div className="mx-auto max-w-[1200px] px-5 pb-20 pt-10 md:px-8 md:pt-14">
      <div className="border-b border-[#222530] pb-6">
        <p className="text-xs font-medium text-[#94A3B8]">
          AI Devotional Music Video · YouTube &amp; FreshTunes
        </p>
        <h1 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#F1F5F9] md:text-4xl">
          AI Music Video &amp; Releases
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#94A3B8]">
          Watch the official {FEATURED_TRACK.title} music video directly below or in the YouTube popup player, and view my channel and FreshTunes distribution status.
        </p>
      </div>

      {/* Inline YouTube Video Player Showcase */}
      <div className="mt-8">
        <FeaturedReleaseCard
          embedInline
          suppressInlinePlayer={isModalOpen}
          onOpenYouTubeModal={onOpenYouTubeModal}
        />
      </div>

      {/* Release Cards & FreshTunes Review Status */}
      <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
        {YOUTUBE_CHANNELS.map((item) => (
          <article
            key={item.index}
            className="flex flex-col justify-between rounded-xl border border-[#222530] bg-[#10121A] p-6"
          >
            <div>
              <div className="flex items-center justify-between text-xs text-[#94A3B8]">
                <span>{item.platform}</span>
                <Youtube className="h-4 w-4 text-[#60A5FA]" aria-hidden="true" />
              </div>
              <h2 className="mt-3 font-display text-xl font-semibold text-[#F1F5F9]">
                {item.label}
              </h2>
              <p className="mt-1 font-mono text-xs text-[#CBD5E1]">{item.handle}</p>
              <p className="mt-3 text-sm leading-relaxed text-[#94A3B8]">
                {item.description}
              </p>
            </div>
            <div className="mt-6 flex items-center justify-between border-t border-[#222530] pt-4">
              <a
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#60A5FA] hover:underline hover:underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6]"
              >
                <span>{item.ctaLabel}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>

              {item.platform === 'YouTube Release' && (
                <button
                  type="button"
                  onClick={onOpenYouTubeModal}
                  className="text-xs font-medium text-[#E2E8F0] hover:text-[#60A5FA]"
                >
                  Open Popup
                </button>
              )}
            </div>
          </article>
        ))}

        <article className="flex flex-col justify-between rounded-xl border border-[#222530] bg-[#10121A] p-6">
          <div>
            <div className="flex items-center justify-between text-xs text-[#94A3B8]">
              <span>Distribution Status</span>
              <Disc3 className="h-4 w-4 text-[#60A5FA]" aria-hidden="true" />
            </div>
            <h2 className="mt-3 font-display text-xl font-semibold text-[#F1F5F9]">
              FreshTunes
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#CBD5E1]">
              {FEATURED_TRACK.distributionNote}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[#94A3B8]">
              Submitted for distribution review while the official music video streams on YouTube.
            </p>
          </div>
          <div className="mt-6 border-t border-[#222530] pt-4 text-xs text-[#94A3B8]">
            <span>Track</span>
            <span aria-hidden="true" className="mx-2">·</span>
            <span className="text-[#F1F5F9]">आदि अनंत शिव</span>
          </div>
        </article>
      </div>
    </div>
  );
}
