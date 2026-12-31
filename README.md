# Collaborative Whiteboard

A multiplayer canvas for drawing, diagramming and brainstorming together. Built with Next.js, Convex, Liveblocks and Clerk as a [Binary Devs Team](https://github.com/Binary-Devs-Team) project.

[App](https://collabrative-whiteboard.vercel.app/) · [Original project](https://github.com/Binary-Devs-Team/collabrative-whiteboard)

## Features

- Shared boards, synchronous cursors, selections and canvas layers.
- Rectangles, ellipses, notes, text and freehand paths.
- Move, resize, recolor and manage layer ordering; pan and zoom the canvas.
- Organization-scoped board metadata and favorites.

## Architecture

```mermaid
flowchart LR
  A[Browser A] --> L[Liveblocks room]
  B[Browser B] --> L
  A --> N[Next.js application]
  B --> N
  N --> C[Clerk identity and organizations]
  N --> D[(Convex board metadata)]
  N --> L
```

Liveblocks stores shared canvas layers and their order, plus transient presence such as cursors, selected elements and pencil drafts. Convex persists board metadata and user favorites. The server-side Liveblocks auth endpoint checks Clerk identity and matches the board organization before granting room access.

| Layer | Stack |
| --- | --- |
| UI | Next.js, React, TypeScript, Tailwind CSS, Radix UI |
| Collaboration | Liveblocks, perfect-freehand |
| Data | Convex |
| Identity | Clerk |

## Run locally

Prerequisites: Node.js 22 recommended, npm, your own Clerk, Convex and Liveblocks development projects.

```bash
git clone https://github.com/Prabhat2912/collabrative-whiteboard.git
cd collabrative-whiteboard
npm install
```

Create `.env.local`:

```env
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_example
CLERK_SECRET_KEY=sk_test_example
NEXT_PUBLIC_CONVEX_URL=https://your-deployment.convex.cloud
LIVEBLOCKS_SECRET_KEY=sk_example
```

Configure Clerk organization support and the Convex authentication provider in [convex/auth.config.ts](convex/auth.config.ts) to match your own Clerk issuer. Use a development deployment and keep the secret keys server-side. In two terminals:

```bash
npx convex dev
# In another terminal:
npm run dev
```

Open [localhost:3000](http://localhost:3000), sign in, create or join an organization, then create a board. To test collaboration, open the same authorized board in two signed-in browser sessions and draw or move a shape; verify that both sessions update and show presence.

## Code map

- [liveblocks.config.ts](liveblocks.config.ts): typed room storage and presence.
- [app/api/liveblocks-auth/route.ts](app/api/liveblocks-auth/route.ts): room authentication.
- [convex/schema.ts](convex/schema.ts): board and favorite data models.
- `app/board/`: canvas routes and components.
- `types/`: canvas types.

## Checks

```bash
npm run lint
npm run build
```

Collaboration behavior depends on the cloud services and organization setup. The two-session flow above is a manual smoke test; no independent load or latency benchmark is claimed.

## Credits

The application is a team project. Prabhat's contributions include drawing and layer controls. See [Binary Devs Team](https://github.com/Binary-Devs-Team) and the repository commit history for project attribution.
