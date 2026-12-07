import { useState, useEffect, useRef } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import LivePlayer from './components/LivePlayer';
import Schedule from './components/Schedule';
import About from './components/About';
import NewsSection from './components/NewsSection';
import Footer from './components/Footer';
import NewsPage from './pages/NewsPage';
import TeamPage from './pages/TeamPage';
import { useNowPlaying } from './useNowPlaying';

type Page = 'home' | 'news' | 'team';

function getPageFromHash(): Page {
  const h = window.location.hash;
  if (h.startsWith('#/news')) return 'news';
  if (h.startsWith('#/team')) return 'team';
  return 'home';
}

export default function App() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.8);
  const [page, setPage] = useState<Page>(getPageFromHash);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const nowPlaying = useNowPlaying(isPlaying);

  useEffect(() => {
    audioRef.current = new Audio();
    audioRef.current.volume = volume;
    return () => {
      audioRef.current?.pause();
    };
  }, []);

  useEffect(() => {
    const onHashChange = () => setPage(getPageFromHash());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const togglePlay = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
      audioRef.current.src = '';
    } else {
      audioRef.current.src = 'https://stream.zeno.fm/ljjignydycktv';
      audioRef.current.play().catch(() => {});
    }
    setIsPlaying(!isPlaying);
  };

  const handleVolume = (v: number) => {
    setVolume(v);
    if (audioRef.current) audioRef.current.volume = v;
  };

  const player = {
    isPlaying,
    volume,
    onTogglePlay: togglePlay,
    onVolumeChange: handleVolume,
  };

  if (page === 'news') {
    return (
      <div className="min-h-screen bg-[#0a0a0a] text-white font-sans">
        <NewsPage />
        <Footer />
      </div>
    );
  }

  if (page === 'team') {
    return (
      <div className="min-h-screen bg-[#0a0a0a] text-white font-sans">
        <TeamPage />
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white font-sans">
      <Header isPlaying={isPlaying} onTogglePlay={togglePlay} />
      <Hero isPlaying={isPlaying} onTogglePlay={togglePlay} />
      <LivePlayer {...player} nowPlaying={nowPlaying} />
      <Schedule nowPlayingTitle={nowPlaying?.title ?? null} />
      <About />
      <NewsSection />
      <Footer />
    </div>
  );
}
