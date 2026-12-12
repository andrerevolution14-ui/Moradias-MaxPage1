import type { Metadata } from "next";
import Link from "next/link";
import { BUILDER, TESTIMONIALS } from "@/lib/config";
import { IconCamera, IconCheck, IconClock, IconDoc, IconLock, IconShield, IconStar } from "@/components/icons";
import VslPlayer from "@/components/funnel/VslPlayer";
import CtaButton from "@/components/funnel/CtaButton";
import StickyCta from "@/components/funnel/StickyCta";
import LotsLeft from "@/components/funnel/LotsLeft";

/**
 * Landing do funil: recebe todo o tráfego. Sem marca: headline, VSL vertical e um botão para a página completa (/moradia).
 */
export const metadata: Metadata = {
  title: "Casa nova de 185 m² a 8 minutos de Aveiro, por menos de 335 mil €",
  description: "Moradia T3 com jardim, chave na mão, com IMT e impostos incluídos. Veja o vídeo de 3 minutos.",
  alternates: { canonical: "/" },
};

const Hl = ({ children }: { children: React.ReactNode }) => <span className="text-[#60a5fa]">{children}</span>;

const PROOF = [
  [IconDoc, "Projeto aprovado", "Câmara Municipal de Aveiro"],
  [IconShield, `Alvará IMPIC ${BUILDER.licence}`, BUILDER.name],
  [IconClock, "10 meses de obra", "Prazo em contrato"],
] as const;

const GUARANTEES = [
  [IconShield, "Sinal devolvido", "Se o banco recusar o crédito, o sinal volta por inteiro."],
  [IconLock, "Preço fechado", "Em contrato, sem revisões nem extras no fim."],
  [IconClock, "Prazo com penalização", "10 meses de obra. Se atrasar, a construtora paga."],
  [IconCamera, "Fotos todas as semanas", "Acompanha a sua casa a crescer, do início à chave."],
] as const;

export default function Funnel() {
  return (
    <div className="relative min-h-dvh overflow-hidden bg-[#05080f] font-sans text-white">
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-[900px] bg-[radial-gradient(70%_55%_at_50%_0%,rgba(37,99,235,0.30),transparent_70%)]" />
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:72px_100%] [mask-image:linear-gradient(to_bottom,black,transparent_70%)]" />

      <main className="relative mx-auto max-w-[1080px] px-5 pb-32 pt-5 text-center sm:pt-10">
        <section className="lg:grid lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center lg:gap-14 lg:text-left">
          <div>
            <p className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.04] px-3 py-1 text-[11.5px] font-medium text-white/70 sm:text-[12.5px]">
              Moradia T3 em planta · Oliveirinha, Aveiro
            </p>
            <h1 className="mx-auto mt-3.5 max-w-[22ch] text-[26px] font-extrabold leading-[1.12] tracking-[-0.025em] [text-wrap:balance] sm:text-[42px] lg:mx-0 lg:text-[50px]">
              Uma casa nova de <Hl>185 m²</Hl> a <Hl>8 minutos de Aveiro</Hl>, por menos de 335 mil €
            </h1>
            <p className="mt-2 text-[15px] font-medium text-white/55 sm:text-[19px]">(chave na mão, com IMT e impostos incluídos)</p>
            <p className="mx-auto mt-2.5 max-w-[44ch] text-[13.5px] leading-snug text-white/75 sm:text-[15.5px] lg:mx-0">
              Veja o vídeo de 3 minutos. O André mostra-lhe a casa, os números e como a compra fica segura.
            </p>
            <div className="mt-8 hidden max-w-[420px] lg:block">
              <CtaButton id="hero" className="w-full" />
              <p className="mt-3 text-[13.5px] leading-snug text-white/60">Planta, simulador de prestação e marcação de visita. Sem compromisso.</p>
              <LotsLeft className="mt-3" />
            </div>
          </div>
          <div className="mt-5 lg:mt-0">
            <VslPlayer />
          </div>
        </section>

        <div className="mx-auto mt-6 max-w-[420px] lg:hidden">
          <CtaButton id="hero" className="w-full" />
          <p className="mt-3 text-[13px] leading-snug text-white/60">Planta, simulador de prestação e marcação de visita. Sem compromisso.</p>
          <LotsLeft className="mt-3" />
        </div>

        <div className="mx-auto max-w-[680px]">
        {/* Credibilidade */}
        <section className="mt-16 grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-3">
          {PROOF.map(([Icon, t, d]) => (
            <div key={t} className="flex items-center gap-4 bg-[#070b14] px-5 py-5 text-left sm:flex-col sm:text-center">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[#2563eb]/15 text-[#7fb2ff] shadow-[0_0_24px_rgba(37,99,235,0.45)]"><Icon size={20} /></span>
              <div>
                <div className="text-[15px] font-semibold">{t}</div>
                <div className="text-[13px] text-white/55">{d}</div>
              </div>
            </div>
          ))}
        </section>

        {/* Garantias */}
        <section className="mt-14">
          <h2 className="text-[22px] font-bold tracking-[-0.02em] sm:text-[28px]">Comprar em planta, <Hl>sem riscos escondidos</Hl></h2>
          <ul className="mt-6 grid gap-3 text-left sm:grid-cols-2">
            {GUARANTEES.map(([Icon, t, d], i) => (
              <li key={t} className="flex gap-4 rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.06] to-white/[0.02] p-4">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-white/15 text-[13px] font-semibold text-white/80">{i + 1}</span>
                <div>
                  <div className="flex items-center gap-2 text-[15.5px] font-semibold"><Icon size={16} className="text-[#7fb2ff]" /> {t}</div>
                  <p className="mt-0.5 text-[13.5px] leading-snug text-white/60">{d}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        {/* Testemunhos */}
        <section className="mt-14">
          <h2 className="text-[22px] font-bold tracking-[-0.02em] sm:text-[28px]">Quem já construiu com o <Hl>Grupo Freitas</Hl></h2>
          <div className="mt-6 grid gap-3 text-left sm:grid-cols-2">
            {TESTIMONIALS.map((t) => (
              <figure key={t.name} className="flex flex-col rounded-2xl border border-white/10 bg-white/[0.04] p-5">
                <div className="flex items-center justify-between gap-2">
                  <span className="flex text-[#facc15]">{[0, 1, 2, 3, 4].map((i) => <IconStar key={i} />)}</span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#2563eb]/15 px-2 py-0.5 text-[11.5px] font-semibold text-[#9cc3ff]"><IconCheck size={12} /> {t.tag}</span>
                </div>
                <blockquote className="mt-3 flex-1 text-[14.5px] leading-relaxed text-white/85">“{t.quote}”</blockquote>
                <figcaption className="mt-4 border-t border-white/10 pt-3">
                  <div className="text-[14px] font-semibold">{t.name}</div>
                  <div className="text-[12.5px] text-white/50">{t.meta}</div>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        {/* Último botão */}
        <section className="mx-auto mt-14 max-w-[420px]">
          <h2 className="text-[22px] font-bold tracking-[-0.02em] [text-wrap:balance] sm:text-[28px]">Veja a planta, simule a prestação e marque a visita</h2>
          <CtaButton id="final" className="mt-6 w-full" />
          <LotsLeft className="mt-3" />
        </section>

        <footer className="mt-16 text-[11.5px] leading-relaxed text-white/35">
          Construção: {BUILDER.legal}, NIPC {BUILDER.nipc}, alvará IMPIC n.º {BUILDER.licence}.<br />
          Imagens 3D meramente ilustrativas. <Link href="/privacidade" className="underline">Privacidade</Link>
        </footer>
        </div>
      </main>

      <StickyCta />
    </div>
  );
}
