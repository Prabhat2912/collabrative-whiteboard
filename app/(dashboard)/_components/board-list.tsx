"use client";

import { useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import { EmptySearch } from "./empty-search";
import { EmptyFavorites } from "./empty-favorites";
import { EmptyBoards } from "./empty-boards";
import { useSearchParams } from "next/navigation";
import BoardCard from "./board-card";
import NewBoardButton from "./new-board-button";

interface BoardListProps {
  orgId: string;
}

export const BoardList = ({ orgId }: BoardListProps) => {
  const searchParams = useSearchParams();

  const search = searchParams.get("search") ?? undefined;
  const favorites = searchParams.get("favorites") ?? undefined;

  const data = useQuery(api.boards.get, { orgId, search, favourites: favorites });

  if (data === undefined) {
    return (
      <div className='animate-rise'>
        <div className='h-8 w-48 rounded-lg bg-zinc-200/70 dark:bg-white/10 animate-pulse' />
        <p className='mt-2 text-sm text-muted-foreground'>
          {favorites ? "Your starred boards, in one place." : "Shared canvases for this workspace."}
        </p>
        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-5 mt-6 pb-10'>
          <NewBoardButton orgId={orgId} disabled />
          <BoardCard.Skeleton />
          <BoardCard.Skeleton />
          <BoardCard.Skeleton />
          <BoardCard.Skeleton />
        </div>
      </div>
    );
  }

  if (!data.length && search) {
    return <EmptySearch />;
  }
  if (!data.length && favorites) {
    return <EmptyFavorites />;
  }
  if (!data.length) {
    return <EmptyBoards />;
  }

  return (
    <div className='animate-rise'>
      <div className='flex flex-wrap items-end justify-between gap-3'>
        <div>
          <h1 className='text-[22px] font-semibold tracking-tight text-foreground'>
            {favorites ? "Favorites" : "Team boards"}
          </h1>
          <p className='mt-1 text-sm text-muted-foreground tabular-nums'>
            {data.length} {data.length === 1 ? "board" : "boards"}
            {favorites ? " starred by you" : " in this workspace"}
          </p>
        </div>
      </div>

      <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-5 mt-6 pb-10'>
        <NewBoardButton orgId={orgId} />
        {data.map((board, i) => (
          <div
            key={board._id}
            className={i === 0 ? "animate-rise" : `animate-rise-${Math.min(i, 2)}`}
          >
            <BoardCard
              id={board._id}
              title={board.title}
              imageUrl={board.imageUrl}
              authorId={board.authorId}
              authorName={board.authorName}
              createdAt={board._creationTime}
              orgId={board.orgId}
              isFavorite={board.isFavourite}
            />
          </div>
        ))}
      </div>
    </div>
  );
};
