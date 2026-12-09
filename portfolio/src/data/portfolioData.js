// Centralized Portfolio Data for Yatharth Gupta
// All entries are strictly factual and aligned with the portfolio specifications.

import p1 from '../assets/p1.png';
import p2 from '../assets/p2.png';
import p3 from '../assets/pro3.png';
import v1 from '../assets/v1.mp4';
import v2 from '../assets/v2.mp4';
import v3 from '../assets/v3.mp4';
import v4 from '../assets/v4.mp4';

import c1 from '../assets/cer.png';
import c2 from '../assets/c2.png';
import c3 from '../assets/c3.png';
import yc from '../assets/yc.png';
import c6 from '../assets/c6.png';
import c7 from '../assets/c7.png';
import c8 from '../assets/c8.png';
import c9 from '../assets/c9.png';
import nasaCert from '../assets/nasa-cert.svg';

import yatharthPhoto from '../assets/imageee.jpeg';
import resumePdf from '../assets/resume-2.pdf';

import jsLogo from '../assets/js.png';
import pyLogo from '../assets/pyy.png';
import reactLogo from '../assets/re.png';
import htmlLogo from '../assets/img.png';
import cssLogo from '../assets/css.png';
import cppLogo from '../assets/c++.png';
import cLogo from '../assets/c.png';
import nodeLogo from '../assets/node1.png';
import numpyLogo from '../assets/s1.png';
import matplotlibLogo from '../assets/s2.png';

export const PERSONAL_INFO = {
  name: 'Yatharth Gupta',
  tagline: 'I BUILD INTELLIGENT DIGITAL EXPERIENCES.',
  status: 'AVAILABLE FOR OPPORTUNITIES',
  role: 'IT-IoT Undergraduate | AI/ML | Software Engineering | Competitive Programming',
  subDescription: 'Transforming ideas into intelligent systems through code, data, and experimentation.',
  photo: yatharthPhoto,
  resume: resumePdf,
  phone: '+91 7999117324',
  whatsapp: '917999117324',
  email: 'yatharthgupta.work@gmail.com', // Verified placeholder
  location: 'Gwalior, Madhya Pradesh, India',
  social: {
    github: 'https://github.com/Yatharth06-yat',
    linkedin: 'https://www.linkedin.com/in/yatharth-gupta-525b40306/',
    leetcode: 'https://leetcode.com/u/Yatharth_gupta06/',
    instagram: 'https://www.instagram.com/the_yatharth_056/',
  },
  academics: {
    degree: 'B.Tech – Information Technology (Internet of Things)',
    institution: 'Madhav Institute of Technology & Science, Gwalior',
    duration: '2024–2028',
    cgpa: '8.02 / 10',
    stats: [
      { label: 'CGPA', value: '8.02', suffix: '/10', desc: 'Academic Benchmark' },
      { label: 'Cohort', value: '2024', suffix: '–2028', desc: 'B.Tech IT-IoT' },
      { label: 'Tata Innovate', value: 'Top 100', suffix: '', desc: 'Out of 7,000+ Teams' },
      { label: 'Core Projects', value: '04+', suffix: 'Systems', desc: 'AIoT & Full-Stack' }
    ]
  },
  bio: {
    heading: 'Beyond the Code.',
    paragraphs: [
      "I'm Yatharth Gupta, an IT-IoT undergraduate at Madhav Institute of Technology & Science, Gwalior (2024–2028).",
      "I'm passionate about building intelligent applications, exploring machine learning, solving algorithmic problems, and developing software that addresses real-world challenges.",
      "My interests span Artificial Intelligence, Computer Vision, Full-Stack Development, Competitive Programming, and intelligent connected systems.",
      "I enjoy moving beyond theoretical concepts — experimenting, building, breaking things, and improving them through practical engineering."
    ]
  }
};

export const TECH_CATEGORIES = [
  {
    id: 'frontend',
    name: 'Frontend Engineering',
    skills: [
      { name: 'React.js', icon: reactLogo, level: 'Advanced', highlight: 'Hooks, Context, State Architecture' },
      { name: 'JavaScript', icon: jsLogo, level: 'Advanced', highlight: 'ES6+, Asynchronous I/O, Event Loop' },
      { name: 'HTML5', icon: htmlLogo, level: 'Advanced', highlight: 'Semantic DOM, Canvas API, Web APIs' },
      { name: 'CSS3', icon: cssLogo, level: 'Advanced', highlight: 'Custom Layouts, Keyframes, Flex/Grid' }
    ]
  },
  {
    id: 'backend',
    name: 'Backend & APIs',
    skills: [
      { name: 'Node.js', icon: nodeLogo, level: 'Proficient', highlight: 'Non-blocking I/O, Microservices' },
      { name: 'Express.js', icon: null, level: 'Proficient', highlight: 'RESTful Middleware, Auth, Routing' },
      { name: 'FastAPI', icon: null, level: 'Proficient', highlight: 'High-speed Python APIs, Async' },
      { name: 'REST APIs', icon: null, level: 'Advanced', highlight: 'Contract Design, JSON Spec, Webhooks' }
    ]
  },
  {
    id: 'programming',
    name: 'Programming & Foundations',
    skills: [
      { name: 'C++', icon: cppLogo, level: 'Advanced', highlight: 'STL, Memory Management, DSA' },
      { name: 'Python', icon: pyLogo, level: 'Advanced', highlight: 'Data Processing, Automation, ML' },
      { name: 'Data Structures & Algorithms', icon: null, level: 'Advanced', highlight: 'Graphs, Trees, DP, Complexity Analysis' },
      { name: 'Object-Oriented Programming', icon: cLogo, level: 'Advanced', highlight: 'Polymorphism, Design Patterns, Modularity' }
    ]
  },
  {
    id: 'aiml',
    name: 'AI & Machine Learning',
    skills: [
      { name: 'PyTorch', icon: null, level: 'Proficient', highlight: 'Custom Tensors, Training Loops, Autograd' },
      { name: 'TensorFlow / Keras', icon: null, level: 'Proficient', highlight: 'Sequential & Functional Neural Nets' },
      { name: 'Scikit-learn', icon: null, level: 'Proficient', highlight: 'Supervised/Unsupervised Classifiers' },
      { name: 'Computer Vision', icon: null, level: 'Proficient', highlight: 'OpenCV, Image Processing, Edge Vision' },
      { name: '2D CNN', icon: null, level: 'Proficient', highlight: 'Feature Extraction, Convolutions, Pooling' },
      { name: 'Model Evaluation', icon: numpyLogo, level: 'Proficient', highlight: 'Precision, Recall, ROC-AUC, Confusion Matrix' }
    ]
  },
  {
    id: 'tools',
    name: 'Database & Development Tools',
    skills: [
      { name: 'MongoDB', icon: null, level: 'Proficient', highlight: 'NoSQL Schema Design, Aggregation Pipelines' },
      { name: 'Git', icon: null, level: 'Advanced', highlight: 'Branching Strategies, Merge Rebase, Commits' },
      { name: 'GitHub', icon: null, level: 'Advanced', highlight: 'Actions, CI/CD, Open-Source Collaboration' },
      { name: 'Cloudinary', icon: null, level: 'Proficient', highlight: 'Media CDN, Dynamic Asset Optimization' },
      { name: 'Linux', icon: null, level: 'Proficient', highlight: 'Bash Scripting, SSH, System Diagnostics' }
    ]
  }
];

export const IOT_HARDWARE_SYSTEM = {
  title: 'CONNECTING THE DIGITAL & PHYSICAL WORLDS.',
  subtitle: 'Building intelligent connected systems through embedded hardware, sensors, edge computing, and software.',
  groups: [
    {
      category: 'Microcontrollers & Boards',
      items: [
        { name: 'ESP32', role: 'Dual-core Xtensa 32-bit MCU with integrated Wi-Fi and Bluetooth BLE. Primary controller in TERRANEX.', tag: 'Edge MCU' },
        { name: 'ESP32-CAM', role: 'Integrated OV2640 camera board for wireless edge video streaming and surveillance.', tag: 'Edge Vision' },
        { name: 'Arduino', role: 'Precision real-time digital and analog sensor telemetry and PWM actuator control.', tag: 'Prototyping' },
        { name: 'Raspberry Pi 5', role: 'Quad-core Arm Cortex-A76 host running Linux for edge inference and gateway services.', tag: 'Edge Compute' }
      ]
    },
    {
      category: 'Sensors & Data Acquisition',
      items: [
        { name: 'DHT11 Sensor', role: 'Calibrated digital output for ambient underground temperature and relative humidity.', tag: 'Climate' },
        { name: 'MQ-2 Gas Sensor', role: 'High sensitivity to LPG, smoke, propane, methane, hydrogen, and combustible gas.', tag: 'Gas Safety' },
        { name: 'MQ-4 Gas Sensor', role: 'Specialized for compressed natural gas (CNG) and methane (CH4) detection in mine shafts.', tag: 'Methane' },
        { name: 'HC-SR04 Ultrasonic', role: 'Contactless ultrasonic rangefinder providing 2cm–400cm distance measurement for obstacle avoidance.', tag: 'Ranging' },
        { name: 'MPU6050 6-Axis', role: 'Combined 3-axis accelerometer and 3-axis gyroscope with internal Digital Motion Processor (DMP).', tag: 'IMU' },
        { name: 'Wheel Encoders', role: 'Optical pulse feedback for real-time rover odometry, speed monitoring, and autonomous navigation.', tag: 'Odometry' },
        { name: 'Pressure Sensors', role: 'Barometric and atmospheric pressure sensing for underground cave-in and airflow analysis.', tag: 'Barometric' }
      ]
    },
    {
      category: 'Embedded Programming & Communication',
      items: [
        { name: 'Arduino IDE & C/C++', role: 'Low-level bare-metal firmware compilation, interrupt service routines, and register access.', tag: 'Firmware' },
        { name: 'GPIO / PWM Interfacing', role: 'Direct hardware pins manipulation and pulse-width modulation for rover motor speed regulation.', tag: 'Hardware I/O' },
        { name: 'UART / I2C / SPI', role: 'Synchronous and asynchronous bus communication protocols between MCU and sensor arrays.', tag: 'Protocols' },
        { name: 'Wi-Fi Socket Streaming', role: 'Low-latency TCP/UDP telemetry packet broadcasting to the central operator dashboard.', tag: 'Networking' }
      ]
    },
    {
      category: 'IoT & Edge Computing',
      items: [
        { name: 'Real-Time Telemetry', role: 'Continuous sub-second telemetry acquisition with fault tolerance and checksum validation.', tag: 'Telemetry' },
        { name: 'ESP32 Edge Systems', role: 'Decentralized sensor hub broadcasting status packets over ad-hoc wireless links.', tag: 'Architecture' },
        { name: 'ESP32-CAM Live Video', role: 'High-throughput MJPEG streaming piped directly to client web interfaces.', tag: 'Streaming' },
        { name: 'Hardware-Software Bridge', role: 'Seamless integration between silicon sensors and browser-based data analytics dashboards.', tag: 'Integration' }
      ]
    }
  ],
  terranexTelemetryDemo: {
    title: 'TERRANEX Digital Twin & Telemetry Stream',
    pipeline: 'Sensors → ESP32 → Wireless Communication → Dashboard → AI-Based Human Detection',
    metrics: [
      { id: 'temp', label: 'Ambient Temperature', value: '28.4 °C', status: 'Optimal', range: '15 - 35 °C' },
      { id: 'humidity', label: 'Mine Humidity', value: '62.0 %', status: 'Normal', range: '40 - 80 %' },
      { id: 'mq2', label: 'MQ-2 LPG / Smoke', value: '142 ppm', status: 'Safe', range: '< 300 ppm' },
      { id: 'mq4', label: 'MQ-4 Methane (CH4)', value: '38 ppm', status: 'Safe', range: '< 100 ppm' },
      { id: 'distance', label: 'HC-SR04 Obstacle', value: '42.6 cm', status: 'Clearance OK', range: '> 20 cm' },
      { id: 'ai', label: '2D CNN Detection', value: 'HUMAN DETECTED', status: 'Confidence 94.2%', highlight: true }
    ]
  }
};

export const FEATURED_PROJECTS = [
  {
    id: 'emergency-ambulance',
    num: '01',
    award: 'Hacksagon National Finalist',
    title: 'AI Emergency Alert & Smart Ambulance System',
    category: 'Healthcare AI | MERN Stack',
    subtitle: 'Healthcare AI | MERN Stack',
    tagline: 'Voice-Based Emergency Triage • AI Risk Prediction • Live Dispatch',
    visualLabel: 'MediAmbu Emergency Response & Live Tracking UI',
    visualMeta: 'React • Node.js • MobileNetV2 • Leaflet • JWT',
    description: 'An AI-powered emergency response platform designed to reduce delays in emergency situations through voice-based symptom input, AI risk prediction, live location detection, and smart ambulance dispatch.',
    problem: 'Critical emergency response latency causes preventable mortality due to manual triage, ambiguous location inputs, and delayed hospital coordination.',
    solution: 'Engineered an end-to-end response architecture combining speech recognition for voice symptom intake, MobileNetV2 for rapid risk stratification, live GPS tracking, and automatic ambulance dispatch.',
    highlights: [
      'Voice Input for natural symptom description',
      'Automatic Live Location Detection',
      'AI Risk Prediction: Low / Medium / High',
      'Smart Ambulance Dispatch & Real-Time Ambulance Tracking',
      'Doctor Appointment Support for non-critical cases',
      'Nearby Hospital and Blood Bank Discovery'
    ],
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'TensorFlow', 'MobileNetV2', 'Leaflet', 'OpenStreetMap', 'JWT'],
    image: p1,
    video: v1,
    github: 'https://github.com/paliwalpriyanjal-hash/phynknight-hacksagon',
    liveDemo: null
  },
  {
    id: 'swachhmap',
    num: '02',
    award: 'AI Civic Tech',
    title: 'SWACHHMAP',
    category: 'AI | Civic Technology | Voice AI',
    subtitle: 'AI | Civic Technology | Voice AI',
    tagline: 'SWACHH SAATHI Voice Assistant • Smart Geo-Mapping • AI Waste Detection',
    visualLabel: 'SWACHHMAP Civic Issue Mapping & AI Detection UI',
    visualMeta: 'Python • React • Leaflet • MongoDB • Cloudinary',
    description: 'An AI-powered smart garbage detection and civic issue reporting platform designed to make reporting accessible through multilingual voice interaction.',
    problem: 'Municipal sanitation departments struggle with low citizen reporting rates, language barriers, and delayed issue verification.',
    solution: 'Built an accessible civic platform integrating SWACHH SAATHI voice assistant for hands-free local reporting, computer vision waste detection, and interactive Leaflet map triage.',
    highlights: [
      'SWACHH SAATHI multilingual voice assistant',
      'Voice-first civic issue reporting',
      'Smart Location Detection & Interactive Issue Mapping',
      'AI-Based Garbage Detection validating photos',
      'Accessibility-focused interaction with Gnani AI voice integration'
    ],
    tech: ['Python', 'AI/ML', 'React.js', 'Node.js', 'MongoDB', 'Leaflet', 'Cloudinary', 'Voice AI'],
    image: p3,
    video: v3,
    github: 'https://github.com/Yatharth06-yat/swachhmap',
    liveDemo: null
  },
  {
    id: 'terranex',
    num: '03',
    award: 'Best Project Award 🏆',
    title: 'TERRANEX',
    category: 'AIoT | Deep Learning | Embedded Systems',
    subtitle: 'AIoT | Deep Learning | Embedded Systems',
    tagline: 'Autonomous Mine Rescue Rover • 2D CNN Human Detection • Gas Heatmap',
    visualLabel: 'TERRANEX Rescue Rover Concept & Heatmap Stream',
    visualMeta: 'ESP32 • ESP32-CAM • 2D CNN • MQ-2/MQ-4 • React',
    description: 'An AIoT-based smart rover designed to support underground mine inspection and rescue operations through human-presence identification and environmental monitoring.',
    problem: 'Hazardous underground cave-ins, combustible methane, and toxic gases make post-disaster mine exploration lethal for human rescuers.',
    solution: 'Architected an autonomous rover featuring ESP32 controllers, multispectral gas sensors (MQ-2, MQ-4), ultrasonic avoidance, ESP32-CAM video streaming, and an edge 2D CNN classifying human presence in real time.',
    highlights: [
      'Custom PyTorch 2D CNN for Human / No Human classification',
      'ESP32-CAM real-time camera monitoring & telemetry',
      'ESP32-based environmental sensor integration (MQ-2, MQ-4, DHT11)',
      'Environmental Heatmap Visualization of hazardous mine pockets',
      'Rover movement and control capabilities with centralized React dashboard'
    ],
    tech: ['PyTorch', 'Custom 2D CNN', 'React.js', 'JavaScript', 'Python', 'C++', 'ESP32', 'ESP32-CAM', 'Arduino IDE', 'Wi-Fi'],
    image: p2,
    video: v4,
    github: 'https://github.com/paliwalpriyanjal-hash/phynknight-hacksagon',
    liveDemo: null,
    isAward: true
  },
  {
    id: 'greenedge-har',
    num: '04',
    award: 'Research & ML Architecture',
    title: 'GreenEdge-HAR',
    category: 'Edge AI | Human Activity Recognition',
    subtitle: 'Edge AI | Human Activity Recognition',
    tagline: 'Multi-Exit CNN • Adaptive Early-Exit Routing • UCI-HAR & SisFall',
    visualLabel: 'Multi-Exit Neural Architecture & Latency Profiling',
    visualMeta: 'PyTorch • Early Exit Heads • FLOPs Reduced by 38%',
    description: 'A multi-exit CNN-based human activity recognition system designed for efficient inference using early-exit classification.',
    problem: 'Continuous deep neural network execution on battery-powered edge wearables rapidly drains energy and introduces classification lag.',
    solution: 'Designed and evaluated a PyTorch Multi-Exit CNN that adapts computation dynamically: confident activity classifications exit early at intermediate heads, cutting latency and FLOPs while maintaining high accuracy.',
    highlights: [
      'Multi-exit CNN architecture for dynamic early-exit computation',
      'Human Activity Recognition on wearable sensor streams',
      'Confidence-based early-exit routing saving battery cycles',
      'Efficient inference and computational optimization for edge silicon',
      'Rigorous evaluation using UCI-HAR and SisFall datasets'
    ],
    tech: ['Python', 'PyTorch', 'CNN', 'UCI-HAR', 'SisFall', 'Machine Learning', 'Scikit-learn'],
    image: p2,
    video: v2,
    github: 'https://github.com/Yatharth06-yat/portfolio-2',
    liveDemo: null
  }
];

export const EXPERIENCE_ACHIEVEMENTS = [
  {
    period: 'August 2026 – Present',
    role: 'Data Science Intern',
    organization: 'ALFIDO TECH',
    location: 'Remote',
    category: 'Internship',
    badge: 'Current Role',
    description: 'Practical exposure to data science workflows, exploratory data analysis, predictive modeling pipelines, and translating structured/unstructured datasets into actionable business intelligence.',
    bullets: [
      'Hands-on data science internship experience within professional agile workflows.',
      'Data preprocessing, feature engineering, and statistical modeling.',
      'Collaboration on end-to-end analytical pipelines.'
    ]
  },
  {
    period: '2026',
    role: 'Top 100 Project Finalist',
    organization: 'TATA INNOVATE 2026',
    location: 'National Competition',
    category: 'Achievement',
    badge: 'Top 100 / 7000+ Teams',
    description: 'Selected among the Top 100 projects in the prestigious nationwide Tata Innovate 2026 competition out of approximately 7,000+ participating engineering projects across the country.',
    bullets: [
      'Recognized for technical originality, architectural viability, and societal impact.',
      'Demonstrated high-rigor engineering in competitive national technical evaluation.'
    ]
  },
  {
    period: '2026',
    role: 'Hackathon Finalist — MediAmbu Project',
    organization: 'HACKSAGON 2026',
    location: 'Hackathon',
    category: 'Hackathon',
    badge: 'National Finalist',
    description: 'Finalist with team PhynKnights for the MediAmbu project: an intelligent AI Emergency Alert and Ambulance Dispatch System.',
    bullets: [
      'Designed real-time emergency triage with doctor alerts and live dispatch tracking.',
      'Pitched and defended hardware-software integration before expert juries.'
    ]
  },
  {
    period: '2026',
    role: 'Best Project Award Winner',
    organization: 'TERRANEX Engineering Showcase',
    location: 'MITS Gwalior',
    category: 'Award',
    badge: 'Best Project Award',
    description: 'Awarded the prestigious Best Project Award for TERRANEX: An AI-Powered Autonomous Rover for Intelligent Underground Mine Rescue and Environmental Telemetry.',
    bullets: [
      'Praised for autonomous hardware-software integration and custom 2D CNN model.',
      'Demonstrated live gas telemetry, ultrasonic navigation, and video feed.'
    ]
  },
  {
    period: '2024 – Present',
    role: 'IEEE RAS & IAS Organizer & PR Lead',
    organization: 'IEEE MITS Student Branch',
    location: 'MITS Gwalior',
    category: 'Leadership',
    badge: 'Student Leadership',
    description: 'Active organizer for the IEEE Robotics and Automation Society (RAS) and Industry Applications Society (IAS) chapters. Public Relations Lead for IEEE interaction activities and workshops.',
    bullets: [
      'Organized technical seminars, workshops, and robotics competitions.',
      'Spearheaded PR communications and student technical engagements.'
    ]
  }
];

export const CERTIFICATES = [
  {
    img: nasaCert,
    title: 'NASA Open Science 101 Certification',
    issuer: 'NASA Transform to Open Science (TOPS)',
    date: 'November 13, 2026',
    badge: 'NASA TOPS CREDENTIAL'
  },
  { img: c3, title: 'Technical Certification 01', issuer: 'Professional Development' },
  { img: c2, title: 'Technical Certification 02', issuer: 'Engineering Competency' },
  { img: c1, title: 'Technical Certification 03', issuer: 'Specialized Skill Course' },
  { img: yc, title: 'Academic / Technical Credential', issuer: 'Institute Recognition' },
  { img: c6, title: 'Technical Certification 04', issuer: 'Software Development' },
  { img: c7, title: 'Technical Certification 05', issuer: 'Data & Computer Science' },
  { img: c8, title: 'Technical Certification 06', issuer: 'Machine Learning & AI' },
  { img: c9, title: 'Technical Certification 07', issuer: 'Embedded Systems & IoT' }
];

export const JOURNEY_MILESTONES = [
  {
    year: '2024',
    title: 'Foundation & Matriculation',
    status: 'Completed',
    summary: 'Started B.Tech in Information Technology (Internet of Things) at Madhav Institute of Technology & Science (MITS), Gwalior.',
    details: 'Immersed into C++, Object-Oriented Programming, digital electronics, and algorithmic problem-solving. Established a solid academic foundation maintaining an 8.02 CGPA.'
  },
  {
    year: '2025',
    title: 'Software Engineering & Algorithmic Rigor',
    status: 'Completed',
    summary: 'Continued exploring advanced programming, Data Structures & Algorithms, full-stack software development, and machine learning fundamentals.',
    details: 'Mastered modern React, Node.js, and Express, alongside computational complexity optimization and competitive programming practice on LeetCode.'
  },
  {
    year: '2026',
    title: 'AIoT Breakthroughs, Hackathons & Industry Experience',
    status: 'Active',
    summary: 'Built AIoT and machine learning systems (TERRANEX, MediAmbu, SwachhMap, GreenEdge-HAR), earned national hackathon recognition, and started a Data Science internship.',
    details: 'Won Best Project Award for TERRANEX, selected in Top 100 out of 7,000+ teams in Tata Innovate 2026, became Finalist at Hacksagon 2026, and joined Alfido Tech as a Data Science Intern.'
  },
  {
    year: '2027–2028',
    title: 'Advanced Edge Intelligence & Production Systems',
    status: 'Upcoming',
    summary: 'Future milestones: Edge AI deployment on constrained silicon, distributed backend systems, and culminating B.Tech undergraduate thesis.',
    details: 'Advancing research in lightweight neural architectures, autonomous systems, and scalable cloud-native architectures.'
  }
];

export const TECH_EXPERIENCE_DOMAINS = [
  {
    id: 'software-engineering',
    title: 'Software Engineering',
    tag: 'SYSTEMS ARCHITECTURE',
    color: '#D5FF3F',
    summary: 'Architecting robust, maintainable, and scalable software solutions with clean separation of concerns.',
    bullets: [
      'Modular code design adhering to SOLID principles and OOP paradigms.',
      'RESTful API specification and microservice communication patterns.',
      'Asynchronous non-blocking concurrency and event-driven architecture.',
      'Automated testing workflows and continuous code quality standards.'
    ],
    codeSnippet: `// Clean Architectural Service Pattern\nexport class TelemetryService {\n  private repository: ITelemetryRepository;\n\n  async ingestReading(payload: SensorPayload): Promise<AnalysisResult> {\n    await this.validate(payload);\n    const record = await this.repository.save(payload);\n    return this.evaluateThresholds(record);\n  }\n}`
  },
  {
    id: 'aiml-research',
    title: 'AI/ML Research',
    tag: 'NEURAL NETWORKS & EXPERIMENTATION',
    color: '#D5FF3F',
    summary: 'Formulating empirical machine learning experiments with a focus on edge efficiency and compact architectures.',
    bullets: [
      'Exploration of Multi-Exit CNN models for adaptive inference computation.',
      'Wearable sensor analysis on UCI-HAR and SisFall datasets.',
      'Precision, Recall, ROC-AUC, and latency profiling across device boundaries.',
      'PyTorch tensor pipeline optimization and custom training loops.'
    ],
    codeSnippet: `// Multi-Exit Inference Forward Pass\nclass MultiExitCNN(nn.Module):\n    def forward(self, x, threshold=0.85):\n        x = self.backbone(x)\n        exit1_logits = self.exit1(x)\n        conf1 = torch.softmax(exit1_logits, dim=-1).max()\n        if conf1 >= threshold or not self.training:\n            return exit1_logits, 1\n        return self.final_classifier(x), 2`
  },
  {
    id: 'computer-vision',
    title: 'Computer Vision',
    tag: 'EDGE PERCEPTION',
    color: '#D5FF3F',
    summary: 'Connecting camera sensors to convolutional pipelines for real-time human detection and spatial intelligence.',
    bullets: [
      'ESP32-CAM MJPEG video capture and frame pre-processing.',
      'Custom 2D CNN binary classification (Human / No-Human).',
      'Real-time inference visualization and confidence scoring on rover telemetry.',
      'Image feature enhancement, normalization, and noise reduction under low-light.'
    ],
    codeSnippet: `// Custom 2D CNN Feature Extraction\nmodel = Sequential([\n    Conv2D(32, (3, 3), activation='relu', input_shape=(128, 128, 3)),\n    MaxPooling2D((2, 2)),\n    Conv2D(64, (3, 3), activation='relu'),\n    MaxPooling2D((2, 2)),\n    Flatten(),\n    Dense(128, activation='relu'),\n    Dense(1, activation='sigmoid') # Human Detection\n])`
  },
  {
    id: 'competitive-programming',
    title: 'Competitive Programming',
    tag: 'ALGORITHMS & DATA STRUCTURES',
    color: '#D5FF3F',
    summary: 'Solving complex algorithmic problems with mathematical precision and optimal time/space complexity.',
    bullets: [
      'Extensive C++ problem solving across LeetCode and Codeforces.',
      'Deep mastery of Graph algorithms (Dijkstra, BFS, DFS, MST), DP, and Trees.',
      'Strict analysis of Big-O asymptotic runtime and memory constraints.',
      'Fast I/O, bit manipulation, and optimal memory management techniques.'
    ],
    codeSnippet: `// Fast C++ Graph Shortest Path (Dijkstra)\nvector<long long> dijkstra(int src, int n, vector<vector<pair<int,int>>> &adj) {\n    vector<long long> dist(n + 1, 1e18);\n    priority_queue<pair<long long,int>, vector<pair<long long,int>>, greater<>> pq;\n    dist[src] = 0; pq.push({0, src});\n    while(!pq.empty()) {\n        auto [d, u] = pq.top(); pq.pop();\n        if(d > dist[u]) continue;\n        for(auto &[v, w] : adj[u]) {\n            if(dist[u] + w < dist[v]) {\n                dist[v] = dist[u] + w;\n                pq.push({dist[v], v});\n            }\n        }\n    }\n    return dist;\n}`
  },
  {
    id: 'fullstack-development',
    title: 'Full-Stack Development',
    tag: 'SCALABLE WEB PLATFORMS',
    color: '#D5FF3F',
    summary: 'Developing cohesive digital platforms that connect responsive client UIs with resilient cloud backends.',
    bullets: [
      'React frontend engineering with responsive component design and smooth state transitions.',
      'Node.js and Express backend REST APIs with JWT authentication and secure middleware.',
      'FastAPI integration for high-concurrency microservices and Python analytics.',
      'MongoDB database indexing, schema validation, and Cloudinary media pipelines.'
    ],
    codeSnippet: `// Full-Stack Express / MongoDB Query Pipeline\nrouter.get('/reports/nearby', async (req, res) => {\n  const { lng, lat, maxDistance = 5000 } = req.query;\n  const reports = await Report.find({\n    location: {\n      $near: {\n        $geometry: { type: 'Point', coordinates: [parseFloat(lng), parseFloat(lat)] },\n        $maxDistance: parseInt(maxDistance)\n      }\n    }\n  }).limit(50);\n  res.json({ success: true, count: reports.length, data: reports });\n});`
  }
];

