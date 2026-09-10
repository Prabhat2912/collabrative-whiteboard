"use client";

import { Button } from "@/components/ui/button";
import Image from "next/image";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { useOrganization } from "@clerk/nextjs";

import { useApiMutation } from "@/hooks/use-api-mutation";

import { api } from "@/convex/_generated/api";

export const EmptyBoards = () => {
  const router = useRouter();
  const { mutate, pending } = useApiMutation(api.board.create);
  const { organization } = useOrganization();

  const onClick = () => {
    if (!organization) return;
    mutate({
      orgId: organization.id,
      title: "Untitled board",
    })
      .then((id) => {
        toast.success("Board created");
        router.push(`/board/${id}`);
      })
      .catch(() => toast.error("Failed to create board"));
  };

  return (
    <div className='h-full flex flex-col items-center justify-center text-center px-6 py-16 animate-rise'>
      <div className='flex h-28 w-28 items-center justify-center rounded-3xl border border-border bg-card shadow-[0_1px_2px_rgb(24_24_27/0.05),0_4px_12px_-4px_rgb(24_24_27/0.1)]'>
        <Image src='/note.png' height={64} width={64} alt='' />
      </div>
      <h1 className='text-2xl font-semibold tracking-tight mt-6 text-foreground'>
        Create your first board
      </h1>
      <p className='text-muted-foreground text-sm mt-2 mb-6 max-w-sm leading-relaxed'>
        Boards are shared canvases for brainstorming, diagramming, and
        presenting — everything syncs live for your workspace.
      </p>
      <Button disabled={pending} onClick={onClick} size='lg' className='rounded-xl'>
        {pending ? "Creating…" : "Create board"}
      </Button>
    </div>
  );
};
