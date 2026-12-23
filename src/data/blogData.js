import developerJourney from "../assets/developer.jpeg";
import timeManagement from "../assets/time.jpeg";
import teamImage from "../assets/nomadatlasb.jpeg";
const blogData = [
  {
    id: 1,
    title: "My Journey from HTML & CSS to Full Stack Development",
    category: "Career Journey",
    image: developerJourney,
    readTime: "3 min read",

    description:
      "From learning HTML and CSS on my own to exploring full stack development, this is the story of my growth as a developer.",

    content: [
      {
        heading: "Where It All Started",
        text: "My web development journey began with curiosity. I started learning HTML and CSS on my own. Creating simple web pages helped me discover my interest in web development and encouraged me to explore more."
      },
      {
        heading: "Taking the Next Step",
        text: "To improve my skills through structured learning, I joined Programming Hero. I focused on learning JavaScript, React.js, and modern web development technologies. Gradually, I started building projects and understanding how real-world applications work."
      },
      {
        heading: "Growing as a Developer",
        text: "As my interest grew, I explored backend development using Node.js, Express.js, and MongoDB. Working on personal and team projects helped me improve my problem-solving, communication, and development skills."
      },
      {
        heading: "My Journey Continues",
        text: "I am currently expanding my knowledge through Programming Hero Level 2, focusing on advanced backend development, TypeScript, and PostgreSQL. My future goal is to explore DevOps, cloud technologies, and scalable software development."
      }
    ]
  },

  {
    id: 2,
    title: "How I Overcame Time Management Challenges",
    category: "Personal Growth",
    image: timeManagement,
    readTime: "3 min read",

    description:
      "A personal story about overcoming time management challenges, staying consistent, and becoming more organized in my development journey.",

    content: [
      {
        heading: "The Challenge I Faced",
        text: "When I started learning web development, one of my biggest challenges was managing my time. Balancing academic responsibilities, learning new technologies, and completing projects often felt overwhelming."
      },
      {
        heading: "Understanding the Problem",
        text: "Over time, I realized that learning everything at once was not the best approach. I needed to become more organized and focus on making consistent progress instead of rushing through multiple topics."
      },
      {
        heading: "Making Gradual Improvements",
        text: "I gradually improved my time management skills by focusing on priorities and approaching my responsibilities step by step. This helped me become more confident in managing my learning and development journey."
      },
      {
        heading: "What I Learned",
        text: "This experience taught me that consistency, patience, and discipline are important for professional growth. I am still improving, but I now feel more confident about managing my responsibilities and pursuing my career goals."
      }
    ]
  }
,
 
{
  id: 3,
  title: "What I Learned from My First Team Project",
  category: "Teamwork & Collaboration",
  image: teamImage,
  readTime: "3 min read",

  description:
    "My experience working in a five-member development team, sharing responsibilities, solving problems together, and building Nomad Atlas through collaboration.",

  content: [
    {
      heading: "My First Collaborative Development Experience",
      text: "Working on Nomad Atlas was an important milestone in my development journey. It gave me the opportunity to move beyond individual projects and experience collaborative full stack development with a team of five members.",
    },
    {
      heading: "Working as a Team of Five",
      text: "Our team consisted of five members. We divided the project responsibilities among ourselves so that everyone could focus on different parts of the application. Each member worked on their assigned tasks while contributing toward our common goal of building a complete and functional platform.",
    },
    {
      heading: "Building Nomad Atlas Together",
      text: "Nomad Atlas is a platform designed for digital nomads, freelancers, and remote professionals. Together, we worked on a platform that combines destination exploration, city comparisons, remote job opportunities, digital communities, and role-based dashboards using React, Redux, Node.js, Express.js, MongoDB, and Tailwind CSS.",
    },
    {
      heading: "Solving Challenges Together",
      text: "Whenever any team member faced a technical problem, we discussed the issue together, shared our ideas, and worked collaboratively to find a solution. Instead of handling every challenge alone, we supported each other throughout the development process. This experience helped me understand the value of collective problem-solving.",
    },
    {
      heading: "Learning Beyond Technical Skills",
      text: "This project taught me that successful software development is not only about writing code. Effective communication, task distribution, responsibility, patience, and mutual support are equally important when working in a development team.",
    },
    {
      heading: "Growing as a Full Stack Developer",
      text: "Working with my teammates helped me appreciate different perspectives and approaches to problem-solving. This experience motivated me to improve my technical knowledge, communication skills, and ability to contribute effectively to future collaborative projects.",
    },
  ],
},

];

export default blogData;
