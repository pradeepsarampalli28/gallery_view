import React, { useEffect, useRef, useState } from "react";
import { Heart, Film, RotateCcw } from "lucide-react";

export function PhotoSlot({
  src,
  label,
  slotId,
  poem,
  className = "",
  imgClassName = "",
}) {
  const [failed, setFailed] = useState(false);

  if (src && !failed) {
    return (
      <img
        src={src}
        alt={label || slotId}
        onError={() => setFailed(true)}
        className={`w-full h-full object-cover ${imgClassName} ${className}`}
      />
    );
  }

  return (
    <div
      className={`photo-placeholder w-full h-full bg-gradient-to-br from-rose-50 via-pink-50 to-amber-50/60 flex flex-col items-center justify-center p-5 text-center select-none ${className}`}
    >
      <div className="w-11 h-11 rounded-full bg-white/80 shadow-xs flex items-center justify-center text-rose-400 mb-3">
        <Heart className="w-5 h-5 fill-rose-200" />
      </div>
      <span className="text-[10px] uppercase tracking-[0.2em] text-rose-500">
        A memory for
      </span>
      <span className="font-serif-editorial text-xl font-bold text-zinc-800 mt-1">
        {label || "you"}
      </span>
      <p className="font-handwriting text-xl sm:text-2xl text-rose-700 leading-tight mt-3 max-w-[18rem]">
        “{poem || "Some moments deserve a page of their own."}”
      </p>
      <span className="text-[10px] text-rose-400 mt-4">
        {slotId ? "A photo can go here" : "A little space for a favorite moment"}
      </span>
    </div>
  );
}

export function LivingTextPortrait({
  src,
  phrase = "YOU ARE ART • POOJA • ",
}) {
  const canvasRef = useRef(null);
  const [replayKey, setReplayKey] = useState(0);
  const density = 6;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const width = 420;
    const height = 525;
    canvas.width = width;
    canvas.height = height;

    let animationFrameId;
    let particles = [];
    let startTime = null;
    const mouse = { x: -999, y: -999 };

    const handleMouseMove = (event) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = ((event.clientX - rect.left) / rect.width) * width;
      mouse.y = ((event.clientY - rect.top) / rect.height) * height;
    };
    const handleMouseLeave = () => {
      mouse.x = -999;
      mouse.y = -999;
    };

    canvas.addEventListener("mousemove", handleMouseMove);
    canvas.addEventListener("mouseleave", handleMouseLeave);

    const animate = (now) => {
      const elapsed = now - startTime;
      ctx.fillStyle = "#09090b";
      ctx.fillRect(0, 0, width, height);

      const zoomProgress = Math.min(1, Math.max(0, (elapsed - 1400) / 8500));
      const scale = 1 + zoomProgress * 0.14;
      ctx.save();
      ctx.translate(width / 2, height / 2);
      ctx.scale(scale, scale);
      ctx.translate(-width / 2, -height / 2);
      ctx.font = `700 ${density}px monospace`;
      ctx.textBaseline = "top";

      for (const particle of particles) {
        const localTime = elapsed - particle.delay;
        if (localTime <= 0) continue;

        const progress = Math.min(1, localTime / 450);
        const ease = 1 - Math.pow(1 - progress, 3);
        let drawX = particle.targetX;
        let drawY =
          particle.startY + (particle.targetY - particle.startY) * ease;

        const dx = drawX - mouse.x;
        const dy = drawY - mouse.y;
        const distance = Math.hypot(dx, dy);
        if (distance < 45) {
          const force = (1 - distance / 45) * 6;
          drawX += (dx / (distance || 1)) * force;
          drawY += (dy / (distance || 1)) * force;
        }

        const shimmer = 0.85 + 0.15 * Math.sin(now * 0.004 + particle.phase);
        const alpha = Math.min(1, particle.brightness * 1.5 * ease * shimmer);
        ctx.fillStyle = `rgba(255, 240, 245, ${alpha.toFixed(2)})`;
        ctx.fillText(particle.character, drawX, drawY);
      }

      ctx.restore();
      animationFrameId = requestAnimationFrame(animate);
    };

    const buildParticles = (sourceDrawable) => {
      const sourceWidth = sourceDrawable.naturalWidth || sourceDrawable.width;
      const sourceHeight = sourceDrawable.naturalHeight || sourceDrawable.height;

      const offscreen = document.createElement("canvas");
      offscreen.width = width;
      offscreen.height = height;
      const offscreenContext = offscreen.getContext("2d");
      const sourceAspect = sourceWidth / sourceHeight;
      const targetAspect = width / height;
      let cropX = 0;
      let cropY = 0;
      let cropWidth = sourceWidth;
      let cropHeight = sourceHeight;

      if (sourceAspect > targetAspect) {
        cropWidth = sourceHeight * targetAspect;
        cropX = (sourceWidth - cropWidth) / 2;
      } else {
        cropHeight = sourceWidth / targetAspect;
        cropY = (sourceHeight - cropHeight) / 2;
      }

      offscreenContext.drawImage(
        sourceDrawable,
        cropX,
        cropY,
        cropWidth,
        cropHeight,
        0,
        0,
        width,
        height
      );
      const pixels = offscreenContext.getImageData(0, 0, width, height).data;

      particles = [];
      let characterIndex = 0;
      const stepX = Math.max(5, Math.floor(density * 0.65));

      for (let y = 0; y < height; y += density) {
        for (let x = 0; x < width; x += stepX) {
          const pixelIndex = (y * width + x) * 4;
          const brightness =
            (0.299 * pixels[pixelIndex] +
              0.587 * pixels[pixelIndex + 1] +
              0.114 * pixels[pixelIndex + 2]) /
            255;

          if (brightness > 0.11) {
            particles.push({
              targetX: x,
              targetY: y,
              startY: y - 45 - Math.random() * 65,
              character: phrase[characterIndex % phrase.length],
              brightness: Math.min(1, Math.pow((brightness - 0.08) / 0.6, 0.7)),
              phase: Math.random() * Math.PI * 2,
              delay: (y / height) * 1400 + Math.random() * 250,
            });
            characterIndex++;
          }
        }
      }

      startTime = performance.now();
      animationFrameId = requestAnimationFrame(animate);
    };

    const drawFallbackSilhouette = () => {
      const fallback = document.createElement("canvas");
      fallback.width = width;
      fallback.height = height;
      const fallbackContext = fallback.getContext("2d");
      fallbackContext.fillStyle = "#000";
      fallbackContext.fillRect(0, 0, width, height);

      const gradient = fallbackContext.createRadialGradient(
        210, 245, 20, 210, 245, 210
      );
      gradient.addColorStop(0, "#fff");
      gradient.addColorStop(0.55, "#a1a1aa");
      gradient.addColorStop(1, "#000");
      fallbackContext.fillStyle = gradient;
      fallbackContext.beginPath();
      fallbackContext.moveTo(210, 430);
      fallbackContext.bezierCurveTo(210, 430, 65, 315, 65, 205);
      fallbackContext.bezierCurveTo(65, 130, 110, 80, 155, 80);
      fallbackContext.bezierCurveTo(185, 80, 202, 105, 210, 130);
      fallbackContext.bezierCurveTo(218, 105, 235, 80, 265, 80);
      fallbackContext.bezierCurveTo(310, 80, 355, 130, 355, 205);
      fallbackContext.bezierCurveTo(355, 315, 210, 430, 210, 430);
      fallbackContext.fill();
      buildParticles(fallback);
    };

    if (src) {
      const image = new Image();
      image.crossOrigin = "anonymous";
      image.onload = () => buildParticles(image);
      image.onerror = drawFallbackSilhouette;
      image.src = src;
    } else {
      drawFallbackSilhouette();
    }

    return () => {
      cancelAnimationFrame(animationFrameId);
      canvas.removeEventListener("mousemove", handleMouseMove);
      canvas.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [src, phrase, replayKey]);

  return (
    <div className="bg-zinc-950 rounded-3xl p-5 shadow-xl border border-zinc-800 flex flex-col items-center">
      <div className="w-full flex justify-end mb-3 px-1">
        <button
          onClick={() => setReplayKey((key) => key + 1)}
          className="text-[11px] px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-rose-200 transition-colors flex items-center gap-1"
        >
          <RotateCcw className="w-3 h-3" /> Replay
        </button>
      </div>
      <canvas
        ref={canvasRef}
        role="img"
        aria-label="Animated portrait made from text"
        className="w-full max-w-[315px] rounded-2xl border border-zinc-800/80 cursor-crosshair"
      />
      <p className="text-[11px] text-zinc-400 mt-3 text-center">
        Hover over the portrait to ripple the text or tap Replay.
      </p>
    </div>
  );
}

export function VideoPlaceholderBadge({ title, duration, aspect }) {
  return (
    <div className="w-full h-full bg-gradient-to-br from-zinc-900 via-rose-950/60 to-zinc-900 flex flex-col items-center justify-center p-6 text-center text-white">
      <div className="w-12 h-12 rounded-2xl bg-rose-500/20 border border-rose-400/40 flex items-center justify-center text-rose-300 mb-3">
        <Film className="w-6 h-6" />
      </div>
      <p className="font-semibold text-sm text-rose-100">{title}</p>
      <p className="text-xs text-zinc-400 mt-1">
        Video Placeholder ({aspect === "portrait" ? "9:16 Vertical" : "16:9 Wide"} • {duration})
      </p>
      <span className="mt-3 text-[11px] font-mono px-2.5 py-1 rounded-full bg-white/10 text-rose-200">
        Set videoSrc in mediaConfig.js
      </span>
    </div>
  );
}
