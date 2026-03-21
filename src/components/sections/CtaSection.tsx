import Link from "next/link";
import { INSTAGRAM } from "@/lib";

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

export function CtaSection() {
  return (
    <section
      id="contato"
      className="border-t border-black/[0.06] bg-[var(--bg-soft)] px-4 py-16 sm:px-6"
    >
      <div className="mx-auto max-w-4xl">
        <div className="group relative overflow-hidden rounded-2xl border border-black/[0.06] bg-white px-6 py-10 shadow-sm sm:flex sm:items-center sm:justify-between sm:gap-12 sm:px-10 sm:py-12">
          <div className="absolute left-0 top-0 h-full w-1 bg-[var(--gold)]/40 sm:w-1.5" aria-hidden />

          <div className="relative min-w-0 flex-1">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--gold-strong)]">
              Instagram
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-neutral-900 sm:text-3xl">
              {INSTAGRAM.title}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-neutral-600 sm:text-base">
              {INSTAGRAM.descriptionBefore}
              <strong className="font-semibold text-[var(--gold-strong)]">
                {INSTAGRAM.handle}
              </strong>
              {INSTAGRAM.descriptionAfter}
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <span className="rounded-full border border-[var(--gold)]/30 bg-[var(--gold)]/10 px-3 py-1 text-xs font-medium text-[var(--gold-strong)]">
                Vídeos
              </span>
              <span className="rounded-full border border-[var(--gold)]/30 bg-[var(--gold)]/10 px-3 py-1 text-xs font-medium text-[var(--gold-strong)]">
                Dicas
              </span>
              <span className="rounded-full border border-[var(--gold)]/30 bg-[var(--gold)]/10 px-3 py-1 text-xs font-medium text-[var(--gold-strong)]">
                Previdência
              </span>
            </div>
          </div>

          <Link
            href={INSTAGRAM.url}
            target="_blank"
            rel="noopener noreferrer"
            className="relative mt-8 inline-flex shrink-0 items-center gap-3 rounded-xl bg-[var(--gold-strong)] px-6 py-4 text-base font-semibold text-white shadow-sm transition-all hover:opacity-90 sm:mt-0"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/20">
              <InstagramIcon className="h-5 w-5" />
            </span>
            Ver Instagram
            <span className="text-white" aria-hidden>
              →
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
