// Team rail: organizations + create, in the restrained studio system.

import { NewButton } from "./new-button";
import { List } from "./list";

export const Sidebar = () => {
  return (
    <aside className='fixed z-10 left-0 top-0 bg-card border-r border-border h-full w-[68px] flex px-3 py-4 flex-col gap-y-3'>
      <List />
      <NewButton />
    </aside>
  );
};
