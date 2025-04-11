"use client";
import Section from "../Section";
import SectionTitle from "../SectionTitle";
import { Card, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { InstitutionSectionProps } from "../../types/section.type";
import { motion } from "motion/react";
import { Skeleton } from "../ui/skeleton";
import Image from "next/image";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
};
const textVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
    },
  },
};

// const cardVariants = {
//   hidden: { opacity: 0, scale: 0.8 },
//   visible: {
//     opacity: 1,
//     scale: 1,
//     transition: {
//       duration: 0.5,
//     },
//   },
// };
const AuthoritySection = ({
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
        initial="hidden"
        whileInView="visible"
        viewport={{ margin: "-100px", once: true }}
        variants={containerVariants}
      >
        <motion.div variants={textVariants}>
          <SectionTitle>Autoridades</SectionTitle>
        </motion.div>
        <motion.div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-5">
          {data?.autoridad.map((data, _index) => (
            <Card
              key={`autoridad-${_index}`}
              className="overflow-hidden transition-all duration-300 hover:shadow-lg group opacity-90"
            >
              <div className="relative h-[25rem] overflow-hidden">
                {/* <img
                    src={`${process.env.NEXT_PUBLIC_API_URL}/InstitucionUpea/Autoridad/${data.foto_autoridad}`}
                    alt={`Fotografía del ${data.nombre_autoridad}`}
                    width={500}
                    height={300}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  /> */}
                <Image
                  src={`/img/autoridades/${data.foto_autoridad}`}
                  alt={data.nombre_autoridad}
                  width={1000}
                  height={1000}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <CardHeader className="text-center">
                <CardTitle className="text-xl font-bold">
                  {data.nombre_autoridad}
                </CardTitle>
                <CardDescription className="font-medium">
                  {data.cargo_autoridad}
                </CardDescription>
              </CardHeader>
            </Card>
          ))}
        </motion.div>
      </motion.div>
    </Section>
  );
};

export default AuthoritySection;
