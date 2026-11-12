import { createContext, useContext } from 'react';
import type { MediaItem } from '../../data/media';

export const VideoContext = createContext<(item: MediaItem) => void>(() => undefined);

/** Returns a function that opens a media item in the video dialog. */
export function useOpenVideo() {
  return useContext(VideoContext);
}
