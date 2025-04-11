import { cn } from "@/lib/utils";
import parse from "html-react-parser";
import { useEffect, useState } from "react";

interface SectionTextProps {
  className?: string;
  children?: string | React.ReactNode;
}

const SectionText = ({ children, className }: SectionTextProps) => {
  const [sanitizedContent, setSanitizedContent] = useState<string | React.ReactNode>(children);
  
  useEffect(() => {
    if (typeof window !== "undefined" && typeof children === "string") {
      import('dompurify').then((DOMPurify) => {
        const htmlSanitizado = DOMPurify.default.sanitize(children);
        setSanitizedContent(parse(htmlSanitizado));
      });
    }
  }, [children]);

  // If not a string, render directly
  if (typeof children !== "string") {
    return (
      <div
        className={cn(
          "text-primary dark:text-gray-400 text-justify text-base/8",
          className
        )}
      >
        {children}
      </div>
    );
  }

  // For string content (initially shows unsanitized during SSR, then updates)
  return (
    <div
      className={cn(
        "text-gray-600 dark:text-gray-400 text-justify text-base/8",
        className
      )}
    >
      {typeof sanitizedContent === "string" ? children : sanitizedContent}
    </div>
  );
};

export default SectionText;