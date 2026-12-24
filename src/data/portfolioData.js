import profilePhoto from '../assets/profile.jpg';
import kLogo from '../assets/k-logo.png';
import wordmarkLogo from '../assets/karthikeyan-wordmark.png';
import jobPortalScreenshot from '../assets/job-portal.jpg';
import whatsappScreenshot from '../assets/whatsapp-clone.jpg';

/**
 * Local bundled media & document registry.
 * Add or swap images / PDF files here — all sections reference this map.
 */
export const portfolioAssets = {
  kLogo,
  wordmarkLogo,
  profilePhoto,
  jobPortalScreenshot,
  whatsappScreenshot,
  resumePdfPath: '/Karthikeyan_G_Resume.pdf',
};

/**
 * Central Portfolio Database (Single Source of Truth).
 * Every title, heading, section label, image, card entry, button text,
 * and contact link is driven from this file so future edits stay in one place.
 */
export const portfolioData = {
  site: {
    title: 'Karthikeyan G',
    brandName: 'KARTHIKEYAN',
    backHomeLabel: 'Back to Home',
    logo: portfolioAssets.kLogo,
    logoAlt: 'Karthikeyan G glass K logo',
    brandLogo: portfolioAssets.wordmarkLogo,
    brandLogoAlt: 'Karthikeyan G wordmark',
  },

  navigation: {
    /**
     * Master section registry controlling order, numbering, titles, and perimeter placement:
     * - placement: 'home' | 'dock' | 'top'
     * - edgeSlot (all devices): 'left-top' | 'left-bottom' | 'right-top' | 'right-bottom' | 'bottom-left' | 'bottom-right' | 'hero-cta' | 'top-right'
     */
    sections: [
      { id: 'home', index: '01', title: 'Home', shortLabel: 'Home', placement: 'home' },
      {
        id: 'about',
        index: '02',
        title: 'About Me',
        shortLabel: 'About',
        placement: 'dock',
        edgeSlot: 'bottom-left',
      },
      {
        id: 'skills',
        index: '03',
        title: 'Skills & Tools',
        shortLabel: 'Skills',
        placement: 'dock',
        edgeSlot: 'bottom-right',
      },
      {
        id: 'projects',
        index: '04',
        title: 'Projects',
        shortLabel: 'Projects',
        placement: 'dock',
        edgeSlot: 'right-top',
      },
      {
        id: 'experience',
        index: '05',
        title: 'Experience',
        shortLabel: 'Experience',
        placement: 'dock',
        edgeSlot: 'right-bottom',
      },
      {
        id: 'education',
        index: '06',
        title: 'Education',
        shortLabel: 'Education',
        placement: 'dock',
        edgeSlot: 'left-top',
      },
      {
        id: 'achievements',
        index: '07',
        title: 'Achievements & Certifications',
        shortLabel: 'Achievements',
        placement: 'dock',
        edgeSlot: 'left-bottom',
      },
      {
        id: 'resume',
        index: '08',
        title: 'Resume',
        shortLabel: 'Resume',
        placement: 'top',
        edgeSlot: 'hero-cta',
      },
      {
        id: 'contact',
        index: '09',
        title: 'Contact',
        shortLabel: 'Contact',
        placement: 'top',
        edgeSlot: 'top-right',
      },
    ],
  },

  hero: {
    greeting: "Hi, I'm",
    name: 'KARTHIKEYAN',
    intro: {
      prefix: 'K',
      anchor: 'ART',
      suffix: 'HIKEYAN',
      fadeSuffix: 'IST',
    },
    roles: [
      'Java Full-Stack Developer',
      'Aspiring Software Engineer',
      'CSE Student',
    ],
    tagline: '',
    ctaButtons: [
      { id: 'resume', label: 'Resume' },
      { id: 'projects', label: 'See My Works' },
    ],
  },

  about: {
    subtitle: 'Behind the Code.',
    fullName: 'KARTHIKEYAN G',
    headline: 'CSE Student',
    profileImage: portfolioAssets.profilePhoto,
    profileAlt: 'Karthikeyan G portrait',
    lead: "I'm Karthikeyan, a CSE student and aspiring Software Engineer focused on Java development.",
    paragraphs: [
      'I focus on building practical, real-world applications with Java, Spring Boot, SQL, and React — from clean backend APIs to simple, usable frontend interfaces.',
      "I built ShopEZ, a MERN-based e-commerce application with user authentication, product listing, cart management, REST APIs, and database integration. I've also built backend applications using Java + Spring Boot with MySQL, focusing on clean structure, proper API design, and maintainable code.",
      "I'm continuously strengthening my skills in Java, Data Structures & Algorithms, Spring Boot, SQL, and Full-Stack Development.",
    ],
    closingStatement:
      'Currently open to Java Developer Internships, Software Engineering Internships, and entry-level opportunities.',
    highlightsTitle: 'Snapshot',
    highlights: [
      'BE in CSE (2024 – 2028) · CGPA 9.18/10',
      'Full Stack (MERN) Intern · TheSmartBridge',
      'NPTEL Java Certified · Elite (98%)',
    ],
    emptyTitle: 'Section Ready · About Me',
    emptyMessage:
      'Add your bio, headline, and profile image in portfolioData.js to populate this section.',
  },

  skills: {
    codingProfileSingularTitle: 'Coding Profile',
    codingProfilePluralTitle: 'Coding Profiles',
    emptyCategoryPrefix: 'Add skills under',
    categories: [
      {
        category: 'Programming Languages',
        items: ['Java', 'JavaScript', 'Python'],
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
  },

  // Keep project descriptions and feature bullets user-focused & HR-friendly (avoid deep implementation jargon)
  projects: {
    githubLabel: 'GitHub ↗',
    liveLabel: 'Live Demo ↗',
    emptyTitle: 'Section Ready · Projects',
    emptyMessage:
      'Add projects (name, description, technologies, features, screenshots, and links) in portfolioData.js.',
    items: [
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
        screenshot: portfolioAssets.jobPortalScreenshot,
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
        screenshot: portfolioAssets.whatsappScreenshot,
        githubUrl: 'https://github.com/Karthikeyan-gv/whatsapp-clone',
        liveUrl: 'https://whatsapp-clone-nu-rosy.vercel.app/',
      },
    ],
  },

  /*
   * Internship template for all current & future roles:
   * - role / organization / location / duration
   * - 4 crisp action bullets: Built [Project], Developed [Backend/API], Created [Frontend/UI], Implemented [Auth/Feature + impact]
   * - technologies (up to 5 tags) + credentialLine (Certificate ID)
   */
  experience: {
    emptyTitle: 'Section Ready · Experience',
    emptyMessage:
      'Add internships or roles in portfolioData.js to populate this timeline.',
    items: [
      {
        role: 'Full Stack Development Intern',
        organization: 'TheSmartBridge · Virtual Internship Program',
        location: 'Remote',
        duration: 'Jul 2026 – Aug 2026',
        credentialLine: 'Certificate ID: VIP-FSD-2026-4452',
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
  },

  education: {
    emptyTitle: 'Section Ready · Education',
    emptyMessage:
      'Add your academic degrees, institutions, durations, and grades in portfolioData.js.',
    items: [
      {
        degree: 'BE., Computer Science & Engineering',
        college: 'Mahendra Engineering College, Namakkal',
        duration: '2024 – 2028',
        scoreLabel: 'CGPA: 9.18 / 10',
        achievements: [],
      },
      {
        degree: 'Senior Secondary (XII), Computer Science',
        college: 'SRM Hr. Sec. School',
        duration: '2024',
        scoreLabel: 'Percentage: 83.3%',
        achievements: [],
      },
    ],
  },

  achievements: {
    certificationsTitle: 'Verified Certifications',
    awardsTitle: 'Awards & Recognition',
    credentialPrefix: 'Credential ID:',
    emptyTitle: 'Section Ready · Achievements & Certifications',
    emptyMessage:
      'Add awards or certifications in portfolioData.js to populate this section.',
    certifications: [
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
        title: 'Data Structures and Algorithms (DSA)',
        issuer: 'Infosys Springboard',
        issueDate: 'Apr – May 2025',
        highlights: [
          'Covered arrays, linked lists, stacks, queues, trees, graphs, hashing, and algorithm design & complexity analysis.',
        ],
        skill: 'DSA',
      },
    ],
    awards: [
      {
        title: '"VIZORA" UI&UX Design Competition',
        badge: '2nd Prize',
        issuer: 'Department of CSE, Mahendra Engineering College, Namakkal',
      },
    ],
  },

  resume: {
    badge: 'PDF Document',
    downloadLabel: 'Download PDF',
    openTabLabel: 'Open Tab ↗',
    pdfPath: portfolioAssets.resumePdfPath,
    fileName: 'Karthikeyan_G_Resume.pdf',
    title: 'KARTHIKEYAN G — Resume',
    subtitle: 'B.E, Computer Science & Engineering (2024 – 2028) · Salem, Tamil Nadu',
    summary:
      'Motivated Computer Science & Engineering student seeking software engineering and full-stack development internship opportunities to apply Java, Spring Boot, React, SQL, and DSA problem-solving skills.',
  },

  contact: {
    availabilityBadge: 'Open to Internship Opportunities',
    bannerTitle: "Let's Connect",
    bannerSubtitle: 'Software Engineering & Full-Stack Development roles.',
    sendEmailLabel: 'Send Email',
    copyEmailLabel: 'Copy Email',
    copiedLabel: 'Copied ✓',
    email: 'karthikeyan15786@gmail.com',
    emailCard: {
      label: 'Email',
      hint: 'Direct inbox',
    },
    location: {
      label: 'Location',
      hint: 'Based in India',
      value: 'Salem, Tamil Nadu',
    },
    channels: [
      {
        label: 'LinkedIn',
        hint: 'Professional network',
        display: 'linkedin.com/in/karthikeyangv',
        url: 'https://www.linkedin.com/in/karthikeyangv',
        external: true,
      },
      {
        label: 'GitHub',
        hint: 'Code & repositories',
        display: 'github.com/Karthikeyan-gv',
        url: 'https://github.com/Karthikeyan-gv',
        external: true,
      },
    ],
    emptyTitle: 'Section Ready · Contact',
    emptyMessage:
      'Add your email address, location, and social links in portfolioData.js to populate this section.',
  },
};
