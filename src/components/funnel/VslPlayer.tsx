"use client";

import { useEffect, useRef, useState } from "react";
import { ev, flush } from "@/lib/analytics";
import { VSL } from "@/lib/config";
import CtaButton from "./CtaButton";

type Mode = "preview" | "playing" | "paused" | "ended";

/**
 * VSL vertical (9:16). Começa em pré-visualização sem som; um toque recomeça do início com som.
 * Mede quem deu play e até onde viu (25/50/75/100%) em /leads → Dados.
 */
export default function VslPlayer() {
  const v = useRef<HTMLVideoElement>(null);
  const [mode, setMode] = useState<Mode>("preview");
  const [pct, setPct] = useState(0);
  const marks = useRef(new Set<number>());

  useEffect(() => {
    const el = v.current;
    if (!el) return;
    el.muted = true;
    el.play().catch(() => {});
  }, []);

  function start() {
    const el = v.current;
    if (!el) return;
    el.currentTime = 0;
    el.muted = false;
    el.loop = false;
    el.play().catch(() => {});
    setMode("playing");
    marks.current.clear();
    ev("vsl", "play");
    flush();
  }

  function toggle() {
    const el = v.current;
    if (!el) return;
    if (mode === "preview" || mode === "ended") return start();
    if (el.paused) {
      el.play().catch(() => {});
      setMode("playing");
    } else {
      el.pause();
      setMode("paused");
    }
  }

  function onTime() {
    const el = v.current;
    if (!el || mode === "preview" || !el.duration) return;
    const p = (el.currentTime / el.duration) * 100;
    setPct(p);
    for (const m of [25, 50, 75]) {
      if (p >= m && !marks.current.has(m)) {
        marks.current.add(m);
        ev("vsl", `p${m}`);
        flush();
      }
    }
  }

  function onEnded() {
    if (mode === "preview") return;
    setMode("ended");
    setPct(100);
    if (!marks.current.has(100)) {
      marks.current.add(100);
      ev("vsl", "p100");
      flush();
    }
  }

  return (
    <div className="relative mx-auto aspect-[9/16] w-[min(100%,380px,calc((100svh-300px)*0.5625))] min-w-[232px] lg:w-[calc(min(100svh-110px,780px)*0.5625)] overflow-hidden rounded-[22px] bg-black shadow-[0_30px_80px_-20px_rgba(37,99,235,0.45)] ring-1 ring-white/15">
      <video
        ref={v}
        src={VSL.src}
        poster={VSL.poster}
        className="h-full w-full object-cover"
        playsInline
        muted
        loop
        autoPlay
        preload="metadata"
        onTimeUpdate={onTime}
        onEnded={onEnded}
        onClick={toggle}
      />

      {mode === "preview" && (
        <button type="button" onClick={start} className="absolute inset-0 grid place-items-center bg-black/25" aria-label="Ver o vídeo com som">
          <span className="flex flex-col items-center gap-3">
            <span className="vsl-pulse grid h-[74px] w-[74px] place-items-center rounded-full bg-[#2563eb] text-white shadow-[0_0_0_8px_rgba(37,99,235,0.25)]">
              <svg width="30" height="30" viewBox="0 0 24 24" fill="currentColor" aria-hidden><path d="M8 5.5v13a1 1 0 0 0 1.5.86l11-6.5a1 1 0 0 0 0-1.72l-11-6.5A1 1 0 0 0 8 5.5Z" /></svg>
            </span>
            <span className="rounded-full bg-black/70 px-3.5 py-1.5 text-[13px] font-semibold text-white backdrop-blur">Toque para ver com som</span>
          </span>
        </button>
      )}

      {mode === "paused" && (
        <button type="button" onClick={toggle} className="absolute inset-0 grid place-items-center bg-black/35" aria-label="Continuar o vídeo">
          <span className="grid h-16 w-16 place-items-center rounded-full bg-white/90 text-black">
            <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor" aria-hidden><path d="M8 5.5v13a1 1 0 0 0 1.5.86l11-6.5a1 1 0 0 0 0-1.72l-11-6.5A1 1 0 0 0 8 5.5Z" /></svg>
          </span>
        </button>
      )}

      {mode === "ended" && (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-black/70 p-5 text-center backdrop-blur-sm">
          <p className="text-[17px] font-semibold leading-snug text-white">A planta, a prestação e a visita estão na página completa.</p>
          <CtaButton id="vsl_end" className="w-full" />
          <button type="button" onClick={start} className="text-[13px] font-medium text-white/70 underline">Ver o vídeo de novo</button>
        </div>
      )}

      {mode !== "preview" && (
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1 bg-white/15">
          <div className="h-full bg-[#facc15] transition-[width] duration-300" style={{ width: `${pct}%` }} />
        </div>
      )}
    </div>
  );
}
