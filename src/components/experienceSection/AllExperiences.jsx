import SingleExperience from "./SingleExperience";
import { FaArrowRightLong } from "react-icons/fa6";
import { motion } from "framer-motion";
import { fadeIn } from "../../framerMotion/variants";

const experiences = [
  {
    job: "Data Analytics Intern",
    company: "Lagozon Technologies Pvt. Ltd.",
    date: "Apr 2025 – Jul 2025",
    responsibilities: [
      "Built Power BI dashboards to analyze sales trends, customer behavior and KPIs.",
      "Authored DAX measures used for custom calculations and reports.",
      "Convert data into actionable insights."
    ]
  },
  {
    job: "Electronics Project Intern",
    company: "Munjal Auto Industries (Hero)",
    date: "Mar 2025 – Jul 2025",
    responsibilities: [
      "Developed desktop apps in C# for industrial automation and Python GUIs (Tkinter).",
      "Worked with Raspberry Pi for IoT data collection.",
      "Performed debugging and participate code reviews."
    ]
  },
  {
    job: "React.js Intern",
    company: "Celebal Technologies",
    date: "Jun 2024 – Aug 2024",
    responsibilities: [
      "Built modular reusable React components using Hooks (useState, useEffect, useContext).",
      "Integrated REST APIs (fetch/axios) and rendered dynamic data.",
      "Focused on responsive UIs and state management best practices."
    ]
  }
];


const AllExperiences = () => {
  return (
    <div className="flex md:flex-row sm:flex-col items-center justify-between">
      {experiences.map((experience, index) => {
        return (
          <>
            <SingleExperience key={index} experience={experience} />
            {index < 2 ? (
              <motion.div
                variants={fadeIn("right", 0)}
                initial="hidden"
                whileInView="show"
                viewport={{ once: false, amount: 0.7 }}
              >
                <FaArrowRightLong className="text-6xl text-orange lg:block sm:hidden" />
              </motion.div>
            ) : (
              ""
            )}
          </>
        );
      })}
    </div>
  );
};

export default AllExperiences;
