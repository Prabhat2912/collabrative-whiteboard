"use client";

import { OrganizationSwitcher, UserButton, useOrganization } from "@clerk/nextjs";
import { SearchInput } from "./search-input";
import { InviteButton } from "./invite-button";
import { clerkAppearance } from "@/lib/clerk-appearance";

export const Navbar = () => {
  const { organization } = useOrganization();
  return (
    <header className='sticky top-0 z-10 flex items-center gap-x-3 border-b border-border bg-background/80 backdrop-blur-md px-4 sm:px-6 py-3'>
      <div className='hidden lg:flex lg:flex-1 min-w-0'>
        <SearchInput />
      </div>
      <div className='block lg:hidden flex-1 min-w-0'>
        <OrganizationSwitcher hidePersonal appearance={clerkAppearance} />
      </div>
      <div className='ml-auto flex items-center gap-2.5'>
        {organization && <InviteButton />}
        <UserButton appearance={clerkAppearance} />
      </div>
    </header>
  );
};
