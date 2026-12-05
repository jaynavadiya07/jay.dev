/**
 * Centralized editable portfolio content for JAY.DEV (Jay Navadiya).
 * Replace placeholder values below with your real details before publishing.
 * Do not store private API keys here — use environment variables (.env) for secrets/endpoints.
 */

export const SITE_CONFIG = {
  brand: 'JAY.DEV',
  owner: 'Jay Navadiya',
  domain: 'https://jaynavadiya.vercel.app',
  email: 'jaynavadiya07@gmail.com',
  availabilityText: 'OPEN TO OPPORTUNITIES',
  locationLabel: 'CSE // PORTFOLIO V1',
  resumeFilePath: '/Jay-Navadiya-Resume.pdf',
  // Set to true once you place Jay-Navadiya-Resume.pdf inside the /public folder
  resumeAvailable: false,
  socials: {
    github: 'https://github.com/jaynavadiya07',
    linkedin: 'https://www.linkedin.com/in/jay-navadiya/',
  },
}

export const ABOUT_DATA = {
  introTitle: 'A little about',
  introAccent: 'the person.',
  introDescription:
    'B.Tech 2nd Year Computer Science & Engineering student at CHARUSAT — curious, hands-on, and enthusiastic about building across web, software, and embedded systems.',
  storyHeading: 'Curious mind,',
  storyAccent: 'always building.',
  storyParagraphs: [
    "I'm Jay Navadiya, currently pursuing my B.Tech (2nd Year) in Computer Science & Engineering at CHARUSAT. I enjoy turning curiosity into working software — whether that's crafting interactive web interfaces, practicing data structures and problem solving, or experimenting with microcontrollers and embedded hardware.",
    'Right now, I am actively exploring modern full-stack web development, sharpening my core CS foundations, and learning new tools by building real projects. (Portrait photo coming soon!)',
  ],
  pillars: [
    {
      index: '01',
      id: 'background',
      title: 'Education & Background',
      hint: 'B.Tech 2nd Year — Computer Science & Engineering at CHARUSAT.',
      details: [
        'B.Tech in Computer Science & Engineering (2nd Year)',
        'Charotar University of Science and Technology (CHARUSAT)',
        'Building strong foundations in C, C++, and Data Structures',
      ],
    },
    {
      index: '02',
      id: 'interests',
      title: 'What I enjoy',
      hint: 'Exploring full-stack web, creative UI, and embedded systems.',
      details: [
        'Modern web development with React, Next.js & TypeScript',
        'Algorithmic problem solving & clean code architecture',
        'Hardware tinkering with Arduino, ESP32 & sensors',
      ],
    },
    {
      index: '03',
      id: 'journey',
      title: 'Mindset & Learning',
      hint: 'Enthusiastic to learn more, experiment, and ship meaningful work.',
      details: [
        'Learning by building, breaking, and iterating on projects',
        'Exploring AI tools, cloud deployment & developer workflows',
        'Open to collaborations, hackathons, and new challenges',
      ],
    },
  ],
  focusModes: [
    {
      id: 'builder',
      code: '01',
      label: 'Product Builder',
      headline: 'Turning raw ideas into usable web software.',
      summary: 'Focused on end-to-end execution — from clean UI states and responsive layouts to APIs and deployment.',
      tags: ['React', 'Vite', 'REST APIs', 'Vercel'],
    },
    {
      id: 'systems',
      code: '02',
      label: 'CS Foundations',
      headline: 'Thinking in data structures, algorithms, and trade-offs.',
      summary: 'Applying core computer science principles to write predictable, maintainable, and performant code.',
      tags: ['DSA', 'OOP', 'OS & Networks', 'DBMS'],
    },
    {
      id: 'craft',
      code: '03',
      label: 'UI & Motion Craft',
      headline: 'Interfaces that feel tactile, fast, and intentional.',
      summary: 'Combining smooth motion choreography, WebGL wireframe visuals, and keyboard-first accessibility.',
      tags: ['Framer Motion', 'Three.js', 'Accessibility', 'Design Systems'],
    },
    {
      id: 'learner',
      code: '04',
      label: 'Curious Explorer',
      headline: 'Always prototyping with new tools and architectures.',
      summary: 'Exploring TypeScript, Next.js, system design patterns, and modern developer tooling.',
      tags: ['TypeScript', 'System Design', 'Cloud', 'Open Source'],
    },
  ],
}

/**
 * Six reusable project slots.
 * Fill in title, category, summary, description, technologies, githubUrl, liveUrl, and image when ready.
 */
export const PROJECTS_DATA = [
  {
    slug: 'pathfinder-bot',
    number: '01',
    category: 'Embedded Systems / Robotics',
    title: 'PathFinder Bot',
    summary:
      'Autonomous PID line-following robot built with Arduino Uno, 6-channel IR sensor array, and L298N motor driver.',
    description:
      'Developed an autonomous line-following robot using Arduino Uno and an IR sensor array. Implemented a PID-based control algorithm in C/C++ to calculate real-time path corrections and dynamically adjust motor speeds for smooth and accurate line tracking.',
    role: 'Embedded Systems & PID Control Firmware (C/C++)',
    year: '2025',
    image: '/projects/pathfinder-bot.jpg',
    hasSimulation: true,
    technologies: [
      'Arduino Uno',
      'C / C++',
      'Arduino IDE',
      'IR Sensor Array',
      'PID Control',
      'L298N Motor Driver',
      'Embedded Systems',
    ],
    highlights: [
      'Real-time line position detection using six IR sensors.',
      'PID-based movement correction for smooth curve tracking.',
      'Independent left and right motor PWM speed control.',
      'Integral anti-windup clamping accumulated error between -50 and 50.',
      'Autonomous differential-drive robot architecture with line-loss safety stop.',
    ],
    technicalDetails: [
      { label: 'Weighted sensor calculation', detail: "Calculates the robot's position relative to the line across 6 active IR channels." },
      { label: 'PID algorithm', detail: 'Computes real-time steering correction using Proportional, Integral, and Derivative terms.' },
      { label: 'Integral anti-windup', detail: 'Clamps accumulated integral error between -50 and 50 to prevent overshoot.' },
      { label: 'PWM motor control', detail: 'Independently adjusts left and right DC gear motor speeds via L298N PWM outputs.' },
      { label: 'Line-loss detection', detail: 'Safely halts both motors when no line is detected beneath the sensor array.' },
    ],
    githubUrl: 'https://github.com/fenilfinava/PathFinder-Bot',
    liveUrl: '',
    hideRepoInDetail: true,
  },
  {
    slug: 'campusly',
    number: '02',
    category: 'Full-Stack Development',
    title: 'Campusly',
    status: 'Completed & Deployed',
    summary:
      'Learn. Grow. Belong. — A unified academic portal for CSPIT, CHARUSAT connecting students and administrators in one platform.',
    description:
      'Designed and developed a complete full-stack academic management portal for CSPIT, CHARUSAT. Built an integrated platform connecting students and administrators through role-based authentication, student management, campus events, academic timetables, and learning resources.',
    role: 'Full-Stack Design & Development (Core PHP, MySQL, AJAX, JS)',
    year: '2025',
    image: '',
    technologies: ['PHP', 'MySQL', 'JavaScript', 'HTML5', 'CSS3', 'AJAX', 'PDO', 'Git'],
    highlights: [
      'Student and Admin dashboards with role-based access control.',
      'AJAX-based student registration and dynamic management.',
      'Campus event discovery and student registration.',
      'Academic timetables and centralized study materials.',
      'Session security, PDO prepared statements, and Bcrypt password hashing.',
    ],
    technicalDetails: [
      { label: '3NF MySQL Schema', detail: 'Normalized relational database design connecting students, admins, events, timetables, and resources.' },
      { label: 'PDO Prepared Statements', detail: 'Parameterized SQL queries protecting all dynamic CRUD endpoints against SQL injection.' },
      { label: 'Bcrypt & Role-Based Auth', detail: 'Salted Bcrypt password hashing with session-verified Student and Admin access control.' },
      { label: 'AJAX Dynamic Operations', detail: 'Asynchronous student management operations for fast updates without full-page reloads.' },
      { label: 'Responsive Portal UI', detail: 'Built end-to-end with HTML5, CSS3, and JavaScript across desktop and mobile.' },
    ],
    githubUrl: 'https://github.com/jaynavadiya07/Campusly',
    liveUrl: 'https://campusly-portal.vercel.app/',
  },
  {
    slug: 'project-3',
    number: '03',
    category: 'ADD CATEGORY',
    title: 'Project three title',
    summary: 'Write a short project description here.',
    description:
      'Replace this summary with the full story of Project 03 — what problem it solves, how you built it, and what you learned.',
    role: 'Add your role and responsibilities',
    year: '20XX',
    image: '',
    technologies: ['Tech 01', 'Tech 02', 'Tech 03'],
    highlights: [
      'Key feature or architectural decision #1',
      'Key feature or measurable outcome #2',
    ],
    githubUrl: '',
    liveUrl: '',
  },
  {
    slug: 'project-4',
    number: '04',
    category: 'ADD CATEGORY',
    title: 'Project four title',
    summary: 'Write a short project description here.',
    description:
      'Replace this summary with the full story of Project 04 — what problem it solves, how you built it, and what you learned.',
    role: 'Add your role and responsibilities',
    year: '20XX',
    image: '',
    technologies: ['Tech 01', 'Tech 02', 'Tech 03'],
    highlights: [
      'Key feature or architectural decision #1',
      'Key feature or measurable outcome #2',
    ],
    githubUrl: '',
    liveUrl: '',
  },
  {
    slug: 'project-5',
    number: '05',
    category: 'ADD CATEGORY',
    title: 'Project five title',
    summary: 'Write a short project description here.',
    description:
      'Replace this summary with the full story of Project 05 — what problem it solves, how you built it, and what you learned.',
    role: 'Add your role and responsibilities',
    year: '20XX',
    image: '',
    technologies: ['Tech 01', 'Tech 02', 'Tech 03'],
    highlights: [
      'Key feature or architectural decision #1',
      'Key feature or measurable outcome #2',
    ],
    githubUrl: '',
    liveUrl: '',
  },
  {
    slug: 'project-6',
    number: '06',
    category: 'ADD CATEGORY',
    title: 'Project six title',
    summary: 'Write a short project description here.',
    description:
      'Replace this summary with the full story of Project 06 — what problem it solves, how you built it, and what you learned.',
    role: 'Add your role and responsibilities',
    year: '20XX',
    image: '',
    technologies: ['Tech 01', 'Tech 02', 'Tech 03'],
    highlights: [
      'Key feature or architectural decision #1',
      'Key feature or measurable outcome #2',
    ],
    githubUrl: '',
    liveUrl: '',
  },
]

export const SKILL_GROUPS = [
  {
    id: 'programming',
    number: '01',
    title: 'Programming & Core CS',
    subtitle: 'FOUNDATIONS & LOGIC',
    skills: ['C', 'C++ (Basic)', 'JavaScript', 'TypeScript', 'Data Structures', 'Problem Solving'],
  },
  {
    id: 'web-frontend',
    number: '02',
    title: 'Web & Frontend',
    subtitle: 'UI, MOTION & FRAMEWORKS',
    skills: ['HTML5', 'CSS3', 'React', 'Next.js', 'Framer Motion', 'Three.js'],
  },
  {
    id: 'backend-data',
    number: '03',
    title: 'Backend & Databases',
    subtitle: 'APIS & STORAGE',
    skills: ['Node.js', 'Express.js', 'Supabase', 'REST APIs', 'SQL Basics'],
  },
  {
    id: 'hardware',
    number: '04',
    title: 'Hardware & Embedded',
    subtitle: 'IOT & MICROCONTROLLERS',
    skills: ['Arduino', 'ESP32', 'IR Sensors', 'PID Control', 'Embedded Systems'],
  },
  {
    id: 'tools',
    number: '05',
    title: 'Tools & Deployment',
    subtitle: 'WORKFLOW & PLATFORMS',
    skills: ['Git', 'GitHub', 'Vercel', 'VS Code', 'AI Tools'],
  },
  {
    id: 'exploring',
    number: '06',
    title: 'Currently Exploring',
    subtitle: '2ND YEAR LEARNING TRACK',
    skills: ['System Design Basics', 'Full-Stack Architecture', 'Cloud Fundamentals', 'Open Source'],
  },
]

export const RESUME_SUMMARY = {
  profileText:
    'B.Tech 2nd Year Computer Science & Engineering student at CHARUSAT with a strong interest in web development, core programming, and embedded systems. Resume PDF will be added soon.',
  cards: [
    {
      index: '01',
      title: 'Education',
      hint: 'B.Tech in Computer Science & Engineering (2nd Year) — CHARUSAT.',
    },
    {
      index: '02',
      title: 'Focus Areas',
      hint: 'Web Development (React, Next.js, Node.js), Data Structures, and Embedded Systems.',
    },
    {
      index: '03',
      title: 'Highlights',
      hint: 'Resume PDF & verified project highlights will be updated here soon.',
    },
  ],
}
