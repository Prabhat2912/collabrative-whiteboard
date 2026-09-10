import { cn } from "@/lib/utils"

function Skeleton({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="skeleton"
      className={cn("bg-zinc-200/70 dark:bg-white/10 animate-pulse rounded-lg", className)}
      {...props}
    />
  )
}

export { Skeleton }
