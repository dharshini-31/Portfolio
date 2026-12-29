/**
 * ───────────────────────────────────────────────────────────────
 *  PORTFOLIO CONTENT — edit this file to update the whole site.
 *  Every fact here comes from Dharshini_Sivakumar_Resume.pdf.
 *  Leave a URL as "" to hide its button (no fake links).
 * ───────────────────────────────────────────────────────────────
 */

export const profile = {
  name: 'Dharshini S.',
  fullName: 'Dharshini Sivakumar',
  initials: 'DS',
  location: 'Muthur, Tamil Nadu',
  greeting: "Hello, I'm",
  role: 'Full Stack Developer',
  headline: 'Turning Ideas into Software That Works.',
  description:
    'I develop end-to-end web applications, from designing responsive React interfaces to building Python and Node.js backends, REST APIs, and database integrations. I also work with AWS deployment and explore cybersecurity to understand how digital systems can be made more secure. I enjoy learning new technologies, solving real-world problems, and building simple, reliable products that people find easy to use.',
  /** Picture beside the introduction. The file lives in /public. */
  heroImage: `${import.meta.env.BASE_URL}hero-girl-cutout.webp`,
  resume: `${import.meta.env.BASE_URL}Dharshini_Sivakumar_Resume.pdf`,
  email: 'dharshinis874@gmail.com',
  github: 'https://github.com/dharshini-31',
  githubLabel: 'github.com/dharshini-31',
  linkedin: 'https://www.linkedin.com/in/dharshinis31012006',
}

/**
 * The About timeline, oldest first. The last one is where it ends, so keep it current.
 * on: [year, month] only sets where the dot sits. Where `date` shows a year alone, the month is a rough
 * position, not a known date; correct it here when the month is known.
 * icon: 'school' | 'college' | 'medal' | 'trophy' | 'security' | 'work'
 */
export const milestones = [
  { on: [2023, 4], date: '2023', label: 'School', when: 'School', icon: 'school', title: 'Finished HSC with 85%', text: 'Vivekananda Vidyalaya Matric Hr. Sec. School, Muthur.' },
  { on: [2023, 8], date: 'Aug 2023', label: 'College', when: 'August 2023', icon: 'college', title: 'Joined Kongu Engineering College', text: 'Started my M.Sc. Software Systems, a 5-year integrated degree.' },
  { on: [2024, 7], date: '2024', label: '3rd prize', when: 'Smart India Hackathon 2024', icon: 'medal', title: 'Won 3rd prize', text: 'Built a phishing detection system that checks URLs and emails.' },
  { on: [2025, 7], date: '2025', label: '1st prize', when: 'SIH 2025 Internal Hackathon', icon: 'trophy', title: 'Won 1st prize', text: 'Built a secure data wiping tool for safe IT asset recycling.' },
  { on: [2026, 5], date: 'May 2026', label: 'Hackers InfoTech', when: 'May to September 2026', icon: 'security', title: 'Joined Hackers InfoTech', text: 'Cyber Security Analyst Intern. Worked on attack surface management and vulnerability assessment.' },
  { on: [2026, 10], date: 'Oct 2026', label: 'Aakavi', when: 'October 2026 to present', icon: 'work', title: 'Joined Aakavi Digital Ventures', text: 'Software Developer Intern, building and deploying web applications on AWS.' },
]

// `items` are the main tools and `also` the supporting ones; both show in the list and on the rings, in this order. `explanation` is kept for reference; not shown.
// Icon names are in components/icons.jsx.
// `icon` keys map to react-icons in src/components/icons.jsx
export const skills = [
  {
    category: 'Frontend',
    explanation: 'Interfaces that stay clear on every screen size, from semantic markup and layout to interactive React components.',
    items: [
      { name: 'HTML', icon: 'html' },
      { name: 'CSS', icon: 'css' },
      { name: 'JavaScript', icon: 'js' },
      { name: 'React.js', icon: 'react' },
    ],
    also: [
      { name: 'Bootstrap', icon: 'bootstrap' },
      { name: 'Flutter', icon: 'flutter' },
      { name: 'Dart', icon: 'dart' },
    ],
  },
  {
    category: 'Backend',
    explanation: 'Server-side logic and REST APIs in Python and JavaScript, structured so client apps have clean, secure endpoints to call.',
    items: [
      { name: 'Python', icon: 'python' },
      { name: 'Django', icon: 'django' },
      { name: 'REST APIs', icon: 'api' },
      { name: 'Node.js', icon: 'node' },
    ],
    also: [
      { name: 'Express.js', icon: 'express' },
      { name: 'Java', icon: 'java' },
      { name: 'Scikit-learn', icon: 'sklearn' },
      { name: 'C', icon: 'c' },
      { name: 'C++', icon: 'cpp' },
      { name: 'Pandas', icon: 'pandas' },
    ],
  },
  {
    category: 'Database',
    explanation: 'Schema design, queries, and keeping application data organised as it grows.',
    items: [
      { name: 'PostgreSQL', icon: 'postgres' },
      { name: 'MySQL', icon: 'mysql' },
      { name: 'Supabase', icon: 'supabase' },
      { name: 'MongoDB', icon: 'mongo' },
    ],
    also: [
      { name: 'Firebase', icon: 'firebase' },
      { name: 'Oracle APEX', icon: 'oracle' },
    ],
  },
  {
    category: 'Cloud & Development',
    explanation: 'Shipping to production on AWS, with version control and containerised workflows.',
    items: [
      { name: 'AWS', icon: 'aws' },
      { name: 'Git', icon: 'git' },
      { name: 'GitHub', icon: 'github' },
      { name: 'Docker', icon: 'docker' },
    ],
    also: [
      { name: 'Domain & DNS Configuration', icon: 'globe' },
      { name: 'Linux (Basics)', icon: 'linux' },
      { name: 'Postman', icon: 'postman' },
      { name: 'Selenium', icon: 'selenium' },
      { name: 'API Testing', icon: 'test' },
      { name: 'VS Code', icon: 'vscode' },
    ],
  },
  {
    category: 'Cybersecurity',
    explanation: 'Finding what an organisation exposes to the internet, then assessing and prioritising the risks before someone else does.',
    items: [
      { name: 'Asset Discovery', icon: 'radar' },
      { name: 'Email Security', icon: 'mail' },
      { name: 'Mobile Security', icon: 'mobile' },
      { name: 'Vulnerability Management', icon: 'bug' },
    ],
    also: [
      { name: 'Nmap', icon: 'scan' },
      { name: 'Burp Suite', icon: 'burp' },
      { name: 'OWASP ZAP', icon: 'zap' },
      { name: 'Wireshark', icon: 'wireshark' },
      { name: 'Nuclei', icon: 'nuclei' },
      { name: 'Subfinder', icon: 'search' },
      { name: 'Network Scanning', icon: 'network' },
      { name: 'Web Application Security', icon: 'weblock' },
    ],
  },
]

/**
 * Projects
 *  All appear as equal cards, four to a row, in this order.
 *  features        → kept for reference; not shown
 *  award           → 'Prize · Event'; the card puts them on two lines
 *  icon            → a name from components/icons.jsx
 *  preview, image  → not shown
 *  links.demo / links.github → public URLs only; shown as a round icon beside the title, hidden when ""
 */
export const projects = [
  {
    title: 'Secure Data Wiping',
    subtitle: 'IT Asset Recycling',
    category: 'Cybersecurity',
    icon: 'drive',
    preview: 'wipe',
    image: '',
    award: 'First Prize · SIH 2025 Internal Hackathon',
    description: 'Permanently erases storage devices and issues verifiable wipe certificates.',
    tags: ['Python', 'Flask', 'Next.js'],
    links: { demo: '', github: 'https://github.com/Prathiksha-DK/secure_wiping' },
  },
  {
    title: 'Attack Surface Management',
    subtitle: 'ASM',
    category: 'Cybersecurity',
    icon: 'radar',
    preview: 'cems',
    image: '',
    description:
      'A centralized cybersecurity platform designed to identify, assess and manage digital security exposures.',
    features: ['Asset Discovery', 'Email Security', 'Mobile Security', 'Vulnerability Management'],
    featuresLabel: 'Modules',
    tags: ['Python', 'Django', 'REST APIs', 'Nmap', 'Naabu', 'Subfinder', 'Nuclei', 'Wapiti', 'testssl'],
    links: { demo: '', github: '' },
  },
  {
    title: 'JusGo',
    subtitle: 'Turf Integration Platform',
    category: 'Full Stack Development',
    icon: 'turf',
    preview: 'turf',
    image: '',
    description:
      'A centralized turf integration platform that allows venue owners to manage their venues, bookings, pricing and availability while synchronizing information with connected external booking applications.',
    features: [
      'Venue Management',
      'Manual Booking Management',
      'Developer Portal',
      'API Integrations',
      'Webhook Synchronization',
      'Razorpay Payment Integration',
      'AWS Deployment',
    ],
    tags: ['React', 'Node.js', 'REST APIs', 'Webhooks', 'Razorpay', 'AWS'],
    links: { demo: '', github: '' },
  },
  {
    title: 'Smart Contract Vulnerability Detection',
    subtitle: 'Drift-Aware Ensemble ML',
    category: 'Machine Learning · Security',
    icon: 'contract',
    preview: 'contract',
    image: '',
    description: 'Finds vulnerable Solidity contracts with ensemble models and SHAP explanations, building on a reproduced 2026 research paper.',
    tags: ['Python', 'XGBoost', 'SHAP', 'Solidity'],
    links: { demo: '', github: 'https://github.com/dharshini-31/Drift_Aware_Smart_Contract_Vulnerability_Detection' },
  },
  {
    title: 'Anomaly Detection',
    subtitle: 'User Activity Logs',
    category: 'Machine Learning · Security',
    icon: 'activity',
    preview: 'anomaly',
    image: '',
    award: 'First Prize · Hackwave 3.0.1 2025',
    description: 'Detects suspicious user behaviour and insider threats from activity logs.',
    tags: ['Python', 'Machine Learning', 'Scikit-learn'],
    links: { demo: '', github: '' },
  },
  {
    title: 'Phishing Detection',
    subtitle: 'URL & Email Classifier',
    category: 'Machine Learning · Security',
    icon: 'fish',
    preview: 'phishing',
    image: '',
    award: 'Third Prize · SIH 2024 & Hackwave 2.0 2025',
    description: 'Classifies URLs and emails as phishing or legitimate with 85%+ accuracy.',
    tags: ['Python', 'Machine Learning', 'Pandas'],
    links: { demo: '', github: '' },
  },
  {
    title: 'Crypto Analysis & Ransomware Detection',
    subtitle: 'Transaction Tracing',
    category: 'Cybersecurity',
    icon: 'bitcoin',
    preview: 'trace',
    image: '',
    award: 'Third Prize · Techno Cultural Fest',
    description: 'Traces cryptocurrency transactions to map ransomware activity.',
    tags: ['Python', 'Security'],
    links: { demo: '', github: '' },
  },
  {
    title: 'MindAid',
    subtitle: 'Counselling & Well-being Hub',
    category: 'Web Development',
    icon: 'heart',
    preview: 'mood',
    image: '',
    description: 'A well-being hub with counsellor booking, chat, a journal, a mood tracker and guided exercises.',
    tags: ['React', 'Tailwind CSS', 'Recharts'],
    links: { demo: '', github: 'https://github.com/dharshini-31/MindAid-counselling-and-well-being-hub' },
  },
  {
    title: 'QuickCash Tracker',
    subtitle: 'Cash Book',
    category: 'Mobile Development',
    icon: 'wallet',
    preview: 'cash',
    image: '',
    description: 'Records daily income and expenses, sorts them by category and shows the running balance with summary reports.',
    tags: ['Flutter', 'Dart'],
    links: { demo: '', github: 'https://github.com/dharshini-31/quickcash_tracker' },
  },
  {
    title: 'Skill Learning App',
    subtitle: 'E-Learning Platform',
    category: 'Web Development',
    icon: 'course',
    preview: 'course',
    image: '',
    description: 'Separate learner and instructor portals with courses, assessments and progress analytics.',
    tags: ['React', 'JavaScript', 'Bootstrap'],
    links: { demo: '', github: 'https://github.com/dharshini-31/SkillLearningApp-React' },
  },
  {
    title: 'Fuzzing',
    subtitle: 'Automated Software Testing',
    category: 'Cybersecurity',
    icon: 'test',
    preview: 'fuzz',
    image: '',
    description: 'An experiment in fuzzing: feeding a program unexpected input to bring out errors.',
    tags: ['Python'],
    links: { demo: '', github: 'https://github.com/dharshini-31/Fuzzing' },
  },
  {
    title: 'Valari',
    subtitle: 'Product Ordering App',
    category: 'Mobile Development',
    icon: 'bag',
    preview: 'store',
    image: '',
    description: 'A product catalogue and ordering app with separate customer and admin logins.',
    tags: ['Flutter', 'Dart'],
    links: { demo: '', github: 'https://github.com/dharshini-31/Valari_App' },
  },
]

export const experience = [
  {
    role: 'Software Developer Intern',
    company: 'Aakavi Digital Ventures',
    companyFull: 'Aakavi Digital Ventures Private Limited',
    period: 'Oct 2026 – Present',
    current: true,
    focus: 'Full Stack Development',
    responsibilities: [
      'Frontend development',
      'Backend development',
      'API integration',
      'Database design and management',
      'AWS infrastructure and deployment',
    ],
    highlights: [
      'Deployed and hosted a production web application on AWS, managing cloud setup, domain configuration, and uptime.',
      'Handle end-to-end frontend, backend, and database development, including REST API integrations for client applications.',
      'Take a project the whole way: design the interface, develop it, connect the APIs and deploy it live.',
    ],
  },
  {
    role: 'Cyber Security Analyst Intern',
    company: 'Hackers InfoTech',
    companyFull: 'Hackers InfoTech, Coimbatore',
    period: 'May 2026 – Sep 2026',
    focus: 'Cybersecurity Internship',
    responsibilities: [
      'Cybersecurity assessment',
      'Security analysis',
      'Digital exposure assessment',
      'Vulnerability-related analysis',
    ],
    highlights: [
      'Built an Attack Surface Management platform that discovered and monitored 100+ internet-facing assets: domains, subdomains, IPs, and open ports.',
      'Performed vulnerability assessment and threat analysis on discovered assets to prioritize remediation.',
      'Engineered a full-stack ERP Business Management Suite with 5 modules, role-based access control, and secure REST APIs.',
    ],
  },
]

/** Shorter engagements, shown beside experience. */
export const workshops = [
  { title: 'Cybersecurity Workshop', host: 'KPR College', length: '7 days', note: 'Conducted a 7-day cybersecurity workshop for students at KPR College.' },
]

export const languages = [
  { name: 'English', level: 'Professional' },
  { name: 'Tamil', level: 'Native' },
]

export const education = [
  {
    degree: 'M.Sc. Software Systems (5-Year Integrated)',
    school: 'Kongu Engineering College',
    period: 'Expected May 2028',
    detail: 'CGPA 8.7 / 10',
  },
  {
    degree: 'Higher Secondary Certificate (HSC)',
    school: 'Vivekananda Vidyalaya Matric Hr. Sec. School, Muthur',
    period: '2023',
    detail: '85%',
  },
]

/** `date` / `validUntil` are optional; set `url` to add a "Verify" link. */
export const certifications = [
  {
    name: 'Agentic AI Certified Foundations Associate',
    issuer: 'Oracle',
    date: 'Dec 25, 2026',
    validUntil: 'Dec 25, 2028',
    url: 'https://catalog-education.oracle.com/ords/certview/sharebadge?id=271aea835c5222497d23b79136e676d319c44bd0f5f026f691a8d5efe2df427b',
  },
  { name: 'Oracle APEX Cloud Developer Professional', issuer: 'Oracle', url: '' },
  { name: 'Oracle Java Foundations', issuer: 'Oracle', url: '' },
  { name: 'Testing Tools (Selenium, API Testing)', issuer: 'NASSCOM', url: '' },
]

/**
 * Technical courses — add entries like { name: 'AWS Cloud Practitioner Essentials', provider: 'AWS Skill Builder' }.
 * They appear in the index automatically once this list has items.
 */
export const courses = []

/** type: 'hackathon' | 'competition' | 'security' | 'milestone' | 'leadership' */
export const achievements = [
  { type: 'hackathon', place: '1st', title: 'SIH 2025 Internal Hackathon', note: 'Secure Data Wiping for IT Asset Recycling' },
  { type: 'hackathon', place: '1st', title: 'Hackwave 3.0.1 · 2025', note: 'User Activity Log Anomaly Detection' },
  { type: 'hackathon', place: '3rd', title: 'Smart India Hackathon 2024', note: 'Phishing Detection System' },
  { type: 'hackathon', place: '3rd', title: 'Hackwave 2.0 · 2025', note: 'Phishing Detection System' },
  { type: 'security', place: '3rd', title: 'Techno Cultural Fest', note: 'Crypto Analysis & Ransomware Detection' },
  { type: 'milestone', title: 'Production app shipped on AWS', note: 'Cloud setup, domain configuration and uptime at Aakavi Digital Ventures' },
  { type: 'leadership', title: 'Treasurer, Department Association', note: 'Kongu Engineering College, 2025 – 2026. Managed funds, budgets and expense records.' },
]

export const contact = {
  heading: "Let's Create Something Meaningful.",
  body: "Have a project in mind or an opportunity to discuss? Let's connect.",
}

export const nav = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
]
