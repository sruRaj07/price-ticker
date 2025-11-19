import { cn } from "@/lib/utils";

interface SkeletonProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "text" | "circular" | "rectangular";
}

export function Skeleton({
  className,
  variant = "rectangular",
  ...props
}: SkeletonProps) {
  return (
    <div
      className={cn(
        "skeleton bg-gray-800",
        {
          "rounded-full": variant === "circular",
          "rounded": variant === "text" || variant === "rectangular",
        },
        className
      )}
      {...props}
    />
  );
}

