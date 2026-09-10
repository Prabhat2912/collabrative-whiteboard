"use client";
import { Loader } from "lucide-react";
import { InfoSkeleton } from "./info";
import { ParticipantsSkeleton } from "./participants";
import { ToolbarSkeleton } from "./toolbar";

export const CanvasLoading = () => {
  return (
    <main className='h-full w-full relative canvas-dot-grid touch-none items-center justify-center flex'>
      <span className='flex flex-col items-center gap-3 rounded-2xl border border-border bg-card/95 px-6 py-5 shadow-[0_1px_2px_rgb(24_24_27/0.06),0_8px_24px_-8px_rgb(24_24_27/0.18)] backdrop-blur-md'>
        <Loader className='h-5 w-5 text-muted-foreground animate-spin' />
        <span className='text-[13px] font-medium text-muted-foreground'>Loading board…</span>
      </span>
      <InfoSkeleton />
      <ParticipantsSkeleton />
      <ToolbarSkeleton />
    </main>
  );
};
