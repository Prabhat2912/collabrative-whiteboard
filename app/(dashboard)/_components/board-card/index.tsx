"use client";

import Image from "next/image";
import Link from "next/link";
import Overlay from "./overlay";
import { formatDistanceToNow } from "date-fns";
import { useAuth } from "@clerk/nextjs";
import Footer from "./footer";
import { Skeleton } from "@/components/ui/skeleton";
import { useApiMutation } from "@/hooks/use-api-mutation";
import { api } from "@/convex/_generated/api";
import Actions from "@/components/actions";
import { MoreHorizontal } from "lucide-react";
import { toast } from "sonner";

interface BoardCardProps {
  id: string;
  title: string;
  imageUrl: string;
  authorId: string;
  authorName: string;
  createdAt: number;
  orgId: string;
  isFavorite: boolean;
}

const BoardCard = ({
  id,
  title,
  imageUrl,
  authorId,
  authorName,
  createdAt,
  orgId,
  isFavorite,
}: BoardCardProps) => {
  const { userId } = useAuth();
  const authorLabel = userId === authorId ? "You" : authorName;
  const createdAtLabel = formatDistanceToNow(createdAt, {
    addSuffix: true,
  });

  const { mutate: onFavourite, pending: pendingFavourite } = useApiMutation(
    api.board.favourite
  );
  const { mutate: onunFavourite, pending: pendingunFavourite } = useApiMutation(
    api.board.unfavourite
  );

  const toggleFavourite = () => {
    if (isFavorite) {
      onunFavourite({ id })
        .then(() => toast.success("Removed from favorites"))
        .catch(() => toast.error("Failed to remove favorite"));
    } else {
      onFavourite({ id, orgId })
        .then(() => toast.success("Added to favorites"))
        .catch(() => toast.error("Failed to add favorite"));
    }
  };

  return (
    <Link
      href={`/board/${id}`}
      className='group block rounded-2xl outline-none focus-visible:ring-ring/25 focus-visible:ring-[3px]'
    >
      <div className='aspect-[4/3] rounded-2xl border border-border bg-card flex flex-col overflow-hidden transition-all duration-200 hover:shadow-[0_1px_2px_rgb(24_24_27/0.06),0_8px_24px_-8px_rgb(24_24_27/0.18)] hover:-translate-y-0.5 hover:border-zinc-300 dark:hover:border-white/20'>
        <div className='relative w-full flex-1 p-6 flex items-center justify-center bg-zinc-100 dark:bg-white/5'>
          <div
            aria-hidden
            className='absolute inset-0 opacity-60'
            style={{
              backgroundImage: "radial-gradient(circle, rgb(24 24 27 / 0.10) 1px, transparent 1.2px)",
              backgroundSize: "18px 18px",
            }}
          />
          <Image
            src={imageUrl}
            alt=''
            width={96}
            height={96}
            className='relative object-contain drop-shadow-sm'
          />
          <Overlay />
          <Actions id={id} title={title} side='right'>
            <button
              aria-label={`Board options for ${title}`}
              className='absolute opacity-0 group-hover:opacity-100 focus-visible:opacity-100 top-2 right-2 rounded-lg bg-zinc-950/70 p-1.5 outline-none backdrop-blur-sm transition-opacity duration-200 hover:bg-zinc-950/90'
            >
              <MoreHorizontal className='h-4 w-4 text-white' />
            </button>
          </Actions>
        </div>
        <Footer
          isFavorite={isFavorite}
          title={title}
          authorLabel={authorLabel}
          createdAtLabel={createdAtLabel}
          onClick={toggleFavourite}
          disabled={pendingFavourite || pendingunFavourite}
        />
      </div>
    </Link>
  );
};

BoardCard.Skeleton = function BoardCardSkeleton() {
  return (
    <div className='aspect-[4/3] rounded-2xl border border-border overflow-hidden bg-card'>
      <Skeleton className='h-full w-full rounded-none' />
    </div>
  );
};

export default BoardCard;
