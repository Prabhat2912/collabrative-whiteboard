// Organization sidebar: brand, workspace switcher, board navigation.

"use client";
import Link from "next/link";
import Image from "next/image";
import { OrganizationSwitcher } from "@clerk/nextjs";
import { LayoutDashboard, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useSearchParams } from "next/navigation";
import { clerkAppearance } from "@/lib/clerk-appearance";
import { cn } from "@/lib/utils";

export const OrgSidebar = () => {
  const searchParams = useSearchParams();
  const favorites = searchParams.get("favorites");
  return (
    <div className='hidden lg:flex flex-col gap-6 w-[248px] shrink-0 px-5 py-5 border-r border-border bg-card h-full'>
      <Link href='/' className='flex items-center gap-2.5 rounded-lg outline-none'>
        <span className='flex h-9 w-9 items-center justify-center rounded-xl bg-zinc-950 p-1 dark:bg-white'>
          <Image src='/logo.svg' alt='Boards logo' height={24} width={24} className='dark:invert-0' />
        </span>
        <span className='text-[17px] font-semibold tracking-tight text-foreground'>
          Boards
        </span>
      </Link>
      <OrganizationSwitcher
        hidePersonal
        appearance={clerkAppearance}
      />
      <nav aria-label='Boards' className='space-y-1 w-full'>
        <Button
          asChild
          variant={favorites ? "ghost" : "secondary"}
          size='lg'
          className={cn(
            "font-medium justify-start px-3 w-full rounded-lg",
            !favorites && "bg-accent text-accent-foreground"
          )}
        >
          <Link href='/'>
            <LayoutDashboard className='h-4 w-4 mr-2.5 shrink-0' />
            Team boards
          </Link>
        </Button>
        <Button
          asChild
          variant={favorites ? "secondary" : "ghost"}
          size='lg'
          className={cn(
            "font-medium justify-start px-3 w-full rounded-lg",
            favorites && "bg-accent text-accent-foreground"
          )}
        >
          <Link
            href={{
              pathname: "/",
              query: { favorites: true },
            }}
          >
            <Star className='h-4 w-4 mr-2.5 shrink-0' />
            Favorites
          </Link>
        </Button>
      </nav>
      <div className='mt-auto rounded-xl border border-border bg-background p-3.5'>
        <p className='text-[13px] font-semibold tracking-tight text-foreground'>
          Real-time by default
        </p>
        <p className='mt-1 text-xs leading-relaxed text-muted-foreground'>
          Invite your team and draw together — cursors, selection, and edits sync live.
        </p>
      </div>
    </div>
  );
};
