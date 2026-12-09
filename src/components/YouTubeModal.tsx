import { useCallback, useEffect, useRef, useState } from 'react';
import { Volume2, X } from 'lucide-react';
import { FEATURED_TRACK } from '../data/portfolioData';

interface YouTubeModalProps {
  isOpen: boolean;
  autoOpened: boolean;
  onClose: () => void;
}

export function YouTubeModal({
  isOpen,
  autoOpened,
  onClose,
}: YouTubeModalProps) {
  const iframeRef = useRef<HTMLIFrameElement | null>(null);
  const [isMuted, setIsMuted] = useState(autoOpened);

  useEffect(() => {
    setIsMuted(autoOpened);
  }, [isOpen, autoOpened]);

  const unmuteAndPlay = useCallback(() => {
    const win = iframeRef.current?.contentWindow;
    if (!win) return;
    win.postMessage(
      JSON.stringify({ event: 'command', func: 'unMute', args: [] }),
      'https://www.youtube-nocookie.com'
    );
    win.postMessage(
      JSON.stringify({ event: 'command', func: 'playVideo', args: [] }),
      'https://www.youtube-nocookie.com'
    );
    setIsMuted(false);
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!isOpen || !isMuted) return;

    const handleFirstInteraction = (event: Event) => {
      const target = event.target as HTMLElement | null;
      if (target?.closest('[data-close-modal="true"]')) {
        return;
      }
      unmuteAndPlay();
    };

    window.addEventListener('pointerdown', handleFirstInteraction, { once: true });
    window.addEventListener('keydown', handleFirstInteraction, { once: true });
    return () => {
      window.removeEventListener('pointerdown', handleFirstInteraction);
      window.removeEventListener('keydown', handleFirstInteraction);
    };
  }, [isOpen, isMuted, unmuteAndPlay]);

  if (!isOpen) return null;

  const originParam =
    typeof window !== 'undefined' && window.location.origin
      ? `&origin=${encodeURIComponent(window.location.origin)}`
      : '';
  const muteParam = autoOpened ? '&mute=1' : '&mute=0';
  const embedSrc = `${FEATURED_TRACK.youtubeEmbedUrl}?autoplay=1${muteParam}&playsinline=1&enablejsapi=1&rel=0&modestbranding=1&iv_load_policy=3&loop=1&playlist=zN8ukOEDh9c${originParam}`;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="yt-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl overflow-hidden rounded-xl border border-[#222530] bg-[#10121A] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 border-b border-[#222530] px-5 py-4">
          <div className="min-w-0">
            <p className="text-xs font-medium text-[#94A3B8]">
              Featured Music Video
            </p>
            <h2
              id="yt-modal-title"
              className="mt-0.5 truncate font-display text-lg font-semibold text-[#F1F5F9]"
            >
              {FEATURED_TRACK.title}
            </h2>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            {isMuted && (
              <button
                type="button"
                onClick={unmuteAndPlay}
                className="inline-flex h-9 items-center gap-1.5 whitespace-nowrap rounded-lg bg-[#3B82F6] px-3 text-xs font-semibold text-white transition-colors duration-150 hover:bg-[#2563EB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6]"
              >
                <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Unmute Sound</span>
              </button>
            )}

            <button
              type="button"
              data-close-modal="true"
              onClick={onClose}
              aria-label="Close video popup"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#222530] text-[#CBD5E1] transition-colors duration-150 hover:border-[#475569] hover:text-[#F1F5F9] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="aspect-video w-full bg-black">
          <iframe
            ref={iframeRef}
            className="h-full w-full"
            src={embedSrc}
            title="आदि अनंत शिव - Om Namah Shivaya"
            referrerPolicy="strict-origin-when-cross-origin"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        </div>
      </div>
    </div>
  );
}
