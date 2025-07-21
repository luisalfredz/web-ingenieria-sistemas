"use client";
import { Gazette } from "@/types/gazette";
import { CardHeader } from "./ui/card";
import { CalendarIcon, Eye } from "lucide-react";
import PdfPreviewer from "./PdfPreviewer";
import { formatDate } from "@/utils/formatDate";
import { motion } from "motion/react";
import CardCustom from "./CardCustom";
import { Badge } from "./ui/badge";
import CardTitleCustom from "./CardTitleCustom";
import CardDescriptionCustom from "./CardDescriptionCustom";

const cardVariants = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.4,
    },
  },
};

interface GazetteCardProps {
  data: Gazette;
}

const GazetteCard = ({ data }: GazetteCardProps) => {
  const basePdfURL = process.env.NEXT_PUBLIC_API_URL;

  return (
    <motion.div
      variants={cardVariants}
      whileHover={{ scale: 1.03 }}
      className="h-full" // Asegura que el motion.div tome toda la altura disponible
    >
      <CardCustom className="overflow-hidden transition-all duration-300 shadow-lg hover:shadow-xl group opacity-90 h-full flex flex-col">
        <a
          href={`${basePdfURL}/Gaceta/${data.gaceta_documento}`}
          target="_blank"
          rel="noopener noreferrer"
          className="block" // Asegura que el enlace no afecte el layout
        >
          <div className="relative w-full overflow-hidden h-60 flex-shrink-0">
            {" "}
            {/* Altura fija para la vista previa */}
            <PdfPreviewer
              url={`${basePdfURL}/Gaceta/${data.gaceta_documento}`}
            />
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity duration-300">
              <div className="flex flex-col items-center text-white">
                <Eye size={40} className="mb-2" />
                <span className="text-sm">Ver PDF</span>
              </div>
            </div>
          </div>
        </a>

        <CardHeader className="mt-0 flex-1 flex flex-col justify-between">
          {" "}
          {/* flex-1 para ocupar el espacio restante */}
          <div className="flex-1">
            {" "}
            {/* Contenedor principal del contenido */}
            <div className="flex mb-2">
              <Badge className="dark:text-secondary">{data.gaceta_tipo}</Badge>
            </div>
            <CardTitleCustom className="line-clamp-none">
              {" "}
              {/* Limita el título a 2 líneas */}
              {data.gaceta_titulo}
            </CardTitleCustom>
          </div>
          <CardDescriptionCustom className="mt-auto">
            {" "}
            {/* mt-auto empuja la fecha hacia abajo */}
            <CalendarIcon
              className="text-primary inline mr-1"
              width={17}
              height={17}
            />
            {formatDate(data.gaceta_fecha)}
          </CardDescriptionCustom>
        </CardHeader>
      </CardCustom>
    </motion.div>
  );
};

export default GazetteCard;
