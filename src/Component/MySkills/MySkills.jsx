import { motion, useAnimation } from "framer-motion";
import { useEffect, useState } from "react";
import { FaReact, FaCss3Alt, FaHtml5, FaNodeJs, FaGit, FaFigma } from 'react-icons/fa';
import { SiTailwindcss, SiJavascript, SiFirebase, SiMongodb, SiExpress, SiVite, SiAxios } from 'react-icons/si';

const CountUpSkill = ({ skill, categoryColor }) => {
  const controls = useAnimation();
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const end = skill.level;
    const duration = 1500; // in ms
    const incrementTime = duration / end;

    const timer = setInterval(() => {
      start += 1;
      setCount(start);
      if (start >= end) clearInterval(timer);
    }, incrementTime);

    controls.start({ width: `${end}%` });

    return () => clearInterval(timer);
  }, [skill.level, controls]);

  return (
    <div className="space-y-2">
      <div className="flex items-center gap-3">
        <div className="text-2xl">{skill.icon}</div>
        <span className="text-gray-300">{skill.name}</span>
        <span className="ml-auto text-gray-400 text-sm">{count}%</span>
      </div>
      <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={controls}
          transition={{ duration: 1.5, ease: "easeInOut" }}
          className={`h-full rounded-full bg-gradient-to-r ${categoryColor}`}
        />
      </div>
    </div>
  );
};

const MySkills = () => {
  // Your skillCategories here (same as before)

  const skillCategories = [
    {
      name: "Frontend",
      skills: [
        { name: "React", icon: <FaReact className="text-cyan-400" />, level: 85 },
        { name: "JavaScript", icon: <SiJavascript className="text-yellow-400" />, level: 80 },
        { name: "HTML5", icon: <FaHtml5 className="text-orange-500" />, level: 95 },
        { name: "CSS3", icon: <FaCss3Alt className="text-blue-500" />, level: 85 },
        { name: "Tailwind", icon: <SiTailwindcss className="text-cyan-300" />, level: 90 },
        { name: "Vite", icon: <SiVite className="text-purple-400" />, level: 78 }
      ],
      color: "from-[#1711d6] to-[#6723dd]"
    },
    {
      name: "Backend",
      skills: [
        { name: "Node.js", icon: <FaNodeJs className="text-green-500" />, level: 70 },
        { name: "Express", icon: <SiExpress className="text-gray-300" />, level: 80 },
        { name: "Firebase", icon: <SiFirebase className="text-amber-500" />, level: 85 },
        { name: "MongoDB", icon: <SiMongodb className="text-green-600" />, level: 70 }
      ],
      color: "from-[#33e447] to-[#eaed43]"
    },
    {
      name: "Tools",
      skills: [
        { name: "Axios", icon: <SiAxios className="text-purple-500" />, level: 80 },
        { name: "Git", icon: <FaGit className="text-orange-600" />, level: 85 },
        { name: "Figma", icon: <FaFigma className="text-purple-300" />, level: 70 }
      ],
      color: "from-[#ed3fcd] to-indigo-500"
    }
  ];

  // Animation variants container & item remain unchanged, omitted here for brevity

  return (
    <section id="my-skills" className="py-20 px-4 to-gray-800">
      <div className="w-12/13 mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <motion.h1 
                             initial={{ opacity: 0, y: -30 }}
                           whileInView={{ opacity: 1, y: 0 }}
                           transition={{ duration: 0.8 }}
                           viewport={{ once: true }}className='text-4xl font-bold mb-3 bg-clip-text text-transparent bg-gradient-to-r from-[#b227c2] to-[#ea46ed]'>My Skills</motion.h1>
          <div className="w-25 h-1 bg-gradient-to-r from-[#c037f2] to-[#cf2a8d] mx-auto mb-6"></div>
          <p className="text-gray-300 max-w-3xl mx-auto text-lg">
            Technologies I work with daily to create amazing experiences
          </p>
        </motion.div>


        {/* Skills Grid */}
        <motion.div
          variants={{
            hidden: { opacity: 0 },
            visible: { opacity: 1, transition: { staggerChildren: 0.2, delayChildren: 0.3 } }
          }}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-3 gap-8"
        >
          {skillCategories.map((category, index) => (
            <motion.div
              key={index}
              variants={{
                hidden: { y: 30, opacity: 0 },
                visible: { y: 0, opacity: 1, transition: { duration: 0.6, ease: [0.25, 0.1, 0.25, 1] } }
              }}
              whileHover={{ y: -10 }}
              transition={{ type: "spring", stiffness: 300 }}
              className={`bg-[#1d0828] backdrop-blur-sm p-6 rounded-xl border border-[#52065e] hover:border-[#b90bd3] hover:shadow-md hover:shadow-[#7c068f] transition-all duration-300`}
            >
              <div className={`text-xl font-semibold mb-6 bg-gradient-to-r ${category.color} bg-clip-text text-transparent`}>
                {category.name}
              </div>
              <div className="space-y-6">
                {category.skills.map((skill, skillIndex) => (
                  <CountUpSkill
                    key={skillIndex}
                    skill={skill}
                    categoryColor={category.color}
                  />
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Floating Icons Animation */}
        {/* ... your existing floating icons code unchanged ... */}
      </div>
    </section>
  );
};

export default MySkills;
