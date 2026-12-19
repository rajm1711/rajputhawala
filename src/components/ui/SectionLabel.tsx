import { cn } from "@/lib/utils";

interface SectionLabelProps {
  children: React.ReactNode;
  number?: string;
  accented?: boolean;
  className?: string;
}

export default function SectionLabel({
  children,
  number,
  accented = false,
  className,
}: SectionLabelProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#5c6057]",
        className
      )}
    >
      {accented && (
        <span
          className="inline-block h-[1.5px] w-6 bg-accent"
          aria-hidden="true"
        />
      )}
      {number && (
        <span
          className="font-mono text-[11px] font-semibold text-[#a33a1d]"
          aria-hidden="true"
        >
          {number}
        </span>
      )}
      {children}
    </span>
  );
}
