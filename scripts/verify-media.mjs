// Checks that every thumbnail in the manifest resolves and every YouTube video
// still allows embedding. Run with: npm run verify:media
import { allMedia } from '../src/data/media.ts';

const failures = [];

await Promise.all(
  allMedia.map(async (item) => {
    const oembed = `https://www.youtube.com/oembed?format=json&url=${encodeURIComponent(item.originalUrl)}`;
    const [thumb, embed] = await Promise.all([fetch(item.thumbnailUrl), fetch(oembed)]);
    if (!thumb.ok) failures.push(`${item.id}: thumbnail ${thumb.status}`);
    if (!embed.ok) failures.push(`${item.id}: oEmbed ${embed.status}`);
  }),
);

if (failures.length > 0) {
  console.error(failures.join('\n'));
  process.exit(1);
}
console.log(`${allMedia.length} items checked. All thumbnails resolve and all videos allow embedding.`);
