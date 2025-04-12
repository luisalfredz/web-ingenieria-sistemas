"use client";
import Section from "../Section";
import { motion } from "motion/react";
import SectionTitle from "../SectionTitle";
import SectionText from "../SectionText";
import { SectionProps } from "../../types/section.type";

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

const RegulationsSection = ({ id, bgBackground = false }: SectionProps) => {
  return (
    <Section id={id} bgBackground={bgBackground}>
      <motion.div
        className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-6"
        initial="hidden"
        whileInView="visible"
        viewport={{ margin: "-100px", once: true }}
        variants={sectionVariants}
      >
        <motion.div
          className="flex flex-col gap-5 justify-center bg-background p-6 rounded-lg shadow-md"
          variants={sectionVariants}
        >
          <SectionTitle>Nivel Académico</SectionTitle>
          <SectionText>
            <div className="mb-4">
              <h3 className="font-bold text-lg mb-2">Nivel Académico</h3>
              <ul className="list-disc pl-5 space-y-1">
                <li>Licenciatura en Ingeniería de Sistemas</li>
                <li>Técnico en análisis de sistemas</li>
              </ul>
            </div>

            <div className="mb-4">
              <h3 className="font-bold text-lg mb-2">
                Tiempo de profesionalización
              </h3>
              <ul className="list-disc pl-5 space-y-1">
                <li>10 semestres</li>
              </ul>
            </div>

            <div className="mb-4">
              <h3 className="font-bold text-lg mb-2">
                Aptitudes requeridas del postulante
              </h3>
              <ul className="list-disc pl-5 space-y-1">
                <li>Conocimiento sobre sistemas computacionales</li>
                <li>Bases metodológicas de investigación</li>
                <li>Capacidad creativa</li>
                <li>Capacidad para analizar y sintetizar información</li>
                <li>Habilidades matemáticas</li>
                <li>Trabajo en equipo</li>
                <li>
                  Habilidad para la compresión de dibujos técnicos y diagramas
                </li>
                <li>Mostrar capacidad lógica al realizar el trabajo</li>
                <li>
                  Desarrollar la capacidad para hallar soluciones a los esquemas
                  matemáticos
                </li>
                <li>
                  Debe poseer un perfecto dominio de un idioma o lenguaje
                  técnico en la profesión
                </li>
                <li>Capacidad para el pensamiento divergente y programas</li>
                <li>
                  Poseer habilidades de organización, así como aptitud de
                  liderazgo
                </li>
                <li>
                  Debe manejar con aptitud los conocimientos de requisitos
                  legales y normativas de seguridad
                </li>
              </ul>
            </div>

            <div className="mb-4">
              <h3 className="font-bold text-lg mb-2">Modalidad de admisión</h3>
              <ul className="list-disc pl-5 space-y-1">
                <li>
                  Curso preuniversitario, prueba de suficiencia académica,
                  excelencia académica y/o admisión especial
                </li>
              </ul>
            </div>

            <div className="mb-4">
              <h3 className="font-bold text-lg mb-2">
                Modalidad de Graduación
              </h3>
              <ul className="list-disc pl-5 space-y-1">
                <li>Tesis de grado</li>
                <li>Proyecto de grado</li>
                <li>Trabajo dirigido</li>
                <li>Excelencia académica por rendimiento</li>
              </ul>
            </div>
          </SectionText>
          {/* <motion.div className="flex mt-2" whileHover={{ scale: 1.05 }}>
              <DownloadButton
                href={"/img/informacion-academica/calendario.jpg"}
              />
            </motion.div> */}
        </motion.div>
        <motion.div
          className="flex flex-col gap-5 bg-background p-6 rounded-lg shadow-md"
          whileHover={{ scale: 1.01 }}
        >
          <SectionTitle>Perfil Profesional</SectionTitle>
          <SectionText>
            <div className="mb-4">
              <h3 className="font-bold text-lg mb-2">
                El Licenciado en Ingeniería de Sistemas será capaz de
                desempeñarse como:
              </h3>
              <ul className="list-disc pl-5 space-y-2 max-h-[400px] overflow-y-auto pr-2">
                <li>
                  Gerente de sistemas de una empresa moderna caracterizada por
                  la automatización de sus procesos.
                </li>
                <li>
                  Administrador de los recursos computacionales tanto de datos
                  como equipamientos instalados en la empresa.
                </li>
                <li>Experto en desarrollo de sistemas informáticos.</li>
                <li>
                  Planificador y diseñador de sistemas administrativos, así como
                  sistemas de comunicación por redes.
                </li>
                <li>
                  Asesor para la adquisición de nuevas tecnologías informáticas.
                </li>
                <li>
                  Consultor en el área tecnológica, diseñador, implementador y
                  administrador de infraestructuras de red a la medida de la
                  empresa.
                </li>
                <li>
                  Desarrollador de aplicaciones utilizando tecnología de
                  vanguardia que resuelvan problemas en la ciencia, la
                  industria, la educación y el entretenimiento.
                </li>
                <li>
                  Modelar y simular sistemas complejos para dar solución a
                  problemas del mundo real aplicando ciencia y tecnología
                  actualizada.
                </li>
                <li>
                  Analizar, Diseñar, Desarrollar, Implementar y actualizar
                  sistemas informáticos en el área de las tecnologías de
                  información y comunicación.
                </li>
                <li>
                  Diseñar, implementar, mantener y administrar Base de Datos.
                </li>
                <li>
                  Investigar, desarrollar, actualizar, supervisar, administrar,
                  transferir y contextualizar nuevas tecnologías.
                </li>
                <li>
                  Gestionar proyectos de tecnologías de información y
                  comunicación.
                </li>
                <li>
                  Emprender proyectos propios con base tecnológica que vayan en
                  beneficio de la sociedad.
                </li>
                <li>
                  Ser creativo e innovador en el desempeño de sus actividades
                  profesionales.
                </li>
                <li>
                  Trabajar en equipos multi y trans-disciplinarios, con
                  liderazgo en elaboración y ejecución de proyectos.
                </li>
              </ul>
            </div>
          </SectionText>
          {/* <div className="mt-4 w-full flex justify-center">
              <PdfPreviewer url="https://serviciopagina.upea.bo/Gaceta/cc17f87c-7dc0-49d0-8b69-fc85c96cee74.pdf" />
            </div> */}
        </motion.div>
      </motion.div>
    </Section>
  );
};

export default RegulationsSection;
