"use client";

import { useEffect, useState } from "react";
import CtaButton from "./CtaButton";

/** Barra fixa no telemóvel: aparece só quando nenhum outro botão está no ecrã */
export default function StickyCta() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const seen = new Set<Element>();
    const update = () => setShow(seen.size === 0);
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) e.isIntersecting ? seen.add(e.target) : seen.delete(e.target);
      update();
    });
    // Só os botões visíveis no telemóvel contam (os do computador estão escondidos)
    document.querySelectorAll<HTMLElement>("[data-cta]").forEach((el) => {
      if (!el.closest("[data-sticky]") && el.offsetParent) io.observe(el);
    });
    return () => io.disconnect();
  }, []);
  return (
    <div data-sticky className={`fixed inset-x-0 bottom-0 z-40 bg-[#070b14]/85 px-4 pb-[max(env(safe-area-inset-bottom),12px)] pt-3 backdrop-blur-md transition-transform duration-300 sm:hidden ${show ? "" : "translate-y-full"}`}>
      <CtaButton id="sticky" className="w-full" />
    </div>
  );
}
