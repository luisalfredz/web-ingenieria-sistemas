import { useState } from "react";
import { Download } from "lucide-react";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";
import { handleDownload } from "@/utils/documentDownload";

interface DownloadButtonProps {
  href: string;
  text?: string;
  className?: string;
}

const DownloadButton = ({
  href,
  text = "Descargar",
  className,
}: DownloadButtonProps) => {
  const [loading, setLoading] = useState(false);

  return (
    <button
      onClick={() => handleDownload(href, setLoading)}
      className={cn(
        className,
        buttonVariants({ variant: "default" }),
        "font-bold",
      )}
      disabled={loading}
    >
      {loading ? (
        "Descargando..."
      ) : (
        <>
          <Download /> {text}
        </>
      )}
    </button>
  );
};

export default DownloadButton;
