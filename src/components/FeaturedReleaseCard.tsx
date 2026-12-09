import { Youtube } from 'lucide-react';
import { FEATURED_TRACK } from '../data/portfolioData';

interface FeaturedReleaseCardProps {
  onOpenYouTubeModal: () => void;
  embedInline?: boolean;
  suppressInlinePlayer?: boolean;
}

export function FeaturedReleaseCard({
  onOpenYouTubeModal,
  embedInline = false,
  suppressInlinePlayer = false,
}: FeaturedReleaseCardProps) {
  const originParam =
    typeof window !== 'undefined' && window.location.origin
      ? `&origin=${encodeURIComponent(window.location.origin)}`
      : '';

  return (
    <div className="flex h-full flex-col justify-between rounded-xl border border-[#222530] bg-[#10121A] p-6 md:p-8">
      <div className="flex flex-col gap-4">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <p className="text-xs font-medium text-[#94A3B8]">
              <span>Featured Video Release</span>
              <span aria-hidden="true" className="mx-2">·</span>
              <span>Devotional Rock &amp; Meditation</span>
            </p>
            <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-[#F1F5F9] md:text-3xl">
              {FEATURED_TRACK.title}
            </h2>
          </div>
        </div>

        {/* Account-free Privacy-Enhanced YouTube Video Embed or Launch Stage */}
        {embedInline && !suppressInlinePlayer ? (
          <div className="mt-1 aspect-video w-full overflow-hidden rounded-lg border border-[#222530] bg-black">
            <iframe
              className="h-full w-full"
              src={`${FEATURED_TRACK.youtubeEmbedUrl}?autoplay=1&mute=1&playsinline=1&enablejsapi=1&rel=0&modestbranding=1&iv_load_policy=3&loop=1&playlist=zN8ukOEDh9c${originParam}`}
              title={FEATURED_TRACK.title}
              referrerPolicy="strict-origin-when-cross-origin"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          </div>
        ) : (
          <div className="mt-1 flex aspect-video w-full flex-col items-center justify-center rounded-lg border border-[#222530] bg-[#0B0D14] p-6 text-center">
            <p className="font-mono text-xs text-[#60A5FA]">
              Official Music Video
            </p>
            <p className="mt-2 font-serif text-xl italic text-[#F1F5F9]">
              {FEATURED_TRACK.title}
            </p>
            <p className="mt-2 max-w-sm text-xs leading-relaxed text-[#94A3B8]">
              Streams in privacy-enhanced mode with no account interface in the player.
            </p>
            <button
              type="button"
              onClick={onOpenYouTubeModal}
              className="mt-5 inline-flex h-11 items-center gap-2 whitespace-nowrap rounded-lg bg-[#3B82F6] px-5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#2563EB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B0D14]"
            >
              <Youtube className="h-4 w-4" aria-hidden="true" />
              <span>Watch Video in Popup</span>
            </button>
          </div>
        )}
      </div>

      <div className="mt-6 flex flex-col gap-5">
        <p className="text-sm leading-relaxed text-[#94A3B8]">
          {FEATURED_TRACK.description}
        </p>

        {/* Track Movements Overview */}
        <div className="border-t border-[#222530] pt-4">
          <p className="mb-2.5 text-xs font-medium text-[#94A3B8]">
            Video Movements
          </p>
          <div className="grid grid-cols-2 gap-2">
            {FEATURED_TRACK.chapters.map((chapter) => (
              <div
                key={chapter.id}
                className="flex items-center justify-between gap-2 rounded-lg border border-[#222530] bg-[#0B0D14] px-3 py-2 text-xs text-[#CBD5E1]"
              >
                <span className="truncate font-medium">{chapter.title}</span>
                <span className="shrink-0 font-mono tabular-nums text-[11px] text-[#60A5FA]">
                  {chapter.timeLabel}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 border-t border-[#222530] pt-4">
          <button
            type="button"
            onClick={onOpenYouTubeModal}
            className="inline-flex h-11 items-center gap-2 whitespace-nowrap rounded-lg bg-[#3B82F6] px-5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#2563EB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6] focus-visible:ring-offset-2 focus-visible:ring-offset-[#10121A]"
          >
            <Youtube className="h-4 w-4" aria-hidden="true" />
            <span>Open Video Popup</span>
          </button>
        </div>
      </div>
    </div>
  );
}
