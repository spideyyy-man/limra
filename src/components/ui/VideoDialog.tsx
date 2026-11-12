import { useEffect, useRef, useState, type ReactNode } from 'react';
import { X } from 'lucide-react';
import type { MediaItem } from '../../data/media';
import { VideoContext } from './videoContext';

/** Plays a YouTube video in a native dialog, which handles focus and Escape. */
export function VideoProvider({ children }: { children: ReactNode }) {
  const [item, setItem] = useState<MediaItem | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (item && dialog && !dialog.open) dialog.showModal();
  }, [item]);

  const portrait = item?.orientation === 'portrait';

  return (
    <VideoContext.Provider value={setItem}>
      {children}
      <dialog
        ref={dialogRef}
        className="video-dialog"
        aria-label={item ? `Video: ${item.title}` : 'Video'}
        onClose={() => setItem(null)}
        onClick={(event) => {
          if (event.target === dialogRef.current) dialogRef.current.close();
        }}
      >
        {item && (
          <div style={{ width: portrait ? 'min(88vw, calc(78svh * 9 / 16))' : 'min(92vw, 1180px, calc(76svh * 16 / 9))' }}>
            <div className="mb-3 flex justify-end">
              <button
                type="button"
                className="inline-flex min-h-11 items-center gap-2 px-2 font-semibold"
                onClick={() => dialogRef.current?.close()}
              >
                <X aria-hidden size={20} /> Close video
              </button>
            </div>
            <div className="bg-charcoal" style={{ aspectRatio: portrait ? '9 / 16' : '16 / 9' }}>
              {item.embedUrl && (
                <iframe
                  className="h-full w-full"
                  src={`${item.embedUrl}&autoplay=1`}
                  title={item.title}
                  allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                />
              )}
            </div>
            <p className="mt-3 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
              <span className="font-semibold">{item.title}</span>
              <a className="underline underline-offset-4" href={item.originalUrl} target="_blank" rel="noreferrer">
                Watch on YouTube
              </a>
            </p>
          </div>
        )}
      </dialog>
    </VideoContext.Provider>
  );
}
