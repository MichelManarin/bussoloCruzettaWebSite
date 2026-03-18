"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { NAV_LINKS, SITE, WHATSAPP_LINK } from "@/lib";
import logo from "@/assets/logo.png";

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden
    >
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

function MenuIcon({ open }: { open: boolean }) {
  if (open) {
    return (
      <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
      </svg>
    );
  }
  return (
    <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
    </svg>
  );
}

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="relative z-[5] border-b border-white/[0.05] bg-gradient-to-b from-[rgba(15,15,15,0.82)] to-[rgba(10,10,10,0.55)] backdrop-blur-[8px]">
      <div className="mx-auto flex min-h-[88px] w-full max-w-[1200px] items-center justify-between gap-6 px-8 py-5 lg:px-0 md:py-0">
        <Link
          href="/"
          className="flex min-w-0 flex-1 items-center justify-start gap-2.5 md:min-w-[180px]"
          aria-label={SITE.name}
        >
          <Image
            src={logo}
            alt={SITE.name}
            width={120}
            height={120}
            className="h-10 w-auto object-contain sm:h-12"
            priority
          />
        </Link>

        {/* Desktop: nav + WhatsApp */}
        <nav
          className="hidden md:flex md:items-center md:gap-9"
          aria-label="Navegação principal"
        >
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-[15px] font-normal text-white/90 transition-colors duration-300 hover:text-[var(--gold-strong)]"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <a
          href={WHATSAPP_LINK}
          className="hidden md:inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-gradient-to-b from-[#e8c97b] to-[#cfa95a] px-5 py-3.5 text-sm font-semibold text-[#33250d] shadow-[0_10px_28px_rgba(217,183,111,0.2)] transition-opacity hover:opacity-95"
        >
          <WhatsAppIcon className="h-5 w-5 text-[#33250d]" />
          WhatsApp
        </a>

        {/* Mobile: botão hambúrguer */}
        <button
          type="button"
          onClick={() => setMenuOpen((o) => !o)}
          className="flex h-10 w-10 items-center justify-center rounded-lg text-white/90 transition-colors hover:bg-white/10 hover:text-white md:hidden"
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
        >
          <MenuIcon open={menuOpen} />
        </button>
      </div>

      {/* Mobile: painel do menu */}
      <div
        className={`grid transition-[grid-template-rows] duration-300 ease-out md:hidden ${menuOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
        aria-hidden={!menuOpen}
      >
        <div className="overflow-hidden border-t border-white/[0.08] bg-[rgba(10,10,10,0.98)] backdrop-blur-[8px]">
          <div className="px-8 pb-6 pt-4">
            <nav className="flex flex-col gap-1" aria-label="Navegação principal">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="rounded-lg px-3 py-3 text-[15px] font-normal text-white/90 transition-colors hover:bg-white/5 hover:text-[var(--gold-strong)]"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
            <a
              href={WHATSAPP_LINK}
              onClick={() => setMenuOpen(false)}
              className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-b from-[#e8c97b] to-[#cfa95a] px-5 py-3.5 text-sm font-semibold text-[#33250d] shadow-[0_10px_28px_rgba(217,183,111,0.2)]"
            >
              <WhatsAppIcon className="h-5 w-5 text-[#33250d]" />
              WhatsApp
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
