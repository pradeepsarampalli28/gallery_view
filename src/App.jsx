import React, { useEffect, useRef, useState } from "react";
import {
  Heart,
  Lock,
  Sparkles,
} from "lucide-react";
import {
  FEATURED_PORTRAITS,
  PLAYLIST_PLACEHOLDERS,
  SITE_CONFIG,
} from "./data/mediaConfig";
import LockScreen from "./components/LockScreen";
import { LivingTextPortrait } from "./components/MediaWidgets";
import PhotoFlipbook from "./components/PhotoFlipbook";
import ScrollReveal from "./components/ScrollReveal";
import FlipbookSection from "./components/FlipbookModal";
import KeepsakeHub from "./components/KeepsakeHub";
import VideoTheaterPage from "./components/VideoTheaterPage";
import { DedicatedMusicPage } from "./components/MusicLounge";

export default function App() {
  const [unlocked, setUnlocked] = useState(false);
  const [showBloomVeil, setShowBloomVeil] = useState(false);
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const [musicProgress, setMusicProgress] = useState(0);
  const [musicDuration, setMusicDuration] = useState(0);
  const audioRef = useRef(null);

  const handleUnlock = () => {
    setUnlocked(true);
    setShowBloomVeil(true);
    setTimeout(() => setShowBloomVeil(false), 1600);
  };

  const currentTrack = PLAYLIST_PLACEHOLDERS[currentTrackIndex] || PLAYLIST_PLACEHOLDERS[0];

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    setMusicProgress(0);
    setMusicDuration(0);
    setIsMusicPlaying(false);
    audio.pause();
    if (currentTrack.audioSrc) {
      audio.load();
    }
  }, [currentTrackIndex, currentTrack.audioSrc]);

  const selectTrack = (index) => {
    setCurrentTrackIndex(index);
  };

  const toggleMusic = () => {
    const audio = audioRef.current;
    if (!audio || !currentTrack.audioSrc) return;
    if (audio.paused) {
      audio.play()
        .then(() => setIsMusicPlaying(true))
        .catch(() => setIsMusicPlaying(false));
    } else {
      audio.pause();
      setIsMusicPlaying(false);
    }
  };

  const nextTrack = () => {
    setCurrentTrackIndex((index) => (index + 1) % PLAYLIST_PLACEHOLDERS.length);
  };

  const previousTrack = () => {
    setCurrentTrackIndex((index) =>
      (index - 1 + PLAYLIST_PLACEHOLDERS.length) % PLAYLIST_PLACEHOLDERS.length
    );
  };

  const seekMusic = (value) => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.currentTime = value;
    setMusicProgress(value);
  };

  if (!unlocked) {
    return <LockScreen onUnlock={handleUnlock} />;
  }

  return (
    <>
      <div className="gallery-shell min-h-screen pb-16 bg-gradient-to-b from-[#fff7fa] via-[#fffafc] to-rose-50/50 relative isolate">
        <audio
          ref={audioRef}
          src={currentTrack.audioSrc || undefined}
          preload="metadata"
          onLoadedMetadata={(event) => setMusicDuration(event.currentTarget.duration)}
          onTimeUpdate={(event) => setMusicProgress(event.currentTarget.currentTime)}
          onEnded={nextTrack}
        />
        <div className="ambient-motion" aria-hidden="true">
          <span className="ambient-orb ambient-orb-one" />
          <span className="ambient-orb ambient-orb-two" />
          <span className="ambient-sparkle sparkle-one">✦</span>
          <span className="ambient-sparkle sparkle-two">✧</span>
          <span className="ambient-sparkle sparkle-three">✦</span>
          <span className="ambient-heart">♡</span>
        </div>
        {showBloomVeil && (
          <div className="fixed inset-0 z-50 pointer-events-none flex items-center justify-center bg-rose-100/60 backdrop-blur-xs">
            <div className="text-8xl animate-bloom select-none">🌸🌷🌹🌺</div>
          </div>
        )}

        <header className="sticky top-0 z-30 bg-white/85 backdrop-blur-xl border-b border-rose-100 nav-arrive">
          <div className="max-w-6xl mx-auto px-4 py-2">
            <div className="flex items-center justify-between gap-3 min-h-11">
              <a
                href="#home"
                className="min-w-0 flex items-center gap-2 font-serif-editorial text-xl sm:text-2xl font-bold text-zinc-900"
              >
                <span className="truncate">{SITE_CONFIG.herName}</span>
              </a>
              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => setUnlocked(false)}
                  title="Lock screen"
                  aria-label="Lock screen"
                  className="p-2 rounded-xl text-zinc-400 hover:text-rose-500 hover:bg-rose-50 transition-colors"
                >
                  <Lock className="w-4 h-4" />
                </button>
              </div>
            </div>
            <nav
              aria-label="Page sections"
              className="single-page-nav flex items-center gap-1.5 overflow-x-auto pt-2"
            >
              {[
                ["#memories", "Memories"],
                ["#story", "Her Story"],
                ["#keepsakes", "Keepsakes"],
                ["#videos", "Videos"],
                ["#music", "Music"],
              ].map(([href, label]) => (
                <a key={href} href={href} className="section-link">
                  {label}
                </a>
              ))}
            </nav>
          </div>
        </header>

        <main className="relative z-10 max-w-6xl mx-auto px-4 pt-8 pb-12 space-y-16">
          <ScrollReveal
            as="section"
            id="home"
            className="grid lg:grid-cols-12 gap-8 items-center scroll-anchor"
          >
            <div className="hero-copy lg:col-span-7 space-y-5">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-100 text-rose-700 text-xs font-semibold">
                <Sparkles className="w-3.5 h-3.5" /> A little place made for you
              </span>
              <h1 className="font-serif-editorial text-4xl sm:text-6xl font-bold leading-[1.15] text-zinc-900">
                {SITE_CONFIG.kineticHeadline.map((chunk, i) => (
                  <span
                    key={i}
                    className={`headline-chunk inline-block px-2.5 py-0.5 rounded-xl mr-2 mb-2 ${
                      chunk.bold ? "italic text-rose-700" : ""
                    }`}
                    style={{
                      backgroundColor: chunk.highlight,
                      animationDelay: `${180 + i * 120}ms`,
                    }}
                  >
                    {chunk.text}
                  </span>
                ))}
              </h1>
              <p className="text-zinc-600 text-base max-w-xl leading-relaxed">
                A Small Gallery of Moments, Memories. A little place made for you, to remind you of how wonderful you are.
              </p>
              <blockquote className="hero-quote max-w-lg font-handwriting text-2xl sm:text-3xl text-rose-700">
                “Some people make ordinary days feel like keepsakes.”
              </blockquote>
              <div className="flex flex-wrap gap-3 pt-1">
                <a href="#memories" className="primary-link">
                  Open the memory book
                </a>
                <a href="#keepsakes" className="secondary-link">
                  Find a little surprise
                </a>
              </div>
            </div>
            <div className="hero-portrait lg:col-span-5">
              <LivingTextPortrait
                src={FEATURED_PORTRAITS.hero.src}
                phrase="POOJA • "
              />
            </div>
          </ScrollReveal>

          <ScrollReveal as="div" delay={80}>
            <PhotoFlipbook />
          </ScrollReveal>

          <ScrollReveal
            as="section"
            id="story"
            className="scroll-anchor"
            delay={80}
          >
            <FlipbookSection />
          </ScrollReveal>

          <ScrollReveal
            as="section"
            id="keepsakes"
            className="scroll-anchor"
            delay={80}
          >
            <KeepsakeHub />
          </ScrollReveal>

          <ScrollReveal
            as="section"
            id="videos"
            className="scroll-anchor"
            delay={80}
          >
            <VideoTheaterPage />
          </ScrollReveal>

          <ScrollReveal
            as="section"
            id="music"
            className="scroll-anchor"
            delay={80}
          >
            <DedicatedMusicPage
              tracks={PLAYLIST_PLACEHOLDERS}
              currentIndex={currentTrackIndex}
              isPlaying={isMusicPlaying}
              progress={musicProgress}
              duration={musicDuration}
              onSelectTrack={selectTrack}
              onTogglePlay={toggleMusic}
              onNext={nextTrack}
              onPrev={previousTrack}
              onSeek={seekMusic}
            />
          </ScrollReveal>
        </main>

        <footer className="relative z-10 max-w-6xl mx-auto px-4 pb-10 text-center">
          <p className="font-handwriting text-2xl text-rose-600">
            “And in the quiet between pages, you are still my favorite story.”
          </p>
          <Heart className="w-4 h-4 fill-rose-400 text-rose-400 mx-auto mt-3" />
        </footer>
      </div>
    </>
  );
}
