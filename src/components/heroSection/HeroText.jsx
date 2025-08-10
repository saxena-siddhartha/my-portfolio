import { motion } from "framer-motion";
import { fadeIn } from "../../framerMotion/variants";

const HeroText = () => {
  return (
    <div className="flex flex-col gap-4 h-full justify-center md:text-left sm:text-center">
      <motion.h2 className="lg:text-2xl sm:text-xl uppercase text-lightGrey">
        Aspiring Data Analyst & Full-Stack Developer
      </motion.h2>

      <motion.h1 className="md:text-[2.8rem] lg:text-6xl sm:text-4xl text-orange font-bold uppercase">
        Siddhartha <br className="sm:hidden md:block" /> Saxena
      </motion.h1>

      <motion.p className="text-lg mt-4">
        Detail-oriented aspiring Data Analyst and Full-Stack developer with hands-on experience in Power BI, MERN (MongoDB, Express, React, Node),
        and modern frontend (React + Tailwind). Skilled in data visualization (Power BI, DAX), API integration, and building responsive web apps.
        Final-year B.Tech (CSE) — Invertis University (2021–2025).
      </motion.p>

    </div>
  );
};

export default HeroText;
