"use client";
import { motion } from "motion/react";
import { useRef, useState, useEffect } from "react";
import { useInstitutionData } from "@/hooks/useInstitutionData";
import Image from "next/image";
import { usePathname } from "next/navigation";


const repeatAnimation = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05,
      delayChildren: 0.5,
    },
  },
};

const repeatChild = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
    },
  },
};

interface BannerProps {
  title: string;
}

const Banner = ({ title }: BannerProps) => {
  const { institutionData } = useInstitutionData();
  const [randomBackground, setRandomBackground] = useState<string>("");
  const ref = useRef(null);
  const pathname = usePathname();

  // Dividir el título en palabras en lugar de letras
  const titleWords = title.split(" ");

  // Seleccionar una imagen de fondo aleatoria cuando el componente se monta
  useEffect(() => {
    if (
      institutionData &&
      institutionData.portada &&
      institutionData.portada.length > 0
    ) {
      const randomIndex = Math.floor(
        Math.random() * institutionData.portada.length
      );
      setRandomBackground(institutionData.portada[randomIndex].portada_imagen);
    }
  }, [institutionData]);

  return (
    <div className="pt-[5rem] relative">
      <div
        ref={ref}
        className="h-[calc(100vh-5rem)] bg-cover bg-center"
        style={{
          backgroundImage: `url(${process.env.NEXT_PUBLIC_API_URL}/InstitucionUpea/Portada/${randomBackground})`,
        }}
      >
        <div className="flex flex-col lg:flex-row pt-10 md:pt-20 lg:pt-[0px]  justify-between items-center px-[1rem] lg:px-[2rem]  2xl:px-[9rem]  mx-auto h-full inset-0 bg-black/55 bg-center">
          <div>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{
                delay: 1,
              }}
              className="flex items-center justify-center lg:justify-start mb-12"
            >
              <Image
                src="/ceubLogo.webp"
                width={500}
                height={400}
                className="w-16 2xl:w-20 contrast-150"
                alt="acreditación CEUB"
              />
              <span className="font-fraunces font-bold ml-4 text-sm md:text-base lg:text-xl 2xl:text-2xl text-yellow-500">
                CARRERA ACREDITADA
              </span>
            </motion.div>

            <motion.div
              variants={repeatAnimation}
              initial="hidden"
              animate={"visible"}
              className="flex font-fraunces animate-pulse delay-1000 text-center lg:text-start text-3xl sm:text-4xl md:text-6xl 2xl:text-7xl font-bold text-white mb-4"
            >
              {titleWords.map((word, index) => (
                <motion.span
                  key={index}
                  variants={repeatChild}
                  className={
                    index === titleWords.length - 1 && pathname == "/"
                      ? "text-primary bg-gray-100/90 px-2 ml-2 rounded opacity-90"
                      : "mr-2"
                  }
                >
                  {word}
                </motion.span>
              ))}{" "}
            </motion.div>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                delay: 1,
              }}
              className="justify-center text-center lg:text-start text-lg xl:text-xl md:text-xl text-white/90 mt-8"
            >
              La Universidad Pública de El Alto, forjando profesionales para el
              desarrollo de Bolivia.
            </motion.p>
          </div>

          {/* <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{
              delay: 1,
            }}
          >
            <div className="h-[30rem] flex items-center justify-center">
              <motion.div
                className="w-auto h-[10rem] md:h-[20rem] lg:h-[25rem] 2xl:w-[30rem] 2xl:h-[30rem]"
                animate={{
                  y: [0, -10, 0],
                }}
                transition={{
                  repeat: Infinity,
                  duration: 1,
                  ease: "easeInOut",
                }}
              >
                <Image
                  src={"/banner-2.png"}
                  alt=""
                  width={1000}
                  height={1000}
                  className="w-full h-full drop-shadow-[0_0_50px_rgba(116,212,255,0.5)]"
                />
              </motion.div>
            </div>
          </motion.div> */}
        </div>
      </div>
    </div>
  );
};

export default Banner;
