"use client";
import React, { Suspense } from "react";
import { EmptyOrg } from "./_components/empty-org";
import { useOrganization, useAuth } from "@clerk/nextjs";
import { BoardList } from "./_components/board-list";
import { LandingPage } from "@/components/landing/landing-page";
import { Skeleton } from "@/components/ui/skeleton";

const DashboardPage = () => {
  const { organization } = useOrganization();
  const { isLoaded, isSignedIn } = useAuth();

  if (!isLoaded) {
    return (
      <div className='flex-1 h-full p-6 overflow-y-auto'>
        <div className='h-8 w-48 rounded-lg bg-zinc-200/70 dark:bg-white/10 animate-pulse' />
        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 mt-6 pb-10'>
          {Array.from({ length: 5 }).map((_, i) => (
            <Skeleton key={i} className='aspect-[4/3] rounded-2xl' />
          ))}
        </div>
      </div>
    );
  }

  if (!isSignedIn) {
    return <LandingPage />;
  }

  return (
    <div className='flex-1 h-full p-4 sm:p-6 overflow-y-auto'>
      {!organization ? (
        <EmptyOrg />
      ) : (
        <Suspense
          fallback={
            <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 mt-6'>
              {Array.from({ length: 5 }).map((_, i) => (
                <Skeleton key={i} className='aspect-[4/3] rounded-2xl' />
              ))}
            </div>
          }
        >
          <BoardList orgId={organization.id} />
        </Suspense>
      )}
    </div>
  );
};

export default DashboardPage;
