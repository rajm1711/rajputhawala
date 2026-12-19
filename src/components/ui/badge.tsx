import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium tracking-wide transition-colors",
  {
    variants: {
      variant: {
        default:
          "border-transparent bg-foreground text-background",
        secondary:
          "border-border bg-sage/80 text-foreground",
        outline:
          "border-border bg-background/60 text-[#55584f]",
        accent:
          "border-accent/20 bg-accent/10 text-[#a33a1d]",
        dark:
          "border-white/15 bg-white/10 text-[#e9ede4]",
        darkAccent:
          "border-[#f3a88c]/30 bg-[#f3a88c]/10 text-[#f3a88c]",
      },
    },
    defaultVariants: {
      variant: "outline",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}

export { Badge, badgeVariants };
