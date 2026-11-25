export const personalInfo = {
  name: "Sulaksan",
  fullName: "Mohanaranjan Sulaksan",
  title: "Aspiring Full-Stack Developer",
  university: "University of Sri Jayewardenepura",
  faculty: "Faculty of Engineering",
  location: "Sri Lanka",
  status: "Available for Internships",
  profileImage: "/images/profile.jpg",
  resumeUrl: "/files/Mohanaranjan_Sulaksan_Resume.pdf",
  resumeFileName: "Mohanaranjan_Sulaksan_Resume.pdf",
  bio: "Third-year B.Sc. Engineering (Hons.) in Computer Engineering undergraduate at the University of Sri Jayewardenepura and an Aspiring Full-Stack Developer focused on building reliable web applications and integrated software systems.",
  aboutText: [
    "I am a Third Year undergraduate pursuing a B.Sc. Engineering (Hons.) in Computer Engineering at the University of Sri Jayewardenepura (GPA: 3.2). I am an Aspiring Full-Stack Developer focused on building clean, maintainable web applications.",
    "Through individual and collaborative university projects, I have worked on full-stack web development with React.js, Node.js, Express.js, and PostgreSQL (JobTrack), web-based location and map features using React.js, Node.js, and Google APIs (Bus Tracking Application), software and hardware integration (IntelliGate), and an arcade game project (Flappy Bird).",
    "I am looking for opportunities to apply my full-stack development skills, collaborate within engineering teams, and continue learning through practical software development."
  ],
  education: {
    degree: "B.Sc. Engineering (Hons.) in Computer Engineering",
    institution: "University of Sri Jayewardenepura",
    currentYear: "Third Year",
    gpa: "3.2",
    focus: [
      "Full-Stack Web Development",
      "RESTful APIs",
      "Relational Databases (PostgreSQL)",
      "Software & Hardware Integration"
    ]
  },
  socialLinks: {
    github: "https://github.com/mohanaranjan-sulaksan",
    linkedin: "https://www.linkedin.com/in/mohanaranjan-sulaksan-2b41a1343/",
    email: "sulasulaksan1811@gmail.com",
    phone: "+94 76 569 4978"
  }
};

export const projectsData = [
  {
    id: "jobtrack",
    title: "JobTrack – Job & Internship Application Management System",
    category: "Full Stack",
    tagline: "Individual Full-Stack Project",
    description: "An individual full-stack web application for managing job and internship applications, built with React.js, Node.js, Express.js, and PostgreSQL, featuring JWT authentication, RESTful API integration, and personal dashboard statistics.",
    tags: ["React.js", "Node.js", "Express.js", "PostgreSQL", "JWT Authentication", "RESTful API"],
    image: "/assets/projects/jobtrack.svg",
    icon: "Briefcase",
    github: null,
    demo: null,
    highlights: [
      "User registration and login with JWT authentication",
      "Add, edit, delete, and view applications",
      "Search and filtering functionality",
      "Personal dashboard with application statistics",
      "RESTful API integration"
    ]
  },
  {
    id: "flappy-bird",
    title: "Flappy Bird – Arcade Game",
    category: "Arcade Game",
    tagline: "First University Project – Third Semester",
    description: "A Flappy Bird-inspired arcade game developed as my first university project in the third semester, featuring one-button gameplay, pipe obstacles with collision detection, and a scoring system.",
    tags: ["One-Button Gameplay", "Pipe Obstacles", "Collision Detection", "Scoring System"],
    image: "/assets/projects/flappy-bird.svg",
    icon: "Gamepad2",
    github: null,
    demo: null,
    highlights: [
      "Flappy Bird-inspired arcade game",
      "One-button gameplay",
      "Pipe obstacles and collision detection",
      "Scoring system"
    ]
  },
  {
    id: "bus-tracking",
    title: "Bus Tracking Application",
    category: "Web Application",
    tagline: "University Group Project",
    description: "A web-based university bus tracking application developed through team collaboration using React.js, Node.js, and Google APIs to deliver location-based and map-related functionality.",
    tags: ["React.js", "Node.js", "Google APIs", "Group Project"],
    image: "/assets/projects/bus-tracking.svg",
    icon: "Bus",
    github: null,
    demo: null,
    highlights: [
      "Web-based university bus tracking application",
      "Location-based and map-related functionality",
      "Team collaboration and implementation"
    ]
  },
  {
    id: "intelligate",
    title: "IntelliGate – Smart University Access System",
    category: "Hardware & Software",
    tagline: "University Group Project",
    description: "A smart university access system built as a group project combining software and hardware integration for student ID-based identification, vehicle number identification, and automatic gate access control based on verification.",
    tags: ["Software & Hardware Integration", "Student ID Identification", "Vehicle Number Identification", "Access Control"],
    image: "/assets/projects/intelligate.svg",
    icon: "ShieldCheck",
    github: null,
    demo: null,
    highlights: [
      "Software and hardware integration",
      "Student ID-based identification",
      "Vehicle number identification",
      "Automatic gate access control based on verification"
    ]
  }
];

// Certificates structure strictly adhering to: "Do not invent personal information, certificates, projects, or achievements."
export const certificatesData = [
  {
    id: "cert-1",
    title: "Software Engineering / Web Development",
    issuer: "Certified Platform / Course Provider",
    date: "Add Completion Date",
    credentialId: "CERT-ID-XXXXX",
    image: "/assets/certificates/cert-placeholder.svg",
    verifyUrl: "https://www.linkedin.com/in/mohanaranjan-sulaksan-2b41a1343/",
    description: "Placeholder for your verified certificate in modern web architecture, JavaScript, or software engineering principles."
  },
  {
    id: "cert-2",
    title: "Data Structures & Algorithms / Problem Solving",
    issuer: "Verified Academy / Coding Platform",
    date: "Add Completion Date",
    credentialId: "CERT-ID-XXXXX",
    image: "/assets/certificates/cert-placeholder.svg",
    verifyUrl: "https://www.linkedin.com/in/mohanaranjan-sulaksan-2b41a1343/",
    description: "Placeholder for your credential verifying algorithmic problem solving, algorithmic complexity analysis, and data structure implementations."
  },
  {
    id: "cert-3",
    title: "Cloud & Backend Fundamentals",
    issuer: "Cloud / Training Organization",
    date: "Add Completion Date",
    credentialId: "CERT-ID-XXXXX",
    image: "/assets/certificates/cert-placeholder.svg",
    verifyUrl: "https://www.linkedin.com/in/mohanaranjan-sulaksan-2b41a1343/",
    description: "Placeholder for your certification in RESTful API development, database fundamentals, or cloud architecture."
  }
];
