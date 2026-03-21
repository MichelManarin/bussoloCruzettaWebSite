import { Hero, AreasSection, TestimonialsSection, QuemSomosSection, CtaSection } from "@/components";

export default function Home() {
  return (
    <main className="bg-white">
      <Hero />
      <section id="quem-somos" aria-label="Quem somos">
        <QuemSomosSection />
      </section>
      <AreasSection />
      <TestimonialsSection />
      <CtaSection />
    </main>
  );
}
