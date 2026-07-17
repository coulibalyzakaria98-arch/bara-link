import Link from "next/link";
import { cn } from "@/lib/utils";

export function Logo({
  className,
  href = "/",
}: {
  className?: string;
  href?: string;
}) {
  return (
    <Link href={href} className={cn("inline-flex items-center gap-2", className)}>
      <span className="grid h-9 w-9 place-items-center rounded-xl bg-primary text-primary-foreground font-black">
        B
      </span>
      <span className="text-lg font-extrabold tracking-tight">
        Bara<span className="text-primary">Link</span>
      </span>
    </Link>
  );
}
