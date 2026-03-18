import Image from "next/image";
import Link from "next/link";
import { Header } from "@/components/layout";
import { CTA_AGENDAR, HERO_HEADLINE, HERO_DESCRIPTION } from "@/lib";

import sectionHero from "@/assets/sectionhero.png";
import sectionHeroBg from "@/assets/section-hero-bg.jpg";

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* Imagem de fundo local */}
      <div
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${sectionHeroBg.src})` }}
        aria-hidden
      />
      <div className="hero-bg-gradients" aria-hidden />
      <Header />

      <div className="hero-overlay" aria-hidden />
      <div className="hero-lines pointer-events-none absolute inset-0" aria-hidden />

      <div className="container relative z-[3] mx-auto w-full max-w-[1280px] px-8">
        <div className="grid grid-cols-1 items-start gap-8 pt-8 pb-0 lg:grid-cols-[0.92fr_1.08fr] lg:gap-10 lg:pt-7 lg:pb-0">
          {/* Left: título e texto alinhados ao topo */}
          <div className="max-w-[600px] pt-5 lg:pt-5">
            <p className="mb-4 text-2xl font-medium tracking-wide text-[var(--gold-strong)] sm:text-3xl lg:text-[clamp(1.75rem,3vw,2.25rem)]">
              {HERO_HEADLINE}
            </p>
            <p className="mb-10 max-w-[520px] text-lg font-light leading-relaxed text-white/90 lg:text-xl">
              {HERO_DESCRIPTION}
            </p>
            <Link
              href="#contato"
              className="inline-flex items-center gap-4 rounded-full bg-gradient-to-b from-[#edcf83] to-[#d5ad59] px-7 py-4 pl-[28px] text-[17px] font-bold text-[#3a2b10] shadow-[0_10px_35px_rgba(217,183,111,0.22),0_0_32px_rgba(217,183,111,0.18)] transition-opacity hover:opacity-95"
            >
              {CTA_AGENDAR}
              <span className="grid h-[42px] w-[42px] place-items-center rounded-full bg-white/80 text-lg text-[#3a2b10]">
                ↗
              </span>
            </Link>
          </div>

          {/* Right: imagem alinhada ao topo, ao lado do h1 */}
          <div className="relative flex items-start justify-center lg:justify-end">
            <Image
              src={sectionHero}
              alt="Advogados - Direito Previdenciário"
              width={560}
              height={760}
              className="max-h-[430px] h-auto w-full max-w-[420px] object-contain object-top drop-shadow-[0_15px_50px_rgba(0,0,0,0.75)] sm:max-h-[560px] sm:max-w-[520px] lg:max-h-[760px] lg:max-w-[680px] xl:max-w-[720px] [filter:saturate(0.95)_brightness(0.98)]"
              priority
              sizes="(max-width: 640px) 420px, (max-width: 1100px) 520px, 720px"
            />

            
          </div>
        </div>
      </div>
    </section>
  );
}
