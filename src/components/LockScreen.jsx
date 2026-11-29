import React, { useState } from "react";
import { Heart, Lock, Delete, ArrowRight } from "lucide-react";
import { FEATURED_PORTRAITS, SITE_CONFIG } from "../data/mediaConfig";
import { PhotoSlot } from "./MediaWidgets";

export default function LockScreen({ onUnlock }) {
  const [digits, setDigits] = useState([]);
  const [error, setError] = useState(false);

  const handlePress = (num) => {
    if (digits.length >= 4) return;
    const next = [...digits, num];
    setDigits(next);
    setError(false);

    if (next.length === 4) {
      const code = next.join("");
      if (code === SITE_CONFIG.passcode) {
        onUnlock();
      } else {
        setError(true);
        setTimeout(() => setDigits([]), 650);
      }
    }
  };

  const handleBackspace = () => {
    setDigits((prev) => prev.slice(0, -1));
    setError(false);
  };

  return (
    <div className="lock-screen min-h-screen bg-gradient-to-br from-rose-100 via-pink-50 to-amber-50 flex items-center justify-center p-4 relative overflow-hidden">
      <div className="absolute top-12 left-10 w-40 h-40 rounded-full bg-rose-200/40 blur-2xl animate-float" />
      <div className="absolute bottom-12 right-12 w-56 h-56 rounded-full bg-pink-300/30 blur-3xl animate-float" />

      <div className="lock-card max-w-4xl w-full bg-white/80 backdrop-blur-xl rounded-[2rem] shadow-2xl border border-rose-100 p-6 md:p-10 grid md:grid-cols-2 gap-8 items-center relative z-10">
        {/* Dual Heart-Framed Portraits */}
        <div className="lock-portrait flex flex-col items-center">
          <div className="lock-portrait-stage relative w-full max-w-[320px] h-[290px] flex items-center justify-center">
            <div className="lock-heart lock-heart-left w-[210px] h-[195px] heart-clip shadow-lg border-4 border-white -translate-x-8 -translate-y-6 -rotate-6 bg-rose-100 overflow-hidden">
              <PhotoSlot
                src={FEATURED_PORTRAITS.lockLeft.src}
                label="Heart Frame 1"
                slotId="lockLeft"
              />
            </div>
            <div className="lock-heart lock-heart-right w-[210px] h-[195px] heart-clip shadow-lg border-4 border-white translate-x-9 translate-y-8 rotate-6 bg-pink-100 overflow-hidden absolute">
              <PhotoSlot
                src={FEATURED_PORTRAITS.lockRight.src}
                label="Heart Frame 2"
                slotId="lockRight"
              />
            </div>
          </div>
          <p className="font-handwriting text-2xl text-rose-500 mt-2">
            A private corner made just for you
          </p>
        </div>

        {/* 4-Digit Heart Keypad */}
        <div className="flex flex-col items-center">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-50 text-rose-600 text-xs font-medium mb-3">
            <Lock className="w-3.5 h-3.5" /> Private Access
          </div>
          <h1 className="font-serif-editorial text-3xl md:text-4xl font-bold text-zinc-900 text-center">
            Enter Your Secret Code
          </h1>
          <p className="text-xs text-zinc-500 mt-1">{SITE_CONFIG.passcodeHint}</p>

          <div className={`flex gap-4 my-5 ${error ? "animate-bounce" : ""}`}>
            {[0, 1, 2, 3].map((i) => {
              const filled = i < digits.length;
              return (
                <Heart
                  key={i}
                  className={`w-7 h-7 transition-all duration-200 ${
                    error
                      ? "text-red-500 fill-red-500"
                      : filled
                      ? "text-rose-500 fill-rose-500 scale-110"
                      : "text-rose-200"
                  }`}
                />
              );
            })}
          </div>

          <div className="grid grid-cols-3 gap-3 w-full max-w-[260px]">
            {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => (
              <button
                key={n}
                onClick={() => handlePress(String(n))}
                className="h-12 rounded-2xl bg-rose-50/80 hover:bg-rose-500 hover:text-white text-zinc-800 font-semibold text-lg transition-all active:scale-95 shadow-xs"
              >
                {n}
              </button>
            ))}
            <button
              onClick={handleBackspace}
              aria-label="Delete digit"
              className="h-12 rounded-2xl bg-zinc-100 hover:bg-zinc-200 text-zinc-600 flex items-center justify-center transition-all"
            >
              <Delete className="w-5 h-5" />
            </button>
            <button
              onClick={() => handlePress("0")}
              className="h-12 rounded-2xl bg-rose-50/80 hover:bg-rose-500 hover:text-white text-zinc-800 font-semibold text-lg transition-all active:scale-95 shadow-xs"
            >
              0
            </button>
            <button
              onClick={onUnlock}
              title="Skip passcode"
              className="h-12 rounded-2xl bg-rose-100 hover:bg-rose-200 text-rose-700 text-xs font-semibold flex items-center justify-center gap-1 transition-all"
            >
              Enter <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
