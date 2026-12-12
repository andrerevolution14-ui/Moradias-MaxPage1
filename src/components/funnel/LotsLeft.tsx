"use client";

import { useEffect, useState } from "react";
import { DEFAULT_LOTS, type Lot } from "@/lib/config";

/** Escassez real: lotes livres no painel /leads → Lotes */
export default function LotsLeft({ className = "" }: { className?: string }) {
  const [lots, setLots] = useState<Lot[]>(DEFAULT_LOTS);
  useEffect(() => {
    fetch("/api/lots")
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => d?.lots && setLots(d.lots))
      .catch(() => {});
  }, []);
  const n = lots.filter((l) => l.status === "disponivel").length;
  const text = n === 0 ? "As 3 moradias estão reservadas" : n === 1 ? "Resta a última de 3 moradias" : `Restam ${n} de 3 moradias`;
  return (
    <p className={`inline-flex items-center gap-2 text-[12.5px] font-semibold text-[#fbbf24] sm:text-[13px] ${className}`}>
      <span className="relative flex h-2 w-2">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#fbbf24] opacity-60" />
        <span className="relative inline-flex h-2 w-2 rounded-full bg-[#fbbf24]" />
      </span>
      <span>{text} · Visitas esta semana</span>
    </p>
  );
}
