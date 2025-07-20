import { motion } from "motion/react";
import Section from "../Section";
import SectionTitle from "../SectionTitle";
import { BookOpen, Laptop, Trophy, Users } from "lucide-react";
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

const StudyBenefitsSection = ({ id, bgBackground = false }: SectionProps) => {
  return (
    <Section id={id} bgBackground={bgBackground}>
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ margin: "-100px", once: true }}
        variants={containerVariants}
      >
        <motion.div variants={itemVariants} className="mb-8">
          <SectionTitle>¿Por qué estudiar con nosotros?</SectionTitle>
        </motion.div>
        <motion.div className="grid md:grid-cols-2 gap-8">
          {[
            {
              icon: (
                <Trophy className="w-8 h-8 text-yellow-500 flex-shrink-0" />
              ),
              title: "Acreditación",
              description:
                "La carrera de Ingenieria de Sistema esta acreditada ante el Consejo Edicativo Boliviano (CEUB)",
            },
            {
              icon: <Users className="w-8 h-8 text-green-500 flex-shrink-0" />,
              title: "Docentes Expertos",
              description:
                "Aprende de profesionales con amplia experiencia en la industria tecnológica.",
            },
            {
              icon: (
                <BookOpen className="w-8 h-8 text-purple-500 flex-shrink-0" />
              ),
              title: "Plan de Estudios Actualizado",
              description:
                "Currícula alineada con las últimas tendencias tecnológicas y demandas del mercado.",
            },
            {
              icon: <Laptop className="w-8 h-8 text-blue-500 flex-shrink-0" />,
              title: "Laboratorios Modernos",
              description:
                "Acceso a equipamiento y software de última generación para tu formación práctica.",
            },
          ].map((item, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="flex items-start gap-4"
              whileHover={{ x: 10 }}
            >
              {item.icon}
              <div>
                <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                <p className="text-gray-600 dark:text-gray-300">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </Section>
  );
};

export default StudyBenefitsSection;
