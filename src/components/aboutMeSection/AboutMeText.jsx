import { Link } from "react-scroll";

const AboutMeText = () => {
  return (
    <div className="flex flex-col md:items-start sm:items-center md:text-left sm:text-center">
      <h2 className="text-6xl text-cyan mb-10">About Me</h2>

      <p>
        I'm Siddhartha Saxena, a final-year B.Tech (Computer Science) student at Invertis University (Sep 2021 — Jul 2025).
        I'm an aspiring Data Analyst and Full-Stack developer with internship experience in Power BI dashboards,
        React development, embedded & desktop automation (C#), and Python GUIs. I build data visualizations, REST integrations,
        and responsive web apps—focused on delivering data-driven insights and usable software.
      </p>

      <button className="border border-orange rounded-full py-2 px-4 text-lg flex gap-2 items-center mt-10 hover:bg-orange transition-all duration-500 cursor-pointer md:self-start sm:self-center">
        <Link
          spy={true}
          smooth={true}
          duration={500}
          offset={-120}
          to="projects"
          className="cursor-pointer text-white hover:text-cyan transition-all duration-500"
        >
          My Projects
        </Link>
      </button>
    </div>
  );
};

export default AboutMeText;
