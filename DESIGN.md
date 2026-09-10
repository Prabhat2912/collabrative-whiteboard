# Design — Daylight Studio

<!-- impeccable:design-schema 1 -->

## World

Clean light professional Operate system for a student-team whiteboard.
Restrained color strategy: warm paper ground, zinc ink, one indigo accent
carrying primary actions, selection, and active state only. Thesis: the tool
disappears into the task; brand lives in precise details, not decoration.
Category-default playful multicolor canvas chrome was refused; dark-neon
dev-tool opposite was refused. Light scene forced by the use scene: students
on laptops in daylight classrooms.

## Tokens

- Ground: `--background` paper `#fafafa`-ish; surfaces `--card` white;
  sidebar white with hairline `--border`. Dark: zinc-950 ground, zinc-900 card.
- Ink: `--foreground` zinc-900; secondary `--muted-foreground` zinc-500.
- Accent: indigo-600 `#4F46E5` (`--primary`), foreground white;
  wash `--accent` indigo-50; ring indigo at 25–30% alpha.
- Radius `--radius: 0.75rem`; cards `rounded-2xl`, controls `rounded-xl`;
  float shadow `--shadow-float`, card shadow `--shadow-card` (offset + blur).
- Type: Geist Sans only, tight tracking on headings, tabular-nums for counts.
- Canvas: `--canvas-ground` + `--canvas-dot` dot grid (24px), `.canvas-dot-grid`.
- Motion: 150–250ms color/opacity/transform only; `.animate-rise` entrance;
  `prefers-reduced-motion` disables.

## Components

Buttons (indigo primary, ghost/board indigo-wash active), inputs (white,
10–12px radius, indigo focus ring), dialogs (rounded-2xl, float shadow,
dimmed blurred overlay), dropdowns (rounded-xl, float shadow), tooltips
(zinc-900), skeletons (zinc-200 pulse), avatars (indigo wash fallback, white
ring stack). Board cards: 4/3, hairline border, dot-grid thumbnail well,
hover lift + float shadow, indigo favorite star. Canvas floats (toolbar,
info, participants, selection tools): white/95 blur, rounded-2xl, hairline
border, float shadow. Selection: indigo stroke + handles.

## Clerk

Single source `lib/clerk-appearance.ts` applied to ClerkProvider plus every
direct Clerk use (SignIn, CreateOrganization, OrganizationSwitcher,
UserButton, OrganizationProfile). `components/clerk-badge-hider.tsx`
MutationObserver + `app/globals.css` selectors hide the "Development mode"
badge on all components and portals. Production keys remove it natively.

## Bans honored

No kickers/eyebrows, no gradient text, no decorative glass/blur, no
colored side borders, no hard offset shadows, no icon-plus-heading card
grids as page structure, no display font in UI, no emoji icons.
