
import nomadImage from "../assets/nomadatlas.png";
import img1 from "../assets/Freelancetask.png";
import img2 from "../assets/foodbridge.png";
import img3 from "../assets/KnowledgeTAsk.png";

export const projects = [
  {
    id: 1,
    slug: "nomad-atlas",
    title: "Nomad Atlas",
    category: "Remote Work & Travel Platform",
    projectType: "Group Project",
    developmentType: "Full Stack Development",
    image: nomadImage,

    tagline: "Discover the world. Work from anywhere.",

    description:
      "A modern platform helping digital nomads, freelancers, and remote professionals discover ideal destinations, compare living costs, and explore remote work opportunities.",

    overview:
      "Nomad Atlas is a comprehensive web platform designed to help digital nomads, freelancers, and remote professionals find the best places around the world to live and work. Users can explore cities based on internet speed, cost of living, safety, weather, and lifestyle. The platform combines destination insights, remote job opportunities, digital communities, and personalized recommendations. It also supports multiple user roles with dedicated dashboards, providing a seamless and personalized experience.",

    technologies: [
      "React",
      "Redux",
      "JavaScript",
      "Tailwind CSS",
      "Node.js",
      "Express",
      "MongoDB",
    ],

    liveLink: "https://nomad-atlas-visionaire.netlify.app/",
    githubLink: "https://github.com/abdulbariks/NomadAtlas-Client.git",

    objectives: [
      "Help remote professionals discover suitable destinations worldwide.",
      "Simplify destination comparison through meaningful city insights.",
      "Connect digital nomads with remote job opportunities.",
      "Create a centralized platform for global digital communities.",
    ],

    features: [
      {
        icon: "globe",
        title: "Global Destination Explorer",
        description:
          "Explore cities around the world and discover destinations that match individual work and lifestyle preferences.",
      },
      {
        icon: "chart",
        title: "Smart City Comparison",
        description:
          "Compare destinations based on living costs, internet speed, safety, weather, and lifestyle.",
      },
      {
        icon: "briefcase",
        title: "Remote Job Opportunities",
        description:
          "Discover curated remote job listings suitable for location-independent professionals.",
      },
      {
        icon: "users",
        title: "Digital Communities",
        description:
          "Explore digital nomad communities and discover opportunities for global connections.",
      },
      {
        icon: "dashboard",
        title: "Role-Based Dashboards",
        description:
          "Dedicated dashboard experiences for Users, Providers, and Administrators.",
      },
      {
        icon: "target",
        title: "Personalized Recommendations",
        description:
          "Discover destinations and relevant insights based on individual preferences.",
      },
      {
        icon: "activity",
        title: "Real-Time Location Data",
        description:
          "Access up-to-date location information to support better travel and remote work decisions.",
      },
      {
        icon: "monitor",
        title: "Responsive Experience",
        description:
          "Enjoy a consistent and intuitive experience across desktop, tablet, and mobile devices.",
      },
    ],

    roles: [
      {
        title: "User",
        description:
          "Explore destinations, discover remote jobs, and access personalized information.",
      },
      {
        title: "Provider",
        description:
          "Access a dedicated provider dashboard and relevant management tools.",
      },
      {
        title: "Admin",
        description:
          "Access administrative tools for platform management.",
      },
    ],

    // Confirm these challenges before publishing.
    challenges: [
      "Coordinating development tasks and maintaining consistency across a collaborative codebase.",
      "Managing complex application state with Redux.",
      "Implementing role-based dashboard experiences.",
      "Organizing destination data and comparison functionality.",
      "Maintaining responsive layouts across different screen sizes.",
    ],

    improvements: [
      "Introduce interactive destination maps.",
      "Expand the global destination database.",
      "Improve personalized recommendation algorithms.",
      "Introduce community discussion and networking features.",
      "Enhance remote job filtering and discovery.",
      "Support multiple languages and currencies.",
    ],
  },

  {
    id: 2,
    slug: "worknest",
    title: "WorkNest",
    category: "Freelance Task Platform",
    projectType: "Personal Project",
    developmentType: "Full Stack Development",
    image: img1,

    tagline: "Connecting talent with meaningful opportunities.",

    description:
      "A freelance marketplace connecting clients with skilled freelancers through task posting, bidding, and task management.",

    overview:
      "WorkNest is a freelance task management platform designed to simplify collaboration between clients and freelancers. The application provides a centralized environment where clients can publish tasks and freelancers can discover relevant opportunities and submit bids. Its primary goal is to make freelance task discovery and management more accessible through a straightforward and user-friendly digital experience.",

    technologies: [
      "React",
      "MongoDB",
      "Express",
    ],

    liveLink: "https://ass10-freelance-task.web.app/",
    githubLink: "https://github.com/sharminakter0/Freelance-Task-Client",

    objectives: [
      "Simplify the process of publishing freelance tasks.",
      "Connect freelancers with relevant work opportunities.",
      "Provide an organized task management experience.",
      "Reduce complexity in client and freelancer interactions.",
    ],

    features: [
      {
        icon: "briefcase",
        title: "Freelance Task Posting",
        description:
          "Clients can publish tasks and communicate their project requirements.",
      },
      {
        icon: "search",
        title: "Task Discovery",
        description:
          "Freelancers can explore available tasks and discover suitable opportunities.",
      },
      {
        icon: "activity",
        title: "Task Bidding",
        description:
          "Freelancers can submit bids for tasks that match their interests and skills.",
      },
      {
        icon: "dashboard",
        title: "Task Management",
        description:
          "An organized experience for managing freelance task information.",
      },
      {
        icon: "users",
        title: "Client-Freelancer Connectivity",
        description:
          "Bring clients and independent professionals together through a centralized marketplace.",
      },
      {
        icon: "database",
        title: "Database Integration",
        description:
          "MongoDB and Express support the application's backend data management.",
      },
    ],

    roles: [],

    // Confirm these challenges before publishing.
    challenges: [
      "Designing a clear task posting and bidding workflow.",
      "Managing task data between the frontend and backend.",
      "Keeping task information consistent after user interactions.",
      "Creating an intuitive interface for clients and freelancers.",
    ],

    improvements: [
      "Introduce real-time messaging between clients and freelancers.",
      "Implement advanced task recommendation features.",
      "Add freelancer ratings and reviews.",
      "Introduce task progress tracking.",
      "Add advanced search and filtering options.",
      "Introduce secure payment integration.",
    ],
  },

  {
    id: 3,
    slug: "food-bridge",
    title: "Food Bridge",
    category: "Food Donation Platform",
    projectType: "Personal Project",
    developmentType: "Full Stack Development",
    image: img2,

    tagline: "Bridging surplus food with communities in need.",

    description:
      "A community-driven food donation platform connecting surplus food suppliers with charities and communities to reduce food waste.",

    overview:
      "Food Bridge is a social-impact web application designed to address food waste and improve access to surplus food. The platform creates a digital connection between food suppliers, charities, and communities in need. By organizing food donation information and supporting different user permissions, Food Bridge aims to make food redistribution more accessible, efficient, and community-focused.",

    technologies: [
      "React",
      "Firebase",
      "Tailwind CSS",
      "MongoDB",
      "Express",
    ],

    liveLink: "https://ass12-foodbridge.web.app/",
    githubLink: "https://github.com/sharminakter0/Food-Bridge-A12-client",

    objectives: [
      "Reduce unnecessary food waste.",
      "Connect surplus food suppliers with communities in need.",
      "Encourage community participation in food donation.",
      "Simplify the organization of food donation information.",
    ],

    features: [
      {
        icon: "heart",
        title: "Food Donation Platform",
        description:
          "Create a centralized digital space for surplus food donation activities.",
      },
      {
        icon: "users",
        title: "Community Connectivity",
        description:
          "Connect food suppliers, charitable organizations, and communities.",
      },
      {
        icon: "shield",
        title: "User Permissions",
        description:
          "Manage access to relevant application functionality through user permissions.",
      },
      {
        icon: "activity",
        title: "Data Synchronization",
        description:
          "Support consistent donation information across different devices.",
      },
      {
        icon: "database",
        title: "Backend Data Management",
        description:
          "Organize application data through MongoDB and Express.",
      },
      {
        icon: "target",
        title: "Social Impact",
        description:
          "Promote responsible food redistribution and encourage community support.",
      },
    ],

    roles: [],

    challenges: [
      "Maintaining real-time data synchronization across devices.",
      "Implementing appropriate user permissions.",
    ],

    improvements: [
      "Introduce real-time donation tracking.",
      "Add location-based food discovery.",
      "Introduce food availability notifications.",
      "Improve food distribution management.",
      "Add donation impact analytics.",
      "Introduce donor and charity verification features.",
    ],
  },

  {
    id: 4,
    slug: "think-trove",
    title: "Think Trove",
    category: "Knowledge Sharing Platform",
    projectType: "Personal Project",
    developmentType: "Full Stack Development",
    image: img3,

    tagline: "Share knowledge. Inspire ideas. Grow together.",

    description:
      "An interactive knowledge-sharing platform encouraging collaborative learning, information discovery, and meaningful idea sharing.",

    overview:
      "Think Trove is a collaborative knowledge-sharing web application designed to encourage learning and meaningful information exchange. The platform provides a digital environment where users can explore knowledge, share ideas, and engage with educational information. Interactive data visualization enhances the presentation of information, while secure authentication supports a reliable user experience.",

    technologies: [
      "React",
      "Tailwind CSS",
      "Express",
      "MongoDB",
      "D3.js",
    ],

    liveLink: "https://assi11-knowledge-sharing.web.app/",
    githubLink: "https://github.com/sharminakter0/KnowledgeSharing-Client-side",

    objectives: [
      "Encourage collaborative learning and knowledge exchange.",
      "Create an accessible environment for discovering information.",
      "Present complex information through interactive visualization.",
      "Promote meaningful participation in digital learning communities.",
    ],

    features: [
      {
        icon: "book",
        title: "Knowledge Sharing",
        description:
          "Provide a digital environment for sharing information and meaningful ideas.",
      },
      {
        icon: "search",
        title: "Content Exploration",
        description:
          "Explore educational information and discover different topics.",
      },
      {
        icon: "chart",
        title: "Interactive Data Visualization",
        description:
          "Present information through interactive visual elements powered by D3.js.",
      },
      {
        icon: "shield",
        title: "Secure Authentication",
        description:
          "Support secure access to the application through authentication.",
      },
      {
        icon: "users",
        title: "Collaborative Learning",
        description:
          "Encourage knowledge exchange and learning through community participation.",
      },
      {
        icon: "database",
        title: "Structured Data Management",
        description:
          "Organize and manage application information using MongoDB and Express.",
      },
    ],

    roles: [],

    challenges: [
      "Handling large datasets efficiently.",
      "Creating responsive and interactive data visualizations with D3.js.",
      "Implementing secure user authentication.",
    ],

    improvements: [
      "Introduce personalized content recommendations.",
      "Add topic-based discussion communities.",
      "Introduce bookmarking and reading lists.",
      "Expand interactive visualization capabilities.",
      "Improve advanced content search.",
      "Introduce contributor profiles and recognition features.",
    ],
  },
];
