export type VideoSourceType = 'mp4' | 'hls' | 'dash' | 'webm' | 'other';

export interface VideoFile {
  id: number;
  filename: string;
  originalName: string;
  mimeType: string;
  size: number;
  duration: number | null;
  audioTracks: Array<{
    index: number;
    language: string;
    codec: string;
    title?: string;
  }> | null;
  subtitleTracks: Array<{
    index: number;
    language: string;
    codec: string;
    title?: string;
  }> | null;
  metadata: Record<string, any> | null;
  sourceUrl?: string;
  sourceType?: VideoSourceType;
  localUrl?: string;
  file?: File;
}

export interface SubtitleFile {
  id: number;
  filename: string;
  originalName: string;
  format: string;
  language: string | null;
  content: string;
  file?: File;
}

export function detectSourceType(url: string): VideoSourceType {
  const lowerUrl = url.toLowerCase();
  
  if (lowerUrl.includes('.m3u8') || lowerUrl.includes('m3u8')) {
    return 'hls';
  }
  if (lowerUrl.includes('.mpd')) {
    return 'dash';
  }
  if (lowerUrl.includes('.mp4') || lowerUrl.includes('mp4')) {
    return 'mp4';
  }
  if (lowerUrl.includes('.webm')) {
    return 'webm';
  }
  if (lowerUrl.includes('.ts') && !lowerUrl.includes('.tsx')) {
    return 'hls';
  }
  
  return 'other';
}

export function getVideoNameFromUrl(url: string): string {
  try {
    const urlObj = new URL(url);
    const pathname = urlObj.pathname;
    const filename = pathname.split('/').pop() || 'Stream';
    return decodeURIComponent(filename.split('?')[0]) || 'Stream';
  } catch {
    return 'Stream';
  }
}
