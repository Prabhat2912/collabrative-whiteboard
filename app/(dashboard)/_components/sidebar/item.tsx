"use client";

import { Hint } from "@/components/hint";
import Image from "next/image";
import { useOrganization, useOrganizationList } from "@clerk/nextjs";

import { cn } from "@/lib/utils";

interface ItemProps {
  id: string;
  name: string;
  imageUrl: string;
}

export const Item = ({ id, name, imageUrl }: ItemProps) => {
  const { organization } = useOrganization();
  const { setActive } = useOrganizationList();
  const isActive = organization?.id === id;
  const onClick = () => {
    if (!setActive) return;
    setActive({ organization: id });
  };
  return (
    <div className='group relative aspect-square'>
      <span
        aria-hidden
        className={cn(
          "absolute top-1/2 -left-3 w-1 -translate-y-1/2 rounded-full transition-all duration-200",
          isActive
            ? "h-9 bg-primary opacity-100"
            : "h-0 bg-zinc-300 opacity-0 group-hover:h-5 group-hover:opacity-100"
        )}
      />
      <Hint label={name} side='right' align='start' sideOffset={12}>
        <button
          onClick={onClick}
          aria-pressed={isActive}
          aria-label={name}
          title={name}
          className={cn(
            "relative h-full w-full overflow-hidden rounded-2xl bg-accent cursor-pointer transition-all duration-200 outline-none",
            "ring-1 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
            isActive
              ? "opacity-100 shadow-[0_1px_2px_rgb(24_24_27/0.08),0_4px_12px_-4px_rgb(24_24_27/0.15)] ring-zinc-900/10"
              : "opacity-60 ring-border hover:opacity-100 hover:ring-zinc-300"
          )}
        >
          <Image
            fill
            alt={name}
            src={imageUrl}
            sizes='44px'
            className='object-cover transition-transform duration-200 group-hover:scale-[1.04]'
          />
        </button>
      </Hint>
    </div>
  );
};
