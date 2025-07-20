import { cn } from "@/lib/utils";
import { motion } from "motion/react";

const headerVariants = {
  hidden: { opacity: 0, y: -20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
    },
  },
};
interface TitleSectionProps {
  children: React.ReactNode;
  className?: string;
}

const SectionTitle = ({
  children,
  className,
}: TitleSectionProps) => {
  return (
    <motion.h3
      variants={headerVariants}
      className={cn(
        "font-fraunces text-center font-bold text-2xl md:text-3xl lg:text-4xl text-primary mb-16",
        className
      )}
    >
      {children}
    </motion.h3>
  );
};

export default SectionTitle;
