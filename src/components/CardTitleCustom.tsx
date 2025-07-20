import { cn } from "@/lib/utils";
import { CardTitle } from "./ui/card";

interface CardTitleCustomProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
}
const CardTitleCustom = ({
  children,
  className,
  onClick,
}: CardTitleCustomProps) => {
  return (
    <CardTitle
      className={cn("uppercase text-lg line-clamp-2", className)}
      onClick={onClick}
    >
      {children}
    </CardTitle>
  );
};

export default CardTitleCustom;
