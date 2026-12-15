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
  introTitle: 'Engineering,',
  introAccent: 'from fundamentals up.',
  introDescription:
    'B.Tech Computer Science & Engineering undergraduate at CHARUSAT (Changa, Gujarat) — building full-stack web software, applied AI applications, and embedded systems.',
  storyHeading: 'Code, systems,',
  storyAccent: 'and steady iteration.',
  storyParagraphs: [
    "I'm Jay Navadiya, a 2nd-year B.Tech Computer Science & Engineering student at Charotar University of Science and Technology (CHARUSAT). My coursework in C, C++, Data Structures, OOP, and DBMS gives me the foundation; building projects is how I test what actually works.",
    'My primary focus is full-stack web engineering and practical AI applications — designing responsive React interfaces, structuring clean backend APIs, and integrating LLM workflows into tools people can actually use.',
  ],
  journey: [
    {
      phase: '01',
      period: 'YEAR 01 // FOUNDATIONS',
      title: 'C, C++ & Embedded Control',
      detail:
        'Started with structured programming, pointers, and hardware logic — culminating in PathFinder Bot, a PID-controlled autonomous line-following robot on Arduino Uno.',
    },
    {
      phase: '02',
      period: 'YEAR 02 // CORE CS & WEB',
      title: 'Full-Stack Web & DSA',
      detail:
        'Transitioned into React, modern JavaScript/TypeScript, REST APIs, and relational databases alongside daily data structures and algorithmic problem solving.',
    },
    {
      phase: '03',
      period: 'CURRENT // BUILDING NEXT',
      title: 'Full-Stack + AI Applications',
      detail:
        'Combining end-to-end web architecture with LLM APIs, prompt pipelines, and cloud deployment to ship fast, reliable, AI-enabled products.',
    },
  ],
  pillars: [
    {
      index: '01',
      id: 'background',
      title: 'CHARUSAT CSE',
      hint: 'B.Tech Computer Science & Engineering (2nd Year) at CHARUSAT, Changa.',
      details: [
        'Degree: B.Tech in Computer Science & Engineering (2nd Year)',
        'University: Charotar University of Science and Technology (CHARUSAT)',
        'Core Coursework: Data Structures & Algorithms, OOP, DBMS, OS & Computer Networks',
      ],
    },
    {
      index: '02',
      id: 'interests',
      title: 'Full-Stack & AI',
      hint: 'End-to-end web architecture paired with practical AI integrations.',
      details: [
        'Frontend & UI: React, TypeScript, Next.js, Framer Motion & accessible design systems',
        'Backend & Data: Node.js, REST APIs, PostgreSQL / MongoDB & Vercel deployment',
        'AI Applications: LLM API integration, structured outputs, RAG basics & developer tooling',
      ],
    },
    {
      index: '03',
      id: 'journey',
      title: 'How I Learn',
      hint: 'Build first, debug deeply, and refine through real constraints.',
      details: [
        'Turning coursework concepts into deployed web apps and hardware prototypes',
        'Writing readable, modular code over quick one-off hacks',
        'Open to internships, collaborative builds, and engineering hackathons',
      ],
    },
  ],
  focusModes: [
    {
      id: 'fullstack',
      code: '01',
      label: 'Full-Stack Engineering',
      headline: 'Designing and shipping complete web applications end to end.',
      summary:
        'From component architecture and state management on the frontend to RESTful APIs, database schemas, and production hosting.',
      tags: ['React', 'Next.js', 'TypeScript', 'Node.js', 'REST APIs'],
    },
    {
      id: 'ai',
      code: '02',
      label: 'AI Applications',
      headline: 'Integrating language models into practical, usable software.',
      summary:
        'Exploring LLM APIs, context-aware workflows, and clean UX around AI responses so intelligence feels reliable rather than gimmicky.',
      tags: ['LLM APIs', 'Prompt Engineering', 'AI Workflows', 'Automation'],
    },
    {
      id: 'systems',
      code: '03',
      label: 'CS & Embedded',
      headline: 'Grounded in algorithms, memory, and hardware-level logic.',
      summary:
        'Applying DSA, object-oriented design, and C/C++ fundamentals across both software systems and microcontroller projects.',
      tags: ['C / C++', 'DSA', 'DBMS', 'Arduino / PID'],
    },
    {
      id: 'craft',
      code: '04',
      label: 'Interface Craft',
      headline: 'Fast, tactile interfaces with purposeful motion.',
      summary:
        'Balancing visual clarity, keyboard accessibility, and GPU-friendly animations using CSS, Framer Motion, and Three.js.',
      tags: ['Framer Motion', 'Three.js', 'CSS Architecture', 'Accessibility'],
    },
  ],
}

/**
 * Six reusable project slots.
 * Fill in title, category, summary, description, technologies, githubUrl, liveUrl, and image when ready.
 */
export const PROJECTS_DATA = [
  {
    slug: 'campusly',
    number: '01',
    category: 'Full-Stack Development',
    title: 'Campusly',
    status: 'Completed & Deployed',
    summary:
      'Learn. Grow. Belong. — A unified academic portal for CSPIT, CHARUSAT connecting students and administrators in one platform.',
    problem:
      'Academic resources, event announcements, and student management at college level are often scattered across separate channels and manual workflows.',
    solution:
      'Built an integrated full-stack portal with role-based Student and Admin dashboards, centralized timetables, event registration, and AJAX-driven management backed by a normalized MySQL schema.',
    description:
      'Designed and developed a complete full-stack academic management portal for CSPIT, CHARUSAT. Built an integrated platform connecting students and administrators through role-based authentication, student management, campus events, academic timetables, and learning resources.',
    role: 'Individual Full-Stack Design & Development (Core PHP, MySQL, AJAX, JavaScript)',
    year: '2025',
    image: '/projects/campusly.webp',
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
    ],
    githubUrl: 'https://github.com/jaynavadiya07/Campusly',
    liveUrl: 'https://campusly-portal.vercel.app/',
  },
  {
    slug: 'skillpath',
    number: '02',
    category: 'AI Applications / Full-Stack',
    title: 'SkillPath',
    status: 'Ongoing',
    summary:
      'AI-powered interview preparation platform focused on structured technical practice and guided readiness.',
    problem:
      'Students preparing for technical interviews often lack structured, role-aligned practice that adapts to their current skill gaps.',
    solution:
      'Developing an AI-powered interview preparation web application that organizes preparation tracks and interactive practice flows in one place.',
    description:
      'SkillPath is an ongoing AI-powered interview preparation platform aimed at helping Computer Science students practice technical concepts and structure their interview readiness.',
    role: 'Full-Stack & AI Application Development (In Progress)',
    year: '2026',
    image: '',
    technologies: ['React', 'Tailwind CSS', 'Node.js', 'FastAPI', 'PostgreSQL', 'LLM APIs'],
    highlights: [
      'Structured interview preparation workflow tailored for CS undergraduates.',
      'AI-assisted practice and feedback architecture currently under active development.',
      'Modular full-stack setup separating UI, API orchestration, and data persistence.',
    ],
    technicalDetails: [
      { label: 'Status', detail: 'Ongoing build — core architecture and AI workflow integration in progress.' },
      { label: 'Repository & Demo', detail: 'Public repository and live deployment link will be published upon completion.' },
    ],
    githubUrl: '',
    liveUrl: '',
  },
  {
    slug: 'krushisarathi',
    number: '03',
    category: 'AgriTech / SIH 2026',
    title: 'KrushiSarathi',
    status: 'Prototype · SIH 2026',
    summary:
      'Agriculture-focused Smart India Hackathon (SIH) 2026 team project selected at the CHARUSAT university-level round.',
    problem:
      'Addressing practical information and workflow gaps in agriculture-focused decision support as part of Smart India Hackathon 2026.',
    solution:
      'Collaborating as a team to prototype KrushiSarathi, structuring user-friendly digital workflows tailored to agricultural needs.',
    description:
      'KrushiSarathi is an agriculture-focused team project built for Smart India Hackathon (SIH) 2026, selected at the CHARUSAT university-level internal evaluation.',
    role: 'Team Contributor — Application Architecture & Frontend/System Implementation',
    year: '2026',
    image: '',
    technologies: ['React', 'JavaScript', 'FastAPI', 'Python', 'PostgreSQL'],
    highlights: [
      'Selected at the CHARUSAT university-level internal round for SIH 2026.',
      'Built collaboratively as a team prototype focused on agricultural utility.',
      'Clear separation between team-wide ideation and individual implementation contributions.',
    ],
    technicalDetails: [
      { label: 'Selection', detail: 'Qualified in the CHARUSAT university-level evaluation for Smart India Hackathon 2026.' },
      { label: 'Project Stage', detail: 'Active prototype — repository and deployment links are not yet publicly released.' },
    ],
    githubUrl: '',
    liveUrl: '',
  },
  {
    slug: 'pathfinder-bot',
    number: '04',
    category: 'Embedded Systems / Robotics',
    title: 'PathFinder Bot',
    status: 'Completed',
    summary:
      'Autonomous PID line-following robot built with Arduino Uno, 6-channel IR sensor array, and L298N motor driver.',
    problem:
      'Basic threshold-based line followers oscillate heavily on curves and lose track stability at varying speeds.',
    solution:
      'Implemented a real-time C/C++ PID control loop across 6 weighted IR sensors with integral anti-windup and independent PWM motor control.',
    description:
      'Developed an autonomous line-following robot using Arduino Uno and an IR sensor array. Implemented a PID-based control algorithm in C/C++ to calculate real-time path corrections and dynamically adjust motor speeds for smooth and accurate line tracking.',
    role: 'Embedded Systems & PID Control Firmware (C/C++)',
    year: '2025',
    image: '/projects/pathfinder-bot.webp',
    hasSimulation: true,
    technologies: [
      'Arduino Uno',
      'C / C++',
      'Arduino IDE',
      'IR Sensor Array',
      'PID Control',
      'L298N Motor Driver',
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
  },
  {
    slug: 'ipv4-fragmentation-simulator',
    number: '05',
    category: 'Computer Networks / Python',
    title: 'IPv4 Fragmentation Simulator',
    status: 'Completed & Deployed',
    summary:
      'Interactive Python & Streamlit simulator visualizing IPv4 packet fragmentation across custom MTU limits.',
    problem:
      'Understanding how IPv4 headers, 8-byte fragment offsets, MF flags, and MTU limits split packets is difficult from static textbook diagrams alone.',
    solution:
      'Built an interactive Streamlit application in Python that computes and displays each IPv4 fragment header, offset, and payload size in real time.',
    description:
      'An educational computer networks tool built in Python and deployed on Streamlit to calculate and visualize IPv4 datagram fragmentation based on packet size and link MTU.',
    role: 'Solo Developer — Networking Logic & Streamlit UI (Python)',
    year: '2025',
    image: '/projects/ipv4-simulator.webp',
    technologies: ['Python', 'Streamlit', 'Computer Networks', 'IPv4', 'Git'],
    highlights: [
      'Calculates exact fragment lengths aligned to 8-byte boundaries.',
      'Displays More Fragments (MF) flags and fragment offsets per datagram.',
      'Deployed live on Streamlit Community Cloud for instant browser testing.',
    ],
    technicalDetails: [
      { label: 'MTU Alignment', detail: 'Splits IPv4 payloads into multiples of 8 bytes per RFC 791 fragmentation rules.' },
      { label: 'Live Deployment', detail: 'Hosted on Streamlit for interactive classroom and self-study verification.' },
    ],
    githubUrl: 'https://github.com/jaynavadiya07/IPv4-Fragmentation-Simulator',
    liveUrl: 'https://ipv4-simulator.streamlit.app/',
  },
]

export const SKILL_GROUPS = [
  {
    id: 'programming-languages',
    number: '01',
    title: 'Programming Languages',
    subtitle: 'CORE LANGUAGES & LOGIC',
    skills: ['C', 'C++', 'Java', 'JavaScript', 'Python'],
  },
  {
    id: 'frontend',
    number: '02',
    title: 'Frontend',
    subtitle: 'MARKUP, STYLING & UI',
    skills: ['HTML5', 'CSS3', 'Tailwind CSS'],
  },
  {
    id: 'backend',
    number: '03',
    title: 'Backend',
    subtitle: 'SERVERS, APIS & RUNTIME',
    skills: ['Node.js', 'Express.js', 'FastAPI', 'PHP'],
  },
  {
    id: 'database',
    number: '04',
    title: 'Database',
    subtitle: 'RELATIONAL & MANAGED DATA',
    skills: ['PostgreSQL', 'Supabase'],
  },
  {
    id: 'tools',
    number: '05',
    title: 'Tools',
    subtitle: 'VERSION CONTROL, BUILD & AI TOOLING',
    skills: ['Git', 'GitHub', 'Vite', 'Vercel', 'FastMCP'],
  },
]

export const EXPERIENCE_AND_ACHIEVEMENTS = {
  professionalNote:
    'Currently a 2nd-year B.Tech CSE student open to software engineering internships. All entries below reflect verified academic projects and hackathon selections.',
  entries: [
    {
      id: 'sih-2026',
      date: '2026',
      type: 'HACKATHON · UNIVERSITY SELECTION',
      title: 'Smart India Hackathon (SIH) 2026 — University-Level Selection',
      org: 'CHARUSAT · Team Project (KrushiSarathi)',
      description:
        'Selected at the university-level internal evaluation for SIH 2026 with KrushiSarathi, an agriculture-focused collaborative project.',
      contribution: 'Contributed to application architecture, feature planning, and frontend/system implementation within the team.',
    },
    {
      id: 'odoo-hr-hackathon',
      date: '2025 – 2026',
      type: 'HACKATHON · FIRST-ROUND SELECTION',
      title: 'Odoo HR Management Hackathon — First-Round Selection',
      org: 'Odoo Hackathon',
      description:
        'Cleared the first selection round in the Odoo HR Management Hackathon focused on practical HR workflow and employee management tooling.',
      contribution: 'Worked on problem breakdown, core module structure, and implementation during the qualifying round.',
    },
    {
      id: 'campusly-academic',
      date: '2025',
      type: 'ACADEMIC PROJECT · COMPLETED',
      title: 'Campusly — Full-Stack Campus Management Portal',
      org: 'CSPIT, CHARUSAT',
      description:
        'Built and deployed a unified academic portal connecting students and administrators with role-based authentication, timetables, events, and study resources.',
      contribution: 'Full-stack design and development using Core PHP, MySQL (3NF), PDO prepared statements, AJAX, and JavaScript.',
    },
    {
      id: 'pathfinder-academic',
      date: '2025',
      type: 'ACADEMIC PROJECT · COMPLETED',
      title: 'PathFinder Bot — Autonomous PID Line-Following Robot',
      org: 'CHARUSAT · Embedded Systems',
      description:
        'Hardware-software robotics project using an Arduino Uno, 6-channel IR sensor array, and L298N motor driver for smooth line tracking.',
      contribution: 'Implemented the C/C++ PID control loop, weighted sensor calculation, and PWM motor speed tuning.',
    },
  ],
}

export const RESUME_SUMMARY = {
  profileText:
    'Computer Science & Engineering undergraduate at CHARUSAT (2nd Year) who learns by shipping real software. I build full-stack web applications end to end — pairing clean, responsive interfaces with reliable APIs, relational databases, and practical AI workflows.',
  cards: [
    {
      index: '01',
      title: 'Education',
      hint: 'B.Tech in Computer Science & Engineering (2nd Year) — Charotar University of Science and Technology (CHARUSAT).',
    },
    {
      index: '02',
      title: 'Engineering Stack',
      hint: 'C, C++, Java, JavaScript, Python, HTML5, CSS3, Tailwind CSS, Node.js, Express.js, FastAPI, PHP, PostgreSQL & Supabase.',
    },
    {
      index: '03',
      title: 'Hackathons & Projects',
      hint: 'SIH 2026 University-Level Selection (KrushiSarathi), Odoo HR Hackathon First-Round Selection, Campusly & PathFinder Bot.',
    },
  ],
}
