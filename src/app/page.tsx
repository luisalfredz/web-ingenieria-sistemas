"use client";
import Banner from "@/components/Banner";
import OffertsSection from "@/components/sections/OffertsSection";
import StudyPlanSection from "@/components/sections/StudyPlanSection";
import VirtualResourcesSection from "@/components/sections/VirtualResourcesSection";
import VideosSection from "@/components/sections/VideosSection";
import WelcomeSection from "@/components/sections/WelcomeSection";
import StudyBenefitsSection from "@/components/sections/StudyBenefitsSection";
import CareerStatsSection from "@/components/sections/CareerStatsSection";
import CallToActionSection from "@/components/sections/CallToActionSection";
import GacetaSection from "@/components/sections/GazetteSection";

const Home = () => {
  return (
    <>
      <Banner title="Ingeniería de Sistemas" />

      {/* seccion para las gaceta de la carrera */}
      <VirtualResourcesSection id="recursos-virtuales" />

      {/* Sección de Bienvenida */}
      <WelcomeSection id="bienvenida" bgBackground />

      {/* Sección ¿Por qué estudiar con nosotros? */}
      <StudyBenefitsSection id="beneficios" />

      {/* Sección de Estadísticas */}
      <CareerStatsSection id="estadisticas" bgBackground />

      <GacetaSection id="gaceta" />

      <StudyPlanSection id="plan-estudios" bgBackground />

      <OffertsSection id="ofertas" />

      {/* Nueva Sección de Videos */}
      <VideosSection id="videos" bgBackground />

      {/* <AcademicCalendarSection id="calendario" /> */}

      {/* Sección CTA */}
      <CallToActionSection id="unete" />
    </>
  );
};

export default Home;
