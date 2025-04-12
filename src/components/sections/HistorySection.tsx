"use client";
import { InstitutionSectionProps } from "../../types/section.type";
import { motion } from "motion/react";
import SectionTitle from "../SectionTitle";
import SectionText from "../SectionText";
import { Carousel, CarouselContent, CarouselItem } from "../ui/carousel";
import Autoplay from "embla-carousel-autoplay";
import Image from "next/image";
import Section from "../Section";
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

const historia = [
  {
    urlImage: "/img/historia/_1.webp",
  },
  {
    urlImage: "/img/historia/_2.webp",
  },
  {
    urlImage: "/img/historia/_3.webp",
  },
  {
    urlImage: "/img/historia/_4.webp",
  },
  {
    urlImage: "/img/historia/_5.webp",
  },
];
const HistorySection = ({
  id,
  bgBackground = false,
  data,
  loading,
}: InstitutionSectionProps) => {
  if (loading) {
    return (
      <Section id={id} bgBackground={bgBackground}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
          {[...Array(2)].map((_, index) => (
            <Skeleton
              key={`skeleton-${index}`}
              className="h-[28rem] rounded-xl"
            />
          ))}
        </div>
      </Section>
    );
  }

  return (
    <Section id={id} bgBackground={bgBackground}>
      <motion.div
        className="grid grid-cols-1 lg:grid-cols-2 gap-5"
        initial="hidden"
        whileInView="visible"
        viewport={{ margin: "-100px", once: true }}
        variants={containerVariants}
      >
        <motion.div
          className="flex flex-col gap-5 justify-center bg-background opacity-85"
          variants={textVariants}
        >
          <SectionTitle>Histora de la carrera</SectionTitle>
          <SectionText>{data?.institucion_historia}</SectionText>
        </motion.div>
        <motion.div variants={cardVariants} className="w-full h-full">
          <Carousel
            plugins={[
              Autoplay({
                delay: 3000,
              }),
            ]}
            className="w-full h-full"
          >
            <CarouselContent>
              {historia.map((data, index) => (
                <CarouselItem key={index} className="rounded-xl w-full">
                  <Image
                    src={data.urlImage}
                    alt=""
                    width={1000}
                    height={3000}
                    className="w-full h-[20rem] lg:h-[40rem] object-cover rounded-xl"
                    priority
                  />
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>
        </motion.div>
      </motion.div>
    </Section>
  );
};

export default HistorySection;
