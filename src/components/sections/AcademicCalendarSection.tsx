"use client";
import Image from "next/image";
import Section from "../Section";
import { motion } from "motion/react";
import SectionTitle from "../SectionTitle";
import SectionText from "../SectionText";
import DownloadButton from "../DownloadButton";
import { SectionProps } from "../../types/section.type";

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

const AcademicCalendarSection = ({
  id,
  bgBackground = false,
}: SectionProps) => {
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
          className="flex items-center justify-center order-3 md:order-none"
          whileHover={{ scale: 1.05 }}
        >
          <Image
            src="/img/informacion-academica/calendario.jpg"
            width={350}
            height={200}
            alt="calendario academico"
          />
        </motion.div>
        <motion.div
          className="flex flex-col gap-5 justify-center"
          variants={sectionVariants}
        >
          <SectionTitle> Calendario academico</SectionTitle>
          <SectionText>
            El calendario académico de la Universidad Pública de El Alto está
            diseñado para ofrecer a los estudiantes una estructura clara de
            fechas importantes, como el inicio y finalización de semestres,
            períodos de inscripción, exámenes parciales y finales, vacaciones y
            otros eventos relevantes. Los calendarios se publican con
            anticipación para que los estudiantes puedan planificar sus
            actividades académicas con tiempo suficiente.
          </SectionText>
          <div className="flex">
            <DownloadButton
              href={"/img/informacion-academica/calendario.jpg"}
            />
          </div>
        </motion.div>
      </motion.div>
    </Section>
  );
};

export default AcademicCalendarSection;
