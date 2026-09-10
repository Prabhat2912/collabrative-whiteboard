import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export const EmptyFavorites = () => {
  return (
    <div className='h-full flex flex-col items-center justify-center text-center px-6 py-16 animate-rise'>
      <div className='flex h-28 w-28 items-center justify-center rounded-3xl border border-border bg-card shadow-[0_1px_2px_rgb(24_24_27/0.05),0_4px_12px_-4px_rgb(24_24_27/0.1)]'>
        <Image src='/empty-favorites.png' height={64} width={64} alt='' />
      </div>
      <h1 className='text-2xl font-semibold tracking-tight mt-6 text-foreground'>
        No favorites yet
      </h1>
      <p className='text-muted-foreground text-sm mt-2 mb-6 max-w-sm leading-relaxed'>
        Star the boards you open every day and they will wait for you here.
      </p>
      <Button asChild variant='outline' size='lg' className='rounded-xl'>
        <Link href='/'>Browse team boards</Link>
      </Button>
    </div>
  );
};
