import { CalendarIcon } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "./ui/dialog";
import { CardItem } from "./PublicationCard";
import { Course } from "@/types/courses";
import { Event } from "@/types/event";
import { Call } from "@/types/calls";
import { formatDate } from "@/utils/formatDate";
import { Dispatch, SetStateAction } from "react";
import parse from "html-react-parser";
import { Offer } from "@/types/academicOffer";
import { Publication } from "@/types/publication";
import DownloadButton from "./DownloadButton";

// Mapa de renderizadores de contenido según tipo
const contentRenderers = {
  course: (data: Course) => (
    <div className="flex flex-col">
      <div className="mb-6">{parse(data.det_descripcion)}</div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="border p-4 rounded-lg">
          <h4 className="uppercase text-lg font-bold mb-3 border-b pb-2">
            Información
          </h4>
          <div className="space-y-3">
            <div>
              <h4 className="font-semibold uppercase">Modalidad:</h4>
              <p>{data.det_modalidad}</p>
            </div>
            <div>
              <h4 className="font-semibold uppercase">Lugar:</h4>
              <p>{data.det_lugar_curso}</p>
            </div>
            <div>
              <h4 className="font-semibold uppercase">Carga horaria:</h4>
              <p>{data.det_carga_horaria}</p>
            </div>
          </div>
        </div>

        <div className="border p-4 rounded-lg">
          <h3 className="uppercase text-lg font-bold mb-3 border-b pb-2">
            Fechas y horarios
          </h3>
          <div className="space-y-3">
            <div>
              <h4 className="font-semibold uppercase">Inicio:</h4>
              <p>{formatDate(data.det_fecha_ini)}</p>
            </div>
            <div>
              <h4 className="font-semibold uppercase">Finalización:</h4>
              <p>{formatDate(data.det_fecha_fin)}</p>
            </div>
            <div>
              <h4 className="font-semibold uppercase">Hora de inicio:</h4>
              <p>{data.det_hora_ini}</p>
            </div>
          </div>
        </div>

        <div className="border p-4 rounded-lg col-span-1 md:col-span-2">
          <h3 className="text-lg font-bold mb-3 border-b pb-2">Costos</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-3  rounded shadow-sm">
              <h4 className="uppercase">Estudiantes:</h4>
              <p className="text-lg font-bold">{data.det_costo} Bs.</p>
            </div>
            <div className="p-3 rounded shadow-sm">
              <h4 className="uppercase">Externos:</h4>
              <p className="text-lg font-bold">{data.det_costo_ext} Bs.</p>
            </div>
            <div className="p-3 rounded shadow-sm">
              <h4 className="uppercase">Profesionales:</h4>
              <p className="text-lg font-bold">{data.det_costo_profe} Bs.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  ),
  seminar: (data: Course) => (
    <div className="flex flex-col">
      <div className="mb-6">{parse(data.det_descripcion)}</div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="border p-4 rounded-lg">
          <h4 className="uppercase text-lg font-bold mb-3 border-b pb-2">
            Información
          </h4>
          <div className="space-y-3">
            <div>
              <h4 className="font-semibold uppercase">Modalidad:</h4>
              <p>{data.det_modalidad}</p>
            </div>
            <div>
              <h4 className="font-semibold uppercase">Lugar:</h4>
              <p>{data.det_lugar_curso}</p>
            </div>
            <div>
              <h4 className="font-semibold uppercase">Carga horaria:</h4>
              <p>{data.det_carga_horaria}</p>
            </div>
          </div>
        </div>

        <div className="border p-4 rounded-lg">
          <h3 className="uppercase text-lg font-bold mb-3 border-b pb-2">
            Fechas y horarios
          </h3>
          <div className="space-y-3">
            <div>
              <h4 className="font-semibold uppercase">Inicio:</h4>
              <p>{formatDate(data.det_fecha_ini)}</p>
            </div>
            <div>
              <h4 className="font-semibold uppercase">Finalización:</h4>
              <p>{formatDate(data.det_fecha_fin)}</p>
            </div>
            <div>
              <h4 className="font-semibold uppercase">Hora de inicio:</h4>
              <p>{data.det_hora_ini}</p>
            </div>
          </div>
        </div>

        <div className="border p-4 rounded-lg col-span-1 md:col-span-2">
          <h3 className="text-lg font-bold mb-3 border-b pb-2">Costos</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-3  rounded shadow-sm">
              <h4 className="uppercase">Estudiantes:</h4>
              <p className="text-lg font-bold">{data.det_costo} Bs.</p>
            </div>
            <div className="p-3 rounded shadow-sm">
              <h4 className="uppercase">Externos:</h4>
              <p className="text-lg font-bold">{data.det_costo_ext} Bs.</p>
            </div>
            <div className="p-3 rounded shadow-sm">
              <h4 className="uppercase">Profesionales:</h4>
              <p className="text-lg font-bold">{data.det_costo_profe} Bs.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  ),
  event: (data: Event) => (
    <div className="flex flex-col space-y-6">
      {/* Descripción del evento */}
      <div>{parse(data.evento_descripcion)}</div>

      {/* Información y Fechas */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Bloque de Información */}
        <div className="shadow-sm border p-5 rounded-lg">
          <h3 className="text-lg font-bold uppercase mb-4 border-b pb-2">
            Información
          </h3>
          <div className="space-y-4">
            <div>
              <h4 className="font-semibold uppercase mb-1">Lugar:</h4>
              <p>{data.evento_lugar}</p>
            </div>

            {/* Puedes agregar más información aquí si es necesario */}
          </div>
        </div>

        {/* Bloque de Fechas y Horarios */}
        <div className="shadow-sm border p-5 rounded-lg">
          <h3 className="text-lg font-bold uppercase mb-4 border-b pb-2">
            Fechas y horarios
          </h3>
          <div className="space-y-4">
            <div>
              <h4 className="font-semibold uppercase mb-1">Inicio:</h4>
              <p>{formatDate(data.evento_fecha)}</p>
            </div>
            <div>
              <h4 className="font-semibold uppercase mb-1">Hora de inicio:</h4>
              <p>{data.evento_hora}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  ),

  call: (data: Call) => (
    <div className="flex flex-col">
      <div className="mb-6">{parse(data.con_descripcion)}</div>

      <div className="border p-4 rounded-lg">
        <h3 className="uppercase text-lg font-bold mb-3 border-b pb-2">
          Fechas y horarios
        </h3>
        <div className="space-y-3">
          <div>
            <h4 className="font-semibold uppercase">Inicio:</h4>
            <p>{formatDate(data.con_fecha_inicio)}</p>
          </div>
          <div>
            <h4 className="font-semibold uppercase">Finalización:</h4>
            <p>{formatDate(data.con_fecha_fin)}</p>
          </div>
        </div>
      </div>
    </div>
  ),
  offer: (data: Offer) => (
    <div className="flex flex-col space-y-6">
      {/* Descripción de la oferta */}
      <div className="mb-6">{parse(data.ofertas_descripcion)}</div>

      {/* Fechas y horarios */}
      <div className="border p-5 rounded-lg shadow-sm">
        <h3 className="uppercase text-lg font-bold mb-4 border-b pb-2">
          Fechas y horarios
        </h3>
        <div className="space-y-4">
          <div>
            <h4 className="font-semibold uppercase mb-1">Inicio:</h4>
            <p>{formatDate(data.ofertas_inscripciones_ini)}</p>
          </div>
          <div>
            <h4 className="font-semibold uppercase mb-1">Finalización:</h4>
            <p>{formatDate(data.ofertas_inscripciones_fin)}</p>
          </div>
          <div>
            <h4 className="font-semibold uppercase mb-1">Examen:</h4>
            <p>{formatDate(data.ofertas_fecha_examen)}</p>
          </div>
        </div>
      </div>

      {/* Referencias */}
      <div className="border p-5 rounded-lg shadow-sm col-span-1 md:col-span-2">
        <h3 className="text-lg font-bold mb-4 border-b pb-2">Referencias</h3>
        <p className="text-lg font-bold">{data.ofertas_referencia}</p>
      </div>
    </div>
  ),

  publication: (data: Publication) => (
    <div className="flex flex-col space-y-6">
      {/* Descripción del evento */}
      <div>{parse(data.publicaciones_descripcion)}</div>
      <div>
        <h4 className="font-semibold uppercase mb-1">Fecha:</h4>
        <p>{formatDate(data.publicaciones_fecha)}</p>
      </div>
    </div>
  ),
};

interface PublicationDialogProps {
  data: CardItem;
  isDialogOpen: boolean;
  setIsDialogOpen: Dispatch<SetStateAction<boolean>>;
}

const PublicationDialog = ({
  data,
  isDialogOpen,
  setIsDialogOpen,
}: PublicationDialogProps) => {
  // Renderiza el contenido según el tipo
  const renderContent = () => {
    if (!data) return null;

    const renderer =
      contentRenderers[data.type as keyof typeof contentRenderers];
    if (renderer) {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      return renderer(data.fullData as any);
    }

    return <p>Detalles no disponibles</p>;
  };

  return (
    <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
      <DialogContent className="max-w-[95%] md:max-w-[80%] xxl:max-w-[50%] max-h-[90vh] overflow-y-auto z-[99999]">
        <DialogHeader>
          <DialogTitle className="text-xl">{data.title}</DialogTitle>
          <DialogDescription className="flex items-center gap-1">
            <CalendarIcon className="h-4 w-4" />
            {data.date}
          </DialogDescription>
        </DialogHeader>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div className="max-h-[70vh]">
            <img
              src={data.imagePath}
              alt={data.title}
              className="w-full h-full object-cover"
            />
          </div>
          {renderContent()}

          <DownloadButton href={data.imagePath} />
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default PublicationDialog;
