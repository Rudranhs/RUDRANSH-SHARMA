export const personalData = {
  name: "Rudransh Sharma",
  title: "Computer Science Engineer & Developer",
  headline: "I build intelligent digital experiences.",
  supportingLine: "Computer Science Engineer • Developer • Problem Solver",
  bio: "Computer Science engineering student focused on building structured, reliable and practical software solutions while continuously exploring AI, development and modern technologies.",
  about: "I enjoy breaking down real-world problems using clean logic and clear concepts. I focus on understanding ideas deeply and applying them thoughtfully rather than relying on shortcuts. I actively seek opportunities to learn, adapt, and grow as a problem solver. I aim to build solutions that are structured, reliable, and easy to understand.",
  location: "Ghaziabad, India",
  email: "srudransh812@gmail.com",
  phone: "+91 9690900913",
  socials: {
    github: "https://github.com/Rudranhs",
    linkedin: "https://www.linkedin.com/in/rudransh-sharma-405004357/",
    leetcode: "https://leetcode.com/u/sharma_rudransh/"
  }
};

export const skillsData = [
  {
    category: "Languages",
    skills: [
      { name: "Python", icon: "Code" },
      { name: "Java", icon: "Coffee" },
      { name: "HTML", icon: "FileCode" },
      { name: "CSS", icon: "Palette" },
      { name: "JavaScript", icon: "Terminal" },
      { name: "React.js", icon: "Atom" }
    ]
  },
  {
    category: "Libraries",
    skills: [
      { name: "NumPy", icon: "Binary" },
      { name: "Pandas", icon: "Table" },
      { name: "Matplotlib", icon: "LineChart" }
    ]
  },
  {
    category: "Framework",
    skills: [
      { name: "Django", icon: "Layers" }
    ]
  },
  {
    category: "Databases",
    skills: [
      { name: "SQL", icon: "Database" },
      { name: "MongoDB", icon: "Server" }
    ]
  },
  {
    category: "Tools",
    skills: [
      { name: "VS Code", icon: "Laptop" },
      { name: "IntelliJ", icon: "Cpu" },
      { name: "GitHub", icon: "GitBranch" }
    ]
  }
];

export const projectsData = [
  {
    id: "project-01",
    number: "01",
    title: "Hand Sign Detection Learning App",
    tagline: "Interactive computer vision learning tool using TensorFlow & Kivy",
    shortDescription: "Developed an application with a UI built using the Kivy library, hand detection using TensorFlow, and interactive tasks to evaluate and reinforce user learning.",
    description: "Designed and implemented a gesture detection application that bridges real-world sign language learning with real-time feedback. Built using Python, Kivy, and TensorFlow, the application guides users through interactive recognition tasks.",
    technologies: ["Python", "Kivy", "TensorFlow"],
    category: "AI / Computer Vision",
    details: {
      overview: "An interactive application designed to help users learn and practice hand sign language gestures through real-time feedback and intelligent evaluation tasks.",
      problem: "Learning hand signs manually often lacks immediate confirmation or interactive validation to ensure gestures are performed accurately.",
      solution: "Engineered a Python application using TensorFlow for hand gesture feature detection paired with a responsive Kivy graphical interface that presents interactive tasks and scores user accuracy.",
      keyFeatures: [
        "Real-time hand sign gesture detection using TensorFlow models",
        "Custom UI built with Python Kivy framework",
        "Interactive task modules to evaluate and reinforce user learning",
        "Robust Python backend logic managing application state and execution flow"
      ],
      approach: "Engineered modular Python scripts separating vision inference, state tracking, and UI component rendering for seamless user experience."
    }
  },
  {
    id: "project-02",
    number: "02",
    title: "Hope Foundation Website",
    tagline: "Backend development & API integration platform for non-profit operations",
    shortDescription: "Built backend functionality using JavaScript, integrated secure payment APIs for donation processing, credential handling, and automated user ID card generation.",
    description: "Engineered backend services and payment gateway API integrations for the Hope Foundation platform. Handled donation processing records, credential tracking, and automated ID card generation.",
    technologies: ["JavaScript", "APIs", "Backend Development"],
    category: "Full Stack / Web Infrastructure",
    details: {
      overview: "A non-profit organizational website platform providing reliable donation workflows, member records handling, and digital credential generation.",
      problem: "Handling manual donation records and issuing volunteer/member ID cards introduced operational delay and required an automated backend solution.",
      solution: "Developed JavaScript backend workflows that process API payment webhooks, log verified donation records, and trigger dynamic user ID card rendering.",
      keyFeatures: [
        "Backend functionality implemented in JavaScript",
        "Integrated API keys for secure donation and payment gateway processing",
        "Structured credential and donation record database handling",
        "Automatic user ID card generator functionality for verified contributors"
      ],
      approach: "Built clean JavaScript backend handlers adhering to secure API key practices and scalable data persistence."
    }
  }
];

export const educationData = [
  {
    degree: "Bachelor of Technology in Computer Science",
    institution: "Raj Kumar Goel Institute Of Technology and Management, Ghaziabad",
    timeline: "2023 — 2027 (Expected)",
    status: "Currently Pursuing"
  }
];

export const certificateData = [
  {
    id: "cert-01",
    title: "GenAI Powered Data Analytics Job Simulation Certificate",
    issuer: "Job Simulation",
    tag: "Generative AI & Data Analytics",
    description: "Hands-on experience leveraging Generative AI tools and concepts for data analytics, insight extraction, and technical problem solving.",
    pdfUrl: "/GEN_AI_DA_CERTIFICATE.pdf"
  },
  {
    id: "cert-02",
    title: "Google Internship Certificate",
    issuer: "Google",
    tag: "Software Engineering",
    description: "Certificate of completion for software development and engineering internship program with Google.",
    pdfUrl: "/Google_Internship_Certificate.pdf"
  }
];

export const achievementsData = [
  {
    id: "ach-01",
    title: "Mr. Farewell Title",
    category: "School Distinction",
    tag: "Valedictorian Honor",
    description: "Awarded the coveted 'Mr. Farewell' title in school celebrating academic contribution, student representation, and leadership.",
    icon: "Trophy",
    accent: "from-blue-400 to-indigo-600"
  },
  {
    id: "ach-02",
    title: "Mr. Spotlight Title",
    category: "College Honor",
    tag: "Spotlight Award",
    description: "Honored with the prestigious 'Mr. Spotlight' title at college in recognition of exceptional charisma, leadership presence, and stage performance.",
    icon: "Sparkles",
    accent: "from-amber-400 to-yellow-600"
  },
  {
    id: "ach-03",
    title: "Football Player & Athlete",
    category: "Sports & Athletics",
    tag: "Athletic Excellence",
    description: "Competitive football player participating in tournaments, demonstrating peak athletic endurance, high team synergy, tactical awareness, and on-field strategy.",
    icon: "Zap",
    accent: "from-emerald-400 via-teal-500 to-cyan-600"
  },
  {
    id: "ach-04",
    title: "Ramp Walk Coordinator",
    category: "College Event Leadership",
    tag: "Event Management",
    description: "Led and coordinated major college cultural events and ramp walk showcases, managing team execution, stage flow, and production planning.",
    icon: "Crown",
    accent: "from-purple-400 to-pink-600"
  },
  {
    id: "ach-05",
    title: "Discipline Coordinator",
    category: "Student Administration",
    tag: "Campus Leadership",
    description: "Appointed as Discipline Coordinator entrusted with maintaining campus decorum, student safety, and seamless execution during large-scale college events.",
    icon: "ShieldCheck",
    accent: "from-amber-500 to-red-600"
  }
];

export const currentFocusData = {
  title: "WHAT I'M EXPLORING",
  subtitle: "Continuously learning, experimenting and building.",
  description: "Actively deepening software engineering fundamentals, algorithm optimization, software architecture patterns, and practical AI implementations."
};

