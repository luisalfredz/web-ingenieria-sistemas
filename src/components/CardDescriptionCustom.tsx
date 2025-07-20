import { cn } from "@/lib/utils";
import { CardDescription } from "./ui/card";

interface CardDescriptionCustomProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
}
const CardDescriptionCustom = ({
  children,
  className,
  onClick,
}: CardDescriptionCustomProps) => {
  return (
    <CardDescription
      className={cn("uppercase xl:text-md items-center", className)}
      onClick={onClick}
    >
      {children}
    </CardDescription>
  );
};

export default CardDescriptionCustom;
