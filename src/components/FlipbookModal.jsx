import React, { useState } from "react";
import { ChevronLeft, ChevronRight, BookOpen, Search, Sparkles, Heart } from "lucide-react";
import { FLIPBOOK_REASONS, PHOTO_PLACEHOLDERS, SITE_CONFIG } from "../data/mediaConfig";
import { PhotoSlot } from "./MediaWidgets";

export default function FlipbookSection() {
  const [spread, setSpread] = useState(0);

  const spreads = [
    {
      title: "A Little Story",
      content: (
        <div className="bg-gradient-to-br from-rose-700 via-red-700 to-rose-900 text-white rounded-3xl p-8 md:p-12 min-h-[430px] flex flex-col justify-between shadow-xl relative overflow-hidden">
          <div className="absolute -right-16 -top-16 w-48 h-48 rounded-full border border-white/10" aria-hidden="true" />
          <div className="absolute -right-8 -top-8 w-28 h-28 rounded-full border border-rose-200/20" aria-hidden="true" />
          <div className="flex justify-between items-center text-xs uppercase tracking-[0.25em] text-rose-200">
            <span>Special Edition</span>
            <span>Everyday Magic</span>
          </div>
          <div className="my-8">
            <p className="font-handwriting text-3xl text-rose-200 mb-2">A little love story about</p>
            <h3 className="font-serif-editorial text-5xl md:text-6xl font-bold leading-none">
              {SITE_CONFIG.herName}
            </h3>
            <p className="text-sm text-rose-100/80 max-w-md mt-4">
              For the one who makes ordinary moments feel warm, beautiful, and worth remembering.
            </p>
          </div>
          <div className="flex items-center justify-between border-t border-white/20 pt-4 text-xs text-rose-200">
            <span className="flex items-center gap-1.5">
              <Heart className="w-3.5 h-3.5 fill-rose-200 text-rose-200" />
              Made only for you
            </span>
            <span className="flex items-center gap-1">
              <BookOpen className="w-4 h-4" /> 5 Interactive Spreads
            </span>
          </div>
        </div>
      ),
    },
    {
      title: "Heart Photo Collage",
      content: (
        <div className="bg-rose-950 text-white rounded-3xl p-6 md:p-10 min-h-[430px] grid md:grid-cols-2 gap-8 items-center shadow-xl">
          <div>
            <span className="text-xs uppercase tracking-widest text-rose-300">Page 01</span>
            <h3 className="font-serif-editorial text-4xl font-bold mt-1">
              Every Angle, Every Moment
            </h3>
            <p className="text-sm text-rose-200/80 mt-3 leading-relaxed">
              A heart-shaped mosaic of my favorite snapshots of you. Each tile links directly to your gallery placeholders so you can fill every square with memories.
            </p>
          </div>
          <div className="grid grid-cols-5 gap-2 max-w-[280px] mx-auto">
            {[
              0, 1, 0, 1, 0,
              1, 1, 1, 1, 1,
              1, 1, 1, 1, 1,
              0, 1, 1, 1, 0,
              0, 0, 1, 0, 0,
            ].map((active, idx) =>
              active ? (
                <div
                  key={idx}
                  className="aspect-square rounded-lg overflow-hidden border border-rose-400/40 bg-rose-900/50"
                >
                  <PhotoSlot
                    src={PHOTO_PLACEHOLDERS[idx % PHOTO_PLACEHOLDERS.length]?.src}
                    label=""
                    slotId=""
                    poem={PHOTO_PLACEHOLDERS[idx % PHOTO_PLACEHOLDERS.length]?.poem}
                  />
                </div>
              ) : (
                <div key={idx} className="aspect-square" />
              )
            )}
          </div>
        </div>
      ),
    },
    {
      title: "Official User Manual",
      content: (
        <div className="bg-[#fffafc] border border-rose-200 rounded-3xl p-6 md:p-10 min-h-[430px] grid md:grid-cols-5 gap-6 items-center shadow-lg">
          <div className="md:col-span-2 flex flex-col items-center">
            <div className="w-44 h-44 rounded-full overflow-hidden border-4 border-rose-200 shadow-md">
              <PhotoSlot
                src={PHOTO_PLACEHOLDERS[0]?.src}
                label="Cover Portrait"
                slotId="p1"
                poem={PHOTO_PLACEHOLDERS[0]?.poem}
              />
            </div>
            <span className="font-handwriting text-2xl text-rose-600 mt-3">
              Model: One of a Kind
            </span>
          </div>
          <div className="md:col-span-3">
            <div
              className="relative rounded-2xl border border-amber-200 px-5 py-4 shadow-inner"
              style={{
                backgroundColor: "#fffdf7",
                backgroundImage: "repeating-linear-gradient(transparent, transparent 31px, #f3e8d2 32px)",
              }}
            >
              <p className="font-handwriting text-xl md:text-2xl text-zinc-800 leading-[32px]">
                Your smile brightens every moment, and the sweetness of your voice always feels comforting.
                You have a kind and caring heart, and the way you understand me makes me feel seen and safe.
                You forgive me when I make mistakes and love me with patience and honesty.
                You make my ordinary days feel special simply by being yourself.
              </p>
            </div>
          </div>
        </div>
      ),
    },
    {
      title: "Little Things I Adore",
      content: (
        <div className="bg-white border border-rose-100 rounded-3xl p-6 md:p-10 min-h-[430px] shadow-lg">
          <div className="flex items-center justify-between mb-5">
            <h3 className="font-serif-editorial text-3xl font-bold text-zinc-900">
              Things I Adore About You
            </h3>
            <Sparkles className="w-5 h-5 text-rose-500" />
          </div>
          <div className="grid md:grid-cols-2 gap-3">
            {FLIPBOOK_REASONS.map((reason, idx) => (
              <div
                key={idx}
                className="flex items-start gap-3 p-3 rounded-2xl bg-rose-50/60 border border-rose-100"
              >
                <span className="w-7 h-7 rounded-full bg-rose-500 text-white text-xs font-bold flex items-center justify-center shrink-0">
                  {idx + 1}
                </span>
                <p className="text-sm text-zinc-700 leading-snug">{reason}</p>
              </div>
            ))}
          </div>
        </div>
      ),
    },
    {
      title: "Search Results",
      content: (
        <div className="bg-gradient-to-br from-rose-50 to-white border border-rose-200 rounded-3xl p-6 md:p-10 min-h-[430px] shadow-lg flex flex-col justify-between">
          <div>
            <div className="max-w-md mx-auto bg-white rounded-full px-4 py-2.5 shadow-sm border border-rose-200 flex items-center gap-2 text-sm text-zinc-700 mb-6">
              <Search className="w-4 h-4 text-rose-500" />
              <span>Why is {SITE_CONFIG.herName} effortlessly the cutest?</span>
            </div>
            <div className="grid grid-cols-3 gap-3 max-w-lg mx-auto">
              {PHOTO_PLACEHOLDERS.slice(0, 6).map((p) => (
                <div key={p.id} className="aspect-square rounded-2xl overflow-hidden shadow-xs">
                  <PhotoSlot
                    src={p.src}
                    label={p.label}
                    slotId={p.id}
                    poem={p.poem}
                  />
                </div>
              ))}
            </div>
          </div>
          <p className="text-center font-handwriting text-2xl text-rose-600 mt-4 flex items-center justify-center gap-1.5">
            About 1,000,000,000 results found <Heart className="w-4 h-4 fill-rose-500 text-rose-500" />
          </p>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-serif-editorial text-3xl font-bold text-zinc-900">
            {spreads[spread].title}
          </h2>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setSpread((s) => Math.max(0, s - 1))}
            disabled={spread === 0}
            className="px-3.5 py-2 rounded-xl bg-white border border-rose-200 text-zinc-700 disabled:opacity-40 hover:bg-rose-50 flex items-center gap-1 text-sm font-medium"
          >
            <ChevronLeft className="w-4 h-4" /> Prev
          </button>
          <span className="text-xs font-semibold text-zinc-500 px-2">
            {spread + 1} / {spreads.length}
          </span>
          <button
            onClick={() => setSpread((s) => Math.min(spreads.length - 1, s + 1))}
            disabled={spread === spreads.length - 1}
            className="px-3.5 py-2 rounded-xl bg-rose-500 text-white disabled:opacity-40 hover:bg-rose-600 flex items-center gap-1 text-sm font-medium"
          >
            Next Page <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div key={spread} className="magazine-page" aria-live="polite">
        {spreads[spread].content}
      </div>
    </div>
  );
}
