export const skills = {
  Programming: [
    { name: 'Java', level: 85 },
    { name: 'Python', level: 88 },
    { name: 'C++', level: 75 },
    { name: 'JavaScript', level: 90 },
  ],
  Frontend: [
    { name: 'React', level: 88 },
    { name: 'HTML', level: 95 },
    { name: 'CSS', level: 90 },
  ],
  Backend: [
    { name: 'Node.js', level: 85 },
    { name: 'Express.js', level: 82 },
    { name: 'Spring Boot', level: 70 },
  ],
  Database: [
    { name: 'MongoDB', level: 80 },
    { name: 'MySQL', level: 78 },
  ],
  Tools: [
    { name: 'Git', level: 88 },
    { name: 'GitHub', level: 90 },
  ],
};

export const projects = [
  {
    title: 'monday-bi-agent',
    description: 'AI-powered business intelligence agent that analyzes operational data and provides insights for decision-making.',
    tech: ['Python', 'LangChain', 'OpenAI', 'FastAPI', 'React'],
    github: 'https://github.com/ashvanth-av',
    color: '#6366f1',
  },
  {
    title: 'GCP Pose Estimation',
    description: 'Multi-task computer vision model for GCP detection and keypoint coordinate prediction from imagery.',
    tech: ['Python', 'PyTorch', 'OpenCV', 'YOLO', 'NumPy'],
    github: 'https://github.com/ashvanth-av',
    color: '#8b5cf6',
  },
  {
    title: 'EV Charging Station Finder',
    description: 'Web platform for finding nearby EV charging stations with slot booking and real-time availability tracking.',
    tech: ['React', 'Node.js', 'MongoDB', 'Express', 'Maps API'],
    github: 'https://github.com/ashvanth-av',
    color: '#06b6d4',
  },
  {
    title: 'iFlush – IoT Smart Toilet',
    description: 'IoT-based smart public toilet system with automatic flushing, odour detection, and usage tracking using ESP32 and sensors.',
    tech: ['ESP32', 'C++', 'IoT', 'MQTT', 'React Dashboard'],
    github: 'https://github.com/ashvanth-av',
    color: '#10b981',
  },
  {
    title: 'Boltmart NFC Checkout',
    description: 'Queue-less shopping system using NFC tags and Flutter mobile app integration.',
    tech: ['Flutter', 'NFC', 'Firebase', 'Node.js', 'MongoDB'],
    github: 'https://github.com/ashvanth-av',
    color: '#f59e0b',
  },
  {
    title: 'Job Portal',
    description: 'Web-based job portal platform for recruiters and students with authentication and job application management.',
    tech: ['React', 'Node.js', 'Express', 'MongoDB', 'JWT'],
    github: 'https://github.com/ashvanth-av',
    color: '#ec4899',
  },
];

export const experience = [
  {
    company: 'SAP Labs',
    role: 'AI Model Development Intern',
    duration: 'Aug 2025 – Dec 2025',
    points: [
      'Built GenAI-powered catalog enrichment pipeline for product data processing.',
      'Developed classification, normalization, and deduplication systems at scale.',
    ],
    color: '#6366f1',
  },
  {
    company: 'MAFBIF Incubation Center',
    role: 'Web Development Intern',
    duration: 'Jun 2024 – Sep 2024',
    points: [
      'Developed web platform for incubators and startup members.',
      'Built collaboration and resource-sharing system for the incubation ecosystem.',
    ],
    color: '#8b5cf6',
  },
];

export const education = [
  {
    institution: 'PSG Institute of Technology and Applied Research',
    degree: 'B.Tech – Computer Science with Business Systems',
    year: '2022 – 2026',
    icon: '🎓',
  },
  {
    institution: 'KNSK Polytechnic College',
    degree: 'Diploma in Computer Science',
    year: '2019 – 2022',
    icon: '📚',
  },
  {
    institution: 'School Education',
    degree: 'Secondary & Higher Secondary',
    year: 'Until 2019',
    icon: '🏫',
  },
];
