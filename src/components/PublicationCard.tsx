import { useRef, useState } from "react";
import { Card, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { CalendarIcon } from "lucide-react";
import { Course } from "@/types/courses";
import { Event } from "@/types/event";
import { Call } from "@/types/calls";
import { Offer } from "@/types/academicOffer";
import { Publication } from "@/types/publication";
import { formatDate } from "@/utils/formatDate";
import PublicationDialog from "./PublicationDialog";
import { Badge } from "./ui/badge";
import { motion, useInView } from "framer-motion";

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
      <Card className="overflow-hidden transition-all duration-300 shadow-lg hover:shadow-xl group opacity-90 h-full">
        <div className="relative h-[25rem] overflow-hidden">
          <img
            src={cardData.imagePath}
            alt={cardData.title}
            width={500}
            height={800}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
        </div>
        <CardHeader className="mt-0">
          {cardData.etiqueta && (
            <div className="flex">
              <Badge>{cardData.etiqueta}</Badge>
            </div>
          )}
          <CardTitle
            className="uppercase text-lg line-clamp-2 cursor-pointer hover:text-primary"
            onClick={() => setIsDialogOpen(true)}
          >
            {cardData.title}
          </CardTitle>
          <CardDescription className="flex gap-1 items-center">
            <CalendarIcon className="h-4 w-4" />
            {cardData.date}
          </CardDescription>
        </CardHeader>
      </Card>
    </motion.div >

      <PublicationDialog
        data={cardData}
        isDialogOpen={isDialogOpen}
        setIsDialogOpen={setIsDialogOpen}
      />
    </>
  );
};

export default PublicationCard;
