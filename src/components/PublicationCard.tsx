"use client";
import { useRef, useState } from "react";
import { CardHeader } from "./ui/card";
import { CalendarIcon, Eye } from "lucide-react";
import { Course } from "@/types/courses";
import { Event } from "@/types/event";
import { Call } from "@/types/calls";
import { Offer } from "@/types/academicOffer";
import { Publication } from "@/types/publication";
import { formatDate } from "@/utils/formatDate";
import PublicationDialog from "./PublicationDialog";
import { Badge } from "./ui/badge";
import { motion, useInView } from "framer-motion";
import CardCustom from "./CardCustom";
import CardTitleCustom from "./CardTitleCustom";
import CardDescriptionCustom from "./CardDescriptionCustom";
import Image from "next/image";

const itemAnimation = {
  hidden: {
    opacity: 0,
    y: 20,
    scale: 0.95,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      type: "spring",
      damping: 12,
      stiffness: 100,
    },
  },
};

export type CardItem = {
  title: string;
  etiqueta?: string;
  imagePath: string;
  date: string;
  fullData: Course | Event | Call | Offer | Publication;
  type: "course" | "seminar" | "event" | "call" | "offer" | "publication";
};

interface NewsCardProps {
  course?: Course;
  seminar?: Course;
  event?: Event;
  call?: Call;
  offer?: Offer;
  publication?: Publication;
}

const PublicationCard = ({
  course,
  seminar,
  event,
  call,
  offer,
  publication,
}: NewsCardProps) => {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const cardRef = useRef(null);
  const isInView = useInView(cardRef, { once: true, amount: 0.3 });

  // Determine which item to display
  let cardData: CardItem | null = null;
  const baseImgUrl = process.env.NEXT_PUBLIC_API_URL;

  if (course) {
    cardData = {
      title: course.det_titulo,
      imagePath: `${baseImgUrl}/Cursos/${course.det_img_portada}`,
      date: formatDate(course.det_fecha_ini),
      fullData: course,
      type: "course",
    };
  } else if (seminar) {
    cardData = {
      title: seminar.det_titulo,
      imagePath: `${baseImgUrl}/Cursos/${seminar.det_img_portada}`,
      date: formatDate(seminar.det_fecha_ini),
      fullData: seminar,
      type: "seminar",
    };
  } else if (event) {
    cardData = {
      title: event.evento_titulo,
      imagePath: `${baseImgUrl}/Eventos/${event.evento_imagen}`,
      date: formatDate(event.evento_fecha),
      fullData: event,
      type: "event",
      etiqueta: event.evento_tipo,
    };
  } else if (call) {
    cardData = {
      title: call.con_titulo,
      imagePath: `${baseImgUrl}/Convocatorias/${call.con_foto_portada}`,
      date: formatDate(call.con_fecha_inicio),
      fullData: call,
      type: "call",
      etiqueta: call.tipo_conv_comun.tipo_conv_comun_titulo,
    };
  } else if (offer) {
    cardData = {
      title: offer.ofertas_titulo,
      imagePath: `${baseImgUrl}/Carrera/OfertasAcademicas/${offer.ofertas_imagen}`,
      date: formatDate(offer.ofertas_fecha_creacion),
      fullData: offer,
      type: "offer",
    };
  } else if (publication) {
    cardData = {
      title: publication.publicaciones_titulo,
      imagePath: `${baseImgUrl}/Publicaciones/${publication.publicaciones_imagen}`,
      date: formatDate(publication.publicaciones_fecha),
      fullData: publication,
      type: "publication",
      etiqueta: publication.publicaciones_tipo,
    };
  }

  if (!cardData) return null;

  return (
    <>
      <motion.div
        ref={cardRef}
        variants={itemAnimation}
        initial="hidden"
        // Solo anima cuando este elemento específico está en vista
        animate={isInView ? "visible" : "hidden"}
        whileHover={{
          scale: 1.03,
          transition: { duration: 0.2 },
        }}
      >
        <CardCustom className="overflow-hidden transition-all duration-300 shadow-lg hover:shadow-xl group opacity-90 h-full">
          <a
            href={cardData.imagePath}
            target="_blank"
            rel="noopener noreferrer"
          >
            <div className="relative h-[25rem] overflow-hidden">
              <Image
                src={cardData.imagePath}
                alt={cardData.title}
                width={500}
                height={800}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity duration-300">
                <div className="flex flex-col items-center text-white">
                  <Eye size={40} className="mb-2" />
                  <span className="text-sm">Ver Imagen</span>
                </div>
              </div>
            </div>
          </a>
          <CardHeader className="mt-0">
            {cardData.etiqueta && (
              <div className="flex">
                <Badge className="dark:text-secondary">
                  {cardData.etiqueta}
                </Badge>
              </div>
            )}
            <CardTitleCustom
              className="cursor-pointer hover:text-primary"
              onClick={() => setIsDialogOpen(true)}
            >
              {cardData.title}
            </CardTitleCustom>
            <CardDescriptionCustom>
              <CalendarIcon
                className="text-primary inline my-auto mr-2"
                width={17}
                height={17}
              />
              {cardData.date}
            </CardDescriptionCustom>
          </CardHeader>
        </CardCustom>
      </motion.div>

      <PublicationDialog
        data={cardData}
        isDialogOpen={isDialogOpen}
        setIsDialogOpen={setIsDialogOpen}
      />
    </>
  );
};

export default PublicationCard;
