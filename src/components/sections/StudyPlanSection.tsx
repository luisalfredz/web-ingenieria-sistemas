"use client";
import PdfPreviewer from "../PdfPreviewer";
import Section from "../Section";
import { motion } from "motion/react";
import SectionTitle from "../SectionTitle";
import SectionText from "../SectionText";
import DownloadButton from "../DownloadButton";
import { SectionProps } from "../../types/section.type";
import { Eye, FileText } from "lucide-react";
import CardCustom from "../CardCustom";
import { CardContent, CardFooter, CardHeader } from "../ui/card";
import { useInstitutionData } from "@/hooks/useInstitutionData";
import LoadingSection from "../LoadingSections";

const sectionVariants = {
  hidden: { opacity: 0, x: -50 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.6,
    },
  },
};

// Función para validar el tipo de archivo
const getFileType = (path: string): 'pdf' | 'image' | 'unknown' => {
  if (!path) return 'unknown';
  
  const extension = path.toLowerCase().split('.').pop();
  
  if (extension === 'pdf') {
    return 'pdf';
  }
  
  if (['jpg', 'jpeg', 'png', 'gif', 'bmp', 'webp', 'svg'].includes(extension || '')) {
    return 'image';
  }
  
  return 'unknown';
};

// Componente para previsualizar imágenes
const ImagePreviewer = ({ url, alt = "Vista previa" }: { url: string; alt?: string }) => (
  <div className="w-full h-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center">
    <img
      src={url}
      alt={alt}
      className="max-w-full max-h-full object-contain"
      onError={(e) => {
        // Fallback si la imagen no carga
        const target = e.target as HTMLImageElement;
        target.style.display = 'none';
        const parent = target.parentElement;
        if (parent) {
          parent.innerHTML = `
            <div class="flex flex-col items-center justify-center text-gray-500 dark:text-gray-400">
              <svg class="w-12 h-12 mb-2" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" clip-rule="evenodd" />
              </svg>
              <p class="text-sm">No se pudo cargar la imagen</p>
            </div>
          `;
        }
      }}
    />
  </div>
);

// Componente para archivos no soportados
const UnsupportedFilePreviewer = () => (
  <div className="w-full h-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center">
    <div className="flex flex-col items-center justify-center text-gray-500 dark:text-gray-400">
      <FileText className="w-12 h-12 mb-2" />
      <p className="text-sm">Vista previa no disponible</p>
      <p className="text-xs">Haz clic para descargar</p>
    </div>
  </div>
);

// Componente principal del previsualizador
const DocumentPreviewer = ({ url }: { url: string }) => {
  const fileType = getFileType(url);
  
  switch (fileType) {
    case 'pdf':
      return <PdfPreviewer url={url} />;
    case 'image':
      return <ImagePreviewer url={url} alt="Plan de Estudios" />;
    default:
      return <UnsupportedFilePreviewer />;
  }
};

const StudyPlanSection = ({ id, bgBackground = false }: SectionProps) => {
  const { institutionData, loading } = useInstitutionData();
  
  if (loading) {
    return <LoadingSection id={"id"} bgBackground={bgBackground} />;
  }
  
  const pathDocument = institutionData?.institucion_organigrama
    ? `${process.env.NEXT_PUBLIC_API_URL}/InstitucionUpea/${institutionData.institucion_organigrama}`
    : "/docs/plan-academico.pdf";
  
  const fileType = getFileType(pathDocument);
  
  return (
    <Section id={id} bgBackground={bgBackground}>
      <motion.div
        className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-0"
        initial="hidden"
        whileInView="visible"
        viewport={{ margin: "-100px", once: true }}
        variants={sectionVariants}
      >
        <motion.div
          className="w-full md:w-[70%] mx-auto order-3 md:order-none overflow-hidden transition-all duration-300 shadow-lg hover:shadow-xl group opacity-90 h-full flex flex-col"
          whileHover={{ scale: 1.02 }}
        >
          {pathDocument && (
            <a
              href={pathDocument}
              target="_blank"
              rel="noopener noreferrer"
              className="relative w-full my-auto overflow-hidden min-h-[300px] md:min-h-[400px]"
            >
              <DocumentPreviewer url={pathDocument} />
              
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity duration-300">
                <div className="flex flex-col items-center text-white">
                  <Eye size={40} className="mb-2" />
                  {fileType === 'pdf' && <span className="text-sm">Ver PDF</span>}
                  {fileType === 'image' && <span className="text-sm">Ver Imagen</span>}
                  {fileType === 'unknown' && <span className="text-sm">Descargar</span>}
                </div>
              </div>
            </a>
          )}
        </motion.div>
        
        <motion.div
          className="flex flex-col gap-5 justify-center"
          whileHover={{ scale: 1.02 }}
        >
          <CardCustom>
            <CardHeader>
              <SectionTitle className="mb-0">Plan de Estudios</SectionTitle>
            </CardHeader>
            <CardContent>
              <SectionText>
                La estructura curricular de la carrera está diseñada para
                proporcionar una base sólida en los conocimientos esenciales del
                área, al mismo tiempo que ofrece rutas de especialización según
                los intereses del estudiante. A través de una combinación de
                asignaturas obligatorias y electivas, se promueve el desarrollo
                de habilidades técnicas, analíticas y profesionales. El
                contenido del plan se renueva periódicamente para garantizar su
                pertinencia frente a los cambios tecnológicos y las exigencias
                del mercado laboral.
              </SectionText>
            </CardContent>
            <CardFooter className="flex justify-center">
              {pathDocument && (
                <DownloadButton 
                  href={pathDocument}
                  // Opcional: personalizar texto según el tipo
                  // className={fileType === 'image' ? 'bg-blue-600' : ''}
                />
              )}
            </CardFooter>
          </CardCustom>
        </motion.div>
      </motion.div>
    </Section>
  );
};

export default StudyPlanSection;