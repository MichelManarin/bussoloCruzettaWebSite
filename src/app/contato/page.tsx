import Link from "next/link";
import { Header } from "@/components/layout";
import { FOOTER, SITE } from "@/lib";

export const metadata = {
  title: `Contato | ${SITE.name}`,
  description: `Entre em contato com o ${SITE.name}. Endereço, WhatsApp e telefone em Orleans (SC).`,
};

function ContactCard({
  title,
  children,
}: { title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-2xl border border-white/[0.08] bg-white/[0.03] p-6 md:p-8">
      <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-[var(--gold-strong)]">
        {title}
      </h3>
      {children}
    </div>
  );
}

export default function ContatoPage() {
  return (
    <>
      <Header />
      <main>
        <section
          id="contato"
          className="border-b border-white/[0.08] bg-[#0a0a0a] px-6 py-16 md:py-24"
        >
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="text-3xl font-bold tracking-tight text-white md:text-4xl">
              Contato
            </h1>
            <p className="mt-4 text-lg text-white/80">
              Estamos à disposição para atendê-lo. Escolha a melhor forma de falar conosco.
            </p>
          </div>

          <div className="mx-auto mt-12 grid max-w-4xl grid-cols-1 gap-6 md:grid-cols-2 md:gap-8">
            <ContactCard title="Endereço">
              <p className="leading-relaxed text-white/90">
                {FOOTER.address}
              </p>
            </ContactCard>

            <ContactCard title="Telefone e WhatsApp">
              <div className="space-y-3">
                <p>
                  <span className="text-white/60">WhatsApp: </span>
                  <a
                    href={FOOTER.whatsAppLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-[var(--gold-strong)] underline-offset-2 hover:underline"
                  >
                    {FOOTER.whatsApp}
                  </a>
                </p>
                <p>
                  <span className="text-white/60">Telefone: </span>
                  <a
                    href={FOOTER.phoneLink}
                    className="font-medium text-[var(--gold-strong)] underline-offset-2 hover:underline"
                  >
                    {FOOTER.phone}
                  </a>
                </p>
              </div>
            </ContactCard>
          </div>

          <div className="mx-auto mt-10 max-w-2xl text-center">
            <Link
              href={FOOTER.whatsAppLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-b from-[#e8c97b] to-[#cfa95a] px-6 py-4 text-base font-semibold text-[#33250d] shadow-[0_10px_28px_rgba(217,183,111,0.2)] transition-opacity hover:opacity-95"
            >
              Falar no WhatsApp
              <span aria-hidden>→</span>
            </Link>
          </div>
        </section>
      </main>
    </>
  );
}
