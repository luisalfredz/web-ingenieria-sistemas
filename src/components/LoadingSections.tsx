import { cn } from "@/lib/utils";
import Section from "./Section";
import { Skeleton } from "./ui/skeleton";
import { SectionProps } from "@/types/section.type";

const LoadingSection = ({
  id,
  bgBackground = false,
  className,
}: SectionProps) => {
  return (
    <Section id={id} bgBackground={bgBackground}>
      <div
        className={cn(
          "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-4",
          className,
        )}
      >
        {[...Array(4)].map((_, index) => (
          <Skeleton
            key={`skeleton-${index}`}
            className="h-[20rem] rounded-xl"
          />
        ))}
      </div>
    </Section>
  );
};

export default LoadingSection;
