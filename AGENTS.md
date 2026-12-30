# PARiS Holidays: Agent Development Guidelines

## 1. Brand Identity & Color Philosophy
- Dominant Palette: Primary Navy (`#002050`), Deep Navy (`#001638`), Brand Red (`#C80818`), Red Hover (`#A60714`), Soft Canvas (`#F7F9FC`), White (`#FFFFFF`).
- The 60-30-10 Rule: 60% Whitespace/Canvas, 30% Structural Navy, 10% Brand Red visual emphasis (CTAs, badges).
- Official Logo: Located in `/public/paris_logo.png`. Preserve original aspect ratio; maintain clearance.

## 2. Component Architecture & Patterns
- Follow `composition-patterns`: compound components, state lifting, explicit variant maps instead of boolean prop proliferation.
- Follow `tailwind-best-practices`: use centralized design tokens, keep class lists dense and readable, avoid `@apply` anti-patterns, use fixed variant maps (`BUTTON_VARIANTS`).
- Follow `react-best-practices`: eliminate waterfalls, avoid barrel imports, optimize re-renders with primitive dependencies, and keep business logic in custom hooks.
- Follow `web-design-guidelines`: accessibility target WCAG 2.2 AA, visible focus rings on all interactive elements (`focus-visible:ring-2`), minimum touch targets 44x44px, tabular numbers for pricing (`tabular-nums`), positive microcopy.

## 3. Testing & QA
- Vitest + React Testing Library for unit and component tests.
- Accessibility-first query priorities: `getByRole`, `getByLabelText`, `getByText`.
- `user-event` for simulated user interactions.
- Run `pnpm test` and `pnpm build` before committing changes.

