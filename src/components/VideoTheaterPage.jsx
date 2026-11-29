import React from "react";
import { Film } from "lucide-react";
import { VIDEO_PLACEHOLDERS } from "../data/mediaConfig";
import { VideoPlaceholderBadge } from "./MediaWidgets";

export default function VideoTheaterPage() {
  return (
    <div className="space-y-8">
      <div className="hero-copy text-center max-w-2xl mx-auto">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-100 text-rose-700 text-xs font-semibold mb-2">
          <Film className="w-3.5 h-3.5" /> Her Motion Archive
        </span>
        <h2 className="font-serif-editorial text-4xl md:text-5xl font-bold text-zinc-900">
          Her Videos I Replay
        </h2>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {VIDEO_PLACEHOLDERS.map((vid) => (
          <article
            key={vid.id}
            className="video-card bg-white rounded-3xl overflow-hidden border border-rose-100 shadow-md transition-all flex flex-col"
          >
            <div className="relative aspect-video bg-zinc-900 overflow-hidden">
              {vid.videoSrc ? (
                <video
                  src={vid.videoSrc}
                  poster={vid.posterSrc || undefined}
                  title={vid.title}
                  controls
                  muted
                  playsInline
                  preload="metadata"
                  className="w-full h-full object-contain"
                />
              ) : (
                <VideoPlaceholderBadge
                  title={vid.title}
                  duration={vid.duration}
                  aspect={vid.aspect}
                />
              )}
            </div>

            <div className="p-5 flex-1">
              <h3 className="font-serif-editorial text-2xl font-bold text-zinc-900">
                {vid.title}
              </h3>
              <p className="text-sm text-zinc-600 mt-1">{vid.caption}</p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
