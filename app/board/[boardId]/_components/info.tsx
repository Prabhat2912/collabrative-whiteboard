"use client";

import Image from "next/image";
import { useRenameModal } from "@/store/use-rename-modal";

import { cn } from "@/lib/utils";
import { api } from "@/convex/_generated/api";
import { useQuery } from "convex/react";
import { Id } from "@/convex/_generated/dataModel";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Hint } from "@/components/hint";
import Actions from "@/components/actions";
import { Menu } from "lucide-react";

interface InfoProps {
  boardId: string;
}

const TabSeperator = () => {
  return <div className='h-6 w-px bg-border mx-1.5' aria-hidden />;
};

export const Info = ({ boardId }: InfoProps) => {
  const { onOpen } = useRenameModal();

  const data = useQuery(api.board.get, { id: boardId as Id<"boards"> });

  if (!data) {
    return <InfoSkeleton />;
  }

  return (
    <div className='absolute top-3 left-3 bg-card/95 backdrop-blur-md rounded-2xl border border-border pl-1.5 pr-2 h-12 flex items-center shadow-[0_1px_2px_rgb(24_24_27/0.06),0_8px_24px_-8px_rgb(24_24_27/0.18)] max-w-[calc(100vw-7rem)]'>
      <Hint label='Back to boards' side='bottom' sideOffset={10}>
        <Button asChild className='px-2 rounded-xl' variant='ghost'>
          <Link href='/' className='flex items-center gap-2'>
            <span className='flex h-7 w-7 items-center justify-center rounded-lg bg-zinc-950 p-1 dark:bg-white'>
              <Image src='/logo.svg' alt='' width={18} height={18} />
            </span>
            <span className='font-semibold text-[15px] tracking-tight text-foreground hidden sm:block'>
              Boards
            </span>
          </Link>
        </Button>
      </Hint>
      <TabSeperator />
      <Hint label='Rename board' side='bottom' sideOffset={10}>
        <Button
          variant='ghost'
          className={cn(
            "text-sm font-medium tracking-tight px-2.5 rounded-xl max-w-[220px]",
            "truncate"
          )}
          onClick={() => onOpen(data._id, data.title)}
        >
          <span className='truncate'>{data.title}</span>
        </Button>
      </Hint>
      <TabSeperator />
      <Actions id={data._id} title={data.title} side='bottom' sideOffset={10}>
        <div>
          <Hint label='Board menu' side='bottom' sideOffset={10}>
            <Button size='icon' variant='ghost' aria-label='Board menu' className='rounded-xl'>
              <Menu className='h-4 w-4' />
            </Button>
          </Hint>
        </div>
      </Actions>
    </div>
  );
};

export function InfoSkeleton() {
  return (
    <div className='absolute top-3 left-3 bg-card border border-border rounded-2xl h-12 w-[280px] animate-pulse' />
  );
}
