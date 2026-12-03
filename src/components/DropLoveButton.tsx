"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import { Heart } from "lucide-react";

interface FloatingHeart {
  id: number;
  tx: number;
  rot: number;
  size: number;
  duration: number;
  delay: number;
  color: string;
}

const HEART_COLORS = ["#E07A6B", "#F8E3E0", "#FCE1EA", "#E3A93A", "#FF8C52"];

export function DropLoveButton() {
  const [hearts, setHearts] = useState<FloatingHeart[]>([]);
  const [isPressed, setIsPressed] = useState(false);
  const nextId = useRef(1);
  const timers = useRef<number[]>([]);

  useEffect(() => {
    return () => {
      timers.current.forEach((t) => window.clearTimeout(t));
    };
  }, []);

  const spawnHearts = useCallback(() => {
    setIsPressed(true);
    const pressTimer = window.setTimeout(() => setIsPressed(false), 220);
    timers.current.push(pressTimer);

    const count = 6;
    const batch: FloatingHeart[] = Array.from({ length: count }, (_, idx) => {
      const id = nextId.current++;
      return {
        id,
        tx: Math.round((Math.random() - 0.5) * 96),
        rot: Math.round((Math.random() - 0.5) * 34),
        size: 16 + Math.floor(Math.random() * 10),
        duration: 1.55 + Math.random() * 0.55,
        delay: idx * 0.06,
        color: HEART_COLORS[(id + idx) % HEART_COLORS.length],
      };
    });

    setHearts((prev) => [...prev.slice(-24), ...batch]);

    const cleanup = window.setTimeout(() => {
      const ids = new Set(batch.map((h) => h.id));
      setHearts((prev) => prev.filter((h) => !ids.has(h.id)));
    }, 2300);
    timers.current.push(cleanup);
  }, []);

  return (
    <div className="relative inline-flex items-center justify-center">
      {/* Floating hearts overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-full flex justify-center overflow-visible"
      >
        {hearts.map((heart) => {
          const style = {
            "--tx": `${heart.tx}px`,
            "--rot": `${heart.rot}deg`,
            "--dur": `${heart.duration}s`,
            animationDelay: `${heart.delay}s`,
            color: heart.color,
          } as CSSProperties;

          return (
            <span
              key={heart.id}
              style={style}
              className="animate-heart-float absolute bottom-0 will-change-transform"
            >
              <Heart
                style={{ width: heart.size, height: heart.size }}
                className="fill-current drop-shadow-xs"
              />
            </span>
          );
        })}
      </div>

      <button
        type="button"
        onClick={spawnHearts}
        aria-label="Kirim love untuk Scentara"
        className={`inline-flex h-12 shrink-0 items-center gap-2 rounded-full border border-white/35 bg-white/15 px-5 text-[14px] font-bold text-white backdrop-blur-xs transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#F8E3E0] hover:text-[#94483E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
          isPressed ? "scale-95" : "scale-100"
        }`}
      >
        <Heart
          className={`h-4 w-4 transition-transform duration-200 ${
            isPressed ? "scale-125 fill-[#E07A6B] text-[#E07A6B]" : "fill-current"
          }`}
        />
        <span>Drop Love</span>
      </button>
    </div>
  );
}
