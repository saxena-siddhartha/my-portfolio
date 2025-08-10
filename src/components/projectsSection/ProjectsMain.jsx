import ProjectsText from "./ProjectsText";
import SingleProject from "./SingleProject";
import { motion } from "framer-motion";
import { fadeIn } from "../../framerMotion/variants";

const projects = [
  {
    name: "Superstore Sales Dashboard (Power BI)",
    year: "2025",
    align: "left",
    image: "/src/assets/superstore.png",
  },
  {
    name: "Mobile Sales Dashboard (Power BI)",
    year: "2025",
    align: "right",
    image: "/src/assets/mobile-sales.png",
   
  },
  {
    name: "Sales Forecasting (Power BI)",
    year: "2025",
    align: "left",
    image: "/src/assets/sales-forecast.png",
  },
  {
    name: "CodeSchool (React)",
    year: "2024",
    align: "right",
    image: "/src/assets/codeschool.png",
  },
  {
    name: "MERN Gym Website (Email auth)",
    year: "2024",
    align: "left",
    image: "/src/assets/gym.png",
  },

];


const ProjectsMain = () => {
  return (
    <div id="projects" className="max-w-[1200px] mx-auto px-4">
      <motion.div
        variants={fadeIn("top", 0)}
        initial="hidden"
        whileInView="show"
        viewport={{ once: false, amount: 0.7 }}
      >
        <ProjectsText />
      </motion.div>
      <div className="flex flex-col gap-20 max-w-[900px] mx-auto mt-12">
        {projects.map((project, index) => {
          return (
            <SingleProject
              key={index}
              name={project.name}
              year={project.year}
              align={project.align}
              image={project.image}
            />
          );
        })}
      </div>
    </div>
  );
};

export default ProjectsMain;
