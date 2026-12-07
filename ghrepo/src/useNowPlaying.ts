import { useEffect, useState } from 'react';

const STREAM_URL = 'https://stream.zeno.fm/ljjignydycktv';
const POCHETTES_API = 'https://api.github.com/repos/zigomar007/cafe/contents/pochettes';
const POCHETTES_RAW = 'https://raw.githubusercontent.com/zigomar007/cafe/main/pochettes/';
const DEFAULT_COVER = POCHETTES_RAW + 'zigomar.jpg';

export interface NowPlaying {
  title: string;
  coverUrl: string;
}

interface FallbackMatch {
  url: string;
  score: number;
}

let pochettesCache: string[] | null = null;
async function listPochettes(): Promise<string[]> {
  if (pochettesCache) return pochettesCache;
  const res = await fetch(POCHETTES_API);
  if (!res.ok) throw new Error('pochettes indisponibles');
  const items: Array<{ name: string }> = await res.json();
  pochettesCache = items
    .filter((i) => /\.(jpe?g|png|webp)$/i.test(i.name))
    .map((i) => i.name);
  return pochettesCache;
}

function normalize(s: string): string {
  return s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/\.(jpe?g|png|webp)$/i, '')
    .replace(/\s*\(.*?\)\s*/g, ' ')
    .replace(/[^a-z0-9\u0600-\u06ff ]/gi, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

// Compare a stream title like "DJ DALI - La 20 Heure (musique non stop)"
// against cover file names from the fallback repository.
async function findFallbackCover(title: string): Promise<FallbackMatch | null> {
  try {
    const names = await listPochettes();
    const target = normalize(title);
    let best: { name: string; score: number } | null = null;
    for (const name of names) {
      const n = normalize(name);
      if (!n) continue;
      let score = 0;
      if (target === n) score = 100;
      else if (target.includes(n) || n.includes(target)) score = 80;
      else {
        const words = n.split(' ').filter((w) => w.length > 3);
        const hits = words.filter((w) => target.includes(w)).length;
        if (words.length > 0 && hits / words.length >= 0.5) score = 40 + hits;
      }
      if (score > 0 && (!best || score > best.score)) best = { name, score };
    }
    if (!best) return null;
    return { url: POCHETTES_RAW + encodeURIComponent(best.name), score: best.score };
  } catch {
    return null;
  }
}

// Look the song up in usual public sources (iTunes).
async function findOnlineCover(title: string): Promise<string | null> {
  try {
    const res = await fetch(
      `https://itunes.apple.com/search?term=${encodeURIComponent(title)}&media=music&entity=song&limit=1`
    );
    if (!res.ok) return null;
    const json = await res.json();
    const art: string | undefined = json?.results?.[0]?.artworkUrl100;
    return art ? art.replace('100x100', '600x600') : null;
  } catch {
    return null;
  }
}

async function resolveCover(title: string): Promise<string> {
  const fallback = await findFallbackCover(title);
  // A strong match in the show-cover repository wins: these are our own shows.
  if (fallback && fallback.score >= 80) return fallback.url;
  const online = await findOnlineCover(title.split(' - ').slice(1).join(' - ').trim() || title);
  if (online) return online;
  if (fallback) return fallback.url;
  return DEFAULT_COVER;
}

export function useNowPlaying(isPlaying: boolean): NowPlaying | null {
  const [info, setInfo] = useState<NowPlaying | null>(null);

  useEffect(() => {
    if (!isPlaying) return;

    let cancelled = false;
    const controller = new AbortController();

    const read = async () => {
      // The stream inserts an ICY metadata block every 16000 bytes; we read it
      // continuously with a background connection alongside the audio element.
      const res = await fetch(STREAM_URL, {
        signal: controller.signal,
        cache: 'no-store',
        // Without this header the server strips every metadata block, so the
        // browser would never see the current track title.
        headers: { 'Icy-MetaData': '1' },
      });
      if (!res.ok || !res.body) return;
      const reader = res.body.getReader();
      let buffer = new Uint8Array(0);
      let lastTitle: string | null = null;
      const METINT = 16000;

      while (!cancelled) {
        const { done, value } = await reader.read();
        if (done) break;
        const merged = new Uint8Array(buffer.length + value.length);
        merged.set(buffer);
        merged.set(value, buffer.length);
        buffer = merged;

        while (buffer.length >= METINT + 1) {
          const len = buffer[METINT];
          const metaBytes = len * 16;
          if (buffer.length < METINT + 1 + metaBytes) break;
          let title: string | null = null;
          if (len > 0) {
            const metaText = new TextDecoder('latin1').decode(
              buffer.slice(METINT + 1, METINT + 1 + metaBytes)
            );
            const m = metaText.match(/StreamTitle='([^']*)'/);
            title = m ? m[1] : null;
          }
          buffer = buffer.slice(METINT + 1 + metaBytes);
          if (title && title !== lastTitle) {
            lastTitle = title;
            setInfo({ title, coverUrl: DEFAULT_COVER });
            resolveCover(title).then((coverUrl) => {
              if (!cancelled) setInfo({ title, coverUrl });
            });
          }
        }
      }
    };

    read().catch((e) => {
      if (!cancelled && (e as Error).name !== 'AbortError') {
        const t = setTimeout(read, 5000);
        controller.signal.addEventListener('abort', () => clearTimeout(t));
      }
    });

    return () => {
      cancelled = true;
      controller.abort();
    };
  }, [isPlaying]);

  return info;
}
