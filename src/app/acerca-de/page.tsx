"use client";
import Banner from "@/components/Banner";
import HistorySection from "@/components/sections/HistorySection";
import AuthoritySection from "@/components/sections/AuthoritySection";
import MisionVisionSection from "@/components/sections/MisionVisionSection";
import { institutionData } from "@/mocks/institucion";

const AcercaDe = () => {
  // const { institionData, loading } = useInstitutionData();

  return (
    <>
      <Banner title="Acerca de la Carrera" />

      {/* seccion para la historia */}
      <HistorySection 
      id="historia" 
      data={institutionData} 
      // loading={loading} 
      />

      {/* Seccion para la mision vision y objetivos */}
      <MisionVisionSection
        id="mision-vision"
        data={institutionData}
        bgBackground
        // loading={loading}
      />

      {/* Seccion para las autoridades */}
      <AuthoritySection
        id="autoridades"
        data={institutionData}
        // loading={loading}
      />


    </>
  );
};

export default AcercaDe;
