import { cn } from "@/lib/utils";
import Link from "next/link";
import { buttonVariants } from "./ui/button";

interface SeeAllProps {
  href: string;
  className?: string;
}
const SeeAll = ({ href, className }: SeeAllProps) => {
  return (
    <div className="flex justify-center">
      <Link
        href={href}
        className={cn(
          buttonVariants({ variant: "default" }),
          "mt-10 dark:text-white",
          className
        )}
      >
        Ver más
      </Link>
    </div>
  );
};

export default SeeAll;
