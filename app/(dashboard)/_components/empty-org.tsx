// First-run state: no organization yet. Teaches the next action.

import Image from "next/image";
import { CreateOrganization } from "@clerk/nextjs";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogTrigger,
  DialogTitle,
} from "@/components/ui/dialog";
import { VisuallyHidden } from "@radix-ui/react-visually-hidden";
import { clerkAppearance } from "@/lib/clerk-appearance";

export const EmptyOrg = () => {
  return (
    <div className='h-full flex flex-col items-center justify-center text-center px-6 py-16 animate-rise'>
      <div className='flex h-28 w-28 items-center justify-center rounded-3xl border border-border bg-card shadow-[0_1px_2px_rgb(24_24_27/0.05),0_4px_12px_-4px_rgb(24_24_27/0.1)]'>
        <Image src='/elements.svg' alt='' width={72} height={72} />
      </div>
      <h1 className='text-2xl font-semibold tracking-tight mt-6 text-foreground'>
        Welcome to Boards
      </h1>
      <p className='text-muted-foreground text-sm mt-2 mb-6 max-w-sm leading-relaxed'>
        Create a workspace for your class, club, or team — then invite everyone
        and start drawing together in real time.
      </p>
      <Dialog>
        <DialogTrigger asChild>
          <Button size='lg' className='rounded-xl'>
            Create workspace
          </Button>
        </DialogTrigger>
        <DialogContent className='p-0 gap-0 bg-transparent border-none shadow-none w-auto max-w-none justify-center items-center flex [&>button]:hidden'>
          <DialogTitle>
            <VisuallyHidden>Create organization</VisuallyHidden>
          </DialogTitle>
          <CreateOrganization appearance={clerkAppearance} />
        </DialogContent>
      </Dialog>
      <p className='mt-4 text-xs text-muted-foreground'>
        Takes about 30 seconds · Free for student teams
      </p>
    </div>
  );
};
