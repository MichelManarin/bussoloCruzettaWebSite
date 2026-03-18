"use client";

import {
  CalendarDaysIcon,
  HeartIcon,
  DocumentMagnifyingGlassIcon,
  UserGroupIcon,
  BanknotesIcon,
  ClipboardDocumentListIcon,
  ShieldCheckIcon,
  ScaleIcon,
} from "@heroicons/react/24/solid";
import { AREAS_SECTION } from "@/lib";

const ICON_MAP = {
  CalendarDays: CalendarDaysIcon,
  Heart: HeartIcon,
  DocumentMagnifyingGlass: DocumentMagnifyingGlassIcon,
  UserGroup: UserGroupIcon,
  Banknotes: BanknotesIcon,
  ClipboardDocumentList: ClipboardDocumentListIcon,
  ShieldCheck: ShieldCheckIcon,
  Scale: ScaleIcon,
} as const;

export function AreasSection() {
  return (
    <section
      id="areas"
      className="border-y border-white/[0.08] bg-[#0a0a0a] px-4 py-16 sm:px-6"
    >
      <div className="mx-auto max-w-5xl">
        <h2 className="text-center">
          <span className="block text-xl font-light tracking-tight text-white/90 sm:text-2xl">
            {AREAS_SECTION.title}
          </span>
          <span className="mt-2 block text-2xl font-bold uppercase tracking-[0.2em] text-[var(--gold-strong)] sm:text-3xl sm:tracking-[0.28em]">
            {AREAS_SECTION.titleHighlight}
          </span>
        </h2>

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {AREAS_SECTION.items.map((item) => {
            const Icon = ICON_MAP[item.icon];
            return (
              <div
                key={item.label}
                className="group flex cursor-pointer flex-col items-center rounded-xl border border-white/[0.08] bg-white/[0.03] p-6 text-center transition-all duration-300 hover:border-white/[0.14] hover:bg-white/[0.06]"
              >
                <span className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl border border-[var(--gold)]/15 bg-gradient-to-b from-[rgba(217,183,111,0.18)] to-[rgba(217,183,111,0.06)] text-[var(--gold-strong)] shadow-[0_4px_20px_rgba(0,0,0,0.2)] transition-all duration-300 group-hover:border-[var(--gold)]/25 group-hover:from-[rgba(217,183,111,0.22)] group-hover:to-[rgba(217,183,111,0.1)] group-hover:shadow-[0_6px_24px_rgba(217,183,111,0.12)]">
                  {Icon ? <Icon className="h-7 w-7" /> : null}
                </span>
                <p className="text-sm font-medium text-white/95 sm:text-base">
                  {item.label}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
