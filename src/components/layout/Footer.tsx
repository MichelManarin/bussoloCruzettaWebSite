import Link from "next/link";
import { SITE, INSTAGRAM, YOUTUBE, FACEBOOK, FOOTER, FOOTER_CREDITS } from "@/lib";

const currentYear = new Date().getFullYear();

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden
    >
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
    </svg>
  );
}

function YouTubeIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden
    >
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    </svg>
  );
}

function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden
    >
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-black/[0.06] bg-[var(--bg-soft)]">
      <div className="mx-auto max-w-[1200px] px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-3 lg:gap-12">
          {/* Coluna 1: Escritório */}
          <div className="text-center lg:text-left">
            <p className="text-base font-medium text-[var(--gold-strong)] sm:text-lg">
              {SITE.name}
            </p>
            <p className="mt-1 text-sm text-neutral-700">
              {FOOTER.firmFull}
            </p>
            <p className="mt-2 text-sm text-neutral-500">
              {FOOTER.tagline}
            </p>
          </div>

          {/* Coluna 2: Endereço */}
          <div className="text-center lg:text-left">
            <p className="text-xs font-semibold uppercase tracking-wider text-neutral-500 sm:text-sm">
              Endereço
            </p>
            <p className="mt-2 text-sm leading-relaxed text-neutral-700">
              {FOOTER.address}
            </p>
          </div>

          {/* Coluna 3: Contato + redes */}
          <div className="text-center lg:text-left">
            <p className="text-xs font-semibold uppercase tracking-wider text-neutral-500 sm:text-sm">
              Contato
            </p>
            <div className="mt-2 space-y-1.5 text-sm text-neutral-700">
              <p>
                <span className="text-neutral-500">WhatsApp: </span>
                <a
                  href={FOOTER.whatsAppLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[var(--gold-strong)] underline-offset-2 hover:underline"
                >
                  {FOOTER.whatsApp}
                </a>
              </p>
              <p>
                <span className="text-neutral-500">Telefone: </span>
                <a
                  href={FOOTER.phoneLink}
                  className="text-[var(--gold-strong)] underline-offset-2 hover:underline"
                >
                  {FOOTER.phone}
                </a>
              </p>
            </div>
            <div className="mt-4 flex justify-center gap-2 lg:justify-start">
              <Link
                href={INSTAGRAM.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-full text-neutral-500 transition-colors hover:bg-neutral-200 hover:text-[var(--gold-strong)]"
                aria-label="Instagram"
              >
                <InstagramIcon className="h-5 w-5" />
              </Link>
              <Link
                href={YOUTUBE.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-full text-neutral-500 transition-colors hover:bg-neutral-200 hover:text-[var(--gold-strong)]"
                aria-label="YouTube"
              >
                <YouTubeIcon className="h-5 w-5" />
              </Link>
              <Link
                href={FACEBOOK.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-full text-neutral-500 transition-colors hover:bg-neutral-200 hover:text-[var(--gold-strong)]"
                aria-label="Facebook"
              >
                <FacebookIcon className="h-5 w-5" />
              </Link>
            </div>
          </div>
        </div>

        {/* Linha inferior: copyright + Voltar ao topo */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-black/[0.06] pt-8 sm:flex-row">
          <p className="text-sm text-neutral-500">
            © {currentYear} {SITE.name}. Todos os direitos reservados.
          </p>
          <Link
            href="#"
            className="text-sm text-neutral-600 underline-offset-4 hover:text-[var(--gold-strong)] hover:underline"
          >
            Voltar ao topo
          </Link>
        </div>
      </div>

      {/* Seção de referência / créditos do desenvolvedor */}
      <div className="border-t border-black/[0.06] bg-white px-4 py-4">
        <div className="mx-auto max-w-[1200px] text-center text-xs text-neutral-500 sm:text-sm">
          <p>
            Desenvolvido por {FOOTER_CREDITS.developedBy} 9290|{" "}
            <a
              href={`mailto:${FOOTER_CREDITS.email}`}
              className="text-neutral-600 underline-offset-2 hover:text-[var(--gold-strong)] hover:underline"
            >
              {FOOTER_CREDITS.email}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
