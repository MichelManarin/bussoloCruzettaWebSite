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
      className="border-t border-black/[0.06] bg-[var(--bg-soft)] px-4 py-16 sm:px-6"
    >
      <div className="mx-auto max-w-5xl">
        <h2 className="text-center">
          <span className="block text-xl font-light tracking-tight text-neutral-600 sm:text-2xl">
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
                className="group flex cursor-pointer flex-col items-center rounded-xl border border-black/[0.06] bg-white p-6 text-center shadow-sm transition-all duration-300 hover:border-[var(--gold)]/30 hover:shadow-md"
              >
                <span className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl border border-[var(--gold)]/20 bg-[var(--gold)]/10 text-[var(--gold-strong)] transition-all duration-300 group-hover:bg-[var(--gold)]/15">
                  {Icon ? <Icon className="h-7 w-7" /> : null}
                </span>
                <p className="text-sm font-medium text-neutral-800 sm:text-base">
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
