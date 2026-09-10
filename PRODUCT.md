# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary: student teams (class projects, clubs, hackathons) collaborating in real time. They brainstorm, diagram, and present ideas together, often on laptops in classrooms or dorms, with mixed design skill. Secondary: instructors / TAs reviewing boards, and small remote product teams doing lightweight workshops.

## Product Purpose

Real-time collaborative whiteboard for fast visual teamwork. Users create organizations (teams), create/share boards, and co-draw with sticky notes, text, rectangles, ellipses, and freehand pen, with live cursors, presence avatars, selection, and undo/redo. Success = a team can go from blank board to shared understanding in minutes, with zero setup friction.

## Positioning

Lightweight student-friendly Miro alternative: org-based team boards with instant real-time canvas (Liveblocks presence + storage), simple toolset, favorites + search, built on Next.js + Convex + Clerk. Meaningfully different in simplicity and speed — no heavy enterprise chrome.

## Operating Context

Workflows: create org → create board → invite → co-draw live → rename/share/favorite/search → revisit. Environments: classroom projection, laptop collaboration, async follow-up. Rituals: brainstorming, affinity mapping, flowcharting, class critiques. Real-time presence (cursors, avatars) is core to the experience.

## Capabilities and Constraints

Confirmed functionality (must preserve):
- Routes: `/` landing (public) + team dashboard (signed in), `/signin` + `/signup` (dedicated auth pages), `/board/[boardId]` canvas (toolbar, info bar, participants, selection tools, color picker).
- Auth + orgs via Clerk (OrganizationSwitcher, UserButton, CreateOrganization, SignIn); data via Convex (`api.boards.get`, `api.board.create/get/favourite/unfavourite`, etc.); real-time via Liveblocks (layers, layerIds, presence: cursor, selection, pencilDraft, penColor).
- Canvas tools: Select, Text, Sticky Note, Rectangle, Ellipse, Pen; translate/resize/multi-select (SelectionNet); MAX_LAYERS=100; color fill; undo/redo; delete via Backspace; camera pan via wheel.
- Board cards with placeholder thumbnails (`/public/placeholders/*.svg`), author label, relative time, favorite toggle, rename/delete actions.
- Empty states: EmptyOrg, EmptyBoards, EmptyFavorites, EmptySearch; loading skeletons; toasts.

Technical constraints: Next.js 15 App Router, Tailwind CSS v4, shadcn new-york neutral, Liveblocks Room per boardId, Convex auth via Clerk. Keep all behavior, hooks, and API contracts identical — visual revamp only.

Explicitly undecided: final product name (rebrand allowed, BINARY! not binding); marketing landing page scope out of MVP.

## Brand Commitments

Name BINARY! + `logo.svg` are not binding — rebrand/evolve allowed per user. Voice: friendly, student-welcoming, plain language. No invented testimonials, customers, pricing, or benchmarks. Existing assets that may be reused: `/logo.svg`, `/elements.svg`, `/note.png`, `/empty-*.png`, `/placeholders/*`.

## Evidence on Hand

Real code: `app/(dashboard)/`, `app/board/[boardId]/_components/`, `components/ui/`, `convex/schema.ts`. Real copy: "Team Boards", "Favorite Boards", "Create organization", "New Board", "Search boards". No real user testimonials or case studies — do not fabricate.

## Product Principles

1. Task first, chrome second — the canvas and boards stay scannable; brand lives in details.
2. Zero-friction collaboration — joining, inviting, and drawing must feel instant.
3. Familiar over clever — standard affordances, consistent buttons/inputs/icons.
4. Teach in empty states — every blank screen shows the next action.
5. Real-time honesty — presence, selection colors, and toasts always reflect truth.

## Accessibility & Inclusion

Keyboard: full toolbar operability, visible focus rings, Backspace delete + Ctrl/Cmd+Z undo discoverable. Contrast: body ≥4.5:1, large text ≥3:1. Motion: 150–250ms state transitions only, no blocking load choreography, prefers-reduced-motion respected.
