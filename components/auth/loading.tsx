import Image from "next/image";

const Loading = () => {
  return (
    <div className='flex flex-col gap-4 justify-center items-center h-screen w-full bg-background'>
      <span className='flex h-14 w-14 items-center justify-center rounded-2xl bg-zinc-950 p-2 dark:bg-white'>
        <Image
          src='/logo.svg'
          alt='Boards'
          width={36}
          height={36}
          priority
          className='animate-pulse'
        />
      </span>
      <span className='flex items-center gap-2 text-sm text-muted-foreground'>
        <span className='h-4 w-4 rounded-full border-2 border-zinc-300 border-t-indigo-600 animate-spin' aria-hidden />
        Loading your boards…
      </span>
    </div>
  );
};

export default Loading;
