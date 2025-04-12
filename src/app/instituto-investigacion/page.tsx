"use client";
import Banner from "@/components/Banner";
import PublicationCard from "@/components/PublicationCard";
import Section from "@/components/Section";
import SectionTitle from "@/components/SectionTitle";
import { usePublication } from "@/hooks/usePublications";
import { motion } from "motion/react";

const sectionVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};
// Variantes para los elementos de encabezado
const headerVariants = {
  hidden: { opacity: 0, y: -20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
    },
  },
};

// Variantes para las tarjetas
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

const InstitutoInvestigacion = () => {
  const { investigacion } = usePublication();
  return (
    <>
      <Banner title="Instituto de Investigación" />

      <Section id="publicaciones-investigacion" bgBackground>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ margin: "-100px", once: true }}
          variants={sectionVariants}
        >
          <motion.div
            className="flex justify-between items-center mb-8"
            variants={headerVariants}
          >
            <SectionTitle>Publicaciones</SectionTitle>
            {/* <SeeAll href="/noticias-eventos/publicaciones/" /> */}
          </motion.div>
          <motion.div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {investigacion &&
              investigacion.map((data, _index) => (
                <motion.div
                  key={`comunicados-${_index}`}
                  variants={cardVariants}
                  whileHover={{ scale: 1.03 }}
                >
                  <PublicationCard publication={data} />
                </motion.div>
              ))}
          </motion.div>
        </motion.div>
      </Section>
    </>
  );
};

export default InstitutoInvestigacion;
