import { ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import Link from "next/link";

interface SeeAllProps {
  href: string;
  className?: string;
}
const SeeAll = ({ href, className }: SeeAllProps) => {
  return (
    <Link
      href={href}
      className={cn(
        "2xl:text-xl group flex items-center hover:text-primary/80 transition-colors",
        className
      )}
    >
      Ver todas
      <ChevronRight className="h-4 w-4 ml-1 group-hover:translate-x-1 transition-transform" />
    </Link>
  );
};

export default SeeAll;
