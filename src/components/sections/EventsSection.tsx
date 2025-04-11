"use client";
import Section from "../Section";
import SectionTitle from "../SectionTitle";
import { EventSectionProps } from "../../types/section.type";
import { motion } from "motion/react";
import PublicationCard from "../PublicationCard";
import { useEvents } from "@/hooks/useEvents";
import { Skeleton } from "../ui/skeleton";
import SeeAll from "../SeeAll";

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
const maxItems = 8;

const EventsSection = ({
  id,
  bgBackground = false,
  type = "carrera",
}: EventSectionProps) => {
  const { events, postgrado, investigación, loading } = useEvents();
  let eventsData;
  if (type === "postgrado") {
    eventsData = postgrado;
  } else if (type === "instituto-investigación") {
    eventsData = investigación;
  } else if (type === "carrera") {
    eventsData = events;
  }

  if (loading) {
    return (
      <Section id={id} bgBackground={bgBackground}>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-4">
          {[...Array(maxItems)].map((_, index) => (
            <Skeleton
              key={`skeleton-${index}`}
              className="h-[20rem] rounded-xl"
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
        variants={sectionVariants}
      >
        <motion.div
          className="flex justify-between items-center mb-8"
          variants={headerVariants}
        >
          <SectionTitle>Eventos</SectionTitle>
          <SeeAll href="/noticias-eventos/eventos" />
        </motion.div>
        <motion.div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {eventsData &&
            eventsData.slice(0, maxItems).map((data, _index) => (
              <motion.div
                key={`eventos-${_index}`}
                variants={cardVariants}
                whileHover={{ scale: 1.03 }}
              >
                <PublicationCard event={data} />
              </motion.div>
            ))}
        </motion.div>
      </motion.div>
    </Section>
  );
};

export default EventsSection;
