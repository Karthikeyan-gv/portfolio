import profilePhoto from '../assets/profile.jpg';
import jobPortalScreenshot from '../assets/job-portal.jpg';
import whatsappScreenshot from '../assets/whatsapp-clone.jpg';

/**
 * Central static portfolio configuration (Single Source of Truth).
 * Update any field here — all sections, navigation, and cards read directly
 * from this object with zero hardcoded personal details in UI components.
 */
export const portfolioData = {
  identity: {
    greeting: "Hi, I'm",
    name: 'KARTHIKEYAN',
    roleTitle: 'Java Developer',
    roles: [
      'Java Developer',
      'Aspiring Software Engineer',
      'Problem Solver',
    ],
    tagline: '',
    profileImage: profilePhoto,
  },

  sections: [
    { id: 'home', label: 'Home', shortLabel: 'Home' },
    { id: 'about', label: 'About Me', shortLabel: 'About' },
    { id: 'skills', label: 'Skills & Tools', shortLabel: 'Skills' },
    { id: 'projects', label: 'Projects', shortLabel: 'Projects' },
    { id: 'experience', label: 'Experience', shortLabel: 'Experience' },
    { id: 'education', label: 'Education', shortLabel: 'Education' },
    { id: 'achievements', label: 'Achievements & Certifications', shortLabel: 'Achievements' },
    { id: 'resume', label: 'Resume', shortLabel: 'Resume' },
    { id: 'contact', label: 'Contact', shortLabel: 'Contact' },
  ],

  about: {
    subtitle: 'Behind the Code.',
    fullName: 'KARTHIKEYAN G',
    headline: 'CSE Student',
    mission: '',
    motto: '',
    lead: "I'm Karthikeyan, a CSE student and aspiring Software Engineer focused on Java development.",
    paragraphs: [
      'I focus on building practical, real-world applications with Java, Spring Boot, SQL, and React — from clean backend APIs to simple, usable frontend interfaces.',
      "I built ShopEZ, a MERN-based e-commerce application with user authentication, product listing, cart management, REST APIs, and database integration. I've also built backend applications using Java + Spring Boot with MySQL, focusing on clean structure, proper API design, and maintainable code.",
      "I'm continuously strengthening my skills in Java, Data Structures & Algorithms, Spring Boot, SQL, and Full-Stack Development.",
    ],
    closingStatement:
      'Currently open to Java Developer Internships, Software Engineering Internships, and entry-level opportunities.',
    highlights: [
      'BE in CSE (2024 – 2028) · CGPA 9.18/10',
      'Full Stack (MERN) Intern · TheSmartBridge',
      'NPTEL Java Certified · Elite (98%)',
    ],
  },

  skills: [
    {
      category: 'Programming Languages',
      items: ['Java', 'JavaScript', 'C', 'Python'],
    },
    {
      category: 'Frontend Development',
      items: ['HTML', 'CSS', 'React.js', 'Bootstrap'],
    },
    {
      category: 'Backend Development',
      items: ['Spring Boot', 'Node.js', 'Express.js', 'REST APIs'],
    },
    {
      category: 'Databases',
      items: ['MySQL', 'MongoDB'],
    },
    {
      category: 'Developer Tools',
      items: ['Git', 'GitHub', 'Postman'],
    },
    {
      category: 'CS Fundamentals',
      items: ['DSA', 'OOP'],
    },
  ],

  codingProfiles: [
    {
      label: 'LeetCode',
      hint: 'DSA & Problem Solving',
      display: 'leetcode.com/u/Karthikeyan-gv',
      url: 'https://leetcode.com/u/Karthikeyan-gv/',
    },
  ],

  // Keep project descriptions and feature bullets user-focused & HR-friendly (avoid deep implementation jargon)
  projects: [
    {
      name: 'Online Job Portal System',
      date: 'Full-Stack · Java & React',
      description:
        'A full-stack hiring platform connecting job seekers and employers with secure role-based login, smart job filtering, and candidate tracking.',
      technologies: [
        'Java 17',
        'Spring Boot',
        'Spring Security (JWT)',
        'MySQL',
        'React.js',
        'Bootstrap',
        'Axios',
        'REST APIs',
      ],
      features: [
        '3 roles — Job Seeker, Employer, and Admin — with secure login using JWT.',
        'Job search with filters for location, job type, salary, and category.',
        'Job seekers can upload their resume, apply in one click, and track application status.',
        'Employers get a Kanban board to manage candidates, while Admins get platform analytics.',
      ],
      screenshot: jobPortalScreenshot,
      githubUrl: 'https://github.com/Karthikeyan-gv/online-job-portal-system',
      liveUrl: '',
    },
    {
      name: 'WhatsApp Web Clone',
      date: 'React SPA',
      description:
        'A responsive WhatsApp Web interface built with React, letting users browse chats, status updates, calls, channels, and communities smoothly across devices.',
      technologies: ['React.js', 'React Router', 'Bootstrap', 'Axios', 'Vite'],
      features: [
        'Chats, Status, Calls, Channels, and Communities pages built with React Router.',
        'Interactive chat list, search bar, and messaging window using reusable components.',
        'Data loaded cleanly using a custom Axios hook with fallback error handling.',
        'Responsive UI built with Bootstrap and deployed live on Vercel.',
      ],
      screenshot: whatsappScreenshot,
      githubUrl: 'https://github.com/Karthikeyan-gv/whatsapp-clone',
      liveUrl: 'https://whatsapp-clone-nu-rosy.vercel.app/',
    },
  ],

  /*
   * Internship template for all current & future roles:
   * - role / organization / location / duration
   * - 4 crisp action bullets: Built [Project], Developed [Backend/API], Created [Frontend/UI], Implemented [Auth/Feature + impact]
   * - technologies (up to 5 tags) + credentialLine (Certificate ID)
   */
  experience: [
    {
      role: 'Full Stack Development Intern',
      organization: 'TheSmartBridge · Virtual Internship Program',
      location: 'Remote',
      duration: 'Jul 2026 – Aug 2026',
      credentialLine: 'Certificate ID: VIP-FSD-2026-4452 · Issued Sep 16, 2026',
      summary: '',
      responsibilities: [
        'Built ShopEZ, a full-stack e-commerce app with login, product listing, cart, and order flow.',
        'Developed REST APIs with Node.js + Express.js and stored data in MongoDB.',
        'Created responsive frontend with React.js and connected it to backend APIs.',
        'Implemented JWT-based authentication for secure login.',
      ],
      achievements: [],
      technologies: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'REST APIs'],
    },
  ],

  achievements: [
    {
      title: '"VIZORA" UI&UX Design Competition',
      badge: '2nd Prize',
      issuer: 'Department of Computer Science and Engineering, Mahendra Engineering College',
      date: 'March 2026',
      description:
        'Awarded Second Prize in the VIZORA UI&UX Design Competition at Mahendra Engineering College, Namakkal.',
    },
  ],

  certifications: [
    {
      title: 'Frontend Developer (React)',
      issuer: 'HackerRank',
      issueDate: 'Dec 15, 2026',
      badge: 'Role Certification',
      credentialId: '57B0396CEB50',
      highlights: [
        'Passed the HackerRank role certification test validating practical proficiency in React and modern frontend development.',
      ],
      skill: 'React.js',
    },
    {
      title: 'Programming in Java',
      issuer: 'NPTEL · IIT Kharagpur',
      issueDate: 'Jan – Apr 2026',
      badge: 'Elite · 98%',
      credentialId: 'NPTEL26CS36S864901719',
      highlights: [
        'Scored 98% consolidated (24.88/25 assignments, 73.5/75 exam) among 19,306 candidates — covering OOP, collections, exception handling, and file I/O.',
      ],
      skill: 'Java',
    },
    {
      title: 'Data Structures and Algorithms (DSA)',
      issuer: 'Infosys Springboard',
      issueDate: 'Apr – May 2025',
      highlights: [
        'Covered arrays, linked lists, stacks, queues, trees, graphs, hashing, and algorithm design & complexity analysis.',
      ],
      skill: 'DSA',
    },
    {
      title: 'Python Foundation Certification',
      issuer: 'Infosys Springboard',
      issueDate: 'Oct 2025',
      highlights: [
        'Verified foundational proficiency in Python syntax, control flow, and structured problem-solving.',
      ],
      skill: 'Python',
    },
    {
      title: 'C Programming',
      issuer: 'Infosys Springboard',
      issueDate: 'Oct – Dec 2024',
      highlights: [
        'Covered structured C programming fundamentals, functions, pointers, and core memory concepts.',
      ],
      skill: 'C',
    },
  ],

  education: [
    {
      degree: 'BE, Computer Science & Engineering',
      college: 'Mahendra Engineering College',
      duration: '2024 – 2028',
      scoreLabel: 'CGPA: 9.18 / 10',
      achievements: [],
    },
    {
      degree: 'Senior Secondary (XII), Computer Science',
      college: 'SRM Hr. Sec. School',
      duration: '2024',
      scoreLabel: 'Percentage: 83.33%',
      achievements: [],
    },
  ],

  resume: {
    pdfPath: '/resume.pdf',
    fileName: 'KARTHIKEYAN_G_Resume.pdf',
    title: 'KARTHIKEYAN G — Curriculum Vitae',
    subtitle: 'BE Computer Science & Engineering (2024 – 2028) · Salem, Tamil Nadu',
    summary:
      'Motivated Computer Science & Engineering student seeking software engineering and full-stack development internship opportunities to apply Java, Spring Boot, MERN stack, and DSA problem-solving skills.',
  },

  contact: {
    email: 'karthikeyan15786@gmail.com',
    location: 'Salem - 636451, Tamil Nadu',
    linkedin: 'https://www.linkedin.com/in/karthikeyangv',
    github: 'https://github.com/Karthikeyan-gv',
    otherLinks: [],
  },
};
