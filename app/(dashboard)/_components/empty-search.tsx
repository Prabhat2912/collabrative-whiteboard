// Empty search state: confirms the query scope and suggests recovery.

import Image from "next/image";

export const EmptySearch = () => {
  return (
    <div className='h-full flex flex-col items-center justify-center text-center px-6 py-16 animate-rise'>
      <div className='flex h-28 w-28 items-center justify-center rounded-3xl border border-border bg-card shadow-[0_1px_2px_rgb(24_24_27/0.05),0_4px_12px_-4px_rgb(24_24_27/0.1)]'>
        <Image src='/empty-search.png' height={64} width={64} alt='' />
      </div>
      <h1 className='text-2xl font-semibold tracking-tight mt-6 text-foreground'>
        No boards match your search
      </h1>
      <p className='text-muted-foreground text-sm mt-2 max-w-sm leading-relaxed'>
        Check the spelling, try a shorter keyword, or clear the search to see
        every board in this workspace.
      </p>
    </div>
  );
};
