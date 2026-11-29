import React, { useState, useEffect } from "react";
import { Flower2, MailOpen, Sparkles, CheckCircle2, Heart } from "lucide-react";
import { BOUQUET_NOTES, SITE_CONFIG } from "../data/mediaConfig";

function AnimatedTulipBouquet() {
  const flowers = [
    { x: 104, y: 82, color: "#fb7185", delay: "120ms" },
    { x: 158, y: 55, color: "#fda4af", delay: "260ms" },
    { x: 218, y: 43, color: "#e11d48", delay: "400ms" },
    { x: 278, y: 58, color: "#f9a8d4", delay: "540ms" },
    { x: 330, y: 86, color: "#fb7185", delay: "680ms" },
  ];

  return (
    <svg
      className="tulip-bouquet"
      viewBox="0 0 440 300"
      role="img"
      aria-label="A hand-drawn bouquet of blooming pink tulips"
    >
      <defs>
        <linearGradient id="bouquet-wrap" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0%" stopColor="#fff1f2" />
          <stop offset="100%" stopColor="#fda4af" />
        </linearGradient>
      </defs>
      <g className="bouquet-stems" fill="none" stroke="#52856a" strokeLinecap="round" strokeWidth="5">
        <path d="M104 95 Q151 180 220 252" />
        <path d="M158 68 Q177 178 220 252" />
        <path d="M218 56 Q218 173 220 252" />
        <path d="M278 71 Q258 178 220 252" />
        <path d="M330 99 Q287 185 220 252" />
      </g>
      <g className="bouquet-leaves" fill="#78a987">
        <path d="M145 174 Q92 139 99 116 Q140 126 158 166 Q154 151 166 130 Q184 159 168 187Z" />
        <path d="M286 177 Q338 139 342 118 Q302 126 273 169 Q281 147 267 128 Q249 160 264 190Z" />
        <path d="M204 205 Q171 180 173 160 Q204 170 214 197 Q216 175 232 160 Q244 189 225 211Z" />
      </g>
      <g className="bouquet-wrap">
        <path d="M142 158 Q220 195 298 158 L265 270 Q220 291 175 270Z" fill="url(#bouquet-wrap)" />
        <path d="M142 158 Q220 194 298 158" fill="none" stroke="#e8798e" strokeWidth="3" />
        <path d="M220 258 C201 243 191 257 204 268 L220 279 L236 268 C249 257 239 243 220 258Z" fill="#be4566" />
      </g>
      {flowers.map((flower, index) => (
        <g
          key={flower.x}
          className={`tulip-flower tulip-flower-${index + 1}`}
          style={{ transformOrigin: `${flower.x}px ${flower.y}px`, animationDelay: flower.delay }}
        >
          <path
            d={`M${flower.x} ${flower.y + 21} C${flower.x - 20} ${flower.y + 8} ${flower.x - 17} ${flower.y - 12} ${flower.x - 7} ${flower.y - 20} C${flower.x - 3} ${flower.y - 12} ${flower.x + 2} ${flower.y - 12} ${flower.x + 7} ${flower.y - 21} C${flower.x + 21} ${flower.y - 8} ${flower.x + 18} ${flower.y + 10} ${flower.x} ${flower.y + 21}Z`}
            fill={flower.color}
          />
          <path
            d={`M${flower.x} ${flower.y + 17} Q${flower.x + 3} ${flower.y + 1} ${flower.x + 7} ${flower.y - 18}`}
            fill="none"
            stroke="#fff1f2"
            strokeLinecap="round"
            strokeWidth="2"
            opacity="0.8"
          />
        </g>
      ))}
    </svg>
  );
}

export default function KeepsakeHub() {
  const [meter, setMeter] = useState(100);
  const [unlocked, setUnlocked] = useState(false);
  const [activeGift, setActiveGift] = useState(null);
  const [openedGifts, setOpenedGifts] = useState({});
  const [typedText, setTypedText] = useState("");

  useEffect(() => {
    if (activeGift !== "letter") return;
    setTypedText("");
    let idx = 0;
    const timer = setInterval(() => {
      idx++;
      setTypedText(SITE_CONFIG.loveLetter.slice(0, idx));
      if (idx >= SITE_CONFIG.loveLetter.length) clearInterval(timer);
    }, 18);
    return () => clearInterval(timer);
  }, [activeGift]);

  const openGift = (key) => {
    setActiveGift(key);
    setOpenedGifts((prev) => ({ ...prev, [key]: true }));
  };

  const getMood = () => {
    if (meter < 80) return { emoji: "😿", label: "Are yarrr, itna kam pyar!!..." };
    if (meter < 300) return { emoji: "🐱", label: "Bas itna hi!!!!..." };
    if(meter < 700) return { emoji: "😺", label: "Thoda aur pyar dikhado!!..." };
    if (meter < 1000) return { emoji: "😻", label: "Itna tho mere liye kafi nai he thoda aur!!!" };
    return { emoji: "💖😻💖", label: "Hehe!! Itna pyar, tho Mera baby ke liye ek chota sa gift😁" };
  };

  const mood = getMood();

  return (
    <div className="bg-white/90 border border-rose-100 rounded-[2rem] p-6 md:p-10 shadow-lg space-y-8">
      {!unlocked ? (
        <div className="max-w-xl mx-auto text-center space-y-4">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-50 text-rose-600 text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5" /> Interactive Check
          </span>
          <h2 className="font-serif-editorial text-3xl md:text-4xl font-bold text-zinc-900">
            How much do you love yourself?
          </h2>

          <div className="py-4">
            <div className="text-5xl mb-2 transition-transform duration-200">{mood.emoji}</div>
            <div className="text-3xl font-extrabold text-rose-600">{meter}%</div>
            <p className="text-sm text-zinc-500 mt-1">{mood.label}</p>
          </div>

          <input
            type="range"
            min="0"
            max="1000"
            step="10"
            value={meter}
            onChange={(e) => setMeter(Number(e.target.value))}
            className="w-full accent-rose-500 cursor-pointer"
          />
          <div className="flex justify-between text-xs text-zinc-400 font-mono">
            <span>0%</span>
            <span>500%</span>
            <span>1000%</span>
          </div>

          <button
            onClick={() => {
              if (meter === 1000) setUnlocked(true);
            }}
            disabled={meter !== 1000}
            className="mt-4 px-6 py-3 rounded-2xl bg-rose-500 text-white font-semibold text-sm shadow-md hover:bg-rose-600 disabled:opacity-40 transition-all"
          >
            {meter === 1000 ? "Apka Gift wait kar raha he..." : "Apna pyar dikhado!!"}
          </button>
        </div>
      ) : (
        <div className="gift-reveal space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="font-serif-editorial text-3xl font-bold text-zinc-900">
                Three Little Keepsakes For You
              </h3>
              <p className="text-sm text-zinc-500">Tap each gift box to open what is inside.</p>
            </div>
            <button
              onClick={() => {
                setUnlocked(false);
                setActiveGift(null);
              }}
              className="text-xs text-rose-500 hover:underline"
            >
              Replay Love Meter
            </button>
          </div>

          <div className="grid sm:grid-cols-3 gap-4">
            {[
              { id: "bouquet", title: "A Small Bouquet For My Pooja", icon: Flower2, desc: "Flowers & 6 love notes" },
              { id: "letter", title: "A Handwritten Note written from my heart", icon: MailOpen, desc: "Typewriter letter on ruled paper" },
              { id: "promises", title: "A Little Promise for you", icon: Heart, desc: "Words held close to my heart" },
            ].map((box) => {
              const Icon = box.icon;
              const isOpen = openedGifts[box.id];
              const isSelected = activeGift === box.id;
              return (
                <button
                  key={box.id}
                  onClick={() => openGift(box.id)}
                  className={`p-5 rounded-2xl border text-left transition-all relative ${
                    isSelected
                      ? "bg-rose-500 text-white border-rose-500 shadow-lg scale-[1.02]"
                      : isOpen
                      ? "bg-rose-50/60 border-rose-200 text-zinc-800"
                      : "bg-white border-rose-100 hover:border-rose-300 text-zinc-800 shadow-xs"
                  }`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <Icon className={`w-6 h-6 ${isSelected ? "text-white" : "text-rose-500"}`} />
                    {isOpen && (
                      <CheckCircle2
                        className={`w-4 h-4 ${isSelected ? "text-rose-100" : "text-emerald-500"}`}
                      />
                    )}
                  </div>
                  <p className="font-bold text-sm">{box.title}</p>
                  <p className={`text-xs mt-1 ${isSelected ? "text-rose-100" : "text-zinc-500"}`}>
                    {box.desc}
                  </p>
                </button>
              );
            })}
          </div>

          {activeGift === "bouquet" && (
            <div className="tulip-reveal bg-gradient-to-br from-rose-50 via-pink-50 to-amber-50 rounded-3xl p-6 md:p-8 border border-rose-200">
              <div className="text-center">
                <span className="text-xs uppercase tracking-[0.25em] text-rose-500 font-semibold">
                  Theri liye chhoti si bouquet
                </span>
                <p className="text-sm text-zinc-500 mt-1">
                  Every bloom comes with a little reminder of what makes you wonderful.
                </p>
                <div className="bouquet-stage mx-auto" aria-hidden="true">
                  <span className="bouquet-petal petal-one" />
                  <span className="bouquet-petal petal-two" />
                  <span className="bouquet-petal petal-three" />
                  <AnimatedTulipBouquet />
                </div>
              </div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {BOUQUET_NOTES.map((note, idx) => (
                  <div
                    key={idx}
                    className="bouquet-note bg-white/90 backdrop-blur-xs p-4 rounded-2xl border border-rose-100 shadow-xs text-sm text-zinc-700 flex items-start gap-2"
                    style={{ animationDelay: `${180 + idx * 100}ms` }}
                  >
                    <Heart className="w-4 h-4 text-rose-500 fill-rose-500 shrink-0 mt-0.5" />
                    <span>{note}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeGift === "letter" && (
            <div
              className="rounded-3xl p-6 md:p-10 border border-amber-200 shadow-inner relative"
              style={{
                backgroundColor: "#fffdf7",
                backgroundImage: "repeating-linear-gradient(transparent, transparent 31px, #f3e8d2 32px)",
              }}
            >
              <p className="font-handwriting text-2xl md:text-3xl text-zinc-800 whitespace-pre-line leading-[32px]">
                {typedText}
                <span className="animate-pulse text-rose-500">|</span>
              </p>
            </div>
          )}

          {activeGift === "promises" && (
            <div className="rounded-3xl p-6 md:p-8 bg-gradient-to-br from-rose-50 via-white to-pink-50 border border-rose-200 text-center">
              <span className="text-xs uppercase tracking-[0.25em] text-rose-500 font-semibold">
                A promise from my heart
              </span>
              <h4 className="font-serif-editorial text-3xl md:text-4xl font-bold text-zinc-900 mt-2">
                I will always choose us
              </h4>
              <div className="grid md:grid-cols-3 gap-3 mt-6">
                {[
                  "I will listen with patience and understand with care.",
                  "I will protect your smile and be grateful for your forgiveness.",
                  "I will keep loving you in every ordinary and beautiful moment.",
                ].map((promise, idx) => (
                  <div
                    key={promise}
                    className="relative p-5 rounded-2xl bg-white/90 border border-rose-100 shadow-sm"
                  >
                    <span className="absolute -top-3 left-1/2 -translate-x-1/2 w-7 h-7 rounded-full bg-rose-500 text-white text-xs font-bold flex items-center justify-center">
                      {idx + 1}
                    </span>
                    <p className="font-handwriting text-xl md:text-2xl text-zinc-700 leading-snug mt-2">
                      {promise}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
