"use client";
import PublicationCard from "@/components/PublicationCard";
import Section from "@/components/Section";
import SectionTitle from "@/components/SectionTitle";
import { useCalls } from "@/hooks/useCalls";
import { motion } from "framer-motion";
import { useRef } from "react";


const Convocatorias = () => {
  const { calls } = useCalls();
  const sectionRef = useRef(null);


  return (
    <>
      <Section ref={sectionRef}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
        >
          <SectionTitle>Convocatorias</SectionTitle>
        </motion.div>

        <div className="grid grid-cols-1 md:cols-2 lg:grid-cols-4 mt-8 gap-6">
          {calls &&
            calls.map((data, _index) => (
              <PublicationCard
                key={`evento-${_index}`}
                call={data}
              />
            ))}
        </div>
      </Section>
    </>
  );
};

export default Convocatorias;