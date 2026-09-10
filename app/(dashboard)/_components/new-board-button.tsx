"use client";

import { cn } from "@/lib/utils";
import { Plus } from "lucide-react";
import { api } from "@/convex/_generated/api";
import { useApiMutation } from "@/hooks/use-api-mutation";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

interface NewBoardButtonProps {
  orgId: string;
  disabled?: boolean;
}

const NewBoardButton = ({ orgId, disabled }: NewBoardButtonProps) => {
  const router = useRouter();
  const { mutate, pending } = useApiMutation(api.board.create);
  const onClick = () => {
    mutate({
      orgId,
      title: "Untitled board",
    })
      .then((id) => {
        toast.success("Board created");
        router.push(`/board/${id}`);
      })
      .catch(() => toast.error("Failed to create board"));
  };

  return (
    <button
      disabled={pending || disabled}
      onClick={onClick}
      aria-label='Create new board'
      className={cn(
        "group col-span-1 aspect-[4/3] rounded-2xl border border-dashed border-input bg-card flex flex-col items-center justify-center gap-2 py-6 transition-colors duration-200 cursor-pointer",
        "hover:border-primary hover:bg-accent/60",
        "focus-visible:border-ring focus-visible:ring-ring/25 focus-visible:ring-[3px] focus-visible:outline-none",
        (pending || disabled) && "opacity-60 cursor-not-allowed hover:border-input hover:bg-card"
      )}
    >
      <span className='flex h-11 w-11 items-center justify-center rounded-full bg-accent text-accent-foreground transition-colors duration-200 group-hover:bg-primary group-hover:text-primary-foreground'>
        <Plus className='h-5 w-5' />
      </span>
      <span className='text-[13px] font-medium text-muted-foreground group-hover:text-foreground'>
        {pending ? "Creating…" : "New board"}
      </span>
    </button>
  );
};

export default NewBoardButton;
