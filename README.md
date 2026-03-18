# Bússola Crozeta

Landing page em **Next.js** com **TypeScript**, estrutura em camadas e boas práticas (apenas frontend).

## Estrutura do projeto

```
src/
├── app/                    # App Router (rotas e layouts)
│   ├── layout.tsx
│   ├── page.tsx
│   └── globals.css
├── components/
│   ├── ui/                 # Componentes reutilizáveis (Button, etc.)
│   ├── layout/             # Header, Footer
│   ├── sections/           # Seções da landing (Hero, CtaSection)
│   └── index.ts
├── lib/                    # Utilitários e constantes
│   ├── utils.ts
│   ├── constants.ts
│   └── index.ts
├── hooks/                  # Custom hooks (ex.: useMediaQuery)
├── types/                  # Tipos TypeScript globais
```

## Como rodar

```bash
npm install
npm run dev
```

Acesse [http://localhost:3000](http://localhost:3000).

## Scripts

- `npm run dev` — servidor de desenvolvimento
- `npm run build` — build de produção
- `npm run start` — inicia o build de produção
- `npm run lint` — ESLint

## Boas práticas usadas

- **Camadas claras**: `app` (rotas), `components` (UI/layout/sections), `lib` (lógica compartilhada), `hooks`, `types`
- **Barrel exports**: `index.ts` em pastas para imports limpos (`@/components`, `@/lib`)
- **Alias `@/`**: imports como `@/components`, `@/lib` (configurado no `tsconfig.json`)
- **Componentes por responsabilidade**: UI genérico, layout da página, seções da landing
- **Constantes centralizadas**: `lib/constants.ts` para nome do site e links de navegação
