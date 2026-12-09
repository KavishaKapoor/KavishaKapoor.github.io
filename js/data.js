/* =========================================================
   CENTRALIZED RESUME, PROJECT & CERTIFICATE DATA
   ========================================================= */
const PROJECTS_DATA = {
  treksphere: {
    title: "TrekSphere — Full-Stack Travel Booking & Trip Planning Platform",
    org: "IIT Madras · June–July 2026",
    stack: ["Flask", "Python", "React.js", "SQLite", "SQLAlchemy", "Bootstrap", "Anthropic API", "Chart.js", "JavaScript"],
    highlights: [
      "Built a role-based travel platform with Flask, React.js, SQLAlchemy, and SQLite supporting user, staff, and admin workflows, trip planning, and travel management.",
      "Extended the platform toward curated expeditions and personalized itineraries, combining travel discovery with structured trip planning and analytics charts."
    ]
  },
  krishimitra: {
    title: "Krishimitra AI Agricultural Drone + Rover",
    org: "Seed Funded, Innovation Ignite · 2024–Present",
    stack: ["Python", "TensorFlow", "YOLOv5", "OpenCV", "Raspberry Pi"],
    highlights: [
      "Engineered real-time crop disease detection using YOLOv5, TensorFlow, and OpenCV on Raspberry Pi for precision agriculture.",
      "Integrated an autonomous rover for on-field soil analysis.",
      "Ranked 7th at IDE Bootcamp 2025 among 100+ teams, secured seed funding at Innovation Ignite, and presented at Robofest 4.0."
    ]
  },
  anav: {
    title: "ANAV — Autonomous Navigation System",
    org: "ISRO Robotics Challenge · 2025",
    stack: ["Raspberry Pi 4", "IMU", "Ultrasonic Sensors", "Python", "Sensor Fusion"],
    highlights: [
      "Developed sensor fusion navigation combining IMU and ultrasonic sensor telemetry for extreme-terrain robotics.",
      "Implemented real-time obstacle detection and autonomous path-planning aligned with ISRO Robotics Challenge specifications."
    ]
  },
  resona: {
    title: "AI Resona — AI-Driven Voice Assistant",
    org: "Personal AI Project · 2025",
    stack: ["Python", "Speech Recognition", "NLP", "Environmental Intelligence"],
    highlights: [
      "Built a Python-based conversational assistant combining environmental intelligence, personalized interaction, and a human-like visual interface."
    ]
  },
  gatepass: {
    title: "Production Visitor Gate Pass System",
    org: "KMS Solutions, Bhavnagar · June 2025",
    stack: ["Python", "Flask REST API", "OpenCV", "DeepFace", "MySQL", "SQLAlchemy"],
    highlights: [
      "Built and deployed a real-time facial recognition Visitor Gate Pass System using DeepFace and OpenCV.",
      "Automated entry and exit logging for 50+ concurrent visitor records through a scalable Flask REST backend."
    ]
  },
  mernsuite: {
    title: "Capstone AI Vehicle-Rental System & AI Web App Suite",
    org: "OriginEdge Technologies · Jun 2026–Present",
    stack: ["MongoDB", "Express.js", "React.js", "Node.js", "REST APIs", "AI Integration"],
    highlights: [
      "Developed a capstone AI vehicle-rental platform using the full MERN stack with role-based booking and fleet management.",
      "Built 6+ AI-enabled web applications including an AI Travel Planner, AI Code Reviewer, AI Interview Prep Platform, and AI Study Notes Generator."
    ]
  }
};

const DEFAULT_CERTIFICATES = [
  {
    id: "cert-1",
    title: "Code in Place 2026",
    issuer: "Stanford University",
    year: "2026",
    category: "Programming & Web",
    description: "Completed Stanford University's human-centered Python programming course covering decomposition, control flow, data structures, and graphics.",
    image: "",
    link: ""
  },
  {
    id: "cert-2",
    title: "Foundation Completion Certificate in Data Science & Programming",
    issuer: "Indian Institute of Technology (IIT) Madras",
    year: "2025",
    category: "Academic & Global",
    description: "Awarded upon completing all 8 foundational courses in Mathematics, Statistics, Computational Thinking, and Python Programming at IIT Madras.",
    image: "",
    link: ""
  },
  {
    id: "cert-3",
    title: "GCI World 2026 (Global Consumer Intelligence)",
    issuer: "Matsuo Iwasa Laboratory, University of Tokyo, Japan",
    year: "2026 (Ongoing)",
    category: "AI & ML",
    description: "Global data science and AI modeling program focused on real-world machine learning pipelines and business intelligence.",
    image: "",
    link: ""
  },
  {
    id: "cert-4",
    title: "Microsoft AINSI Course on Foundations of AI",
    issuer: "Microsoft & Edunet Foundation",
    year: "2025",
    category: "AI & ML",
    description: "Covered core Artificial Intelligence concepts, machine learning workflows, responsible AI principles, and cloud AI services.",
    image: "",
    link: ""
  },
  {
    id: "cert-5",
    title: "Foundation Course on Green Skills & AI",
    issuer: "Edunet Foundation",
    year: "2025",
    category: "AI & ML",
    description: "Explored sustainable computing, green technology frameworks, and AI applications for environmental sustainability.",
    image: "",
    link: ""
  },
  {
    id: "cert-6",
    title: "HTML, CSS & JavaScript with Real-World Projects",
    issuer: "Udemy",
    year: "2024",
    category: "Programming & Web",
    description: "Comprehensive frontend web engineering certification covering responsive CSS layouts, modern ES6+ JavaScript, and interactive UI projects.",
    image: "",
    link: ""
  }
];
