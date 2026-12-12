"use client";

import { useEffect, useState } from "react";
import { ev, flush } from "@/lib/analytics";
import { VSL } from "@/lib/config";

/** Botão principal do funil: leva à página completa e mantém os parâmetros do anúncio (utm, fbclid). */
export default function CtaButton({ id, className = "", label = "Ver a casa completa" }: { id: string; className?: string; label?: string }) {
  const [href, setHref] = useState<string>(VSL.next);
  useEffect(() => {
    setHref(`${VSL.next}${location.search}`);
  }, []);
  return (
    <a
      href={href}
      data-cta
      onClick={() => {
        ev("cta", id);
        flush(true);
      }}
      className={`cta-glow group inline-flex items-center justify-center gap-2 rounded-full px-7 py-[15px] text-[17px] font-bold tracking-[-0.01em] text-[#0b1220] ${className}`}
    >
      {label}
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" className="transition-transform group-hover:translate-x-0.5" aria-hidden>
        <path d="M5 12h14M13 6l6 6-6 6" />
      </svg>
    </a>
  );
}
