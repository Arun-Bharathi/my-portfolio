// All portfolio content lives here — edit this file to update the site.
// Content is taken from the resume (ArunKumar.S.pdf).

import type { StaticImageData } from "next/image";

export const PROFILE = {
  name: "Arun Kumar",
  fullName: "Arun Kumar S",
  initials: "AK",
  location: "Chennai, Tamil Nadu, India",
  email: "arunselvaraj2298@gmail.com",
  phone: "+91 7200107338",
  languages: "English, Tamil",
  experienceYears: "4+",
  intro:
    "I build responsive, accessible and high-performance web applications with React.js, Next.js and TypeScript.",
  about:
    "Software Developer with 4 years of experience building scalable web applications using React.js, Next.js, TypeScript, Redux and REST APIs. Skilled in API integration, state management, performance optimization, Agile development and modern frontend architecture.",
};

export const SOCIALS = [
  { label: "GitHub", href: "https://github.com/Arun-Bharathi", icon: "github" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/arun-kumar-s-3a17b6248", icon: "linkedin" },
] as const;

const DEVICON = "https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons";

// Skills are shown grouped by these categories, in this order
export const SKILL_CATEGORIES = [
  "Languages",
  "Frameworks & Libraries",
  "UI & Styling",
  "Tools & Version Control",
] as const;

export const SKILLS: {
  name: string;
  icon: string;
  category: (typeof SKILL_CATEGORIES)[number];
  /** Brand colour used for the hover glow (black/white brands use slate so they show in both themes) */
  color: string;
  invertInDark?: boolean;
}[] = [
  { name: "JavaScript", icon: `${DEVICON}/javascript/javascript-original.svg`, category: "Languages", color: "#F7DF1E" },
  { name: "TypeScript", icon: `${DEVICON}/typescript/typescript-original.svg`, category: "Languages", color: "#3178C6" },
  { name: "HTML5", icon: `${DEVICON}/html5/html5-original.svg`, category: "Languages", color: "#E34F26" },
  { name: "CSS3", icon: `${DEVICON}/css3/css3-original.svg`, category: "Languages", color: "#1572B6" },
  { name: "React.js", icon: `${DEVICON}/react/react-original.svg`, category: "Frameworks & Libraries", color: "#61DAFB" },
  {
    name: "Next.js",
    icon: `${DEVICON}/nextjs/nextjs-original.svg`,
    category: "Frameworks & Libraries",
    color: "#64748B",
    invertInDark: true,
  },
  { name: "Node.js", icon: `${DEVICON}/nodejs/nodejs-original.svg`, category: "Frameworks & Libraries", color: "#5FA04E" },
  { name: "Redux", icon: `${DEVICON}/redux/redux-original.svg`, category: "Frameworks & Libraries", color: "#764ABC" },
  {
    name: "Material UI",
    icon: `${DEVICON}/materialui/materialui-original.svg`,
    category: "UI & Styling",
    color: "#007FFF",
  },
  {
    name: "ShadCN UI",
    icon: "https://cdn.jsdelivr.net/npm/simple-icons@15.0.0/icons/shadcnui.svg",
    category: "UI & Styling",
    color: "#64748B",
    invertInDark: true,
  },
  // Untitled UI has no public CDN logo — simple local version, swap in the official SVG if you have it
  { name: "Untitled UI", icon: "/logos/untitledui.svg", category: "UI & Styling", color: "#7F56D9" },
  {
    name: "Tailwind CSS",
    icon: `${DEVICON}/tailwindcss/tailwindcss-original.svg`,
    category: "UI & Styling",
    color: "#06B6D4",
  },
  { name: "Bootstrap", icon: `${DEVICON}/bootstrap/bootstrap-original.svg`, category: "UI & Styling", color: "#7952B3" },
  { name: "Git", icon: `${DEVICON}/git/git-original.svg`, category: "Tools & Version Control", color: "#F05032" },
  {
    name: "GitHub",
    icon: `${DEVICON}/github/github-original.svg`,
    category: "Tools & Version Control",
    color: "#64748B",
    invertInDark: true,
  },
  {
    name: "Bitbucket",
    icon: `${DEVICON}/bitbucket/bitbucket-original.svg`,
    category: "Tools & Version Control",
    color: "#0052CC",
  },
];

export const EXPERIENCE = [
  {
    role: "Software Developer (Frontend)",
    company: "Genrichers Innovations Pvt. Ltd",
    period: "Jan 2024 – Present",
    projects: [
      {
        name: "Impacteers – AI Powered B2T Platform",
        points: [
          "Developed responsive and user-friendly interfaces for LMS, Skill Assessment, Resume Builder and Job Portal modules using Next.js, React.js, ShadCN UI and Material-UI.",
          "Built LMS features including course pages, admin dashboards and enrollment screens, integrating REST APIs for smooth data flow.",
          "Implemented skill assessment modules with interactive quizzes, progress tracking and result dashboards.",
          "Created a Resume Builder with multiple templates, live preview and PDF download, and Job Portal pages for searching, filtering and applying to jobs.",
          "Managed application state with Redux Toolkit and Context API, and built reusable components that improved performance and kept the UI consistent.",
        ],
      },
      {
        name: "Glueblu – HRMS Application",
        points: [
          "Contributed to frontend development and maintenance of Glueblu, a community-based React.js and MUI web application.",
          "Developed and deployed a Performance Management Goal Approval module with complete workflow automation, and a functional LMS user interface.",
          "Built a Jira-inspired Task Management System with task categorization, progress tracking and streamlined team workflows.",
          "Integrated RESTful APIs throughout the UI layer to improve functionality and end-user experience.",
        ],
      },
    ],
  },
  {
    role: "Software Developer (Frontend)",
    company: "Talexo Solutions Pvt. Ltd",
    period: "Jan 2023 – Dec 2023",
    projects: [
      {
        name: "Green Avatar – Community Web Application",
        points: [
          "Developed and maintained core frontend features for Green Avatar, a React.js and Material-UI community platform focused on social interaction and user engagement.",
          "Implemented post viewing, blog/article creation and reading, user group and profile management, and event creation and viewing.",
          "Diagnosed and resolved UI bugs and performance bottlenecks, improving page load times.",
          "Collaborated with backend teams to integrate APIs and ensure consistent data flow.",
        ],
      },
    ],
  },
];

export const EDUCATION = [
  {
    degree: "Master of Computer Applications (MCA)",
    school: "Sri Muthukumaran Institute Of Technology, Chennai.",
    period: "2018 – 2020",
    score: "CGPA: 7.4",
  },
  {
    degree: "Bachelor of Computer Applications (BCA)",
    school: "Sri Muthukumaran Arts & Science College, Chennai.",
    period: "2015 – 2018",
    score: "CGPA: 7.2",
  },
  {
    degree: "Higher Secondary Education (HSC)",
    school: "Sundaram Government Higher Secondary School, Chennai.",
    period: "2014 – 2015",
    score: "Percentage: 74%",
  },
   {
    degree: "Secondary Education (SSLC)",
    school: "Government High School, Chennai.",
    period: "2012 – 2013",
    score: "Percentage: 86%",
  },
];

// href is optional — add a live/demo link to show the open-link icon.
export const PROJECTS: {
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
  /** Also picks the preview sketch: cap = course grid, briefcase = task board, users = feed */
  icon: "cap" | "briefcase" | "users";
  company: string;
  features: string[];
  /** Case-study copy, written from the resume's experience points */
  caseStudy: { problem: string; built: string[]; impact: string };
  href?: string;
  /** Screenshot shown in the browser preview, e.g. `import impacteersShot from "@/assets/projects/impacteers.png"` */
  image?: StaticImageData;
}[] = [
  {
    title: "Impacteers",
    subtitle: "AI Powered B2T Platform",
    description:
      "LMS, skill assessments, resume builder with live preview & PDF export, and a job portal.",
    tags: ["Next.js", "ShadCN", "Redux Toolkit"],
    icon: "cap",
    company: "Genrichers Innovations",
    features: ["LMS", "Skill Assessments", "Resume Builder", "Job Portal"],
    caseStudy: {
      problem:
        "Learners and job seekers needed one platform to take courses, prove their skills, build a resume and apply for jobs.",
      built: [
        "LMS course pages, admin dashboards and enrollment screens wired to REST APIs",
        "Skill assessments with interactive quizzes, progress tracking and result dashboards",
        "A Resume Builder with multiple templates, live preview and PDF download",
        "Job Portal pages for searching, filtering and applying to jobs",
      ],
      impact:
        "Redux Toolkit, Context API and reusable components improved performance and kept the UI consistent across all four modules.",
    },
  },
  {
    title: "Glueblu",
    subtitle: "HRMS Application",
    description:
      "Goal approval workflows, an LMS interface and a Jira-inspired task management system.",
    tags: ["React.js", "MUI", "REST APIs"],
    icon: "briefcase",
    company: "Genrichers Innovations",
    features: ["Goal Approvals", "LMS", "Task Management"],
    caseStudy: {
      problem: "HR teams needed structured goal approvals, learning and task tracking inside one HRMS.",
      built: [
        "A Performance Management Goal Approval module with complete workflow automation",
        "A functional LMS user interface",
        "A Jira-inspired Task Management System with categorization and progress tracking",
      ],
      impact: "Streamlined team workflows, with RESTful APIs integrated across the UI for a better end-user experience.",
    },
  },
  {
    title: "Green Avatar",
    subtitle: "Community Web Application",
    description:
      "Posts, blogs, user groups, profiles and events for an engaged community.",
    tags: ["React.js", "MUI", "REST APIs"],
    icon: "users",
    company: "Talexo Solutions",
    features: ["Posts & Blogs", "User Groups", "Events"],
    caseStudy: {
      problem: "A community platform needed engaging spaces for people to share, read, connect and meet up.",
      built: [
        "Post viewing plus blog/article creation and reading",
        "User group and profile management",
        "Event creation and viewing",
      ],
      impact:
        "Diagnosed and fixed UI bugs and performance bottlenecks, improving page load times, and worked with backend teams on consistent API data flow.",
    },
  },
];

// `metric` is the big highlight on each card, `title` the short caption under it
export const ACHIEVEMENTS: {
  metric: string;
  title: string;
  description: string;
  icon: "rocket" | "bolt" | "components";
  tags: string[];
}[] = [
  {
    metric: "3",
    title: "Product features shipped",
    description:
      "Delivered 3 end-to-end product features (LMS, Skill Assessment, Job Portal) within a cross-functional team, shipped on schedule.",
    icon: "rocket",
    tags: ["Teamwork", "On-time delivery"],
  },
  {
    metric: "Faster",
    title: "App performance",
    description:
      "Reduced component re-renders by adopting Redux Toolkit and memoized selectors, measurably improving app performance.",
    icon: "bolt",
    tags: ["Performance", "Redux Toolkit"],
  },
  {
    metric: "~30%",
    title: "Quicker feature development",
    description:
      "Standardized a reusable UI component library with ShadCN and MUI, cutting new-feature development time by ~30%.",
    icon: "components",
    tags: ["Design System", "ShadCN", "MUI"],
  },
];

export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Education", href: "#education" },
  { label: "Projects", href: "#projects" },
  { label: "Achievements", href: "#achievements" },
  { label: "Contact", href: "#contact" },
];
