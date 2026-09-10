import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

interface FooterProps {
  isFavorite: boolean;
  title: string;
  authorLabel: string;
  createdAtLabel: string;
  onClick: () => void;
  disabled: boolean;
}

const Footer = ({
  isFavorite,
  title,
  authorLabel,
  createdAtLabel,
  onClick,
  disabled,
}: FooterProps) => {
  const handleClick = (
    event: React.MouseEvent<HTMLButtonElement, MouseEvent>
  ) => {
    event.stopPropagation();
    event.preventDefault();

    onClick();
  };

  return (
    <div className='px-3.5 py-3 relative bg-card border-t border-border'>
      <p className='text-[13px] font-medium tracking-tight text-foreground truncate max-w-[calc(100%-28px)]'>
        {title}
      </p>
      <p className='text-xs text-muted-foreground truncate mt-0.5 tabular-nums'>
        {authorLabel} · {createdAtLabel}
      </p>
      <button
        onClick={handleClick}
        disabled={disabled}
        aria-pressed={isFavorite}
        aria-label={isFavorite ? `Remove ${title} from favorites` : `Add ${title} to favorites`}
        className={cn(
          "absolute top-3 right-3 rounded-md p-1 text-muted-foreground transition-all duration-200 hover:text-primary focus-visible:opacity-100 focus-visible:outline-none",
          isFavorite ? "opacity-100" : "opacity-0 group-hover:opacity-100",
          disabled && "cursor-not-allowed opacity-50"
        )}
      >
        <Star
          className={cn("h-4 w-4", isFavorite && "fill-primary text-primary")}
        />
      </button>
    </div>
  );
};

export default Footer;
