"use client";

import { TESTIMONIALS } from "@/lib";

function QuoteCard({
  quote,
  author,
}: { quote: string; author: string }) {
  return (
    <div className="flex w-[320px] shrink-0 flex-col gap-2 rounded-xl border border-neutral-200 bg-white px-6 py-4 shadow-sm sm:w-[340px] md:max-w-[380px] md:w-[360px] md:px-7 md:py-5 xl:w-[380px]">
      <p className="text-sm leading-relaxed text-neutral-700 md:text-base">
        &ldquo;{quote}&rdquo;
      </p>
      <span className="text-xs font-medium text-[var(--gold-dark)] md:text-sm">
        {author}
      </span>
    </div>
  );
}

export function TestimonialsSection() {
  const list = [...TESTIMONIALS];
  const duplicated = [...list, ...list];

  return (
    <section
      id="depoimentos"
      className="relative overflow-hidden border-y border-neutral-200 bg-[#faf9f7] py-14"
      aria-label="Depoimentos"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-10 text-center">
          <h2 className="text-xl font-light tracking-tight text-neutral-800 sm:text-2xl">
            O que dizem sobre nosso trabalho
          </h2>
          <span className="mt-2 block text-lg font-semibold uppercase tracking-[0.15em] text-neutral-900 sm:text-xl">
            Depoimentos
          </span>
        </div>

        {/* Row 1: corre da direita para a esquerda */}
        <div className="relative mb-6 overflow-hidden py-1">
          <div
            className="absolute left-0 top-0 z-10 h-full w-16 pointer-events-none md:w-24"
            style={{
              background: "linear-gradient(to right, #faf9f7 0%, transparent 100%)",
            }}
            aria-hidden
          />
          <div className="marquee-track-left flex w-max gap-5 pl-6 md:gap-6 md:pl-8">
            {duplicated.map((t, i) => (
              <QuoteCard key={`left-${i}`} quote={t.quote} author={t.author} />
            ))}
          </div>
          <div
            className="absolute right-0 top-0 z-10 h-full w-16 pointer-events-none md:w-24"
            style={{
              background: "linear-gradient(to left, #faf9f7 0%, transparent 100%)",
            }}
            aria-hidden
          />
        </div>

        {/* Row 2: corre da esquerda para a direita */}
        <div className="relative overflow-hidden py-1">
          <div
            className="absolute left-0 top-0 z-10 h-full w-16 pointer-events-none md:w-24"
            style={{
              background: "linear-gradient(to right, #faf9f7 0%, transparent 100%)",
            }}
            aria-hidden
          />
          <div className="marquee-track-right flex w-max gap-5 pl-6 md:gap-6 md:pl-8">
            {duplicated.map((t, i) => (
              <QuoteCard key={`right-${i}`} quote={t.quote} author={t.author} />
            ))}
          </div>
          <div
            className="absolute right-0 top-0 z-10 h-full w-16 pointer-events-none md:w-24"
            style={{
              background: "linear-gradient(to left, #faf9f7 0%, transparent 100%)",
            }}
            aria-hidden
          />
        </div>
      </div>
    </section>
  );
}
