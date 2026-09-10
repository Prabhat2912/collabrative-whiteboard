import { Hint } from "@/components/hint";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";

interface UserAvatarProps {
  src?: string;
  name?: string;
  fallback?: string;
  borderColor?: string;
}

export const UserAvatar = ({ src, name, fallback, borderColor }: UserAvatarProps) => {
  return (
    <Hint label={name || "Teammate"} side='bottom' sideOffset={18}>
      <Avatar
        className='w-8 h-8 border-2 bg-card'
        style={{ borderColor: borderColor ?? "var(--border)" }}
      >
        <AvatarImage src={src} alt={name ?? "Collaborator"} />
        <AvatarFallback>{fallback}</AvatarFallback>
      </Avatar>
    </Hint>
  );
};
