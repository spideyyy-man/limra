import { describe, expect, it } from 'vitest';
import { allMedia, getMedia, instagramPosts, media } from '../src/data/media';
import {
  dayStages,
  dimensions,
  featuredMilestones,
  galleryOrder,
  milestoneYears,
  traits,
} from '../src/data/content';

describe('media manifest', () => {
  it('has unique ids', () => {
    const ids = allMedia.map((item) => item.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('only points at the school’s own platforms and YouTube’s thumbnail host', () => {
    for (const item of [...allMedia, ...instagramPosts]) {
      expect(item.originalUrl).toMatch(/^https:\/\/www\.(youtube\.com|instagram\.com)\//);
      if (item.thumbnailUrl) expect(item.thumbnailUrl).toMatch(/^https:\/\/i\.ytimg\.com\/vi\//);
      if (item.embedUrl) expect(item.embedUrl).toMatch(/^https:\/\/www\.youtube-nocookie\.com\/embed\//);
    }
  });

  it('gives every displayed item alt text, a description and a source title', () => {
    for (const item of allMedia) {
      expect(item.alt.length, item.id).toBeGreaterThan(10);
      expect(item.description.length, item.id).toBeGreaterThan(10);
      expect(item.sourceTitle.length, item.id).toBeGreaterThan(0);
    }
  });

  it('stores each item under its own category', () => {
    for (const [category, items] of Object.entries(media)) {
      for (const item of items) expect(item.category, item.id).toBe(category);
    }
  });

  it('keeps login-walled Instagram posts out of the displayed set', () => {
    for (const post of instagramPosts) {
      expect(post.verificationStatus).toBe('link-only');
      expect(post.thumbnailUrl).toBeNull();
      expect(allMedia.some((item) => item.id === post.id)).toBe(false);
    }
  });

  it('throws on an unknown id', () => {
    expect(() => getMedia('nope')).toThrow(/Unknown media id/);
  });
});

describe('content references', () => {
  const refs = [
    ...dimensions.map((d) => d.mediaId),
    ...galleryOrder,
    ...traits.map((t) => t.mediaId),
    ...dayStages.map((s) => s.mediaId),
    ...featuredMilestones.map((m) => m.mediaId),
    ...milestoneYears.flatMap((y) => y.items.map((i) => i.mediaId)),
  ];

  it.each(refs)('%s exists in the manifest', (id) => {
    expect(() => getMedia(id)).not.toThrow();
  });

  it('has exactly the five dimensions in the brief', () => {
    expect(dimensions.map((d) => d.title)).toEqual([
      'Knowledge',
      'Faith',
      'Strength',
      'Creativity',
      'Achievement',
    ]);
  });
});
