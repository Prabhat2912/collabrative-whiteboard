import { Plus } from "lucide-react";
import { OrganizationProfile } from "@clerk/nextjs";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogTrigger,
  DialogTitle,
} from "@/components/ui/dialog";
import { VisuallyHidden } from "@radix-ui/react-visually-hidden";
import { clerkAppearance } from "@/lib/clerk-appearance";

export const InviteButton = () => {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button className='rounded-xl'>
          <Plus className='h-4 w-4 mr-1.5' />
          Invite
          <span className='hidden sm:inline'>&nbsp;members</span>
        </Button>
      </DialogTrigger>
      <DialogContent
        className='!p-0 !bg-transparent !border-none !shadow-none !max-w-none !w-auto !gap-0 justify-center [&>button]:hidden'
        style={{ width: "fit-content" }}
      >
        <DialogTitle>
          <VisuallyHidden>Invite members</VisuallyHidden>
        </DialogTitle>
        <OrganizationProfile routing='hash' appearance={clerkAppearance} />
      </DialogContent>
    </Dialog>
  );
};
