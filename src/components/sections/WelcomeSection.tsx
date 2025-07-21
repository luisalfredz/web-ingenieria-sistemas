import Section from "../Section";
import { motion } from "motion/react";
import SectionTitle from "../SectionTitle";
import { BrainCircuit, Code2 } from "lucide-react";
import { SectionProps } from "@/types/section.type";
import CardCustom from "../CardCustom";
import CardTitleCustom from "../CardTitleCustom";
import CardDescriptionCustom from "../CardDescriptionCustom";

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

const WelcomeSection = ({ id, bgBackground = false }: SectionProps) => {
  return (
    <Section id={id} bgBackground={bgBackground}>
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ margin: "-100px", once: true }}
        variants={containerVariants}
      >
        <motion.div variants={itemVariants} className="mb-4">
          <SectionTitle>Forma tu futuro en el mundo digital</SectionTitle>
        </motion.div>
        <motion.p
          variants={itemVariants}
          className="text-lg text-gray-600 dark:text-gray-300 mb-6"
        >
          La carrera de Ingeniería de Sistemas te prepara para liderar la
          transformación digital y desarrollar soluciones tecnológicas
          innovadoras que impacten en la sociedad.
        </motion.p>
        <motion.div className="grid md:grid-cols-2 gap-6">
          {[
            {
              icon: <Code2 className="w-12 h-12 mb-4 text-primary" />,
              title: "Informática y Telecomunicaciones",
              description:
                "Domina el desarrollo de software, aplicaciones web/móviles y la gestión de infraestructuras de redes con tecnologías de vanguardia. Aprenderás arquitectura de sistemas, ciberseguridad y protocolos de comunicación para crear soluciones tecnológicas innovadoras que respondan a los desafíos del mundo digital actual.",
            },
            {
              icon: <BrainCircuit className="w-12 h-12 mb-4 text-primary" />,
              title: "Control y Automatización",
              description:
                "Especialízate en el diseño de sistemas inteligentes que revolucionan industrias mediante inteligencia artificial y robótica avanzada. Desarrollarás competencias en análisis de datos, algoritmos predictivos y sistemas de control para liderar proyectos de automatización industrial y transformación digital.",
            },
          ].map((item, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              whileHover={{ scale: 1.05 }}
            >
              <CardCustom className="p-6 rounded-lg shadow-lg">
                {item.icon}
                <CardTitleCustom className="">
                  {item.title}
                </CardTitleCustom>
                <CardDescriptionCustom className="normal-case text-md">
                  {item.description}
                </CardDescriptionCustom>
              </CardCustom>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </Section>
  );
};

export default WelcomeSection;
