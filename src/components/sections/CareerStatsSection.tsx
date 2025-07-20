import { motion } from "motion/react";
import Section from "../Section";
import SectionTitle from "../SectionTitle";
import { SectionProps } from "@/types/section.type";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
    },
  },
};

const statVariants = {
  hidden: { opacity: 0, scale: 0.5 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.6,
    },
  },
};

const CareerStatsSection = ({ id, bgBackground = false }: SectionProps) => {
  return (
    <Section id={id} bgBackground={bgBackground}>
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ margin: "-100px", once: true }}
        variants={containerVariants}
      >
        <motion.div variants={itemVariants} className="mb-8">
          <SectionTitle className="mx-auto">
            Nuestra Carrera en Números
          </SectionTitle>
        </motion.div>
        <motion.div className="grid md:grid-cols-4 gap-6 text-center">
          {[
            { value: "95%", label: "Empleabilidad" },
            { value: "+50", label: "Convenios Empresariales" },
            { value: "+1000", label: "Egresados Exitosos" },
            { value: "+20", label: "Años de Experiencia" },
          ].map((stat, index) => (
            <motion.div
              key={index}
              variants={statVariants}
              whileHover={{ scale: 1.1 }}
            >
              <p className="text-4xl font-bold text-primary mb-2">
                {stat.value}
              </p>
              <p className="text-gray-600 dark:text-gray-300">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </Section>
  );
};

export default CareerStatsSection;
