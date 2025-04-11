import { EyeIcon, FlagIcon, TargetIcon } from "lucide-react";
import Section from "../Section";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { InstitutionSectionProps } from "../../types/section.type";
import { motion } from "motion/react";
import SectionText from "../SectionText";
import { Skeleton } from "../ui/skeleton";
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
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
const MisionVisionSection = ({
  id,
  bgBackground = false,
  data,
  loading,
}: InstitutionSectionProps) => {
  if (loading) {
    return (
      <Section id={id} bgBackground={bgBackground}>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-4">
          {[...Array(3)].map((_, index) => (
            <Skeleton
              key={`skeleton-${index}`}
              className="h-[25rem] rounded-xl"
            />
          ))}
        </div>
      </Section>
    );
  }
  return (
    <Section id={id} bgBackground={bgBackground}>
      <motion.div
        className="grid grid-cols-1 lg:grid-cols-3 gap-5"
        initial="hidden"
        whileInView="visible"
        viewport={{ margin: "-100px", once: true }}
        variants={containerVariants}
      >
        <motion.div
          variants={cardVariants}
          whileHover={{ scale: 1.08 }}
          className="lg:my-auto lg:h-3/4 order-2 lg:order-none"
        >
          <Card className="h-full shadow-xl border-none opacity-90">
            <CardHeader>
              <CardTitle className="text-blue-100 lg:text-foreground flex">
                <EyeIcon className="w-6 h-6 mr-2" /> Visión
              </CardTitle>
            </CardHeader>
            <CardContent>
              <SectionText>{data?.institucion_vision}</SectionText>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div variants={cardVariants} whileHover={{ scale: 1.08 }}>
          <Card className="h-full shadow-xl bg-primary text-white lg:from-blue-950 lg:to-blue-900 opacity-90">
            <CardHeader>
              <CardTitle className="flex">
                <FlagIcon className="w-6 h-6 mr-2" /> Misión
              </CardTitle>
            </CardHeader>
            <CardContent>
              <SectionText className="text-gray-300 dark:text-gray-300">
                {data?.institucion_mision}
              </SectionText>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          variants={cardVariants}
          whileHover={{ scale: 1.08 }}
          className="lg:my-auto lg:h-3/4 order-3 lg:order-none"
        >
          <Card className="h-full shadow-xl border-none opacity-90">
            <CardHeader>
              <CardTitle className="flex">
                <TargetIcon className="w-6 h-6 mr-2" /> Objetivos
              </CardTitle>
            </CardHeader>
            <CardContent>
              <SectionText>{data?.institucion_objetivos}</SectionText>
            </CardContent>
          </Card>
        </motion.div>
      </motion.div>
    </Section>
  );
};

export default MisionVisionSection;
