/**
 * Tipos globais da aplicação (landing page).
 * Centralize aqui interfaces e types reutilizáveis.
 */

export type NavLink = {
  label: string;
  href: string;
};

export type CtaButton = {
  label: string;
  href: string;
  variant?: "primary" | "secondary" | "outline";
};
