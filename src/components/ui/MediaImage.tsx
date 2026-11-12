import { useState, type CSSProperties } from 'react';
import type { MediaItem } from '../../data/media';

interface MediaImageProps {
  item: MediaItem;
  className?: string;
  eager?: boolean;
  /** Set when a surrounding control already names the picture. */
  decorative?: boolean;
}

/**
 * Thumbnail with a reserved box and a readable fallback if YouTube can't serve it.
 *
 * Many YouTube thumbnails carry black bars or blurred sides around the real
 * picture. For those, the image sits in an inner box with the picture's true
 * ratio, sized to cover the frame, so the bars never show at any crop.
 */
export function MediaImage({ item, className = '', eager = false, decorative = false }: MediaImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !item.thumbnailUrl) {
    return (
      <div
        role={decorative ? undefined : 'img'}
        aria-label={decorative ? undefined : item.alt}
        className={`flex items-end bg-sage p-4 text-sm text-charcoal ${className}`}
      >
        {item.title}
      </div>
    );
  }

  const image = (extra: string) => (
    <img
      src={item.thumbnailUrl ?? undefined}
      alt={decorative ? '' : item.alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      width={1280}
      height={Math.round(1280 / item.ratio)}
      className={`bg-sage object-cover ${extra}`}
      onError={() => setFailed(true)}
    />
  );

  if (!item.matted) return image(className);

  const cover = {
    width: `max(100cqw, calc(100cqh * ${item.ratio}))`,
    height: `max(100cqh, calc(100cqw / ${item.ratio}))`,
  } satisfies CSSProperties;

  return (
    <span className={`relative block overflow-hidden bg-sage [container-type:size] ${className}`}>
      <span className="absolute top-1/2 left-1/2 block -translate-x-1/2 -translate-y-1/2" style={cover}>
        {image('h-full w-full')}
      </span>
    </span>
  );
}
