"use client";

import Image from "next/image";
import Link from "next/link";
import { MousePointer2, Layers, Users } from "lucide-react";

/**
 * Shared split-screen shell for /signin and /signup.
 * Brand panel (Persuade) on the left, Clerk component on the right.
 */
export const AuthShell = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className='min-h-screen w-full grid lg:grid-cols-[1.05fr_1fr] bg-white'>
      <div className='relative hidden lg:flex flex-col justify-between overflow-hidden bg-white border-r border-border p-12'>
        <div
          aria-hidden
          className='pointer-events-none absolute inset-0'
          style={{
            backgroundImage:
              "radial-gradient(circle, rgb(24 24 27 / 0.08) 1px, transparent 1.2px)",
            backgroundSize: "24px 24px",
          }}
        />
        <div
          aria-hidden
          className='pointer-events-none absolute -top-40 -right-40 h-[28rem] w-[28rem] rounded-full bg-indigo-600/10 blur-3xl'
        />
        <div
          aria-hidden
          className='pointer-events-none absolute -bottom-48 -left-40 h-[26rem] w-[26rem] rounded-full bg-indigo-600/[0.07] blur-3xl'
        />
        <Link href='/' className='relative flex items-center gap-3 w-fit rounded-lg outline-none'>
          <span className='flex h-10 w-10 items-center justify-center rounded-xl bg-zinc-950 p-1.5 dark:bg-white'>
            <Image src='/logo.svg' alt='Boards logo' width={28} height={28} />
          </span>
          <span className='text-lg font-semibold tracking-tight text-foreground'>Boards</span>
        </Link>
        <div className='relative max-w-md'>
          <h1 className='text-4xl font-semibold tracking-tight text-balance leading-[1.1] text-foreground'>
            Bring every idea onto one board.
          </h1>
          <p className='mt-4 text-[15px] leading-relaxed text-muted-foreground'>
            Student teams brainstorm, diagram, and present together in real
            time — no setup, no heavy enterprise chrome.
          </p>
          <ul className='mt-8 space-y-4 text-sm'>
            <li className='flex items-start gap-3'>
              <span className='mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-accent'>
                <MousePointer2 className='h-4 w-4 text-primary' />
              </span>
              <span>
                <span className='block font-medium text-foreground'>Live cursors & presence</span>
                <span className='block text-muted-foreground'>See teammates draw, select, and edit as it happens.</span>
              </span>
            </li>
            <li className='flex items-start gap-3'>
              <span className='mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-accent'>
                <Layers className='h-4 w-4 text-primary' />
              </span>
              <span>
                <span className='block font-medium text-foreground'>Notes, shapes, pen & text</span>
                <span className='block text-muted-foreground'>A focused toolset that stays out of the way.</span>
              </span>
            </li>
            <li className='flex items-start gap-3'>
              <span className='mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-accent'>
                <Users className='h-4 w-4 text-primary' />
              </span>
              <span>
                <span className='block font-medium text-foreground'>Team orgs & favorites</span>
                <span className='block text-muted-foreground'>Organize boards per class, club, or hackathon team.</span>
              </span>
            </li>
          </ul>
        </div>
        <p className='relative text-xs text-muted-foreground'>
          Free for student teams · Real-time by default
        </p>
      </div>
      <div className='flex items-center justify-center px-6 py-12 sm:px-12 bg-zinc-50'>
        <div className='w-full max-w-[400px] animate-rise'>
          <Link
            href='/'
            className='mb-6 flex items-center gap-2.5 lg:hidden w-fit rounded-lg outline-none'
          >
            <span className='flex h-9 w-9 items-center justify-center rounded-xl border border-zinc-200 bg-white p-1'>
              <Image src='/logo.svg' alt='Boards logo' width={24} height={24} />
            </span>
            <span className='text-base font-semibold tracking-tight text-zinc-900'>Boards</span>
          </Link>
          {children}
        </div>
      </div>
    </div>
  );
};
