"use client";
import { UserAvatar } from "./user-avatar";
import { useOthers, useSelf } from "@liveblocks/react";
import { Skeleton } from "@/components/ui/skeleton";
import { connectionIdToColor } from "@/lib/utils";

const MAX_SHOWN_USERS = 3;

export const Participants = () => {
  const users = useOthers();
  const currentUser = useSelf();
  const hasMoreUsers = users.length > MAX_SHOWN_USERS;
  return (
    <div className='absolute top-3 right-3 bg-card/95 backdrop-blur-md rounded-2xl border border-border h-12 px-3 flex items-center shadow-[0_1px_2px_rgb(24_24_27/0.06),0_8px_24px_-8px_rgb(24_24_27/0.18)]'>
      <div className='flex items-center'>
        {users.slice(0, MAX_SHOWN_USERS).map(({ connectionId, info }) => {
          return (
            <div key={connectionId} className='-ml-2 first:ml-0 ring-2 ring-card rounded-full'>
              <UserAvatar
                borderColor={connectionIdToColor(connectionId)}
                src={info?.picture}
                name={info?.name}
                fallback={info?.name?.[0] || "T"}
              />
            </div>
          );
        })}
        {currentUser && (
          <div className='-ml-2 ring-2 ring-card rounded-full'>
            <UserAvatar
              borderColor={connectionIdToColor(currentUser.connectionId)}
              src={currentUser.info?.picture}
              name={`${currentUser.info?.name} (You)`}
              fallback={currentUser.info?.name?.[0]}
            />
          </div>
        )}
        {hasMoreUsers && (
          <div className='-ml-2 ring-2 ring-card rounded-full'>
            <UserAvatar
              name={`${users.length - MAX_SHOWN_USERS} more collaborators`}
              fallback={`+${users.length - MAX_SHOWN_USERS}`}
            />
          </div>
        )}
      </div>
    </div>
  );
};

export function ParticipantsSkeleton() {
  return (
    <div className='absolute top-3 right-3 bg-card border border-border rounded-2xl h-12 w-[132px] p-3 flex items-center'>
      <Skeleton className='h-full w-full' />
    </div>
  );
}
