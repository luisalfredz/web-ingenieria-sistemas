import { cn } from "@/lib/utils";
import { Card } from "./ui/card";

interface CardCustomProps {
  className?: string;
  children: React.ReactNode;
}
const CardCustom = ({ children, className }: CardCustomProps) => {
  return (
    <Card className={cn("hover:bg-muted dark:hover:bg-muted", className)}>
      {children}
    </Card>
  );
};

export default CardCustom;
