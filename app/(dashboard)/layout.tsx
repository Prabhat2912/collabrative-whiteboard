// Dashboard shell: slim team rail + organization sidebar + content column.
// Signed-out visitors skip the chrome entirely (public landing page).

import { auth } from "@clerk/nextjs/server";
import { Sidebar } from "./_components/sidebar";
import { Navbar } from "./_components/navbar";
import { OrgSidebar } from "./_components/org-sidebar";

interface DashboardLayoutProps {
  children: React.ReactNode;
}

const DashboardLayout = async ({ children }: DashboardLayoutProps) => {
  const { userId } = await auth();

  if (!userId) {
    return <main className='min-h-screen bg-background'>{children}</main>;
  }

  return (
    <main className='h-full bg-background text-foreground'>
      <Sidebar />
      <div className='pl-[68px] h-full'>
        <div className='flex gap-x-2 h-full'>
          <OrgSidebar />
          <div className='h-full flex-1 min-w-0 flex flex-col'>
            <Navbar />
            <div className='flex-1 min-h-0'>{children}</div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default DashboardLayout;
