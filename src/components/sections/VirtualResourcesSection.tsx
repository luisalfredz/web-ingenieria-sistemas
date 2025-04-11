"use client";
import Section from "../Section";
import { motion } from "motion/react";
import SectionTitle from "../SectionTitle";
import { Carousel, CarouselContent, CarouselItem } from "../ui/carousel";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../ui/card";
import Link from "next/link";
import { buttonVariants } from "../ui/button";
import { ArrowRightIcon } from "lucide-react";
import { useExternalLinks } from "@/hooks/useExternalLinks";
import Autoplay from "embla-carousel-autoplay";
import { SectionProps } from "../../types/section.type";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
};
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

const VirtualResourcesSection = ({
  id,
  bgBackground = false,
}: SectionProps) => {
  const { links: externalLinks } = useExternalLinks();

  return (
    <Section id={id} bgBackground={bgBackground}>
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ margin: "-100px", once: true }}
        variants={sectionVariants}
      >
        <motion.div className="mb-8" variants={headerVariants}>
          <SectionTitle>Recursos virtuales</SectionTitle>
        </motion.div>
        <motion.div
          className="flex flex-wrap gap-4 mt-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ margin: "-100px" }}
        >
          <Carousel
            plugins={[
              Autoplay({
                stopOnFocusIn: true,
                stopOnInteraction: true,
                playOnInit: true,
                delay: 2000,
              }),
            ]}
            className="w-full h-full"
          >
            <CarouselContent>
              {externalLinks?.map((data) => (
                <CarouselItem
                  key={`external-links-${data.ei_id}`}
                  className="basis-1/2 md:basis-1/4"
                >
                  <Card className="mx-auto transition-shadow duration-300 hover:shadow-lg opacity-80">
                    <CardHeader className="pb-1">
                      <CardTitle className="text-center">
                        {data.ei_nombre}
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="px-0">
                      <div className="relative overflow-hidden rounded-md h-48 flex">
                        <img
                          src={`${process.env.NEXT_PUBLIC_API_URL}/InstitucionUpea/LinksExternos/${data.ei_imagen}`}
                          alt={`Logo de ${data.ei_tipo}`}
                          className="object-contain transition-transform duration-300 hover:scale-105 m-auto"
                        />
                      </div>
                    </CardContent>
                    <CardFooter className="flex justify-center">
                      <Link
                        href={data.ei_link}
                        className={buttonVariants({
                          className: "font-bold",
                        })}
                        target="_blank"
                      >
                        Visitar ahora
                        <ArrowRightIcon className="ml-2 h-4 w-4" />
                      </Link>
                    </CardFooter>
                  </Card>
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>
        </motion.div>
      </motion.div>
    </Section>
  );
};

export default VirtualResourcesSection;
