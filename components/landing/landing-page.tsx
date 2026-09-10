import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MousePointer2 } from "lucide-react";
import { Button } from "@/components/ui/button";

/**
 * Public landing page (Persuade) rendered at / for signed-out visitors.
 * Same Daylight Studio system as the app: paper ground, zinc ink,
 * single indigo accent. No fabricated proof — only real capabilities.
 */
export const LandingPage = () => {
  return (
    <div className='min-h-screen bg-background text-foreground'>
      <header className='sticky top-0 z-20 border-b border-border bg-background/80 backdrop-blur-md'>
        <div className='mx-auto flex h-16 max-w-6xl items-center gap-3 px-4 sm:px-6'>
          <Link href='/' className='flex items-center gap-2.5 rounded-lg outline-none'>
            <span className='flex h-9 w-9 items-center justify-center rounded-xl bg-zinc-950 p-1 dark:bg-white'>
              <Image src='/logo.svg' alt='Boards logo' width={24} height={24} />
            </span>
            <span className='text-[17px] font-semibold tracking-tight'>Boards</span>
          </Link>
          <nav aria-label='Product' className='ml-8 hidden items-center gap-6 text-sm text-muted-foreground md:flex'>
            <a href='#product' className='transition-colors hover:text-foreground'>Product</a>
            <a href='#workflow' className='transition-colors hover:text-foreground'>Workflow</a>
            <a href='#live' className='transition-colors hover:text-foreground'>Live collaboration</a>
          </nav>
          <div className='ml-auto flex items-center gap-2'>
            <Button asChild variant='ghost' className='rounded-xl'>
              <Link href='/signin'>Sign in</Link>
            </Button>
            <Button asChild className='rounded-xl'>
              <Link href='/signup'>
                Get started
                <ArrowRight className='h-4 w-4' />
              </Link>
            </Button>
          </div>
        </div>
      </header>

      <main>
        {/* Hero */}
        <section className='mx-auto grid max-w-6xl items-center gap-12 px-4 pt-16 pb-20 sm:px-6 lg:grid-cols-[1fr_1.1fr] lg:pt-24'>
          <div className='animate-rise'>
            <h1 className='text-4xl font-semibold tracking-tight text-balance leading-[1.08] sm:text-5xl'>
              Bring every idea onto one board.
            </h1>
            <p className='mt-5 max-w-md text-[16px] leading-relaxed text-muted-foreground'>
              Boards is a real-time whiteboard for student teams. Brainstorm,
              diagram, and present together — notes, shapes, pen, and text that
              sync live for everyone in the workspace.
            </p>
            <div className='mt-8 flex flex-wrap items-center gap-3'>
              <Button asChild size='lg' className='rounded-xl'>
                <Link href='/signup'>
                  Start drawing free
                  <ArrowRight className='h-4 w-4' />
                </Link>
              </Button>
              <Button asChild size='lg' variant='outline' className='rounded-xl'>
                <Link href='/signin'>Sign in</Link>
              </Button>
            </div>
            <p className='mt-4 text-[13px] text-muted-foreground'>
              Free for student teams · No install · Real-time by default
            </p>
          </div>

          {/* Product mock */}
          <div id='product' className='animate-rise-1 scroll-mt-24'>
            <div className='relative rounded-2xl border border-border bg-card p-3 shadow-[0_1px_2px_rgb(24_24_27/0.06),0_8px_24px_-8px_rgb(24_24_27/0.18)]'>
              <div className='canvas-dot-grid relative h-[320px] overflow-hidden rounded-xl sm:h-[380px]'>
                <div className='absolute left-8 top-8 w-36 rotate-[-2deg] rounded-lg bg-yellow-200 p-3 shadow-sm'>
                  <p className='text-xs font-medium leading-snug text-yellow-950'>
                    Sprint ideas — pick top 3 by Friday
                  </p>
                </div>
                <div className='absolute right-8 top-14 w-44 rotate-[1.5deg] rounded-lg border border-border bg-white p-3 shadow-sm'>
                  <p className='text-xs font-semibold text-zinc-900'>Launch flow</p>
                  <p className='mt-1 text-[11px] leading-relaxed text-zinc-500'>
                    Invite → draw → present, all on one canvas.
                  </p>
                </div>
                <div className='absolute bottom-10 left-14 h-24 w-40 rounded-lg border-2 border-indigo-600/70 bg-indigo-600/5' />
                <svg aria-hidden viewBox='0 0 200 60' className='absolute bottom-16 right-10 w-40 text-zinc-800'>
                  <path
                    d='M4 44 C 40 8, 70 52, 104 26 S 160 12, 196 34'
                    fill='none'
                    stroke='currentColor'
                    strokeWidth='3'
                    strokeLinecap='round'
                  />
                </svg>
                <div className='absolute left-[46%] top-[52%] flex items-center gap-1.5'>
                  <MousePointer2 className='h-4 w-4 fill-amber-500 text-amber-500' />
                  <span className='rounded-md bg-amber-500 px-1.5 py-0.5 text-[11px] font-semibold text-white'>
                    Aarav
                  </span>
                </div>
                <div className='absolute right-[22%] top-[30%] flex items-center gap-1.5'>
                  <MousePointer2 className='h-4 w-4 fill-emerald-600 text-emerald-600' />
                  <span className='rounded-md bg-emerald-600 px-1.5 py-0.5 text-[11px] font-semibold text-white'>
                    Mei
                  </span>
                </div>
              </div>
              <div className='flex items-center justify-between px-2 pt-3 pb-1'>
                <p className='text-[13px] font-medium text-foreground'>Hackathon plan</p>
                <div className='flex -space-x-2'>
                  {["A", "M", "J"].map((n) => (
                    <span
                      key={n}
                      className='flex h-6 w-6 items-center justify-center rounded-full bg-indigo-50 text-[10px] font-semibold text-indigo-700 ring-2 ring-white'
                    >
                      {n}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Workflow */}
        <section id='workflow' className='border-y border-border bg-card scroll-mt-16'>
          <div className='mx-auto max-w-6xl px-4 py-16 sm:px-6'>
            <h2 className='text-2xl font-semibold tracking-tight'>From blank canvas to shared plan</h2>
            <p className='mt-2 max-w-lg text-[15px] leading-relaxed text-muted-foreground'>
              Three steps your whole team already knows — Boards just makes them instant.
            </p>
            <ol className='mt-10 grid gap-8 sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-border'>
              {[
                {
                  n: "1",
                  title: "Create a workspace",
                  body: "One workspace per class, club, or hackathon team. Invite everyone in seconds.",
                },
                {
                  n: "2",
                  title: "Open a board",
                  body: "A fresh canvas with notes, shapes, pen, and text — plus search and favorites.",
                },
                {
                  n: "3",
                  title: "Draw together live",
                  body: "Cursors, selections, and edits sync in real time, with undo that just works.",
                },
              ].map((s) => (
                <li key={s.n} className='sm:px-8 sm:first:pl-0 sm:last:pr-0'>
                  <p className='text-sm font-semibold tabular-nums text-primary'>{s.n}</p>
                  <p className='mt-2 font-semibold tracking-tight'>{s.title}</p>
                  <p className='mt-1.5 text-sm leading-relaxed text-muted-foreground'>{s.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Live band */}
        <section id='live' className='scroll-mt-16 bg-zinc-950 text-white'>
          <div className='mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2'>
            <div>
              <h2 className='text-2xl font-semibold tracking-tight text-balance sm:text-3xl'>
                Everyone on the same canvas, at the same second.
              </h2>
              <p className='mt-3 max-w-md text-[15px] leading-relaxed text-zinc-400'>
                Presence avatars, live cursors, and shared selection colors mean
                you never wonder who is doing what. Up to one hundred layers
                per board, with full undo and redo.
              </p>
              <Button asChild size='lg' className='mt-7 rounded-xl'>
                <Link href='/signup'>
                  Create your workspace
                  <ArrowRight className='h-4 w-4' />
                </Link>
              </Button>
            </div>
            <ul className='space-y-3'>
              {[
                { color: "bg-amber-500", name: "Aarav is drawing", detail: "Pen · indigo stroke" },
                { color: "bg-emerald-600", name: "Mei selected 3 shapes", detail: "Moving to front" },
                { color: "bg-indigo-600", name: "You renamed the board", detail: "Hackathon plan" },
              ].map((r) => (
                <li
                  key={r.name}
                  className='flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-4 py-3'
                >
                  <span className={`h-2.5 w-2.5 shrink-0 rounded-full ${r.color}`} aria-hidden />
                  <span className='text-sm font-medium text-zinc-100'>{r.name}</span>
                  <span className='ml-auto hidden text-xs text-zinc-500 sm:block'>{r.detail}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Closing CTA */}
        <section className='mx-auto max-w-6xl px-4 py-20 text-center sm:px-6'>
          <h2 className='mx-auto max-w-xl text-3xl font-semibold tracking-tight text-balance'>
            Your next brainstorm deserves a board.
          </h2>
          <p className='mx-auto mt-3 max-w-md text-[15px] text-muted-foreground'>
            Set up a workspace in about thirty seconds and invite your team.
          </p>
          <div className='mt-7 flex flex-wrap items-center justify-center gap-3'>
            <Button asChild size='lg' className='rounded-xl'>
              <Link href='/signup'>
                Get started free
                <ArrowRight className='h-4 w-4' />
              </Link>
            </Button>
            <Button asChild size='lg' variant='outline' className='rounded-xl'>
              <Link href='/signin'>Sign in</Link>
            </Button>
          </div>
        </section>
      </main>

      <footer className='border-t border-border'>
        <div className='mx-auto flex max-w-6xl flex-col gap-4 px-4 py-8 text-sm text-muted-foreground sm:flex-row sm:items-center sm:px-6'>
          <span className='flex items-center gap-2 font-semibold tracking-tight text-foreground'>
            <span className='flex h-7 w-7 items-center justify-center rounded-lg bg-zinc-950 p-1 dark:bg-white'>
              <Image src='/logo.svg' alt='' width={18} height={18} />
            </span>
            Boards
          </span>
          <span className='sm:ml-2'>Built for student teams.</span>
          <span className='flex gap-5 sm:ml-auto'>
            <Link href='/signin' className='transition-colors hover:text-foreground'>Sign in</Link>
            <Link href='/signup' className='transition-colors hover:text-foreground'>Sign up</Link>
          </span>
        </div>
      </footer>
    </div>
  );
};
