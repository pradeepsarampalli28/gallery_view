import React, { useEffect, useRef, useState } from "react";
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
  Disc3,
  Music,
} from "lucide-react";
import { PhotoSlot } from "./MediaWidgets";

export function DedicatedMusicPage({
  tracks,
  currentIndex,
  isPlaying,
  progress,
  duration,
  onTogglePlay,
  onNext,
  onPrev,
  onSeek,
  onSelectTrack,
}) {
  const current = tracks[currentIndex] || tracks[0];
  const videoRef = useRef(null);
  const [videoIsPlaying, setVideoIsPlaying] = useState(false);

  useEffect(() => {
    setVideoIsPlaying(false);
  }, [currentIndex]);

  const toggleVideo = () => {
    const video = videoRef.current;
    if (!video) return;

    if (video.paused) {
      video.play()
        .then(() => setVideoIsPlaying(true))
        .catch(() => setVideoIsPlaying(false));
    } else {
      video.pause();
      setVideoIsPlaying(false);
    }
  };

  return (
    <div className="space-y-8">
      <div className="text-center max-w-2xl mx-auto px-1">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-100 text-rose-700 text-xs font-semibold mb-2">
          <Music className="w-3.5 h-3.5" /> Soundtrack For You
        </span>
        <h2 className="font-serif-editorial text-3xl sm:text-4xl md:text-5xl font-bold text-zinc-900">
          Songs That Remind Me Of You
        </h2>
      </div>

      {/* Active Music Video Card */}
      <div className="bg-gradient-to-br from-zinc-950 via-rose-950 to-zinc-900 text-white rounded-3xl md:rounded-[2rem] p-5 sm:p-6 md:p-10 shadow-2xl border border-rose-900/40 grid lg:grid-cols-12 gap-6 md:gap-8 items-center">
        <div className="lg:col-span-7 flex flex-col items-center justify-center">
          <div className="w-full overflow-hidden rounded-2xl border border-white/10 bg-black shadow-2xl aspect-video">
            {current.videoSrc ? (
              <video
                ref={videoRef}
                key={current.id}
                src={current.videoSrc}
                title={`${current.title} music video`}
                className="w-full h-full object-contain"
                controls
                playsInline
                preload="metadata"
                onPlay={() => setVideoIsPlaying(true)}
                onPause={() => setVideoIsPlaying(false)}
                onEnded={onNext}
              />
            ) : (
              <div className="w-full h-full">
                <PhotoSlot
                  src={current.coverSrc}
                  label="Cover"
                  slotId={current.id}
                  poem={current.dedication}
                />
              </div>
            )}
          </div>
        </div>

        {/* Controls & Dedication */}
        <div className="lg:col-span-5 space-y-5">
          <div>
            <h2 className="font-serif-editorial text-3xl md:text-4xl font-bold">
              {current.title}
            </h2>
            <p className="text-sm text-zinc-400">{current.artist}</p>
          </div>

          <div className="p-4 rounded-2xl bg-white/5 border border-white/10 text-sm text-rose-100 italic">
            “{current.dedication}”
          </div>

          {/* Transport Buttons */}
          <div className="flex items-center gap-4 pt-1">
            <button
              onClick={onPrev}
              className="w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
              aria-label="Previous song"
            >
              <SkipBack className="w-5 h-5" />
            </button>
            <button
              onClick={toggleVideo}
              className="px-7 py-3.5 rounded-full bg-rose-500 hover:bg-rose-600 text-white font-semibold flex items-center gap-2 shadow-lg shadow-rose-500/30 transition-all"
            >
              {videoIsPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
              {videoIsPlaying ? "Pause Video" : "Play Video"}
            </button>
            <button
              onClick={onNext}
              className="w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
              aria-label="Next song"
            >
              <SkipForward className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export function FloatingMiniPlayer({
  track,
  isPlaying,
  isMuted,
  onTogglePlay,
  onNext,
  onToggleMute,
  onOpenMusicPage,
}) {
  return (
    <div className="fixed bottom-4 right-4 z-40 bg-zinc-950/95 backdrop-blur-md text-white px-4 py-3 rounded-2xl shadow-2xl border border-rose-500/30 flex items-center gap-3 max-w-[340px]">
      <button
        onClick={onOpenMusicPage}
        className="w-10 h-10 rounded-full bg-rose-500/20 border border-rose-400/40 flex items-center justify-center shrink-0"
        title="Open Music Lounge"
      >
        <Disc3 className={`w-5 h-5 text-rose-400 ${isPlaying ? "animate-vinyl" : ""}`} />
      </button>

      <div onClick={onOpenMusicPage} className="min-w-0 flex-1 cursor-pointer">
        <p className="text-[10px] uppercase tracking-wider text-rose-300">Background Music</p>
        <p className="text-xs font-semibold truncate">{track.title}</p>
      </div>

      <button
        onClick={onTogglePlay}
        className="w-8 h-8 rounded-full bg-rose-500 hover:bg-rose-600 flex items-center justify-center shrink-0"
        aria-label={isPlaying ? "Pause" : "Play"}
      >
        {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
      </button>

      <button
        onClick={onNext}
        className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center shrink-0"
        aria-label="Next track"
      >
        <SkipForward className="w-3.5 h-3.5" />
      </button>

      <button
        onClick={onToggleMute}
        className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center shrink-0"
        aria-label="Mute"
      >
        {isMuted ? <VolumeX className="w-3.5 h-3.5 text-rose-400" /> : <Volume2 className="w-3.5 h-3.5" />}
      </button>
    </div>
  );
}
