import { Hero, AreasSection, TestimonialsSection, QuemSomosSection, CtaSection } from "@/components";

export default function Home() {
  return (
    <main>
      <Hero />
      <AreasSection />
      {/* Divisor entre Áreas e Depoimentos */}
      <div
        className="h-1 w-full bg-gradient-to-r from-transparent via-[var(--gold)] to-transparent"
        aria-hidden
      />
      <TestimonialsSection />
      <section id="quem-somos" aria-label="Quem somos">
        <QuemSomosSection />
      </section>
      <CtaSection />
    </main>
  );
}
