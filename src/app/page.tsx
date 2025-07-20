"use client";
import Banner from "@/components/Banner";
import OffertsSection from "@/components/sections/OffertsSection";
import StudyPlanSection from "@/components/sections/StudyPlanSection";
import HorarioSection from "@/components/sections/HorarioSection";
import AcademicCalendarSection from "@/components/sections/AcademicCalendarSection";
import VirtualResourcesSection from "@/components/sections/VirtualResourcesSection";
import VideosSection from "@/components/sections/VideosSection";
import WelcomeSection from "@/components/sections/WelcomeSection";
import StudyBenefitsSection from "@/components/sections/StudyBenefitsSection";
import CareerStatsSection from "@/components/sections/CareerStatsSection";
import CallToActionSection from "@/components/sections/CallToActionSection";

const Home = () => {
  return (
    <>
      <Banner title="Ingeniería de Sistemas" />

      {/* seccion para las gaceta de la carrera */}
      <VirtualResourcesSection id="recursos-virtuales" noIcon />

      {/* Sección de Bienvenida */}
      <WelcomeSection id="bienvenida" bgBackground />

      {/* Sección ¿Por qué estudiar con nosotros? */}
      <StudyBenefitsSection id="beneficios" />

      {/* Sección de Estadísticas */}
      <CareerStatsSection id="estadisticas" bgBackground />

      {/* Nueva Sección de Videos */}
      <VideosSection id="videos" noIcon />

      <OffertsSection id="ofertas" noIcon bgBackground />

      <StudyPlanSection id="plan-estudios" noIcon />

      <HorarioSection id="horarios" noIcon bgBackground />

      <AcademicCalendarSection id="calendario" noIcon />

      {/* Sección CTA */}
      <CallToActionSection id="unete" bgBackground />
    </>
  );
};

export default Home;
