import { Course } from "@/types/courses";
import { Institution } from "@/types/institution";

export interface SectionProps {
  id: string;
  bgBackground?: boolean;
  noIcon?: boolean;
  className?: string;
}

export interface InstitutionSectionProps extends SectionProps {
  id: string;
  bgBackground?: boolean;
  data: Institution | null;
  loading?: boolean;
}

// tipo para cursos y seminario
export interface CourseSectionProps extends SectionProps {
  id: string;
  bgBackground?: boolean;
  data: Course[] | null | undefined;
  loading?: boolean;
}

export interface PublicationSectionProps extends SectionProps {
  type?: "carrera" | "postgrado" | "instituto-investigación";
}

export interface GazetteSectionProps extends SectionProps {
  type?: "carrera" | "postgrado" | "instituto-investigación";
}

export interface EventSectionProps extends SectionProps {
  type?: "carrera" | "postgrado" | "instituto-investigación";
}
