import React, { useEffect, useRef, useState } from "react";
import { BookOpen, ChevronLeft, ChevronRight } from "lucide-react";
import { PHOTO_PLACEHOLDERS } from "../data/mediaConfig";
import { PhotoSlot } from "./MediaWidgets";

export default function PhotoFlipbook() {
  const [pagesPerSpread, setPagesPerSpread] = useState(1);
  const [spread, setSpread] = useState(0);
  const [pageInput, setPageInput] = useState("1");
  const touchStartX = useRef(null);

  useEffect(() => {
    const breakpoint = window.matchMedia("(min-width: 700px)");
    const updateLayout = () => {
      setPagesPerSpread(breakpoint.matches ? 2 : 1);
      setSpread(0);
    };

    updateLayout();
    if (breakpoint.addEventListener) {
      breakpoint.addEventListener("change", updateLayout);
      return () => breakpoint.removeEventListener("change", updateLayout);
    }

    breakpoint.addListener(updateLayout);
    return () => breakpoint.removeListener(updateLayout);
  }, []);

  const spreadCount = Math.ceil(PHOTO_PLACEHOLDERS.length / pagesPerSpread);
  const firstPageIndex = spread * pagesPerSpread;
  const pages = PHOTO_PLACEHOLDERS.slice(
    firstPageIndex,
    firstPageIndex + pagesPerSpread
  );

  const goToPrevious = () => setSpread((current) => Math.max(0, current - 1));
  const goToNext = () =>
    setSpread((current) => Math.min(spreadCount - 1, current + 1));

  useEffect(() => {
    setPageInput(String(spread + 1));
  }, [spread]);

  const commitPageInput = () => {
    const page = Number(pageInput);
    if (!Number.isInteger(page) || page < 1 || page > spreadCount) {
      setPageInput(String(spread + 1));
      return;
    }
    setSpread(page - 1);
  };

  const handleTouchEnd = (event) => {
    const changedTouch = event.changedTouches[0];
    if (touchStartX.current === null || !changedTouch) return;
    const distance = changedTouch.clientX - touchStartX.current;
    if (Math.abs(distance) > 45) {
      if (distance < 0) goToNext();
      else goToPrevious();
    }
    touchStartX.current = null;
  };

  return (
    <section id="memories" className="space-y-5 scroll-anchor">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <span className="text-xs uppercase tracking-[0.22em] text-rose-500 font-semibold">
            Turn the page
          </span>
          <h2 className="font-serif-editorial text-3xl md:text-4xl font-bold text-zinc-900">
            Her Little Book of Moments
          </h2>
        </div>
        <span className="inline-flex items-center gap-1.5 text-xs text-zinc-500">
          <BookOpen className="w-4 h-4 text-rose-500" />
          Swipe Karna ek ek page.
        </span>
      </div>

      <div
        className="photo-book"
        onTouchStart={(event) => {
          touchStartX.current = event.touches[0].clientX;
        }}
        onTouchEnd={handleTouchEnd}
        aria-live="polite"
      >
        <div
          key={`${pagesPerSpread}-${spread}`}
          className={`photo-book-spread ${pages.length === 1 ? "single-page" : ""}`}
        >
          {pages.map((photo, index) => (
            <article
              className={`photo-book-page ${
                index === 0 ? "page-left" : "page-right"
              }`}
              key={photo.id}
            >
              <div className="book-photo-frame">
                <PhotoSlot
                  src={photo.src}
                  label={photo.label}
                  slotId={photo.id}
                  poem={photo.poem}
                />
              </div>
              <div className="book-page-caption">
                <div className="flex items-center justify-between gap-2 text-[10px] uppercase tracking-wider text-rose-500">
                  <span>{photo.category}</span>
                </div>
                <h3 className="font-handwriting text-2xl text-zinc-800 mt-1">
                  {photo.label}
                </h3>
                <p className="text-xs text-zinc-500 leading-relaxed">
                  {photo.note}
                </p>
              </div>
            </article>
          ))}
        </div>

        <div className="photo-book-controls justify-center">
          <div className="book-page-count flex items-center gap-1">
            <span className="sr-only">Go to page</span>
            <button
              type="button"
              onClick={goToPrevious}
              onTouchStart={(event) => event.stopPropagation()}
              disabled={spread === 0}
              className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-rose-200 bg-white text-rose-600 hover:bg-rose-50 disabled:opacity-40 disabled:cursor-not-allowed"
              aria-label="Previous page"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <input
              type="number"
              min="1"
              max={spreadCount}
              step="1"
              value={pageInput}
              onChange={(event) => setPageInput(event.target.value)}
              onBlur={commitPageInput}
              onKeyDown={(event) => {
                if (event.key === "Enter") {
                  commitPageInput();
                  event.currentTarget.blur();
                }
              }}
              onTouchStart={(event) => event.stopPropagation()}
              className="w-12 rounded-md border border-rose-200 bg-white px-1 py-1 text-center text-sm text-rose-700 focus:outline-none focus:ring-2 focus:ring-rose-300"
              aria-label={`Current page, from 1 to ${spreadCount}`}
            />
            <span>/</span>
            <span>{spreadCount}</span>
            <button
              type="button"
              onClick={goToNext}
              onTouchStart={(event) => event.stopPropagation()}
              disabled={spread === spreadCount - 1}
              className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-rose-200 bg-white text-rose-600 hover:bg-rose-50 disabled:opacity-40 disabled:cursor-not-allowed"
              aria-label="Next page"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
