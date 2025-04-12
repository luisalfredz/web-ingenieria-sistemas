"use client";
import Banner from "@/components/Banner";
import Section from "@/components/Section";
import { Card, CardDescription, CardTitle } from "@/components/ui/card";
import { useVideos } from "@/hooks/useVideos";
import {
  Code2,
  BookOpen,
  Users,
  Laptop,
  Trophy,
  BrainCircuit,
} from "lucide-react";
import { motion } from "motion/react";
import CardVideo from "@/components/CardVideo";
import SectionTitle from "@/components/SectionTitle";
import OffertsSection from "@/components/sections/OffertsSection";
import SeeAll from "@/components/SeeAll";
import Image from "next/image";
import StudyPlanSection from "@/components/sections/StudyPlanSection";
import HorarioSection from "@/components/sections/HorarioSection";
import AcademicCalendarSection from "@/components/sections/AcademicCalendarSection";
import VirtualResourcesSection from "@/components/sections/VirtualResourcesSection";

const Home = () => {
  const { videos } = useVideos();

  // Animation variants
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

  const statVariants = {
    hidden: { opacity: 0, scale: 0.5 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.6,
      },
    },
  };

  return (
    <>
      <Banner title="Ingeniería de Sistemas" />

      {/* seccion para las gaceta de la carrera */}
      <VirtualResourcesSection id="recursos-virtuales" noIcon />

      {/* Sección de Bienvenida */}
      <Section bgBackground>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ margin: "-100px", once: true }}
          variants={containerVariants}
        >
          <motion.div variants={itemVariants} className="mb-4">
            <SectionTitle noIcon>
              Forma tu futuro en el mundo digital
            </SectionTitle>
          </motion.div>
          <motion.p
            variants={itemVariants}
            className="text-lg text-gray-600 dark:text-gray-300 mb-6"
          >
            La carrera de Ingeniería de Sistemas te prepara para liderar la
            transformación digital y desarrollar soluciones tecnológicas
            innovadoras que impacten en la sociedad.
          </motion.p>
          <motion.div className="grid md:grid-cols-2 gap-6">
            {[
              {
                icon: <Code2 className="w-12 h-12 mb-4 text-primary" />,
                title: "Informática y Telecomunicaciones",
                description:
                  "Domina el desarrollo de software, aplicaciones web/móviles y la gestión de infraestructuras de redes con tecnologías de vanguardia. Aprenderás arquitectura de sistemas, ciberseguridad y protocolos de comunicación para crear soluciones tecnológicas innovadoras que respondan a los desafíos del mundo digital actual.",
              },
              {
                icon: <BrainCircuit className="w-12 h-12 mb-4 text-primary" />,
                title: "Control y Automatización",
                description:
                  "Especialízate en el diseño de sistemas inteligentes que revolucionan industrias mediante inteligencia artificial y robótica avanzada. Desarrollarás competencias en análisis de datos, algoritmos predictivos y sistemas de control para liderar proyectos de automatización industrial y transformación digital.",
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                variants={cardVariants}
                whileHover={{ scale: 1.05 }}
              >
                <Card className="p-6 rounded-lg shadow-lg">
                  {item.icon}
                  <CardTitle className="text-lg 2xl:text-xl font-semibold mb-2">
                    {item.title}
                  </CardTitle>
                  <CardDescription className="leading-loose 2xl:text-lg">
                    {item.description}
                  </CardDescription>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </Section>

      {/* Sección ¿Por qué estudiar con nosotros? */}
      <Section>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ margin: "-100px", once: true }}
          variants={containerVariants}
        >
          <motion.div variants={itemVariants} className="mb-8">
            <SectionTitle noIcon>¿Por qué estudiar con nosotros?</SectionTitle>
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
                icon: (
                  <Users className="w-8 h-8 text-green-500 flex-shrink-0" />
                ),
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
                icon: (
                  <Laptop className="w-8 h-8 text-blue-500 flex-shrink-0" />
                ),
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

      {/* Sección de Estadísticas */}
      <Section bgBackground>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ margin: "-100px", once: true }}
          variants={containerVariants}
        >
          <motion.div variants={itemVariants} className="mb-8">
            <SectionTitle noIcon className="mx-auto">
              Nuestra Carrera en Números
            </SectionTitle>
          </motion.div>
          <motion.div className="grid md:grid-cols-4 gap-6 text-center">
            {[
              { value: "95%", label: "Empleabilidad" },
              { value: "+50", label: "Convenios Empresariales" },
              { value: "+1000", label: "Egresados Exitosos" },
              { value: "+20", label: "Años de Experiencia" },
            ].map((stat, index) => (
              <motion.div
                key={index}
                variants={statVariants}
                whileHover={{ scale: 1.1 }}
              >
                <p className="text-4xl font-bold text-primary mb-2">
                  {stat.value}
                </p>
                <p className="text-gray-600 dark:text-gray-300">{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </Section>

      {/* Nueva Sección de Videos */}
      <Section>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ margin: "-100px", once: true }}
          variants={containerVariants}
        >
          <div
            className={`flex items-center mb-8 ${videos && videos?.length > 3
              ? "justify-between"
              : "justify-center md:justify-start"
              }`}
          >
            <motion.div variants={itemVariants}>
              <SectionTitle noIcon>Videos Destacados</SectionTitle>
            </motion.div>
            {videos && videos?.length > 3 && (
              <SeeAll href="/noticias-comunicados/videos/" />
            )}
          </div>
          <motion.div className="grid md:grid-cols-3 gap-6">
            {videos?.slice(0, 3).map((video, _index) => (
              <motion.div
                key={`video-${_index}`}
                variants={cardVariants}
                whileHover={{ y: -10 }}
              >
                <CardVideo video={video} />
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </Section>

      <OffertsSection id="ofertas" noIcon  bgBackground/>

      <StudyPlanSection id="plan-estudios" noIcon />

      <HorarioSection id="horarios" noIcon bgBackground/>

      <AcademicCalendarSection id="calendario" noIcon />

      {/* Sección CTA */}
      <Section bgBackground>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ margin: "-100px", once: true }}
          variants={containerVariants}
        >
          <motion.div
            variants={itemVariants}
            className="grid grid-cols-1 md:grid-cols-3 gap-4"
          >
            <div className="my-auto">
              <SectionTitle noIcon className="text-3xl mx-auto font-bold mb-4">
                ¿Listo para futuro?
              </SectionTitle>
              <p className="text-lg text-gray-600 dark:text-gray-300 mb-6">
                Únete a nuestra comunidad de futuros ingenieros de sistemas
              </p>
            </div>
            <motion.div
              variants={cardVariants}
              whileHover={{ y: -10 }}
              className="col-span-2"
            >
              <Image
                src={"/img/historia/_5.webp"}
                alt="comunidad"
                width={600}
                height={300}
                className="w-3/4 mx-auto shadown-xl rounded-lg"
              />
            </motion.div>
          </motion.div>
        </motion.div>
      </Section>
    </>
  );
};

export default Home;
