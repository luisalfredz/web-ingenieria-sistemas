import { motion } from "motion/react";
import Section from "../Section";
import SectionTitle from "../SectionTitle";
import Image from "next/image";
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

const cardVariants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.5,
    },
  },
};

const CallToActionSection = ({ id, bgBackground = false }: SectionProps) => {
  return (
    <Section id={id} bgBackground={bgBackground}>
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ margin: "-100px", once: true }}
        variants={containerVariants}
      >
        <motion.div
          variants={itemVariants}
          className="grid grid-cols-1 md:grid-cols-3 gap-4"
        >
          <div className="my-auto">
            <SectionTitle className="text-3xl mx-auto font-bold mb-4">
              ¿Listo para futuro?
            </SectionTitle>
            <p className="text-lg text-gray-600 dark:text-gray-300 mb-6">
              Únete a nuestra comunidad de futuros ingenieros de sistemas
            </p>
          </div>
          <motion.div
            variants={cardVariants}
            whileHover={{ y: -10 }}
            className="col-span-2"
          >
            <Image
              src={"/img/historia/_5.webp"}
              alt="comunidad"
              width={600}
              height={300}
              className="w-3/4 mx-auto shadown-xl rounded-lg"
            />
          </motion.div>
        </motion.div>
      </motion.div>
    </Section>
  );
};

export default CallToActionSection;
