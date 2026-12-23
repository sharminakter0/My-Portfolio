import { motion as Motion } from "framer-motion";

import {
  FaReact,
  FaCss3Alt,
  FaHtml5,
  FaNodeJs,
  FaGitAlt,
  FaGithub,
  FaFigma,
  FaCode,
  FaServer,
  FaDatabase,
  FaTools,
  FaExchangeAlt,
  FaKey,
} from "react-icons/fa";

import {
  SiTailwindcss,
  SiJavascript,
  SiTypescript,
  SiNextdotjs,
  SiRedux,
  SiFirebase,
  SiMongodb,
  SiExpress,
  SiPostgresql,
  SiMongoose,
  SiVite,
  SiAxios,
  SiPostman,
  SiVercel,
  SiZod,
} from "react-icons/si";

import { VscVscode } from "react-icons/vsc";

import "./MySkills.css";

const skillCategories = [
  {
    name: "Frontend Development",
    icon: <FaCode />,
    color: "#a78bfa",

    skills: [
      {
        name: "React",
        icon: <FaReact />,
        color: "#61dafb",
      },
      {
        name: "Next.js",
        icon: <SiNextdotjs />,
        color: "#ffffff",
      },
      {
        name: "TypeScript",
        icon: <SiTypescript />,
        color: "#3178c6",
      },
      {
        name: "JavaScript",
        icon: <SiJavascript />,
        color: "#f7df1e",
      },
      {
        name: "Tailwind CSS",
        icon: <SiTailwindcss />,
        color: "#38bdf8",
      },
      {
        name: "Redux",
        icon: <SiRedux />,
        color: "#a78bfa",
      },
      {
        name: "HTML5",
        icon: <FaHtml5 />,
        color: "#e34f26",
      },
      {
        name: "CSS3",
        icon: <FaCss3Alt />,
        color: "#38bdf8",
      },
    ],
  },

  {
    name: "Backend Development",
    icon: <FaServer />,
    color: "#4ade80",

    skills: [
      {
        name: "Node.js",
        icon: <FaNodeJs />,
        color: "#68a063",
      },
      {
        name: "Express.js",
        icon: <SiExpress />,
        color: "#e5e7eb",
      },
      {
        name: "REST API",
        icon: <FaExchangeAlt />,
        color: "#e879f9",
      },
      {
        name: "JWT",
        icon: <FaKey />,
        color: "#f472b6",
      },
      {
        name: "Zod",
        icon: <SiZod />,
        color: "#60a5fa",
      },
      {
        name: "Firebase",
        icon: <SiFirebase />,
        color: "#ffca28",
      },
    ],
  },

  {
    name: "Database & ORM",
    icon: <FaDatabase />,
    color: "#60a5fa",

    skills: [
      {
        name: "MongoDB",
        icon: <SiMongodb />,
        color: "#47a248",
      },
      {
        name: "PostgreSQL",
        icon: <SiPostgresql />,
        color: "#60a5fa",
      },
      {
        name: "Mongoose",
        icon: <SiMongoose />,
        color: "#ef4444",
      },
      {
        name: "SQL",
        icon: <FaDatabase />,
        color: "#a5b4fc",
      },
    ],
  },

  {
    name: "Tools & Platforms",
    icon: <FaTools />,
    color: "#e879f9",

    skills: [
      {
        name: "Git",
        icon: <FaGitAlt />,
        color: "#f05032",
      },
      {
        name: "GitHub",
        icon: <FaGithub />,
        color: "#ffffff",
      },
      {
        name: "Postman",
        icon: <SiPostman />,
        color: "#ff6c37",
      },
      {
        name: "VS Code",
        icon: <VscVscode />,
        color: "#38bdf8",
      },
      {
        name: "Figma",
        icon: <FaFigma />,
        color: "#f472b6",
      },
      {
        name: "Vercel",
        icon: <SiVercel />,
        color: "#ffffff",
      },
      {
        name: "Vite",
        icon: <SiVite />,
        color: "#a78bfa",
      },
      {
        name: "Axios",
        icon: <SiAxios />,
        color: "#a855f7",
      },
    ],
  },
];

const fadeUp = {
  hidden: {
    opacity: 0,
    y: 40,
  },

  visible: {
    opacity: 1,
    y: 0,
  },
};

const MySkills = () => {
  return (
    <section id="my-skills" className="py-20 ">
      <div className="mx-w-7xl w-[92%] mx-auto">
        {/* Section Heading */}
        <Motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-2 text-fuchsia-400 mb-3">
            <FaCode />
            <span className="text-sm tracking-widest uppercase">
              Technical Expertise
            </span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold mb-3 bg-clip-text text-transparent bg-gradient-to-r from-[#b227c2] to-[#ea46ed]">
            My Skills
          </h1>

          <div className="w-25 h-1 rounded-full bg-gradient-to-r from-[#c037f2] to-[#cf2a8d] mx-auto mb-6" />

          <p className="text-gray-400 max-w-3xl mx-auto">
            Technologies and tools I use to build modern, scalable, and
            meaningful web applications.
          </p>
        </Motion.div>

        {/* Skills Categories */}
        <div className="skills-bento-grid">
          {skillCategories.map((category, index) => (
            <Motion.div
              key={category.name}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.65,
                delay: index * 0.12,
              }}
              className="skills-category-card"
              style={{
                "--category-color": category.color,
              }}
            >
              {/* Background Watermark */}
              <div className="skills-category-watermark" aria-hidden="true">
                {category.icon}
              </div>

              {/* Category Heading */}
              <div className="skills-category-header">
                <div className="skills-category-icon">{category.icon}</div>

                <h3 className="skills-category-title">{category.name}</h3>
              </div>

              {/* Divider */}
              <div className="skills-category-divider" />

              {/* Individual Skills */}
              <div className="skills-inner-grid">
                {category.skills.map((skill, skillIndex) => (
                  <Motion.div
                    key={skill.name}
                    initial={{
                      opacity: 0,
                      y: 15,
                    }}
                    whileInView={{
                      opacity: 1,
                      y: 0,
                    }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.4,
                      delay: skillIndex * 0.05,
                    }}
                    className="skills-tech-card"
                    style={{
                      "--skill-color": skill.color,
                    }}
                  >
                    <div className="skills-tech-icon">{skill.icon}</div>

                    <span className="skills-tech-name">{skill.name}</span>

                    <div className="skills-tech-line" />
                  </Motion.div>
                ))}
              </div>
            </Motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MySkills;
