import index from './media-index.json';

const entries = Object.entries(index);

/** Videos found by `npm run media:optimize`. Empty until videos are added. */
export const VIDEOS = entries.map(([, e]) => e).filter((e) => e.kind === 'video');

/** Photos ingested from media-source/ (e.g. the Google Drive folder). The official-site images are not included here. */
export const ARCHIVE = entries.filter(([, e]) => e.kind === 'image' && e.source).map(([src, e]) => ({ src, alt: e.alt || 'Cultre Boat studio work', caption: e.caption, w: e.w, h: e.h }));
