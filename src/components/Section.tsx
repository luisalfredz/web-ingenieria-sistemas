import { ReactNode, ForwardedRef } from "react";

interface SectionProps {
  id?: string;
  children: ReactNode;
  bgBackground?: boolean;
  ref?: ForwardedRef<HTMLElement>
}

const Section = (
  ({ children, bgBackground = false, id, ref }: SectionProps) => {
    return (
      <section
        id={id}
        ref={ref}
        className={`py-[7rem] ${bgBackground && " dark:bg-background dark:bg-white/5"
          }`}
      >
        <div className="container mx-auto">{children}</div>
      </section>
    );
  }
);


export default Section;