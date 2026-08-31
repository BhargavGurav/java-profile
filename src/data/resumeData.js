// ============================================================
//  RESUME DATA — edit this file to update the website content
// ============================================================

export const personalInfo = {
  name: "Bhargav Gurav",
  title: "Software Engineer",
  location: "Pune, Maharashtra",
  phone: "+91 9021086157",
  email: "guravbhargav09@gmail.com",
  github: "guravbhargav09",
  githubUrl: "https://github.com/guravbhargav09",
  // LinkedIn URL — add yours here if you have one
  linkedin: "",
  linkedinUrl: "",
  // Set to your photo file placed in /public/photo.jpg
  // or use null to show an avatar with your initials
  photo: "/photo.jpg",
  tagline: "Java & Spring Boot Developer passionate about building scalable backend systems and solving real-world problems.",
  // Toggle the "Open to Work" badge on the hero avatar
  openToWork: true,
};

export const skills = [
  {
    category: "Programming Languages",
    icon: "💻",
    items: ["Java", "SQL", "JavaScript", "TypeScript", "Python", "C++"],
  },
  {
    category: "Backend Technologies",
    icon: "⚙️",
    items: ["Spring Boot", "Spring MVC", "Spring Data JPA", "Hibernate", "RESTful APIs", "Django", "FastAPI"],
  },
  {
    category: "Frontend Technologies",
    icon: "🎨",
    items: ["ReactJS", "HTML5", "CSS3", "Bootstrap"],
  },
  {
    category: "Databases",
    icon: "🗄️",
    items: ["MySQL", "PostgreSQL", "MongoDB"],
  },
  {
    category: "DevOps & Tools",
    icon: "🛠️",
    items: ["Git", "Azure DevOps (CI/CD)", "Docker", "Postman", "Maven", "Jira"],
  },
  {
    category: "Core Concepts",
    icon: "🧠",
    items: ["OOPs", "Data Structures & Algorithms", "Microservices Fundamentals"],
  },
];

export const experience = [
  {
    company: "Atlas Copco",
    location: "Pune, India",
    role: "Software Engineer",
    period: "Oct 2024 – Present",
    highlights: [
      "Developed and enhanced backend microservices using Java and Spring Boot, implementing RESTful APIs for Special Price Agreements, customer management, and company-specific configurations.",
      "Designed and implemented service-layer components using Spring Boot, Spring MVC, and Spring Data JPA, ensuring clean code structure and maintainability.",
      "Implemented company-specific configuration APIs that enabled dynamic feature availability based on sales company and customer context.",
      "Implemented request validation, exception handling, and transaction management for reliable and consistent API behavior across services.",
      "Optimized database interactions through efficient queries and indexing, improving response times for frequently used APIs.",
      "Built a Java-based utility to dynamically generate Cucumber feature files from structured business inputs, reducing manual test creation effort.",
      "Contributed to CI/CD processes by writing and maintaining Azure DevOps YAML pipelines for automated builds and daily test execution.",
      "Developed an internal solution to assist faster customer issue resolution using historical issue data and machine documentation, reducing average analysis time by ~10 hours.",
    ],
  },
];

export const projects = [
  {
    title: "Real Time Acoustic Signal Analysis",
    period: "Nov 2023 – May 2024",
    tech: ["Edge AI", "Jetson Nano", "Python", "MQTT", "SQLite3"],
    description:
      "Developed a solution to analyze acoustic/audio signals for detecting and classifying objects based on sound patterns.",
    highlights: [
      "Automated data acquisition through scripting and built end-to-end data pipelines.",
      "Implemented background automation services on Ubuntu (Jetson Nano) integrating Mosquitto (MQTT) broker.",
      "Integrated satellite communication (SatComm module) for data transmission in remote environments.",
      "Enhanced acoustic signal analysis for threat detection, object detection, and signal intelligence applications.",
    ],
    link: "",
  },
  {
    title: "JobPortal Website",
    period: "July 2023",
    tech: ["Python", "Django", "PostgreSQL"],
    description:
      "A web platform connecting students seeking job opportunities with recruiters searching for qualified candidates.",
    highlights: [
      "Designed a scalable solution supporting thousands of recruiters and millions of candidates.",
      "Enabled seamless job postings, efficient candidate applications, and easy access to applicant details.",
      "Implemented database-level automation to clean up obsolete records, improving system performance and data integrity.",
    ],
    link: "",
  },
];

export const education = [
  {
    institution: "Government College of Engineering, Jalgaon",
    degree: "B.Tech (Computer Engineering)",
    period: "2020 – 2024",
    score: "CGPA: 9.12",
    location: "Maharashtra",
  },
  {
    institution: "Orion English Medium School, Jalgaon",
    degree: "12th Standard (HSC)",
    period: "2019 – 2020",
    score: "95.4%",
    location: "Maharashtra",
  },
];

export const achievements = [
  {
    icon: "🏆",
    text: "Worked as a Django Developer in the college Software Development Cell (SDC), contributing to the Caravan Festival website.",
  },
  {
    icon: "🎯",
    text: 'Played a key role in organizing and conducting "CODE CONFLUX 24", a technical event at the college.',
  },
  {
    icon: "📋",
    text: "Served as Training & Placements Coordinator for the Computer Engineering branch in the final year.",
  },
  {
    icon: "🏐",
    text: "Secured 1st place in Volleyball at the college level as a member of the Computer Department team.",
  },
];
