// Create-organization entry point in the team rail.

"use client";

import { Hint } from "@/components/hint";
import { Plus } from "lucide-react";
import { CreateOrganization } from "@clerk/nextjs";
import { clerkAppearance } from "@/lib/clerk-appearance";

import {
  Dialog,
  DialogContent,
  DialogTrigger,
  DialogTitle,
} from "@/components/ui/dialog";
import { VisuallyHidden } from "@radix-ui/react-visually-hidden";

export const NewButton = () => {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <div className='aspect-square'>
          <Hint label='Create organization' side='right' align='start' sideOffset={12}>
            <button
              aria-label='Create organization'
              className='h-full w-full rounded-xl border border-dashed border-input bg-background flex items-center justify-center text-muted-foreground transition-colors duration-200 hover:border-primary hover:bg-accent hover:text-primary'
            >
              <Plus className='h-5 w-5' />
            </button>
          </Hint>
        </div>
      </DialogTrigger>
      <DialogContent className='p-0 gap-0 bg-transparent border-none shadow-none w-auto max-w-none justify-center items-center flex [&>button]:hidden'>
        <DialogTitle>
          <VisuallyHidden>Create organization</VisuallyHidden>
        </DialogTitle>
        <CreateOrganization appearance={clerkAppearance} />
      </DialogContent>
    </Dialog>
  );
};
