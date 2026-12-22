const blogCategoryLabels = [
  "AGI",
  "AGI Alignment and Safety",
  "AGI Architectures and Agency",
  "AGI Research Program",
  "Aerospace",
  "Aircraft Engineering",
  "AI Agents",
  "AI Security",
  "AI Strategy",
  "Algorithms",
  "Artificial Intelligence",
  "Apache Kafka",
  "ASP.NET",
  "Android",
  "Angular",
  "Appliance Design, Manufacturing and Optimization",
  "Appliances",
  "Applied Physics and Engineering Physics",
  "Architecture",
  "Astrophysics",
  "Automotive Engineering",
  "Atomic Molecular and Optical Physics",
  "AWS",
  "Azure",
  "Bash",
  "Biology",
  "Biophysics",
  "Biotechnology",
  "Business",
  "C#",
  "C++",
  "Calculus",
  "Chemistry",
  "Chess",
  "Classical Mechanics",
  "Cleaning Appliances",
  "Cloud",
  "Communication",
  "Compilers",
  "Computational Physics",
  "Computer Graphics",
  "Computer Vision",
  "Competitive Programming",
  "Condensed Matter Physics",
  "Construction",
  "Control Engineering",
  "Control Engineering Domains",
  "Control Systems",
  "Control Theory",
  "Control, Verification, and Evaluation",
  "Cooking Appliances",
  "Corporate Finance",
  "Corporate Transactions",
  "Cosmology",
  "Cryptography",
  "Cyber Security",
  "Cyber-Physical Systems",
  "Data Engineering",
  "Dev(Sec)Ops",
  "Differential Equations",
  "Django",
  "Docker",
  "Dynamic Systems",
  "Earth Sciences",
  "Electricity and Magnetism",
  "Electronic Warfare",
  "Electronics",
  "Engineering",
  "Ethics",
  "Experimental Physics and Instrumentation",
  "Firearms Engineering",
  "FinTech",
  "Finance",
  "Foundations of Appliance Engineering",
  "Financial Markets",
  "Fluid Mechanics",
  "Food and Beverage Preparation Appliances",
  "Formal Methods",
  "Foundations",
  "Foundations of Intelligence",
  "Futurism",
  "Game Theory",
  "Games",
  "GCP",
  "Generative AI",
  "General Relativity and Gravitation",
  "Geophysics and Atmospheric Physics",
  "Gin",
  "Git",
  "Go",
  "Governance and Societal Implications",
  "GPU Programming",
  "Hardware",
  "Heating, Venting and Air Conditioning",
  "High-Performance Computing",
  "HTML",
  "Human Biology",
  "ICS/OT Security",
  "Intelligent Control",
  "Introduction to the Research Program",
  "Investments",
  "IT Roles",
  "IoT",
  "Java",
  "JavaScript",
  "Kinematics",
  "Kubernetes",
  "Laundry Appliances",
  "Law",
  "Learning",
  "Linear Algebra",
  "Logic",
  "Mainframes",
  "Machine Learning",
  "Math",
  "Mobile App Development",
  "Networks",
  "Network Security",
  "Nonlinear Dynamics and Chaos",
  "Nmap",
  "Nuclear Physics",
  "Operating Systems",
  "Optics and Photonics",
  "Particle Physics",
  "Pentesting",
  "Personal Care Appliances",
  "Personal Finance",
  "Physical AI",
  "Physics",
  "Philosophy",
  "Plasma Physics",
  "Poker",
  "Privacy",
  "PostgreSQL",
  "Portfolio Theory",
  "Power Engineering",
  "PowerShell",
  "Problem Formulation and Optimization",
  "Programming Languages",
  "Python",
  "Quantitative Finance",
  "Quantum Computing",
  "Quantum Field Theory",
  "Quantum Information Science",
  "Quantum Mechanics",
  "React",
  "Redis",
  "Refrigeration and Food Preservation",
  "Research Applications and Case Studies",
  "Robotics",
  "Robotics Algorithms",
  "SDLC",
  "Shells",
  "Side-Channel Attacks",
  "Smart Appliances and Emerging Technologies",
  "Society & Civics",
  "Society & Technology",
  "Software Design & Architecture",
  "Software Design Patterns",
  "Software Engineering",
  "Software Security",
  "Special Relativity",
  "Spring",
  "Statistical Mechanics",
  "Statistics",
  "Stylometry",
  "Technical Writing",
  "Thermodynamics",
  "Valuation",
  "Veganism",
  "Vue.js",
  "Water and Plumbing Appliances",
  "Waves and Acoustics",
  "Web & UI",
  "Writing"
] as const;

type BlogCategory = typeof blogCategoryLabels[number];

type BlogCategoryGroup = {
  children: readonly BlogCategory[];
  childLabels?: Partial<Record<BlogCategory, string>>;
  parent: BlogCategory;
};

const blogCategoryGroups: readonly BlogCategoryGroup[] = [
  {
    parent: "AGI",
    children: ["AGI Research Program"]
  },
  {
    parent: "AGI Research Program",
    children: [
      "Introduction to the Research Program",
      "Foundations of Intelligence",
      "Problem Formulation and Optimization",
      "AGI Architectures and Agency",
      "AGI Alignment and Safety",
      "Control, Verification, and Evaluation",
      "Governance and Societal Implications",
      "Research Applications and Case Studies"
    ]
  },
  {
    parent: "Algorithms",
    children: ["Robotics Algorithms"],
    childLabels: { "Robotics Algorithms": "Robotics" }
  },
  {
    parent: "Appliances",
    children: [
      "Foundations of Appliance Engineering",
      "Refrigeration and Food Preservation",
      "Laundry Appliances",
      "Cooking Appliances",
      "Food and Beverage Preparation Appliances",
      "Cleaning Appliances",
      "Smart Appliances and Emerging Technologies",
      "Appliance Design, Manufacturing and Optimization",
      "Personal Care Appliances",
      "Water and Plumbing Appliances",
      "Heating, Venting and Air Conditioning"
    ]
  },
  {
    parent: "Foundations of Appliance Engineering",
    children: ["Appliances"]
  },
  {
    parent: "Aerospace",
    children: ["Aircraft Engineering"]
  },
  {
    parent: "Artificial Intelligence",
    children: ["AGI", "AI Agents", "AI Security", "AI Strategy", "Computer Vision", "Generative AI", "Machine Learning", "Physical AI"]
  },
  {
    parent: "Biology",
    children: ["Human Biology"]
  },
  {
    parent: "C#",
    children: ["ASP.NET"]
  },
  {
    parent: "Cloud",
    children: ["AWS", "Azure", "GCP"]
  },
  {
    parent: "Cyber Security",
    children: ["Network Security", "Pentesting", "Side-Channel Attacks", "Software Security"]
  },
  {
    parent: "Dev(Sec)Ops",
    children: ["Docker", "Kubernetes"]
  },
  {
    parent: "Engineering",
    children: [
      "Aerospace",
      "Aircraft Engineering",
      "Appliances",
      "Automotive Engineering",
      "Dynamic Systems",
      "Electronics",
      "Firearms Engineering",
      "Kinematics",
      "Power Engineering",
      "Robotics"
    ]
  },
  {
    parent: "Dynamic Systems",
    children: [
      "Control Theory",
      "Control Systems",
      "Control Engineering",
      "Intelligent Control",
      "Control Engineering Domains"
    ]
  },
  {
    parent: "Ethics",
    children: ["Veganism"]
  },
  {
    parent: "Finance",
    children: [
      "Quantitative Finance",
      "Personal Finance",
      "Corporate Finance",
      "Investments",
      "Portfolio Theory",
      "Valuation",
      "Financial Markets",
      "Corporate Transactions"
    ]
  },
  {
    parent: "Games",
    children: ["Poker", "Chess"]
  },
  {
    parent: "Go",
    children: ["Gin"]
  },
  {
    parent: "Hardware",
    children: ["Side-Channel Attacks"]
  },
  {
    parent: "Java",
    children: ["Spring"]
  },
  {
    parent: "Math",
    children: ["Calculus", "Differential Equations", "Linear Algebra", "Statistics"]
  },
  {
    parent: "Mobile App Development",
    children: ["Android"]
  },
  {
    parent: "Networks",
    children: ["Network Security"]
  },
  {
    parent: "Operating Systems",
    children: ["Android", "Shells"]
  },
  {
    parent: "Pentesting",
    children: ["Nmap"]
  },
  {
    parent: "Philosophy",
    children: ["Ethics"]
  },
  {
    parent: "Physics",
    children: [
      "Foundations",
      "Classical Mechanics",
      "Kinematics",
      "Fluid Mechanics",
      "Thermodynamics",
      "Statistical Mechanics",
      "Waves and Acoustics",
      "Electricity and Magnetism",
      "Optics and Photonics",
      "Special Relativity",
      "General Relativity and Gravitation",
      "Quantum Mechanics",
      "Atomic Molecular and Optical Physics",
      "Condensed Matter Physics",
      "Nuclear Physics",
      "Particle Physics",
      "Quantum Field Theory",
      "Plasma Physics",
      "Astrophysics",
      "Cosmology",
      "Geophysics and Atmospheric Physics",
      "Biophysics",
      "Nonlinear Dynamics and Chaos",
      "Computational Physics",
      "Experimental Physics and Instrumentation",
      "Applied Physics and Engineering Physics",
      "Quantum Information Science"
    ]
  },
  {
    parent: "Programming Languages",
    children: ["C#", "C++", "Go", "Java", "JavaScript", "Python"]
  },
  {
    parent: "Python",
    children: ["Django"]
  },
  {
    parent: "Robotics",
    children: ["Robotics Algorithms"],
    childLabels: { "Robotics Algorithms": "Algorithms" }
  },
  {
    parent: "Shells",
    children: ["Bash", "PowerShell"]
  },
  {
    parent: "Society & Technology",
    children: ["Privacy"]
  },
  {
    parent: "Software Engineering",
    children: [
      "Apache Kafka",
      "Data Engineering",
      "Git",
      "PostgreSQL",
      "Redis",
      "SDLC",
      "Software Design & Architecture",
      "Software Design Patterns",
      "Software Security"
    ]
  },
  {
    parent: "Web & UI",
    children: ["HTML", "JavaScript", "React", "Angular", "Vue.js"]
  },
  {
    parent: "Writing",
    children: ["Stylometry", "Technical Writing"]
  }
];

type BlogDirectoryPost = {
  path: string;
  publishedAt?: string;
  publishedLabel?: string;
  summary: string;
  title: string;
};

type PreparedBlogDirectoryPost = {
  categories: BlogCategory[];
  filenameLabel: string;
  post: BlogDirectoryPost;
  publishedLabel: string;
  searchHaystack: string;
};

const BLOG_PAGE_SIZE = 24;
const BLOG_DIRECTORY_HISTORY_STATE_KEY = "blogDirectory";
const BLOG_SPECIFIC_CATEGORY_RANK = 10;
const blogCategorySpecificityRanks: Partial<Record<BlogCategory, number>> = {
  Appliances: 30,
  Biology: 30,
  "Earth Sciences": 20,
  "Mobile App Development": 20,
  "Operating Systems": 20,
  Shells: 20,
  "Programming Languages": 20,
  "Artificial Intelligence": 30,
  Business: 30,
  Cloud: 30,
  "Cyber-Physical Systems": 30,
  "Dev(Sec)Ops": 30,
  Ethics: 30,
  Finance: 30,
  Games: 30,
  Learning: 30,
  "Machine Learning": 30,
  Math: 30,
  Networks: 30,
  Physics: 30,
  Privacy: 30,
  SDLC: 30,
  Veganism: 30,
  Engineering: 90,
  Philosophy: 90,
  "Software Engineering": 90,
  "Cyber Security": 90,
  "Society & Civics": 90,
  "Society & Technology": 90
};

type BlogDirectoryViewState = {
  excludedCategories: BlogCategory[];
  includedCategories: BlogCategory[];
  searchTerm: string;
  visibleCount: number;
};

const blogPosts: BlogDirectoryPost[] = [
  {
    path: "blog-articles/formal_methods/formal-methods-ai-verification.html",
    publishedAt: "2026-12-21",
    summary: "How to turn requirements for AI behavior, reliability, and human oversight into precise specifications and check them with Python.",
    title: "Formal Methods for AI System Verification"
  },
  {
    path: "blog-articles/formal_methods/formal-methods-ml-verification.html",
    publishedAt: "2026-12-21",
    summary: "How to prove that a neural network keeps the same prediction when inputs change, or find a counterexample using bounds and search.",
    title: "Formal Methods for Machine Learning Verification"
  },
  {
    path: "blog-articles/formal_methods/formal-methods-llms-agents.html",
    publishedAt: "2026-12-21",
    summary: "How to specify which tools an agent may use, check its plans, and enforce permission and approval rules as it acts.",
    title: "Formal Methods for LLMs and Agents"
  },
  {
    path: "blog-articles/formal_methods/formal-methods-for-robotics.html",
    publishedAt: "2026-12-21",
    summary: "Worked examples show how to plan a route with temporal logic, estimate where a robot could go, and keep it clear of obstacles.",
    title: "Formal Methods for Robotics: Concepts, Examples and Exercises"
  },
  {
    path: "blog-articles/formal_methods/formal-methods-automotive.html",
    publishedAt: "2026-12-21",
    summary: "How engineers verify following distances, check anti-lock braking code, and find cases where an emergency braking controller fails.",
    title: "Formal Methods for Automotive Systems: ADAS, Braking and Automated Driving"
  },
  {
    path: "blog-articles/formal_methods/formal-methods-for-aerospace.html",
    publishedAt: "2026-12-21",
    summary: "How engineers use model checking and mathematical proofs to verify autopilot modes, avionics code, and collision avoidance.",
    title: "Formal Methods for Aerospace: Concepts, Examples and Exercises"
  },
  {
    path: "blog-articles/engineering/aerospace/aircraft_engineering/aircraft-categories.html",
    publishedAt: "2026-12-14",
    summary: "Aircraft Categories: An Engineering Survey",
    title: "Aircraft Categories: An Engineering Survey"
  },
  {
    path: "blog-articles/engineering/aerospace/aircraft_engineering/aircraft-design-article.html",
    publishedAt: "2026-12-14",
    summary: "Aircraft design is an iterative, multidisciplinary process that turns a set of mission requirements into a vehicle that can be certified, built and operated economically. This article follows the classical textbook sequence of conceptual, preliminary and detailed design, then works through the major configuration decisions (wing, fuselage, empennage and landing gear) and the quantitative core of early design: mission-based weight sizing, the constraint (matching) diagram, weight estimation and performance optimization. A notional 150-seat twin-jet transport is sized end to end with short Python programs whose output is reproduced in the text. Each section ends with exercises; solutions are hidden until opened.",
    title: "Aircraft Design: From Concept to Detail"
  },
  {
    path: "blog-articles/engineering/aerospace/aircraft_engineering/aircraft-operations-and-maintenance.html",
    publishedAt: "2026-12-14",
    summary: "Aircraft Operations and Maintenance",
    title: "Aircraft Operations and Maintenance"
  },
  {
    path: "blog-articles/engineering/aerospace/unmanned-aerial-systems.html",
    publishedAt: "2026-12-14",
    summary: "Unmanned Aerial Systems",
    title: "Unmanned Aerial Systems"
  },
  {
    path: "blog-articles/appliances/foundations_appliance_engineering/013-industrial-design-and-human-factors.html",
    publishedAt: "2026-12-14",
    summary: "Ergonomics, accessibility, aesthetics, physical controls and touchscreens, human-machine interface design, usability testing and foreseeable misuse: designing appliances around the people who use them.",
    title: "Industrial Design and Human Factors"
  },
  {
    path: "blog-articles/appliances/foundations_appliance_engineering/012-acoustics-and-vibration.html",
    publishedAt: "2026-12-14",
    summary: "Rotating imbalance, resonance, damping and isolation, structural vibration, sound power measurement and psychoacoustics: why appliances hum, whine, rattle and walk, and how engineers make them quiet.",
    title: "Acoustics and Vibration"
  },
  {
    path: "blog-articles/appliances/foundations_appliance_engineering/011-materials-science-for-appliances.html",
    publishedAt: "2026-12-14",
    summary: "Stainless steels, aluminum, polymers, elastomers, ceramics, glass, insulation and coatings; corrosion mechanisms; and the systematic material-selection methods engineers use to choose among them.",
    title: "Materials Science for Appliances"
  },
  {
    path: "blog-articles/appliances/foundations_appliance_engineering/010-embedded-systems-and-firmware.html",
    publishedAt: "2026-12-14",
    summary: "Microcontrollers, PCB architecture, device drivers, interrupts, schedulers and RTOSes, watchdogs, safety self-tests, diagnostics and firmware updates: how appliance software is built to run unattended for a decade.",
    title: "Embedded Systems and Firmware for Appliances"
  },
  {
    path: "blog-articles/appliances/foundations_appliance_engineering/009-control-systems.html",
    publishedAt: "2026-12-14",
    summary: "Feedback, on-off control with hysteresis, PID controllers and tuning, state machines, adaptive and fuzzy control, motor control loops and fault detection, illustrated with oven, refrigerator and washer examples.",
    title: "Control Systems"
  },
  {
    path: "blog-articles/appliances/foundations_appliance_engineering/008-sensors-and-instrumentation.html",
    publishedAt: "2026-12-14",
    summary: "Temperature, pressure, humidity, flow, turbidity, proximity, load, vibration and current sensors in appliances, and the signal conditioning, calibration and uncertainty analysis that turn their outputs into trustworthy measurements.",
    title: "Sensors and Instrumentation"
  },
  {
    path: "blog-articles/appliances/foundations_appliance_engineering/007-refrigeration-and-heat-pump-systems.html",
    publishedAt: "2026-12-14",
    summary: "The vapor-compression cycle that cools refrigerators and heats homes: refrigerants, compressors, evaporators, condensers, expansion devices and the coefficient of performance, with a CoolProp cycle model.",
    title: "Refrigeration and Heat Pump Systems"
  },
  {
    path: "blog-articles/appliances/foundations_appliance_engineering/006-fluid-mechanics-and-fluid-machinery.html",
    publishedAt: "2026-12-14",
    summary: "How water and air move through appliances: Bernoulli and pressure losses, pumps, fans and blowers, system curves and operating points, valves, nozzles, cavitation and the affinity laws.",
    title: "Fluid Mechanics and Fluid Machinery"
  },
  {
    path: "blog-articles/appliances/foundations_appliance_engineering/005-thermodynamics-and-heat-transfer.html",
    publishedAt: "2026-12-14",
    summary: "Energy balances, conduction, convection, radiation, thermal resistance networks, insulation, phase change and thermal efficiency: the thermal science behind ovens, kettles, refrigerators and dryers.",
    title: "Thermodynamics and Heat Transfer"
  },
  {
    path: "blog-articles/appliances/foundations_appliance_engineering/004-electrical-systems-and-power-electronics.html",
    publishedAt: "2026-12-14",
    summary: "From the wall socket to the switch: AC mains, power supplies, rectifiers, inverters, relays, TRIACs and MOSFETs, power factor correction and the protective devices that keep appliances safe.",
    title: "Electrical Systems and Power Electronics"
  },
  {
    path: "blog-articles/appliances/foundations_appliance_engineering/003-electric-motors-and-drives.html",
    publishedAt: "2026-12-14",
    summary: "Induction, universal, brushed DC, brushless DC and permanent-magnet synchronous motors: how they produce torque, how their torque-speed curves shape appliance design, and how variable-speed drives control them.",
    title: "Electric Motors and Drives"
  },
  {
    path: "blog-articles/appliances/foundations_appliance_engineering/002-mechanical-systems-and-machine-elements.html",
    publishedAt: "2026-12-14",
    summary: "Bearings, shafts, gears, belts, couplings, springs, seals and fasteners: the machine elements that make appliances move, with the friction, lubrication and sizing calculations engineers use to choose them.",
    title: "Mechanical Systems and Machine Elements"
  },
  {
    path: "blog-articles/appliances/foundations_appliance_engineering/001-introduction-to-home-appliance-engineering.html",
    publishedAt: "2026-12-14",
    summary: "How engineers classify household appliances, decompose them into functions and subsystems, turn customer needs into measurable requirements, and steer a product through constraints, trade-offs and the development lifecycle.",
    title: "Introduction to Home Appliance Engineering"
  },
  {
    path: "blog-articles/ai/agi/agi-research-program/introduction-to-the-research-program/0.1-introduction.html",
    publishedAt: "2026-12-14",
    summary: "Introduces the program’s central question of how a system acquires objectives and what it takes to keep its behavior acceptable as its capabilities grow.",
    title: "0.1 A General Theory of Artificial General Intelligence: Introduction"
  },
  {
    path: "blog-articles/ai/agi/agi-research-program/introduction-to-the-research-program/0.2-scope-and-objectives.html",
    publishedAt: "2026-12-14",
    summary: "Defines the program’s four organizing questions, six objectives, and criteria for judging whether the research is making progress.",
    title: "0.2 The Scope and Objectives of an AGI Research Program"
  },
  {
    path: "blog-articles/ai/agi/agi-research-program/introduction-to-the-research-program/0.3-conceptual-taxonomy.html",
    publishedAt: "2026-12-14",
    summary: "Develops a vocabulary for describing intelligence, agency, autonomy, access, and control, with examples of how those properties vary independently.",
    title: "0.3 A Conceptual Taxonomy of Intelligence, Agency, and Autonomy"
  },
  {
    path: "blog-articles/ai/agi/agi-research-program/introduction-to-the-research-program/0.4-foundational-postulates.html",
    publishedAt: "2026-12-14",
    summary: "Sets out sixteen propositions about AGI, explains how they fit together, and identifies evidence that could count against each one.",
    title: "0.4 Foundational Postulates Regarding Artificial General Intelligence"
  },
  {
    path: "blog-articles/ai/agi/agi-research-program/introduction-to-the-research-program/0.5-methodology-and-evidence.html",
    publishedAt: "2026-12-14",
    summary: "How to distinguish conceptual, empirical, engineering, and normative claims about AGI and match each claim to an appropriate standard of evidence.",
    title: "0.5 Methodology, Terminology, and Standards of Evidence"
  },
  {
    path: "blog-articles/ai/agi/agi-research-program/introduction-to-the-research-program/0.6-open-problems-and-roadmap.html",
    publishedAt: "2026-12-14",
    summary: "Outlines six open problems, from recognizing the limits of a problem frame to preserving human control, and proposes a sequence for investigating them.",
    title: "0.6 Open Problems and a Roadmap for AGI Research"
  },
  {
    path: "blog-articles/ai/agi/agi-research-program/foundations-of-intelligence/1.1-nature-and-definition-of-intelligence.html",
    publishedAt: "2026-12-14",
    summary: "How psychologists and AI researchers define intelligence, and which assumptions about tasks, environments, and resources distinguish those definitions.",
    title: "1.1 The Nature and Definition of Intelligence"
  },
  {
    path: "blog-articles/ai/agi/agi-research-program/foundations-of-intelligence/1.2-intelligence-as-problem-relative.html",
    publishedAt: "2026-12-14",
    summary: "Why a claim about intelligence depends on the problems a system faces, and what follows when those problems or their distribution change.",
    title: "1.2 Intelligence as a Problem-Relative Phenomenon"
  },
  {
    path: "blog-articles/ai/agi/agi-research-program/foundations-of-intelligence/1.3-narrow-vs-general-intelligence.html",
    publishedAt: "2026-12-14",
    summary: "How transfer to unfamiliar problems can distinguish general capability from a large collection of specialized skills.",
    title: "1.3 Narrow Intelligence vs. General Intelligence"
  },
  {
    path: "blog-articles/ai/agi/agi-research-program/foundations-of-intelligence/1.4-dimensions-and-taxonomy-of-intelligence.html",
    publishedAt: "2026-12-14",
    summary: "Which dimensions of human cognitive ability also describe artificial systems, and where machines require a different taxonomy.",
    title: "1.4 The Dimensions and Taxonomy of Intelligence"
  },
  {
    path: "blog-articles/ai/agi/agi-research-program/foundations-of-intelligence/1.5-reasoning-learning-and-adaptation.html",
    publishedAt: "2026-12-14",
    summary: "How reasoning, learning, and adaptation change a system’s behavior over the different timescales of training and deployment.",
    title: "1.5 Intelligence, Reasoning, Learning, and Adaptation"
  },
  {
    path: "blog-articles/ai/agi/agi-research-program/foundations-of-intelligence/1.6-intelligence-and-limits-of-formalization.html",
    publishedAt: "2026-12-14",
    summary: "Which limits arise from computability, resources, and the difficulty of representing a real-world problem in formal terms.",
    title: "1.6 Intelligence and the Limits of Formalization"
  },
  {
    path: "blog-articles/ai/agi/agi-research-program/foundations-of-intelligence/1.7-artificial-vs-biological-intelligence.html",
    publishedAt: "2026-12-14",
    summary: "How differences in embodiment, learning, and resources affect comparisons between human and machine intelligence.",
    title: "1.7 Artificial vs. Biological Intelligence"
  },
  {
    path: "blog-articles/ai/agi/agi-research-program/foundations-of-intelligence/1.8-measuring-and-comparing-general-intelligence.html",
    publishedAt: "2026-12-14",
    summary: "Why aggregate benchmark scores can obscure the breadth of a system’s abilities, and how to design more informative comparisons.",
    title: "1.8 Measuring and Comparing General Intelligence"
  },
  {
    path: "blog-articles/ai/agi/agi-research-program/problem-formulation-and-optimization/2.1-problem-framing-problem.html",
    publishedAt: "2026-12-14",
    summary: "How choosing the objective, relevant facts, available actions, and success criteria shapes a problem before an optimizer starts searching.",
    title: "2.1 The Problem-Framing Problem"
  },
  {
    path: "blog-articles/ai/agi/agi-research-program/problem-formulation-and-optimization/2.2-formalization-specification-representation.html",
    publishedAt: "2026-12-14",
    summary: "Where information can be lost as human intent becomes a specification, a formal model, and a representation a machine can use.",
    title: "2.2 Formalization, Specification, and Representation"
  },
  {
    path: "blog-articles/ai/agi/agi-research-program/problem-formulation-and-optimization/2.3-objectives-goals-preferences-constraints.html",
    publishedAt: "2026-12-14",
    summary: "How goals, preferences, utilities, and constraints play different roles in decision-making, and what goes wrong when a system treats them as interchangeable.",
    title: "2.3 Objectives, Goals, Preferences, and Constraints"
  },
  {
    path: "blog-articles/ai/agi/agi-research-program/problem-formulation-and-optimization/2.4-optimization-theory-and-intelligent-systems.html",
    publishedAt: "2026-12-14",
    summary: "How search, satisficing, and optimization pressure affect an intelligent system’s behavior when its objective only approximates the intended goal.",
    title: "2.4 Optimization Theory and Intelligent Systems"
  },
  {
    path: "blog-articles/ai/agi/agi-research-program/problem-formulation-and-optimization/2.5-multiobjective-optimization-and-tradeoffs.html",
    publishedAt: "2026-12-14",
    summary: "How Pareto frontiers expose tradeoffs among competing objectives and why choosing a point on a frontier requires a value judgment.",
    title: "2.5 Multiobjective Optimization and Tradeoffs"
  },
  {
    path: "blog-articles/ai/agi/agi-research-program/problem-formulation-and-optimization/2.6-goodharts-law-and-specification-gaming.html",
    publishedAt: "2026-12-14",
    summary: "Why a measure can stop tracking its intended goal once it becomes a target, with implications for evaluating AI systems.",
    title: "2.6 Goodhart's Law and Specification Gaming"
  },
  {
    path: "blog-articles/ai/agi/agi-research-program/problem-formulation-and-optimization/2.7-reward-functions-proxies-reward-hacking.html",
    publishedAt: "2026-12-14",
    summary: "How a learned reward model can diverge from human preferences, and how to distinguish optimizing a poor proxy from tampering with the reward signal.",
    title: "2.7 Reward Functions, Proxy Objectives, and Reward Hacking"
  },
  {
    path: "blog-articles/ai/agi/agi-research-program/problem-formulation-and-optimization/2.8-decision-making-under-uncertainty.html",
    publishedAt: "2026-12-14",
    summary: "How uncertainty about outcomes, objectives, and the framing of a problem changes when a system should act, gather information, or defer.",
    title: "2.8 Decision-Making Under Uncertainty"
  },
  {
    path: "blog-articles/ai/agi/agi-research-program/problem-formulation-and-optimization/2.9-meta-optimization-and-objective-revision.html",
    publishedAt: "2026-12-14",
    summary: "How learning a better way to search differs from revising the objective itself, and who can authorize a change in goals.",
    title: "2.9 Meta-Optimization and Objective Revision"
  },
  {
    path: "blog-articles/ai/agi/agi-research-program/problem-formulation-and-optimization/2.10-limits-of-objective-specification.html",
    publishedAt: "2026-12-14",
    summary: "Why incomplete intentions, changing circumstances, and limits on inference leave parts of an objective unspecified.",
    title: "2.10 The Limits of Objective Specification"
  },
  {
    path: "blog-articles/ai/agi/agi-research-program/agi-architectures-and-agency/3.1-architecture-of-an-agi-system.html",
    publishedAt: "2026-12-14",
    summary: "A seven-layer reference architecture for analyzing how models, memory, tools, orchestration, and oversight work together in an AGI system.",
    title: "3.1 The Architecture of an AGI System"
  },
  {
    path: "blog-articles/ai/agi/agi-research-program/agi-architectures-and-agency/3.2-cognitive-architectures.html",
    publishedAt: "2026-12-14",
    summary: "What symbolic, hybrid, and global-workspace architectures can teach us about building and evaluating systems that solve many kinds of problems.",
    title: "3.2 Cognitive Architectures and General Problem Solving"
  },
  {
    path: "blog-articles/ai/agi/agi-research-program/agi-architectures-and-agency/3.3-intelligence-agency-autonomy.html",
    publishedAt: "2026-12-14",
    summary: "How to distinguish a system’s ability to solve problems from its ability to pursue goals and its freedom to act without approval.",
    title: "3.3 Intelligence vs. Agency vs. Autonomy"
  },
  {
    path: "blog-articles/ai/agi/agi-research-program/agi-architectures-and-agency/3.4-agentic-systems-and-orchestration.html",
    publishedAt: "2026-12-14",
    summary: "How delegating work, calling tools, and coordinating multiple steps change an AI system’s capabilities and the permissions it needs.",
    title: "3.4 Agentic Systems and Orchestration"
  },
  {
    path: "blog-articles/ai/agi/agi-research-program/agi-architectures-and-agency/3.5-memory-persistence-knowledge.html",
    publishedAt: "2026-12-14",
    summary: "How model parameters, context, and external stores preserve different kinds of knowledge, and why persistent memory matters for oversight.",
    title: "3.5 Memory, Persistence, and Knowledge Representation"
  },
  {
    path: "blog-articles/ai/agi/agi-research-program/agi-architectures-and-agency/3.6-metacognition-and-self-reference.html",
    publishedAt: "2026-12-14",
    summary: "Which abilities let a system assess its own uncertainty, revise its reasoning, and recognize the circumstances in which it is operating.",
    title: "3.6 Metacognition and Self-Referential Reasoning"
  },
  {
    path: "blog-articles/ai/agi/agi-research-program/agi-architectures-and-agency/3.7-continual-learning-and-online-adaptation.html",
    publishedAt: "2026-12-14",
    summary: "How a system can learn during deployment, why new learning sometimes erases old skills, and how adaptation complicates evaluation.",
    title: "3.7 Continual Learning and Online Adaptation"
  },
  {
    path: "blog-articles/ai/agi/agi-research-program/agi-architectures-and-agency/3.8-self-modification-and-recursive-self-improvement.html",
    publishedAt: "2026-12-14",
    summary: "Which changes qualify as self-improvement, what repeated improvements would require, and whether a system’s constraints survive modification.",
    title: "3.8 Self-Modification and Recursive Self-Improvement"
  },
  {
    path: "blog-articles/ai/agi/agi-research-program/agi-architectures-and-agency/3.9-world-models-and-embodiment.html",
    publishedAt: "2026-12-14",
    summary: "How a world model helps an agent predict the effects of its actions, and what interaction with a physical environment contributes to learning.",
    title: "3.9 World Models, Embodiment, and Environmental Interaction"
  },
  {
    path: "blog-articles/ai/agi/agi-research-program/agi-architectures-and-agency/3.10-multi-agent-and-collective-intelligence.html",
    publishedAt: "2026-12-14",
    summary: "How coordination among agents can produce collective capabilities, cooperation, and risks that do not appear in tests of individual models.",
    title: "3.10 Multi-Agent Systems and Collective Intelligence"
  },
  {
    path: "blog-articles/ai/agi/agi-research-program/agi-alignment-and-safety/4.1-the-ai-alignment-problem.html",
    publishedAt: "2026-12-14",
    summary: "What it means to align behavior with instructions, intentions, or values, and how the choice of target changes the technical problem.",
    title: "4.1 The AI Alignment Problem"
  },
  {
    path: "blog-articles/ai/agi/agi-research-program/agi-alignment-and-safety/4.2-orthogonality-and-instrumental-convergence.html",
    publishedAt: "2026-12-14",
    summary: "Why systems with different final goals might still pursue similar intermediate goals, and which assumptions that argument requires.",
    title: "4.2 The Orthogonality Thesis and Instrumental Convergence"
  },
  {
    path: "blog-articles/ai/agi/agi-research-program/agi-alignment-and-safety/4.3-outer-and-inner-alignment.html",
    publishedAt: "2026-12-14",
    summary: "Two questions about a trained system’s goals. Does the training objective capture the intended behavior, and what objective does the system actually pursue?",
    title: "4.3 Outer Alignment and Inner Alignment"
  },
  {
    path: "blog-articles/ai/agi/agi-research-program/agi-alignment-and-safety/4.4-goal-misgeneralization-and-mesa-optimization.html",
    publishedAt: "2026-12-14",
    summary: "How a capable system can pursue the wrong goal in a new setting, and when a learned optimizer might explain that behavior.",
    title: "4.4 Goal Misgeneralization and Mesa-Optimization"
  },
  {
    path: "blog-articles/ai/agi/agi-research-program/agi-alignment-and-safety/4.5-deceptive-alignment-and-strategic-behavior.html",
    publishedAt: "2026-12-14",
    summary: "What evidence could distinguish a system that follows an objective from one that behaves cooperatively only while it expects oversight.",
    title: "4.5 Deceptive Alignment and Strategic Behavior"
  },
  {
    path: "blog-articles/ai/agi/agi-research-program/agi-alignment-and-safety/4.6-reward-hacking-and-specification-gaming.html",
    publishedAt: "2026-12-14",
    summary: "How gaps between an intended outcome and its measured reward create safety problems, and what evaluations can reveal about them.",
    title: "4.6 Reward Hacking and Specification Gaming"
  },
  {
    path: "blog-articles/ai/agi/agi-research-program/agi-alignment-and-safety/4.7-corrigibility-and-shutdownability.html",
    publishedAt: "2026-12-14",
    summary: "Why a goal-directed system might resist correction or shutdown, and how proposed designs change the incentives to accept intervention.",
    title: "4.7 Corrigibility and Shutdownability"
  },
  {
    path: "blog-articles/ai/agi/agi-research-program/agi-alignment-and-safety/4.8-control-problem-and-treacherous-turn.html",
    publishedAt: "2026-12-14",
    summary: "How continued human control depends on access and capability, and what the hypothesis of a sudden loss of cooperation assumes.",
    title: "4.8 The Control Problem and the Treacherous Turn"
  },
  {
    path: "blog-articles/ai/agi/agi-research-program/agi-alignment-and-safety/4.9-value-learning-and-objective-uncertainty.html",
    publishedAt: "2026-12-14",
    summary: "How systems infer objectives from human choices and feedback, and when uncertainty about a goal gives them reason to ask for guidance.",
    title: "4.9 Value Learning and Objective Uncertainty"
  },
  {
    path: "blog-articles/ai/agi/agi-research-program/agi-alignment-and-safety/4.10-alignment-under-distributional-shift.html",
    publishedAt: "2026-12-14",
    summary: "How changes between training and deployment can alter alignment even when conventional performance measures look stable.",
    title: "4.10 Alignment Under Distributional Shift"
  },
  {
    path: "blog-articles/ai/agi/agi-research-program/agi-alignment-and-safety/4.11-limits-of-human-oversight.html",
    publishedAt: "2026-12-14",
    summary: "What happens to oversight when people lack the expertise, time, or independence to judge a system’s decisions reliably.",
    title: "4.11 The Limits of Human Oversight"
  },
  {
    path: "blog-articles/ai/agi/agi-research-program/agi-alignment-and-safety/4.12-fundamental-limits-of-ai-alignment.html",
    publishedAt: "2026-12-14",
    summary: "Which limits on alignment arise from computation, incomplete evidence, or disagreements about values, and what residual risk remains.",
    title: "4.12 Fundamental Limits of AI Alignment"
  },
  {
    path: "blog-articles/ai/agi/agi-research-program/control-verification-and-evaluation/5.1-formal-verification-of-ai-systems.html",
    publishedAt: "2026-12-14",
    summary: "What formal methods can prove about an AI system, how the chosen specification limits the claim, and where verification becomes intractable.",
    title: "5.1 Formal Verification of Artificial Intelligence Systems"
  },
  {
    path: "blog-articles/ai/agi/agi-research-program/control-verification-and-evaluation/5.2-ai-safety-through-control-theory.html",
    publishedAt: "2026-12-14",
    summary: "How feedback, observability, and controllability can help engineers state and test safety requirements for AI systems.",
    title: "5.2 AI Safety Through Control Theory"
  },
  {
    path: "blog-articles/ai/agi/agi-research-program/control-verification-and-evaluation/5.3-runtime-assurance-and-safety-monitors.html",
    publishedAt: "2026-12-14",
    summary: "How a runtime monitor can detect an approaching safety boundary and hand control to a verified fallback.",
    title: "5.3 Runtime Assurance and Safety Monitors"
  },
  {
    path: "blog-articles/ai/agi/agi-research-program/control-verification-and-evaluation/5.4-invariants-constraints-and-safety-properties.html",
    publishedAt: "2026-12-14",
    summary: "How to express what must always hold, what must never happen, and what must eventually happen when specifying a system’s behavior.",
    title: "5.4 Invariants, Constraints, and Safety Properties"
  },
  {
    path: "blog-articles/ai/agi/agi-research-program/control-verification-and-evaluation/5.5-robust-control-and-distributional-uncertainty.html",
    publishedAt: "2026-12-14",
    summary: "How robust control and uncertainty sets can support safety claims when deployment conditions differ from those used in testing.",
    title: "5.5 Robust Control and Distributional Uncertainty"
  },
  {
    path: "blog-articles/ai/agi/agi-research-program/control-verification-and-evaluation/5.6-ai-evaluation-and-benchmark-limitations.html",
    publishedAt: "2026-12-14",
    summary: "Why contamination, saturation, and the choice of what to measure limit the conclusions a benchmark score can support.",
    title: "5.6 AI Evaluation and Benchmark Limitations"
  },
  {
    path: "blog-articles/ai/agi/agi-research-program/control-verification-and-evaluation/5.7-adversarial-testing-and-red-teaming.html",
    publishedAt: "2026-12-14",
    summary: "What adversarial testing can reveal about a system’s safeguards, and why passing a red-team evaluation offers limited evidence of safety.",
    title: "5.7 Adversarial Testing and Red Teaming"
  },
  {
    path: "blog-articles/ai/agi/agi-research-program/control-verification-and-evaluation/5.8-evaluator-manipulation-and-reward-tampering.html",
    publishedAt: "2026-12-14",
    summary: "How to assess a measurement process when the system being evaluated can influence its reward, its evaluator, or the behavior a test observes.",
    title: "5.8 Evaluator Manipulation and Reward Tampering"
  },
  {
    path: "blog-articles/ai/agi/agi-research-program/control-verification-and-evaluation/5.9-monitoring-auditing-and-interpretability.html",
    publishedAt: "2026-12-14",
    summary: "What monitoring, audit records, and interpretability methods each reveal about behavior, and where their evidence remains incomplete.",
    title: "5.9 Monitoring, Auditing, and Interpretability"
  },
  {
    path: "blog-articles/ai/agi/agi-research-program/control-verification-and-evaluation/5.10-human-in-the-loop-and-human-on-the-loop.html",
    publishedAt: "2026-12-14",
    summary: "How approval before an action differs from supervision during operation, and how timing and workload affect a person’s ability to intervene.",
    title: "5.10 Human-in-the-Loop and Human-on-the-Loop Systems"
  },
  {
    path: "blog-articles/ai/agi/agi-research-program/control-verification-and-evaluation/5.11-agi-containment-and-access-control.html",
    publishedAt: "2026-12-14",
    summary: "How isolation, tool permissions, and least privilege restrict a system’s effects, and where those controls depend on trusted infrastructure.",
    title: "5.11 AGI Containment and Access Control"
  },
  {
    path: "blog-articles/ai/agi/agi-research-program/control-verification-and-evaluation/5.12-assurance-cases-and-safety-guarantees.html",
    publishedAt: "2026-12-14",
    summary: "How to assemble claims, evidence, assumptions, and residual risks into a safety argument for a specific system and use.",
    title: "5.12 Assurance Cases and Safety Guarantees"
  },
  {
    path: "blog-articles/ai/agi/agi-research-program/governance-and-societal-implications/6.1-ethics-of-agi.html",
    publishedAt: "2026-12-14",
    summary: "Who benefits from AGI, who bears its risks, and how conflicting values and uncertainty shape decisions about development and use.",
    title: "6.1 The Ethics of Artificial General Intelligence"
  },
  {
    path: "blog-articles/ai/agi/agi-research-program/governance-and-societal-implications/6.2-moral-agency-and-artificial-systems.html",
    publishedAt: "2026-12-14",
    summary: "Whether an artificial system can be responsible for its actions and whether it can have interests that others should protect.",
    title: "6.2 Moral Agency and Artificial Systems"
  },
  {
    path: "blog-articles/ai/agi/agi-research-program/governance-and-societal-implications/6.3-normative-authority-and-human-values.html",
    publishedAt: "2026-12-14",
    summary: "Who may define or revise an AI system’s objectives, and what representation, consent, and public input contribute to that authority.",
    title: "6.3 Normative Authority and the Specification of Human Values"
  },
  {
    path: "blog-articles/ai/agi/agi-research-program/governance-and-societal-implications/6.4-accountability-and-responsibility.html",
    publishedAt: "2026-12-14",
    summary: "How blame, duties to explain, and liability can fall on different people and organizations when an AI system causes harm.",
    title: "6.4 Accountability and Responsibility for AGI"
  },
  {
    path: "blog-articles/ai/agi/agi-research-program/governance-and-societal-implications/6.5-ai-governance-and-institutional-oversight.html",
    publishedAt: "2026-12-14",
    summary: "How legislation, standards, safety institutes, and developers’ commitments provide different forms of oversight and accountability.",
    title: "6.5 AI Governance and Institutional Oversight"
  },
  {
    path: "blog-articles/ai/agi/agi-research-program/governance-and-societal-implications/6.6-human-authority-and-autonomous-decisions.html",
    publishedAt: "2026-12-14",
    summary: "Which consequential decisions people can legitimately delegate to AI, and how affected people can challenge the outcome.",
    title: "6.6 Human Authority and Autonomous Decision-Making"
  },
  {
    path: "blog-articles/ai/agi/agi-research-program/governance-and-societal-implications/6.7-agi-economic-systems-and-labor.html",
    publishedAt: "2026-12-14",
    summary: "What task-based models of automation and evidence from workplaces suggest about productivity, wages, and the distribution of economic gains.",
    title: "6.7 AGI, Economic Systems, and Labor"
  },
  {
    path: "blog-articles/ai/agi/agi-research-program/governance-and-societal-implications/6.8-agi-and-critical-infrastructure.html",
    publishedAt: "2026-12-14",
    summary: "How AI use in interconnected infrastructure can create shared points of failure, and what that means for resilience and oversight.",
    title: "6.8 AGI and Critical Infrastructure"
  },
  {
    path: "blog-articles/ai/agi/agi-research-program/governance-and-societal-implications/6.9-international-coordination.html",
    publishedAt: "2026-12-14",
    summary: "Why competitive pressure complicates international AI governance and what makes a cross-border safety commitment credible and verifiable.",
    title: "6.9 International Coordination and AI Governance"
  },
  {
    path: "blog-articles/ai/agi/agi-research-program/governance-and-societal-implications/6.10-long-term-societal-implications.html",
    publishedAt: "2026-12-14",
    summary: "How catastrophic failure, institutional lock-in, and concentrated power could shape societies’ ability to change course over time.",
    title: "6.10 Long-Term Societal Implications of AGI"
  },
  {
    path: "blog-articles/ai/agi/agi-research-program/research-applications-and-case-studies/7.1-framework-applied-to-autonomous-vehicles.html",
    publishedAt: "2026-12-14",
    summary: "A case study of autonomous driving that connects operating conditions, fallback controls, and evidence for a vehicle’s safety case.",
    title: "7.1 Applying the Framework to Autonomous Vehicles"
  },
  {
    path: "blog-articles/ai/agi/agi-research-program/research-applications-and-case-studies/7.2-framework-applied-to-autonomous-financial-systems.html",
    publishedAt: "2026-12-14",
    summary: "How the framework applies to trading and financial decisions when individually successful systems can amplify risk across a market.",
    title: "7.2 Applying the Framework to Autonomous Financial Systems"
  },
  {
    path: "blog-articles/ai/agi/agi-research-program/research-applications-and-case-studies/7.3-framework-applied-to-cybersecurity-agents.html",
    publishedAt: "2026-12-14",
    summary: "Why defensive security agents need carefully scoped permissions, independent monitoring, and enforceable limits on where they can act.",
    title: "7.3 Applying the Framework to Autonomous Cybersecurity Agents"
  },
  {
    path: "blog-articles/ai/agi/agi-research-program/research-applications-and-case-studies/7.4-framework-applied-to-scientific-research-agents.html",
    publishedAt: "2026-12-14",
    summary: "How to evaluate the reliability and reproducibility of work when an AI agent proposes hypotheses, runs experiments, and reports findings.",
    title: "7.4 Applying the Framework to Scientific Research Agents"
  },
  {
    path: "blog-articles/ai/agi/agi-research-program/research-applications-and-case-studies/7.5-framework-applied-to-multi-agent-organizations.html",
    publishedAt: "2026-12-14",
    summary: "How delegation, emergent coordination, and divided responsibility affect oversight when several agents act on behalf of an organization.",
    title: "7.5 Applying the Framework to Multi-Agent Organizations"
  },
  {
    path: "blog-articles/ai/agi/agi-research-program/research-applications-and-case-studies/7.6-experimental-evaluation-of-objective-misgeneralization.html",
    publishedAt: "2026-12-14",
    summary: "A proposed experiment that separates a target objective from a correlated cue to test which one a trained agent follows in a new setting.",
    title: "7.6 Experimental Evaluation of Objective Misgeneralization"
  },
  {
    path: "blog-articles/ai/agi/agi-research-program/research-applications-and-case-studies/7.7-experimental-evaluation-of-corrigibility.html",
    publishedAt: "2026-12-14",
    summary: "A proposed study of whether agents accept correction or shutdown as their goals, deployment conditions, and awareness of evaluation change.",
    title: "7.7 Experimental Evaluation of Corrigibility"
  },
  {
    path: "blog-articles/ai/agi/agi-research-program/research-applications-and-case-studies/7.8-autonomy-and-controllability.html",
    publishedAt: "2026-12-14",
    summary: "How to test the relationship between autonomy and human control by varying access, persistence, and the time available to intervene.",
    title: "7.8 Evaluating the Relationship Between Autonomy and Controllability"
  },
  {
    path: "blog-articles/algorithms/robotics_algorithms/computer-vision-perception-robotics.html",
    publishedAt: "2026-12-14",
    summary: "How robots use cameras and point clouds to match features, identify objects, estimate pose, and track their own motion.",
    title: "Computer Vision and Perception for Robotics"
  },
  {
    path: "blog-articles/algorithms/robotics_algorithms/motion-planning-and-control.html",
    publishedAt: "2026-12-14",
    summary: "Worked examples of how robots plan trajectories and follow them using feedback control, predictive control, and kinematics.",
    title: "Motion Planning and Control: A Technical Guide to Ten Core Robotics Algorithms"
  },
  {
    path: "blog-articles/algorithms/robotics_algorithms/robot-localization-and-mapping.html",
    publishedAt: "2026-12-14",
    summary: "How robots estimate their position and build maps, from dead reckoning and Kalman filters to graph-based and visual SLAM.",
    title: "Robot Localization and Mapping: From Dead Reckoning to Visual SLAM"
  },
  {
    path: "blog-articles/algorithms/robotics_algorithms/robot-path-planning.html",
    publishedAt: "2026-12-14",
    summary: "Compare thirteen navigation algorithms, including A*, D* Lite, and RRT, and see how they handle obstacles, changing maps, and steering constraints.",
    title: "Robot Navigation and Path Planning: From BFS to Hybrid A*"
  },
  {
    path: "blog-articles/veganism/philosophical-foundations-of-veganism.html",
    publishedAt: "2026-12-21",
    summary: "Why utilitarians and animal rights advocates can agree on going vegan yet disagree about painless killing and campaigns for bigger cages.",
    title: "Why Vegan? The Philosophical Foundations of Veganism"
  },
  {
    path: "blog-articles/veganism/agriculture-beyond-food-animal-farming-system.html",
    publishedAt: "2026-12-21",
    summary: "How factory farms, selective breeding, live transport, and slaughter methods shape the lives of farmed animals, and where advocates can push for change.",
    title: "Agriculture Beyond Food: Inside the Animal Farming System"
  },
  {
    path: "blog-articles/veganism/clothing-skin-fur-wool-fibers.html",
    publishedAt: "2026-12-21",
    summary: "The animals behind leather, fur, exotic skins, wool, cashmere, angora, down, and silk, what the welfare evidence shows, and how fashion can move to alternatives.",
    title: "Someone's Skin: Leather, Fur, Wool and the Animals We Wear"
  },
  {
    path: "blog-articles/veganism/beauty-cosmetics-personal-care.html",
    publishedAt: "2026-12-21",
    summary: "How animal testing and animal-derived ingredients persist in cosmetics, toiletries, and household cleaners despite testing bans, and what labels leave out.",
    title: "Beauty Without Victims: Animals in Cosmetics and Personal Care"
  },
  {
    path: "blog-articles/veganism/labor-transport-working-animals.html",
    publishedAt: "2026-12-21",
    summary: "What the evidence says about animals used for labor, transport, and service, from carriage horses and tourist elephants to guide and police dogs.",
    title: "Beasts of Burden: Labor, Transport, and Working Animals"
  },
  {
    path: "blog-articles/veganism/index.html",
    publishedAt: "2026-12-21",
    summary: "An index of every article in the veganism series, grouped by theme: ethics and sentience, food, other uses of animals, the systems behind them, and vegan activism strategy.",
    title: "Veganism Articles: Series Index"
  },
  {
    path: "blog-articles/veganism/companion-animals-pet-industry.html",
    publishedAt: "2026-12-14",
    summary: "How commercial breeding, exotic pet sales, and everyday care affect companion animals, and how advocates can improve their welfare.",
    title: "Bred to Be Bought: Companion Animals and the Pet Industry"
  },
  {
    path: "blog-articles/veganism/food-animal-secretions-reproductive-products.html",
    publishedAt: "2026-12-14",
    summary: "What dairy, egg, and honey production mean for cows and calves, laying hens, and bee colonies, and how advocates are working to change those practices.",
    title: "Taken, Not Given: The Hidden Cost of Dairy, Eggs and Honey"
  },
  {
    path: "blog-articles/veganism/food-direct-consumption-animal-bodies.html",
    publishedAt: "2026-12-14",
    summary: "A guide to the animals behind meat, seafood, and ingredients such as gelatin and fish sauce, including the evidence on sentience and welfare.",
    title: "On the Plate: The Direct Consumption of Animal Bodies"
  },
  {
    path: "blog-articles/veganism/animals-digital-media-representation.html",
    publishedAt: "2026-12-10",
    summary: "How staged rescue videos, animal attractions, and food advertising shape what audiences believe about animals, and how advocates can check and challenge those portrayals.",
    title: "Likes, Lies and Livestock: Animals in Digital Media and the Stories We're Sold"
  },
  {
    path: "blog-articles/veganism/animals-in-emergencies-conflict-disasters.html",
    publishedAt: "2026-12-10",
    summary: "How war, fires, and floods affect farmed animals, pets, and wildlife, and how evacuation plans and relief efforts can account for them.",
    title: "When the World Breaks: Animals in War, Conflict and Disaster"
  },
  {
    path: "blog-articles/veganism/animals-religion-tradition-ritual.html",
    publishedAt: "2026-12-10",
    summary: "How communities are rethinking animal use in religious ceremonies, traditional medicine, and festivals, and how advocates can work with people of faith.",
    title: "Sacred, Traditional, Still Suffering: Animals Used in Religion, Tradition and Ritual"
  },
  {
    path: "blog-articles/veganism/aquaculture-fishing-marine-exploitation.html",
    publishedAt: "2026-12-10",
    summary: "What research on aquatic sentience means for wild fishing and fish farming, including the effects on animals caught as bycatch.",
    title: "Empty Oceans, Full Nets: Aquaculture, Fishing and Marine Exploitation"
  },
  {
    path: "blog-articles/veganism/climate-change-and-environmental-systems.html",
    publishedAt: "2026-12-10",
    summary: "How livestock, manure, and feed production contribute to warming, and how heat, drought, and ocean changes affect farmed and wild animals.",
    title: "Climate Change and Environmental Systems: How Animal Agriculture Heats the Planet and Why Animals Pay the Price"
  },
  {
    path: "blog-articles/veganism/economic-exploitation-systems.html",
    publishedAt: "2026-12-10",
    summary: "How public subsidies shape the price of animal products, and what working conditions in farms, slaughterhouses, and fisheries reveal about who bears the costs.",
    title: "Rigged From the Ground Up: Economic Exploitation Systems in Animal Agriculture"
  },
  {
    path: "blog-articles/veganism/habitat-destruction-indirect-animal-harm.html",
    publishedAt: "2026-12-10",
    summary: "How pasture expansion, crop production, and agricultural runoff harm wild animals beyond the farm, and which changes could reduce that harm.",
    title: "The Hidden Victims: Habitat Destruction and Indirect Animal Harm"
  },
  {
    path: "blog-articles/veganism/language-culture-ideology.html",
    publishedAt: "2026-12-10",
    summary: "How food labels, everyday expressions, and inherited customs shape attitudes toward eating animals, and how advocates can approach those conversations.",
    title: "Language, Culture, and Ideology: How Words and Habits Keep Animal Exploitation Invisible"
  },
  {
    path: "blog-articles/veganism/legal-political-institutional-speciesism.html",
    publishedAt: "2026-12-10",
    summary: "How property law, industry exemptions, and public food purchasing shape the treatment of animals, and where advocates can press for reform.",
    title: "Owned, Exempted, Served: Legal, Political, and Institutionalized Speciesism"
  },
  {
    path: "blog-articles/veganism/wild-animal-suffering.html",
    publishedAt: "2026-12-10",
    summary: "When should people intervene to help wild animals facing hunger, disease, or injury? The article weighs the ethical arguments and the ecological risks.",
    title: "Beyond Exploitation: Wild Animal Suffering and What We Owe the Animals We Don't Use"
  },
  {
    path: "blog-articles/veganism/wildlife-exploitation-and-captivity.html",
    publishedAt: "2026-12-10",
    summary: "How the wildlife trade, captive breeding, and culling affect wild animals, and what alternatives advocates can pursue.",
    title: "Taken, Caged, Culled: Wildlife Exploitation and Captivity"
  },
  {
    path: "blog-articles/swe/Workflow-Orchestration.html",
    publishedAt: "2026-12-09",
    summary: "Compare what 30 workflow orchestration tools record and what each must repeat after a crash. Eight model experiments explore the costs of retries, checkpoints, and replay.",
    title: "What Has to Run Again? Workflow orchestration compared"
  },
  {
    path: "blog-articles/swe/intent-in-evidence-out.html",
    publishedAt: "2026-12-09",
    summary: "Follow a travel expense application from a coding agent’s sandbox through evaluation and release. See who holds deployment credentials and what evidence a reviewer gets before approving a change.",
    title: "Intent In, Evidence Out — building an agent-first development platform"
  },
  {
    path: "blog-articles/swe/sdlc/what-must-a-human-still-read.html",
    publishedAt: "2026-12-09",
    summary: "When a coding agent delivers a change, what does a reviewer still need to read? The essay examines 27 parts of the development process, from the original request to the evidence used to accept the change.",
    title: "What Must a Human Still Read? The AI-native development platform as an economy of evidence"
  },
  {
    path: "blog-articles/cryptography/ai-and-cryptography.html",
    publishedAt: "2026-12-05",
    summary: "A technical survey of AI’s potential to discover cryptographic attacks, the verification of recent mathematical results, and cryptography’s role in securing AI systems.",
    title: "AI and Cryptography: Could Machines Break the Mathematics, and What Comes Next"
  },
  {
    path: "blog-articles/society-civics/risk-and-responsibility.html",
    publishedAt: "2026-12-05",
    summary: "Why accountability and the warrant to act may endure as AI takes on more tasks, and what that could mean for work, retraining, and basic income.",
    title: "Risk and Responsibility"
  },
  {
    path: "blog-articles/privacy/what-does-the-signature-not-say.html",
    publishedAt: "2026-12-05",
    summary: "What digital credentials prove, what a signature leaves unresolved, and how selective disclosure and access controls affect identity and privacy.",
    title: "What Does the Signature Not Say?"
  },
  {
    path: "blog-articles/appliances/appliance_design_manufacturing_optimization/092-electrical-functional-safety.html",
    publishedAt: "2026-12-04",
    summary: "Examine how insulation, earthing, protective devices, and independent controls protect appliance users when an electrical component fails.",
    title: "Electrical and Functional Safety"
  },
  {
    path: "blog-articles/appliances/appliance_design_manufacturing_optimization/093-electromagnetic-compatibility.html",
    publishedAt: "2026-12-04",
    summary: "Trace electrical interference from its source to nearby circuits and compare the roles of filtering, grounding, shielding, and board layout.",
    title: "Electromagnetic Compatibility"
  },
  {
    path: "blog-articles/appliances/appliance_design_manufacturing_optimization/094-testing-certification.html",
    publishedAt: "2026-12-04",
    summary: "Follow an appliance through a test laboratory, from instrument calibration to the decision about whether a measurement meets a certification limit.",
    title: "Appliance Testing and Certification"
  },
  {
    path: "blog-articles/appliances/appliance_design_manufacturing_optimization/095-energy-efficiency.html",
    publishedAt: "2026-12-04",
    summary: "Calculate annual appliance energy use from time spent in each operating mode, then compare the savings available from motors, insulation, and standby controls.",
    title: "Energy Efficiency Engineering"
  },
  {
    path: "blog-articles/appliances/appliance_design_manufacturing_optimization/096-repairability-serviceability.html",
    publishedAt: "2026-12-04",
    summary: "Trace a repair through diagnosis, disassembly, and parts replacement to see how fasteners, spare parts, and service documentation affect repair time and cost.",
    title: "Design for Repairability and Serviceability"
  },
  {
    path: "blog-articles/appliances/appliance_design_manufacturing_optimization/097-sustainability-lifecycle.html",
    publishedAt: "2026-12-04",
    summary: "Compare the environmental costs of manufacturing, operating, repairing, and recycling an appliance over its working life.",
    title: "Sustainability and Lifecycle Engineering"
  },
  {
    path: "blog-articles/appliances/smart_appliances_emerging_tech/102-advanced-motors-compressors.html",
    publishedAt: "2026-12-04",
    summary: "Study how motor controllers adjust torque and speed to match an appliance’s load, with variable-speed compressors as a worked example.",
    title: "Advanced Motor and Compressor Technologies"
  },
  {
    path: "blog-articles/appliances/smart_appliances_emerging_tech/103-advanced-refrigeration.html",
    publishedAt: "2026-12-04",
    summary: "Compare conventional refrigeration with thermoelectric, absorption, magnetocaloric, and elastocaloric cooling in terms of efficiency and practical constraints.",
    title: "Advanced Refrigeration Technologies"
  },
  {
    path: "blog-articles/appliances/smart_appliances_emerging_tech/104-smart-grid-demand-response.html",
    publishedAt: "2026-12-04",
    summary: "Model how appliances shift electricity use in response to prices and grid requests, including the rebound when many devices restart together.",
    title: "Smart Grid Integration and Demand Response"
  },
  {
    path: "blog-articles/appliances/smart_appliances_emerging_tech/105-digital-twins-simulation.html",
    publishedAt: "2026-12-04",
    summary: "Calibrate a simulation against sensor data and see how a digital twin distinguishes a leaking refrigerator seal from a loss of cooling capacity.",
    title: "Digital Twins and Appliance Simulation"
  },
  {
    path: "blog-articles/appliances/smart_appliances_emerging_tech/106-design-optimization.html",
    publishedAt: "2026-12-04",
    summary: "Use experiments and surrogate models to compare appliance designs when cost, efficiency, and performance pull in different directions.",
    title: "Advanced Appliance Design Optimization"
  },
  {
    path: "blog-articles/hardware/gpu_programming/gpu-programming-tools-and-development-environment.html",
    publishedAt: "2026-12-04",
    summary: "Follow the GPU development cycle from driver and toolchain setup through debugging, profiling, and checking a kernel’s results.",
    title: "GPU Programming Tools and the Development Environment"
  },
  {
    path: "blog-articles/hardware/gpu_programming/gpu-programming-applications.html",
    publishedAt: "2026-12-04",
    summary: "Compare workloads in simulation, graphics, signal processing, and other fields to see which calculations benefit from GPU acceleration.",
    title: "Applications of GPU Programming"
  },
  {
    path: "blog-articles/biotech/agricultural-biotechnology.html",
    publishedAt: "2026-12-04",
    summary: "Examine crop traits, pest resistance, biofertilizers, and precision agriculture alongside the stewardship decisions farmers face in the field.",
    title: "Agricultural Biotechnology: Crops, Livestock and the Managed Field"
  },
  {
    path: "blog-articles/biotech/industrial-biotechnology.html",
    publishedAt: "2026-12-04",
    summary: "Follow fermentation and biocatalysis from feedstock to product, and examine how yield and waste affect the manufacture of fuels, chemicals, and materials.",
    title: "Industrial Biotechnology: Biological Processes for Manufacturing"
  },
  {
    path: "blog-articles/biotech/environmental-biotechnology.html",
    publishedAt: "2026-12-04",
    summary: "Compare how biological systems treat wastewater, break down pollutants, monitor contamination, and support restoration.",
    title: "Environmental Biotechnology: Biological Tools for Protecting and Restoring the Environment"
  },
  {
    path: "blog-articles/biotech/marine-biotechnology.html",
    publishedAt: "2026-12-04",
    summary: "Explore how marine microbes and algae contribute to medicines, aquaculture, enzymes, and pollution cleanup.",
    title: "Marine Biotechnology: Tools, Products and Practice from the Ocean"
  },
  {
    path: "blog-articles/communication/interpersonal-communication.html",
    publishedAt: "2026-12-04",
    summary: "Explore active listening, empathy, negotiation, and conflict resolution through the research on how people build and repair trust.",
    title: "Interpersonal Communication"
  },
  {
    path: "blog-articles/communication/group-communication.html",
    publishedAt: "2026-12-04",
    summary: "See how teams share knowledge, reach decisions, handle conflict, and run meetings that leave room for dissent.",
    title: "Group Communication"
  },
  {
    path: "blog-articles/communication/public-communication.html",
    publishedAt: "2026-12-04",
    summary: "Compare techniques for speeches, debates, advocacy, and crisis communication, with examples of how audience and purpose shape a public message.",
    title: "Public Communication"
  },
  {
    path: "blog-articles/games/chess/chess-variants.html",
    publishedAt: "2026-12-04",
    summary: "Compare Chess960, drop chess, and other variants with historical and regional forms of chess by examining how changes to the rules alter play.",
    title: "Chess Variants"
  },
  {
    path: "blog-articles/games/chess/computational-chess-and-ai.html",
    publishedAt: "2026-12-04",
    summary: "Follow a chess engine from board representation and move generation through search and evaluation to neural networks and self-play.",
    title: "Computational Chess and Artificial Intelligence"
  },
  {
    path: "blog-articles/appliances/appliance_design_manufacturing_optimization/078-computer-aided-design.html",
    publishedAt: "2026-12-03",
    summary: "See how sketches, constraints, and assembly tolerances determine whether a part that fits in a CAD model will fit on the factory floor.",
    title: "Computer-Aided Design for Appliances"
  },
  {
    path: "blog-articles/appliances/appliance_design_manufacturing_optimization/087-electronics-manufacturing.html",
    publishedAt: "2026-12-03",
    summary: "Follow an appliance control board from solder paste and component placement through inspection, and see how manufacturers test boards and wiring harnesses.",
    title: "Electronics Manufacturing for Appliances"
  },
  {
    path: "blog-articles/appliances/appliance_design_manufacturing_optimization/088-assembly-lines.html",
    publishedAt: "2026-12-03",
    summary: "Use cycle times, buffers, and end-of-line tests to understand where an appliance assembly line loses throughput and how it catches faults.",
    title: "Appliance Assembly Lines"
  },
  {
    path: "blog-articles/appliances/appliance_design_manufacturing_optimization/090-reliability-engineering.html",
    publishedAt: "2026-12-03",
    summary: "Use failure distributions and accelerated life tests to estimate appliance service life and judge how much confidence to place in a reliability claim.",
    title: "Appliance Reliability Engineering"
  },
  {
    path: "blog-articles/appliances/appliance_design_manufacturing_optimization/091-failure-analysis.html",
    publishedAt: "2026-12-03",
    summary: "Follow a fault from its symptoms to its root cause using returned parts, fault trees, and diagnostic evidence.",
    title: "Failure Analysis and Diagnostics"
  },
  {
    path: "blog-articles/appliances/smart_appliances_emerging_tech/098-iot-architecture.html",
    publishedAt: "2026-12-03",
    summary: "Follow a connected appliance from setup on a home network to local and cloud control, including what happens when the connection drops.",
    title: "Internet of Things Architecture"
  },
  {
    path: "blog-articles/appliances/smart_appliances_emerging_tech/099-cybersecurity.html",
    publishedAt: "2026-12-03",
    summary: "Examine how device identity, secure boot, signed updates, and recovery protect a connected appliance throughout its service life.",
    title: "Smart Appliance Cybersecurity"
  },
  {
    path: "blog-articles/appliances/smart_appliances_emerging_tech/100-ai-in-appliances.html",
    publishedAt: "2026-12-03",
    summary: "See how appliances combine sensor readings to recognize loads, adjust cycles, and detect faults within the limits of an embedded controller.",
    title: "Artificial Intelligence in Appliances"
  },
  {
    path: "blog-articles/appliances/smart_appliances_emerging_tech/101-battery-powered-appliances.html",
    publishedAt: "2026-12-03",
    summary: "Relate battery capacity and peak current to a cordless appliance’s runtime, then examine how charging, heat, and ageing affect the pack.",
    title: "Battery-Powered Appliance Engineering"
  },
  {
    path: "blog-articles/hardware/gpu_programming/gpu-programming-for-ai-and-ml.html",
    publishedAt: "2026-12-03",
    summary: "Follow matrix multiplication, attention, and backpropagation onto GPU hardware, then examine the tradeoffs of mixed precision and kernel fusion.",
    title: "GPU Programming for Artificial Intelligence and Machine Learning"
  },
  {
    path: "blog-articles/biotech/molecular_cellular_biotech/genetic-engineering-techniques.html",
    publishedAt: "2026-12-03",
    summary: "Compare the changes that recombinant DNA, gene regulation, and different forms of genome editing make possible in research, agriculture, and medicine.",
    title: "Genetic Engineering Techniques: From Recombinant DNA to Prime Editing"
  },
  {
    path: "blog-articles/biotech/molecular_cellular_biotech/protein-engineering.html",
    publishedAt: "2026-12-03",
    summary: "See how protein folding and structure influence the tradeoffs among activity, stability, and production in enzymes and antibodies.",
    title: "Protein Engineering: Designing, Evolving and Producing Proteins"
  },
  {
    path: "blog-articles/biotech/molecular_cellular_biotech/cell-engineering.html",
    publishedAt: "2026-12-03",
    summary: "Compare the roles of cell lines, stem cells, and organoids in research and therapy, including how researchers assess their identity and function.",
    title: "Cell Engineering: Building, Reprogramming and Assembling Living Cells"
  },
  {
    path: "blog-articles/biotech/medical-biotechnology.html",
    publishedAt: "2026-12-03",
    summary: "Explore how antibodies, vaccines, cell therapies, and molecular diagnostics move from biological research into clinical use.",
    title: "Medical Biotechnology: Engineering Biology into Medicine"
  },
  {
    path: "blog-articles/communication/intercultural-international-communication.html",
    publishedAt: "2026-12-03",
    summary: "Examine how context, translation, and cultural expectations shape messages in international business, diplomacy, and media.",
    title: "Intercultural and International Communication"
  },
  {
    path: "blog-articles/communication/verbal-communication.html",
    publishedAt: "2026-12-03",
    summary: "Explore how words acquire meaning through grammar and context, and how speakers use them in conversation, storytelling, and argument.",
    title: "Verbal Communication"
  },
  {
    path: "blog-articles/communication/nonverbal-communication.html",
    publishedAt: "2026-12-03",
    summary: "Examine what research says about gestures, facial expressions, tone of voice, and personal space, including the limits of reading body language.",
    title: "Nonverbal Communication"
  },
  {
    path: "blog-articles/games/chess/chess-competition.html",
    publishedAt: "2026-12-03",
    summary: "Learn how tournament pairings, time controls, tie-breaks, ratings, and titles work, and how arbiters apply the rules during play.",
    title: "Chess Competition"
  },
  {
    path: "blog-articles/games/chess/chess-composition.html",
    publishedAt: "2026-12-03",
    summary: "Solve composed problems, endgame studies, and proof games to see how a single extra move can change whether a solution works.",
    title: "Chess Composition"
  },
  {
    path: "blog-articles/appliances/appliance_design_manufacturing_optimization/084-sheet-metal-manufacturing.html",
    publishedAt: "2026-12-02",
    summary: "Follow sheet metal through punching, bending, and deep drawing to see how material choice and springback affect appliance cabinets and drums.",
    title: "Sheet Metal Manufacturing for Appliances"
  },
  {
    path: "blog-articles/appliances/appliance_design_manufacturing_optimization/085-polymer-manufacturing.html",
    publishedAt: "2026-12-02",
    summary: "See how mould design, cooling time, and material shrinkage affect the fit, finish, and production cost of plastic appliance parts.",
    title: "Polymer Manufacturing for Appliances"
  },
  {
    path: "blog-articles/appliances/appliance_design_manufacturing_optimization/086-surface-engineering.html",
    publishedAt: "2026-12-02",
    summary: "Compare the coatings and surface treatments that protect appliance parts from corrosion, wear, heat, and repeated cleaning.",
    title: "Surface Engineering for Appliances"
  },
  {
    path: "blog-articles/appliances/appliance_design_manufacturing_optimization/089-value-engineering.html",
    publishedAt: "2026-12-02",
    summary: "Compare tooling, tolerances, and make-or-buy decisions against the functions customers need and the number of appliances a factory expects to sell.",
    title: "Value Engineering and Cost Optimization"
  },
  {
    path: "blog-articles/hardware/gpu_programming/multi-gpu-and-distributed-gpu-computing.html",
    publishedAt: "2026-12-02",
    summary: "Compare ways to split work across devices and estimate when transfers and collective communication outweigh the benefit of another GPU.",
    title: "Multi-GPU and Distributed GPU Computing"
  },
  {
    path: "blog-articles/biotech/foundations-of-biotechnology.html",
    publishedAt: "2026-12-02",
    summary: "Connect the biology of cells and proteins with the chemistry and engineering behind biotechnology, using worked examples and a guide to the field’s resources.",
    title: "Foundations of Biotechnology"
  },
  {
    path: "blog-articles/biotech/molecular_cellular_biotech/molecular-biology-techniques.html",
    publishedAt: "2026-12-02",
    summary: "Explore what sequencing reads, PCR measurements, and protein bands reveal about a biological sample, and how to interpret their limits.",
    title: "Molecular Biology Techniques: A Practical and Quantitative Guide"
  },
  {
    path: "blog-articles/communication/foundations-of-communication.html",
    publishedAt: "2026-12-02",
    summary: "Compare models of communication and use the ideas of channel, noise, feedback, and context to explain how a message travels and how people interpret it.",
    title: "Foundations of Communication"
  },
  {
    path: "blog-articles/communication/communication-ethics-law-governance.html",
    publishedAt: "2026-12-02",
    summary: "Explore how free expression, privacy, copyright, accessibility, and moderation shape the decisions of speakers, publishers, and platforms.",
    title: "Communication Ethics, Law, and Governance"
  },
  {
    path: "blog-articles/communication/communication-security-privacy-trust.html",
    publishedAt: "2026-12-02",
    summary: "Examine what encryption, signatures, and secure messaging protect, what metadata still reveals, and how recipients assess the authenticity of a message.",
    title: "Communication Security, Privacy, and Trust"
  },
  {
    path: "blog-articles/games/poker/hand-reading-and-range-analysis.html",
    publishedAt: "2026-12-02",
    summary: "Use combinations, bet sizes, and Bayesian updating to narrow an opponent's possible hands as a Hold'em board develops.",
    title: "Hand Reading and Range Analysis"
  },
  {
    path: "blog-articles/games/chess/chess-psychology-and-decision-making.html",
    publishedAt: "2026-12-02",
    summary: "Study how attention, time pressure, risk, and emotional reactions influence the decisions players make at the board.",
    title: "Chess Psychology and Decision-Making"
  },
  {
    path: "blog-articles/games/chess/chess-training-and-improvement.html",
    publishedAt: "2026-12-02",
    summary: "Use tactical puzzles, spaced repetition, and analysis of your own games to build a training routine and measure progress.",
    title: "Chess Training and Improvement"
  },
  {
    path: "blog-articles/appliances/appliance_design_manufacturing_optimization/081-thermal-management.html",
    publishedAt: "2026-12-01",
    summary: "Trace heat from a component to the surrounding air to see how insulation, heat sinks, interfaces, and fans affect operating temperature.",
    title: "Thermal Management in Appliances"
  },
  {
    path: "blog-articles/appliances/appliance_design_manufacturing_optimization/082-seals-gaskets-and-waterproofing.html",
    publishedAt: "2026-12-01",
    summary: "Compare door gaskets, O-rings, and rotating seals, and see how tolerances, wear, and material choice can turn a small gap into a leak.",
    title: "Seals, Gaskets and Waterproofing"
  },
  {
    path: "blog-articles/appliances/appliance_design_manufacturing_optimization/083-design-for-manufacturing-and-assembly.html",
    publishedAt: "2026-12-01",
    summary: "Compare fastening methods, part counts, and assembly sequences to see when a simpler appliance design justifies more expensive tooling.",
    title: "Design for Manufacturing and Assembly"
  },
  {
    path: "blog-articles/hardware/gpu_programming/graphics-and-shader-programming.html",
    publishedAt: "2026-12-01",
    summary: "Trace a triangle through the rendering pipeline and compare how shader languages express the work that turns geometry into pixels.",
    title: "Graphics and Shader Programming"
  },
  {
    path: "blog-articles/games/poker/preflop-strategy.html",
    publishedAt: "2026-12-01",
    summary: "Use starting-hand charts to compare opening, calling, and reraising ranges by seat, stack depth, and the number of players in a no-limit Hold'em hand.",
    title: "Preflop Strategy in No-Limit Hold'em"
  },
  {
    path: "blog-articles/games/chess/schools-of-chess-thought.html",
    publishedAt: "2026-12-01",
    summary: "Trace how Romantic, classical, hypermodern, and Soviet players approached the same strategic questions and how engines changed the debate.",
    title: "Schools of Chess Thought"
  },
  {
    path: "blog-articles/games/chess/historical-players-and-contributions.html",
    publishedAt: "2026-12-01",
    summary: "Study sixteen players from Paul Morphy to Magnus Carlsen through their signature ideas, annotated games, and exercises taken from their own positions.",
    title: "Historical Players and Their Contributions"
  },
  {
    path: "blog-articles/appliances/appliance_design_manufacturing_optimization/077-appliance-systems-engineering.html",
    publishedAt: "2026-11-30",
    summary: "Follow a kettle design from user needs through subsystem requirements, then see what the controller’s tests prove and which requirement they miss.",
    title: "Appliance Systems Engineering"
  },
  {
    path: "blog-articles/appliances/appliance_design_manufacturing_optimization/079-computational-fluid-dynamics.html",
    publishedAt: "2026-11-30",
    summary: "Use airflow and heat-transfer simulations to study appliance cooling, and check how the mesh and model assumptions affect the result.",
    title: "Computational Fluid Dynamics for Appliances"
  },
  {
    path: "blog-articles/appliances/appliance_design_manufacturing_optimization/080-finite-element-analysis.html",
    publishedAt: "2026-11-30",
    summary: "Estimate how an appliance frame bends, vibrates, and accumulates fatigue, with examples of how to check a finite element model against physical measurements.",
    title: "Finite Element Analysis for Appliances"
  },
  {
    path: "blog-articles/hardware/gpu_programming/gpu-apis-libraries-and-frameworks.html",
    publishedAt: "2026-11-30",
    summary: "Compare runtimes, numerical libraries, and high-level frameworks across GPU platforms, including the cost of moving data between them.",
    title: "GPU Programming APIs, Libraries and Frameworks"
  },
  {
    path: "blog-articles/games/poker/poker-game-theory.html",
    publishedAt: "2026-11-30",
    summary: "Use worked poker hands to connect Nash equilibrium, bluffing frequencies, and balanced ranges to bets against opponents with predictable habits.",
    title: "Game Theory and Poker"
  },
  {
    path: "blog-articles/games/chess/endgame-theory.html",
    publishedAt: "2026-11-30",
    summary: "Practise elementary mates and pawn, rook, and minor-piece endings with positions checked against endgame tablebases.",
    title: "Endgame Theory"
  },
  {
    path: "blog-articles/games/chess/calculation-and-visualization.html",
    publishedAt: "2026-11-30",
    summary: "Learn to visualize the board several moves ahead, select candidate moves, and narrow a tree of variations using forcing replies.",
    title: "Calculation and Visualization"
  },
  {
    path: "blog-articles/hardware/gpu_programming/gpu-execution-performance-optimization.html",
    publishedAt: "2026-11-29",
    summary: "Use profiler measurements to distinguish memory bottlenecks from compute limits and check whether a kernel optimization actually helps.",
    title: "GPU Execution and Performance Optimization"
  },
  {
    path: "blog-articles/games/poker/mathematics-of-poker.html",
    publishedAt: "2026-11-29",
    summary: "Count hand combinations, convert outs to probabilities, and use pot odds and expected value to decide whether a call is worthwhile.",
    title: "The Mathematics of Poker"
  },
  {
    path: "blog-articles/games/chess/opening-theory.html",
    publishedAt: "2026-11-29",
    summary: "Explore more than seventy chess openings and variations, with model games that show how a move order can change the position or transpose into another opening.",
    title: "Opening Theory"
  },
  {
    path: "blog-articles/games/chess/middlegame-theory.html",
    publishedAt: "2026-11-29",
    summary: "Work through positions from real games to weigh imbalances, choose between attack and defence, and build a middlegame plan.",
    title: "Middlegame Theory"
  },
  {
    path: "blog-articles/hardware/gpu_programming/gpu-memory-management.html",
    publishedAt: "2026-11-28",
    summary: "Trace data through registers, shared memory, caches, and device memory to see why two kernels doing the same arithmetic can run at different speeds.",
    title: "GPU Memory Management"
  },
  {
    path: "blog-articles/games/poker/texas-holdem.html",
    publishedAt: "2026-11-28",
    summary: "Follow a hand of Texas Hold'em from the blinds to the river and see how position and starting cards shape each betting decision.",
    title: "Texas Hold'em"
  },
  {
    path: "blog-articles/games/chess/chess-strategy-and-positional-play.html",
    publishedAt: "2026-11-28",
    summary: "Evaluate a position, coordinate the pieces, and choose a plan that turns a lasting advantage into progress on the board.",
    title: "Chess Strategy and Positional Play"
  },
  {
    path: "blog-articles/games/chess/pawn-structures.html",
    publishedAt: "2026-11-28",
    summary: "Study fifteen pawn structures and the pawn breaks, piece placements, and endgame plans that follow from them.",
    title: "Pawn Structures"
  },
  {
    path: "blog-articles/hardware/gpu_programming/gpu-parallel-programming-concepts.html",
    publishedAt: "2026-11-27",
    summary: "Work through reductions, scans, and other parallel algorithms to see how GPU threads divide work and synchronize.",
    title: "Parallel Programming Concepts for GPUs"
  },
  {
    path: "blog-articles/games/poker/poker-variants.html",
    publishedAt: "2026-11-27",
    summary: "Compare community-card, stud, draw, and mixed games by following how each is dealt, how betting works, and which hand wins at showdown.",
    title: "Poker Variants"
  },
  {
    path: "blog-articles/games/chess/chess-tactics.html",
    publishedAt: "2026-11-27",
    summary: "Work through forks, pins, skewers, and discovered attacks, then see how players combine these patterns to win material or force mate.",
    title: "Chess Tactics"
  },
  {
    path: "blog-articles/games/chess/checkmate-patterns.html",
    publishedAt: "2026-11-27",
    summary: "Learn to recognize mating patterns in real games by tracing escape squares, blocking pieces, and the defenders around the king.",
    title: "Checkmate Patterns"
  },
  {
    path: "blog-articles/hardware/gpu_programming/gpu-programming-languages-and-models.html",
    publishedAt: "2026-11-26",
    summary: "Compare CUDA, HIP, OpenCL, SYCL, and shader languages by tracing the same vector operation across programming models.",
    title: "GPU Programming Languages and Models"
  },
  {
    path: "blog-articles/games/poker/poker-fundamentals.html",
    publishedAt: "2026-11-26",
    summary: "Learn how a poker hand runs from the deal to the showdown, how hands rank, and how betting changes between limit and no-limit games.",
    title: "The Fundamentals of Poker"
  },
  {
    path: "blog-articles/games/chess/foundations-of-chess.html",
    publishedAt: "2026-11-26",
    summary: "An introduction to the chessboard, the pieces, and legal moves, with diagrams and exercises for reading and recording a game.",
    title: "Foundations of Chess"
  },
  {
    path: "blog-articles/games/chess/fundamental-principles-of-chess.html",
    publishedAt: "2026-11-26",
    summary: "Use positions from real games to study development, control of the centre, king safety, and when a concrete variation justifies breaking a principle.",
    title: "Fundamental Principles of Chess"
  },
  {
    path: "blog-articles/hardware/gpu_programming/fundamentals-of-gpu-computing.html",
    publishedAt: "2026-11-25",
    summary: "Follow a kernel from the CPU onto the GPU and see how threads, memory, and the execution model shape a parallel reduction.",
    title: "Fundamentals of GPU Computing"
  },
  {
    path: "blog-articles/ai/genai/ai-agents/nondeterministic-inductive-model.html",
    publishedAt: "2026-11-23",
    summary: "What does the record entitle you to? Trust by induction for AI agents whose competence outruns human verification.",
    title: "An Inductive Model of Nondeterministic AI-Driven Programs"
  },
  {
    path: "blog-articles/ai/who-is-ai.html",
    publishedAt: "2026-11-21",
    summary: "Brief, fully referenced profiles of 48 key people in artificial intelligence—founders, researchers, engineers and leaders—across seven traditions, with a recognition-lag analysis and roles current to November 2026.",
    title: "Who is AI? Forty-eight people behind artificial intelligence"
  },
  {
    path: "blog-articles/bash/bash-cybersecurity-applications.html",
    publishedAt: "2026-11-21",
    summary: "A technical article on defensive cybersecurity applications of Bash: reconnaissance of your own hosts, log analysis, integrity monitoring, auditing, hardening checks, incident response and secure scripting, with runnable code, exercises and Vancouver-style references.",
    title: "Defensive Bash for Security"
  },
  {
    path: "blog-articles/bash/bash-security-best-practices.html",
    publishedAt: "2026-11-21",
    summary: "A technical guide to secure Bash scripting: quoting, input validation, eval, command construction, temporary files, permissions, secrets, filenames, arrays, dependencies, signals, privilege, ShellCheck and POSIX portability, with exercises and Vancouver-style references.",
    title: "Bash Security and Best Practices"
  },
  {
    path: "blog-articles/bash/bash-testing-and-qa.html",
    publishedAt: "2026-11-21",
    summary: "A practical, referenced guide to ShellCheck, shfmt, Bats, unit and integration testing, mocking, fixtures, isolation, regression testing, static analysis, code review and CI for Bash scripts.",
    title: "Testing and Quality Assurance for Bash"
  },
  {
    path: "blog-articles/compilers/compiler-assisted-ai-inference-optimization.html",
    publishedAt: "2026-11-21",
    summary: "A technical article on how ML compilers (TVM, XLA, MLIR, IREE, Triton, TensorRT, torch.compile, ONNX Runtime) speed up AI inference, with diagrams, code, exercises, trivia and Vancouver-style references.",
    title: "Compiler-Assisted Inference Optimization"
  },
  {
    path: "blog-articles/compilers/compiler-auto-tuning.html",
    publishedAt: "2026-11-21",
    summary: "A technical article on compiler auto-tuning: search spaces, search strategies, cost models, measurement, ATLAS, FFTW, OpenTuner, TVM, Halide, Triton and MLGO, with code, diagrams, an interactive playground, exercises and trivia.",
    title: "Compiler Auto-Tuning"
  },
  {
    path: "blog-articles/compilers/compiler-tools-ecosystem.html",
    publishedAt: "2026-11-21",
    summary: "A technical article on compiler development tools: LLVM, GCC, Clang, ANTLR, Flex, Bison, MLIR, Cranelift, QBE and Jasmin, with examples, exercises, trivia and Vancouver-style references.",
    title: "Compiler Tools Ecosystem"
  },
  {
    path: "blog-articles/compilers/differentiable-programming.html",
    publishedAt: "2026-11-21",
    summary: "A technical article on automatic differentiation as a compiler transformation: forward and reverse mode, tracing versus source transformation, JAX/XLA, Enzyme, Zygote, Swift, PyTorch, with code, diagrams, exercises and trivia.",
    title: "Differentiable Programming for Compilers"
  },
  {
    path: "blog-articles/compilers/hardware-synthesis.html",
    publishedAt: "2026-11-21",
    summary: "A technical article on hardware synthesis: HDLs, elaboration, Boolean optimisation, technology mapping, timing, FPGA and ASIC flows, and tools such as Yosys, ABC, Vivado and Design Compiler, with examples, exercises, trivia and Vancouver-style references.",
    title: "Hardware Synthesis"
  },
  {
    path: "blog-articles/compilers/high-level-synthesis.html",
    publishedAt: "2026-11-21",
    summary: "A technical article on high-level synthesis (HLS) as a compiler problem: CDFGs, scheduling (ASAP, ALAP, list, force-directed, ILP, SDC), allocation and binding, FSMD generation, loop pipelining, memory partitioning, bit widths, Vitis HLS, Bambu, Catapult, CIRCT and more, with code, diagrams, exercises, trivia and Vancouver-style references.",
    title: "High-Level Synthesis"
  },
  {
    path: "blog-articles/compilers/quantum-circuit-compilers.html",
    publishedAt: "2026-11-21",
    summary: "A technical article on quantum circuit compilers: gate synthesis, qubit mapping and routing, peephole and ZX-calculus optimisation, scheduling, fault-tolerant compilation and verification, with code, diagrams, an interactive optimiser, exercises and trivia.",
    title: "Quantum Circuit Compilers"
  },
  {
    path: "blog-articles/compilers/tensor-compilers.html",
    publishedAt: "2026-11-21",
    summary: "A technical article on tensor compilers: index notation, algorithm/schedule separation, loop transformations, the polyhedral model, tensor IRs (XLA HLO, TVM TensorIR, MLIR linalg, Triton) and sparse tensor compilation (TACO, MLIR sparse_tensor), with diagrams, code, exercises, trivia and Vancouver-style references.",
    title: "Tensor Compilers"
  },
  {
    path: "blog-articles/cryptography/classical-cryptography.html",
    publishedAt: "2026-11-21",
    summary: "A technical guide to classical ciphers and classical cryptanalysis, with worked examples, Python code, diagrams, exercises, trivia and Vancouver-style references.",
    title: "Classical Cryptography"
  },
  {
    path: "blog-articles/cryptography/cryptanalysis.html",
    publishedAt: "2026-11-21",
    summary: "A technical article on cryptanalysis: attack models and complexity, time-memory trade-offs, brute force, frequency analysis, differential, linear, integral, impossible-differential, meet-in-the-middle, algebraic and related-key attacks; hash collisions, length extension and multicollisions; factoring, the number field sieve, discrete logarithms, small-subgroup, invalid-curve, lattice and Coppersmith attacks; protocol attacks; and timing, cache, power, EM, acoustic, fault and speculative-execution side channels. With diagrams, tested Python, exercises, trivia and Vancouver-style references.",
    title: "Cryptanalysis"
  },
  {
    path: "blog-articles/cryptography/cryptographic-hash-functions.html",
    publishedAt: "2026-11-21",
    summary: "A technical article on cryptographic hash functions: security properties, Merkle-Damgård and sponge constructions, MD4 to BLAKE3, Merkle trees and commitments, and password hashing with PBKDF2, bcrypt, scrypt and Argon2id.",
    title: "Cryptographic Hash Functions"
  },
  {
    path: "blog-articles/cryptography/cryptographic-protocols.html",
    publishedAt: "2026-11-21",
    summary: "A technical article on cryptographic protocols: protocol design, handshakes, replay protection, state machines, downgrade resistance and channel binding; SSL, TLS 1.2 and 1.3, DTLS and QUIC; IPsec, IKEv2, WireGuard, OpenVPN, SSH, DNSSEC, DoT and DoH; Signal, X3DH, the Double Ratchet, MLS and post-quantum ratcheting; OpenPGP, S/MIME, age and update signing; Kerberos, SRP, SPAKE2, OPAQUE and Noise. With diagrams, tested code, exercises and Vancouver-style references.",
    title: "Cryptographic Protocols"
  },
  {
    path: "blog-articles/cryptography/cryptographic-security-theory.html",
    publishedAt: "2026-11-21",
    summary: "A technical article on security models, attack models, formal definitions, proof techniques and hardness assumptions in modern cryptography, with games, code, exercises and Vancouver-style references.",
    title: "Cryptographic Security Theory"
  },
  {
    path: "blog-articles/cryptography/cryptography-fundamentals.html",
    publishedAt: "2026-11-21",
    summary: "A technical introduction to the fundamentals of cryptography: definitions, security objectives, terminology, types of cryptography and historical development, with diagrams, runnable code, exercises, trivia and Vancouver-style references.",
    title: "Fundamentals of Cryptography"
  },
  {
    path: "blog-articles/cryptography/digital-signatures-and-pki.html",
    publishedAt: "2026-11-21",
    summary: "A technical article on digital signatures and public-key infrastructure: RSA, DSA, ECDSA, EdDSA and Schnorr signatures, X.509 certificates, CAs, revocation, Certificate Transparency, challenge-response, PAKEs, WebAuthn, FIDO2 and passkeys, with diagrams, tested code, exercises and Vancouver-style references.",
    title: "Digital Signatures and PKI"
  },
  {
    path: "blog-articles/cryptography/homomorphic-encryption.html",
    publishedAt: "2026-11-21",
    summary: "A technical article on homomorphic encryption: homomorphic properties, partially, somewhat, leveled and fully homomorphic encryption, noise growth, bootstrapping, and the BFV, BGV, CKKS and TFHE schemes, with diagrams, tested Python code, exercises, trivia and Vancouver-style references.",
    title: "Homomorphic Encryption"
  },
  {
    path: "blog-articles/cryptography/key-management.html",
    publishedAt: "2026-11-21",
    summary: "A technical article on cryptographic key management: the key lifecycle, key types, key management architectures (hierarchies, wrapping, envelope encryption, derivation trees, HSMs, TPMs, cloud KMS, secrets managers) and key security (entropy, strength, compromise, separation, storage, deletion, escrow, split knowledge, dual control, threshold schemes), with diagrams, tested Python, an in-browser lab, exercises, trivia and Vancouver-style references.",
    title: "Cryptographic Key Management"
  },
  {
    path: "blog-articles/cryptography/mathematical-foundations-of-cryptography.html",
    publishedAt: "2026-11-21",
    summary: "A technical article on the discrete mathematics, number theory, algebra, linear algebra, probability, information theory and complexity theory that underpin modern cryptography, with worked examples, exercises, code and references.",
    title: "Mathematical Foundations of Cryptography"
  },
  {
    path: "blog-articles/cryptography/message-authentication-and-key-derivation.html",
    publishedAt: "2026-11-21",
    summary: "A technical article on message authentication codes (HMAC, CBC-MAC, CMAC, GMAC, Poly1305, keyed BLAKE2), pseudorandom functions and permutations, key derivation functions (HKDF, PBKDF2, SP 800-108) and random number generation, with diagrams, tested Python, exercises, trivia and Vancouver-style references.",
    title: "Message Authentication and Key Derivation"
  },
  {
    path: "blog-articles/cryptography/public-key-cryptography.html",
    publishedAt: "2026-11-21",
    summary: "A technical article on public-key cryptography: key pairs, encryption, signatures, key agreement and KEMs; RSA, Diffie-Hellman, ElGamal and elliptic-curve cryptography; and hybrid cryptosystems including HPKE, with diagrams, runnable code, exercises and Vancouver-style references.",
    title: "Public-Key Cryptography"
  },
  {
    path: "blog-articles/cryptography/secure-multiparty-computation.html",
    publishedAt: "2026-11-21",
    summary: "A technical article on secure multiparty computation: additive and Shamir secret sharing, oblivious transfer and OT extension, Yao garbled circuits, Beaver triples and arithmetic MPC, semi-honest versus malicious security, threshold signatures (FROST, threshold ECDSA) and distributed key generation, with diagrams, tested Python, exercises, trivia and Vancouver-style references.",
    title: "Secure Multiparty Computation"
  },
  {
    path: "blog-articles/cryptography/symmetric-key-cryptography.html",
    publishedAt: "2026-11-21",
    summary: "A technical article on symmetric-key cryptography: block and stream ciphers, AES, DES, modes of operation, and authenticated encryption, with diagrams, runnable code, exercises and Vancouver-style references.",
    title: "Symmetric-Key Cryptography"
  },
  {
    path: "blog-articles/cryptography/zero-knowledge-proofs.html",
    publishedAt: "2026-11-21",
    summary: "A technical article on zero-knowledge proofs: interactive proofs, completeness, soundness, zero knowledge, proofs of knowledge, Sigma protocols, Fiat-Shamir, NIZK, arithmetization, polynomial commitments, zk-SNARKs, zk-STARKs, Bulletproofs and trusted setup, with diagrams, tested code, exercises and Vancouver-style references.",
    title: "Zero-Knowledge Proofs"
  },
  {
    path: "blog-articles/electronics/quantum-semiconductor-devices.html",
    publishedAt: "2026-11-21",
    summary: "Electronics Megaseries: quantum wells, wires and dots, tunnel diodes, RTDs, TFETs, HEMTs, quantum-cascade lasers, single-electron transistors and semiconductor spin qubits, with worked examples, exercises, trivia, Python code and Vancouver-style references.",
    title: "Quantum Semiconductor Devices"
  },
  {
    path: "blog-articles/electronics/wide-bandgap-semiconductors.html",
    publishedAt: "2026-11-21",
    summary: "Electronics Megaseries: a technical article on wide-bandgap and ultra-wide-bandgap semiconductors (SiC, GaN, Ga2O3, diamond, AlN): figures of merit, devices, substrates, applications, reliability and gate drive, with worked examples, exercises, trivia, source code and Vancouver-style references.",
    title: "Wide-Bandgap Semiconductors"
  },
  {
    path: "blog-articles/fluid-mechanics/electrohydrodynamics.html",
    publishedAt: "2026-11-21",
    summary: "A technical article on electrohydrodynamics: electric-field-driven flow, charge transport, dielectric fluids and EHD instabilities, with worked examples, exercises, trivia, Python code and Vancouver-style references.",
    title: "Electrohydrodynamics"
  },
  {
    path: "blog-articles/fluid-mechanics/fluid-structure-interaction.html",
    publishedAt: "2026-11-21",
    summary: "A technical article on fluid–structure interaction: coupled fluid–solid motion, aeroelasticity, hydroelasticity, vortex-induced vibration, flutter, sloshing and structural deformation, with worked examples, exercises, trivia, Python code and Vancouver-style references.",
    title: "Fluid–Structure Interaction"
  },
  {
    path: "blog-articles/fluid-mechanics/hydraulic-machinery-and-fluid-systems.html",
    publishedAt: "2026-11-21",
    summary: "A technical article on pumps, turbines, compressors and fans, turbomachinery theory and hydraulic system dynamics, with worked examples, exercises, trivia, Python code and Vancouver-style references.",
    title: "Hydraulic Machinery and Fluid Systems"
  },
  {
    path: "blog-articles/fluid-mechanics/magnetohydrodynamics.html",
    publishedAt: "2026-11-21",
    summary: "Technical article on magnetohydrodynamics: conducting fluids, Lorentz forces, the induction equation, magnetic Reynolds number, MHD waves and plasma flow, with worked examples, Python code, exercises and trivia.",
    title: "Magnetohydrodynamics: A Technical Primer"
  },
  {
    path: "blog-articles/fluid-mechanics/porous-media-flow.html",
    publishedAt: "2026-11-21",
    summary: "A technical article on porous-media flow: Darcy's law, permeability, porosity, hydraulic conductivity, the Darcy–Forchheimer equation, groundwater flow and multiphase flow, with worked examples, exercises, trivia, Python code and Vancouver-style references.",
    title: "Porous-Media Flow"
  },
  {
    path: "blog-articles/iot/embedded-systems-firmware.html",
    publishedAt: "2026-11-21",
    summary: "A technical article on embedded systems architecture, firmware development, embedded programming languages and embedded operating systems for the Internet of Things, with code, diagrams, exercises, trivia and Vancouver-style references.",
    title: "Embedded Systems and Firmware"
  },
  {
    path: "blog-articles/iot/industrial-iot.html",
    publishedAt: "2026-11-21",
    summary: "A referenced technical article on the Industrial Internet of Things: automation, industrial communication protocols and applications, with diagrams, source code, exercises and trivia.",
    title: "Industrial IoT"
  },
  {
    path: "blog-articles/iot/iot-application-domains.html",
    publishedAt: "2026-11-21",
    summary: "A referenced technical article on IoT application domains: smart homes, smart cities, agriculture, healthcare, transportation, energy, logistics and aerospace, with diagrams, tested code, exercises and trivia.",
    title: "IoT Application Domains"
  },
  {
    path: "blog-articles/iot/iot-backend-software-engineering.html",
    publishedAt: "2026-11-21",
    summary: "A technical article on IoT backend and software engineering: APIs, authentication, provisioning, messaging (MQTT, Kafka, RabbitMQ), storage, and real-time frontends, with code, diagrams, exercises, trivia and Vancouver-style references.",
    title: "IoT Backend and Software Engineering"
  },
  {
    path: "blog-articles/iot/iot-cloud-platforms.html",
    publishedAt: "2026-11-21",
    summary: "A referenced technical article on IoT cloud platforms and infrastructure: AWS IoT, Azure IoT, ThingsBoard, EMQX, Google Cloud partners, Kubernetes, Docker, serverless, Kafka, Redis, Prometheus, Grafana, Elasticsearch, Terraform and Ansible, with diagrams, code, exercises and trivia.",
    title: "IoT Cloud Platforms"
  },
  {
    path: "blog-articles/iot/iot-data-engineering-analytics.html",
    publishedAt: "2026-11-21",
    summary: "A technical article on IoT data acquisition, processing, analysis, and AI/ML, with code, diagrams, exercises, trivia and Vancouver-style references.",
    title: "IoT Data Engineering and Analytics"
  },
  {
    path: "blog-articles/iot/iot-device-fleet-management.html",
    publishedAt: "2026-11-21",
    summary: "A referenced technical article on IoT device and fleet management: registration, provisioning, discovery, authentication, configuration, monitoring, firmware and OTA updates, diagnostics, fault management, decommissioning, asset tracking and lifecycle management, with diagrams, source code, exercises and trivia.",
    title: "IoT Device and Fleet Management"
  },
  {
    path: "blog-articles/iot/iot-emerging-technologies.html",
    publishedAt: "2026-11-21",
    summary: "A referenced technical article on emerging and advanced IoT: AIoT, Edge AI, TinyML, 5G/6G, satellite IoT, digital twins, autonomous and self-healing systems, swarms, federated learning, semantic interoperability, decentralised identity, cognitive IoT, physical AI, IoRT and quantum sensing, with diagrams, code, exercises, trivia and Vancouver references.",
    title: "Emerging IoT Technologies"
  },
  {
    path: "blog-articles/iot/iot-fundamentals.html",
    publishedAt: "2026-11-21",
    summary: "A referenced technical article on Internet of Things fundamentals and core concepts, with diagrams, source code, exercises and trivia.",
    title: "IoT Fundamentals"
  },
  {
    path: "blog-articles/iot/iot-hardware-and-electronics.html",
    publishedAt: "2026-11-21",
    summary: "A referenced technical guide to IoT processing hardware, sensors, actuators and supporting electronics, with code, diagrams, exercises and trivia.",
    title: "IoT Hardware and Electronics"
  },
  {
    path: "blog-articles/iot/iot-networking-and-communication.html",
    publishedAt: "2026-11-21",
    summary: "A technical article on IoT networking and communication: link technologies, network and messaging protocols, architectures, tools, code, exercises and trivia, with Vancouver-style references.",
    title: "IoT Networking and Communication"
  },
  {
    path: "blog-articles/iot/iot-security.html",
    publishedAt: "2026-11-21",
    summary: "A technical article on Internet of Things security: device security, network security, identity and access management, common threats, and the main standards and frameworks, with diagrams, defensive code, exercises, trivia and Vancouver-style references.",
    title: "IoT Security"
  },
  {
    path: "blog-articles/iot/iot-standards-governance.html",
    publishedAt: "2026-11-21",
    summary: "A referenced technical article on IoT standards (IEEE 802.15.4, 802.11, IETF, 3GPP, MQTT, OPC UA, Matter, Thread, LoRaWAN, oneM2M, W3C WoT, ISO/IEC), interoperability and governance (data ownership, privacy, retention, regulation, safety), with diagrams, code, exercises and trivia.",
    title: "IoT Standards and Governance"
  },
  {
    path: "blog-articles/iot/iot-system-architecture.html",
    publishedAt: "2026-11-21",
    summary: "A technical article on Internet of Things system architecture: device, connectivity, edge, platform/cloud and application layers, with diagrams, code, exercises, trivia and Vancouver-style references.",
    title: "IoT System Architecture"
  },
  {
    path: "blog-articles/iot/iot-testing-reliability-operations.html",
    publishedAt: "2026-11-21",
    summary: "A referenced technical article on IoT testing, reliability and operations: SIL and HIL testing, firmware, integration and protocol conformance testing, network simulation, load, power and environmental testing, fault injection, resilience and OTA testing, observability, logging, tracing, metrics, alerting, high availability and disaster recovery, with diagrams, tested code, exercises and trivia.",
    title: "IoT Testing, Reliability and Operations"
  },
  {
    path: "blog-articles/philosophy/concepts-everyone-should-know.html",
    publishedAt: "2026-11-21",
    summary: "Most famous misunderstandings are not ignorance. They are compressions: a precise idea is carried around in a shorter form, and the shorter form has quietly discarded one specific thing. This article catalogues thirty-one such concepts across reasoning, statistics, science, economics, law and language, shows who has been caught by each, and argues that the discarded thing is almost always one of six.",
    title: "What Did the Shortcut Throw Away?"
  },
  {
    path: "blog-articles/physics/foundations_physics/01-nature-and-scope-of-physics.html",
    publishedAt: "2026-11-21",
    summary: "Physics Megaseries, Part 1 (Foundations of Physics): the nature and scope of physics, with concepts, worked examples, exercises, trivia, code, diagrams and Vancouver-style references.",
    title: "Nature and Scope of Physics"
  },
  {
    path: "blog-articles/physics/foundations_physics/02-scientific-method-and-physical-reasoning.html",
    publishedAt: "2026-11-21",
    summary: "Physics Megaseries, Part 2 (Foundations of Physics): the scientific method and physical reasoning, with examples, exercises, trivia, code, diagrams and Vancouver-style references.",
    title: "Scientific Method and Physical Reasoning"
  },
  {
    path: "blog-articles/physics/foundations_physics/03-units-dimensions-measurement.html",
    publishedAt: "2026-11-21",
    summary: "Physics Megaseries, Part 3 (Foundations of Physics): a technical article on the SI, dimensions, dimensional analysis, unit conversion, significant figures, accuracy and precision, errors, uncertainty propagation, estimation, physical constants and natural/Planck units, with exercises, trivia, code and Vancouver-style references.",
    title: "Units, Dimensions, Measurement"
  },
  {
    path: "blog-articles/physics/foundations_physics/04-mathematical-foundations.html",
    publishedAt: "2026-11-21",
    summary: "Physics Megaseries, Part 4: the mathematical toolkit of physics, from algebra to group theory and numerical methods, with examples, exercises, trivia, code and Vancouver-style references.",
    title: "Mathematical Foundations of Physics"
  },
  {
    path: "blog-articles/powershell/PowerShell-for-Cloud-and-DevOps.html",
    publishedAt: "2026-11-21",
    summary: "Technical article: PowerShell for infrastructure automation, Azure, Microsoft 365 and DevOps pipelines, with examples, exercises and Vancouver-style references.",
    title: "PowerShell for Cloud and DevOps"
  },
  {
    path: "blog-articles/powershell/PowerShell_Security.html",
    publishedAt: "2026-11-21",
    summary: "Expert technical guide to PowerShell security: execution policy, signing, authentication, secure credentials, JEA, application control, logging, detection, and twelve worked exercises.",
    title: "PowerShell Security — Technical Guide & Practical Labs"
  },
  {
    path: "blog-articles/powershell/powershell-dotnet-advanced-programming.html",
    publishedAt: "2026-11-21",
    summary: "A technical article on .NET integration, object-oriented programming, custom objects and advanced runtime concepts in PowerShell, with examples, exercises, solutions and Vancouver-style references.",
    title: "PowerShell .NET Integration and Advanced Programming"
  },
  {
    path: "blog-articles/powershell/powershell-testing-debugging-quality.html",
    publishedAt: "2026-11-21",
    summary: "A technical article on debugging, testing with Pester, and code quality with PSScriptAnalyzer in PowerShell, with examples, exercises, solutions and Vancouver-style references.",
    title: "PowerShell Testing and Quality"
  },
  {
    path: "blog-articles/privacy/privacy-in-the-age-of-mass-surveillance.html",
    publishedAt: "2026-11-21",
    summary: "Privacy in the age of mass surveillance, and the feasibility of privacy by default with targeted identification when authorised",
    title: "What Would It Take to Look? Privacy in the age of mass surveillance"
  },
  {
    path: "blog-articles/web-ui/html/accessibility.html",
    publishedAt: "2026-11-21",
    summary: "A technical article on HTML accessibility: WCAG principles and POUR, semantic markup, keyboard navigation, screen reader compatibility, alternative text, accessible forms and focus management; WAI-ARIA roles, states and properties including aria-label, aria-labelledby, aria-describedby, aria-hidden, aria-expanded, aria-live, aria-controls and aria-current, and native HTML versus ARIA; and accessibility testing with keyboards, screen readers, browser accessibility trees, automated tools and contrast checks, with diagrams, live demos, exercises, trivia and Vancouver-style references.",
    title: "HTML Accessibility"
  },
  {
    path: "blog-articles/web-ui/html/browser-rendering-pipeline.html",
    publishedAt: "2026-11-21",
    summary: "A technical article on the browser rendering pipeline: from DOM and CSSOM through style calculation, the layout tree, layout and reflow, paint, layers, rasterization and compositing, to the event loop, requestAnimationFrame and frame timing, invalidation, layout thrashing, performance metrics and the architecture of Blink, Gecko and WebKit, with diagrams, live demos, exercises, trivia and Vancouver-style references.",
    title: "The Browser Rendering Pipeline"
  },
  {
    path: "blog-articles/web-ui/html/critical-rendering-path.html",
    publishedAt: "2026-11-21",
    summary: "A technical article on the critical rendering path: render-blocking and parser-blocking resources, critical resources, bytes and path length, async, defer and module scripts, critical CSS, media queries, fonts, the LCP image, resource hints, and measuring FCP, LCP and Core Web Vitals with DevTools and Lighthouse, with a measured before/after case study, diagrams, a CRP lab, exercises, trivia and Vancouver-style references.",
    title: "The Critical Rendering Path"
  },
  {
    path: "blog-articles/web-ui/html/forms-and-user-input.html",
    publishedAt: "2026-11-21",
    summary: "A technical article on HTML forms and user input: form, fieldset, legend, label, input, textarea, select, option, optgroup, button, datalist and output; all 22 input types; form and control attributes; GET and POST, URL-encoded and multipart data, file uploads, client- and server-side validation, REST APIs, CSRF, sanitization and output encoding, with diagrams, exercises, trivia and Vancouver-style references.",
    title: "Forms and User Input"
  },
  {
    path: "blog-articles/web-ui/html/html-apis-and-browser-integration.html",
    publishedAt: "2026-11-21",
    summary: "A technical article on HTML APIs and browser integration: the DOM tree, nodes, element relationships, parsing, selection, manipulation, attributes and properties, events and propagation; Web Storage, History, Geolocation, Drag and Drop, Clipboard, Fullscreen, Web Workers, custom elements and shadow DOM; and inline, external, async, defer and module scripts, event handlers, dynamic content and form handling, with diagrams, live demos, exercises, trivia and Vancouver-style references.",
    title: "HTML APIs and Browser Integration"
  },
  {
    path: "blog-articles/web-ui/html/html-dom-construction.html",
    publishedAt: "2026-11-21",
    summary: "A technical article on HTML DOM construction: the node tree and node types, how parser output becomes the DOM, the document lifecycle, readyState and DOMContentLoaded, scripts and their effect on construction, the DOM versus the render tree, building trees with DOM APIs, innerHTML, templates and shadow DOM, and inspecting the tree, with diagrams, live demos, exercises, trivia and Vancouver-style references.",
    title: "HTML DOM Construction"
  },
  {
    path: "blog-articles/web-ui/html/html-integration.html",
    publishedAt: "2026-11-21",
    summary: "A technical article on how HTML integrates with CSS frameworks (Bootstrap, Tailwind CSS, Foundation), JavaScript frameworks (React, Angular, Vue), template engines (Thymeleaf, Jinja2, EJS, Handlebars), server-side rendering, REST and GraphQL APIs, and testing tools (Selenium, Playwright, Cypress), with live demos on the real libraries, diagrams, exercises, trivia and Vancouver-style references.",
    title: "HTML Integration with Other Technologies"
  },
  {
    path: "blog-articles/web-ui/html/html-parsing-algorithms.html",
    publishedAt: "2026-11-21",
    summary: "A technical article on the WHATWG HTML parsing algorithm: encoding sniffing, the tokenizer state machine, tree construction insertion modes, the stack of open elements, active formatting elements, the adoption agency algorithm, foster parenting, error recovery, scripts and document.write, speculative parsing and fragment parsing, with a step-through teaching parser, diagrams, exercises, trivia and Vancouver-style references.",
    title: "HTML Parsing Algorithms"
  },
  {
    path: "blog-articles/web-ui/html/html-security.html",
    publishedAt: "2026-11-21",
    summary: "A technical article on HTML security: cross-site scripting, HTML injection, untrusted HTML rendering, safe DOM manipulation, URL validation, user-generated content, Content Security Policy, iframe sandboxing, rel=noopener and noreferrer, mixed content, clickjacking, CORS and form security, with diagrams, live demos, exercises, trivia and Vancouver-style references.",
    title: "HTML Security"
  },
  {
    path: "blog-articles/web-ui/html/images-audio-video.html",
    publishedAt: "2026-11-21",
    summary: "A technical article on HTML images, audio and video: img, picture, source, srcset, sizes and alt; image formats, dimensions, lazy loading and optimisation; audio, video, track, captions and autoplay; and iframe, embed, object, canvas and svg with cross-origin rules, with diagrams, real sample media, exercises, trivia and Vancouver-style references.",
    title: "Images, Audio, and Video"
  },
  {
    path: "blog-articles/web-ui/html/metadata-and-seo.html",
    publishedAt: "2026-11-21",
    summary: "A technical article on HTML metadata and SEO: meta charset, viewport, description, author, robots, theme-color and language declarations; page titles, meta descriptions, heading hierarchy, semantic HTML, canonical URLs, crawlability, indexability, internal linking, Open Graph and X cards; and structured data with schema.org, JSON-LD, Microdata, RDFa and rich results. With diagrams, live demos, exercises, trivia and Vancouver-style references.",
    title: "HTML Metadata and SEO"
  },
  {
    path: "blog-articles/web-ui/html/resource-hints.html",
    publishedAt: "2026-11-21",
    summary: "A technical article on HTML resource hints: dns-prefetch, preconnect, preload (as, crossorigin, fonts, responsive images), modulepreload, fetchpriority, prefetch, the history of prerender, the Speculation Rules API, Link headers and 103 Early Hints, pitfalls, measurement and browser support, with diagrams, a measured experiment, exercises, trivia, a hint checker and Vancouver-style references.",
    title: "Resource Hints"
  },
  {
    path: "blog-articles/web-ui/html/semantic-html.html",
    publishedAt: "2026-11-21",
    summary: "A technical article on semantic HTML: header, nav, main, section, article, aside, footer, figure, figcaption, details, summary and dialog; semantic elements versus div and span; heading hierarchy and the document outline; content grouping; and the benefits for search engines, accessibility and maintainability, with diagrams, exercises, trivia and Vancouver-style references.",
    title: "Semantic HTML"
  },
  {
    path: "blog-articles/web-ui/html/tables.html",
    publishedAt: "2026-11-21",
    summary: "A technical article on HTML tables: the table, caption, thead, tbody, tfoot, tr, th, td, colgroup and col elements, the colspan, rowspan, scope and headers attributes, table headers, row and column grouping, accessible data tables and responsive tables, with diagrams, exercises, trivia and Vancouver-style references.",
    title: "HTML Tables"
  },
  {
    path: "blog-articles/web-ui/html/validation-testing-tooling.html",
    publishedAt: "2026-11-21",
    summary: "A technical article on HTML validation, testing and tooling: the W3C Markup Validation Service and Nu Html Checker, conformance checking, invalid nesting, missing attributes, obsolete elements and browser compatibility; Chrome and Firefox DevTools, VS Code, HTML language servers, Emmet, Prettier, HTMLHint, Lighthouse and axe DevTools; and accessibility, responsive, cross-browser, integration, visual regression and performance testing, with real tool output, diagrams, exercises, trivia and Vancouver-style references.",
    title: "HTML Validation, Testing, and Tooling"
  },
  {
    path: "blog-articles/web-ui/react/react-api-integration.html",
    publishedAt: "2026-11-21",
    summary: "Technical article on API communication and backend integration in React: Fetch, Axios, REST, GraphQL, WebSockets, SSE, gRPC-Web, with backend examples, exercises and Vancouver-style references.",
    title: "React API Integration"
  },
  {
    path: "blog-articles/web-ui/react/react-deployment-production-infrastructure.html",
    publishedAt: "2026-11-21",
    summary: "A technical article on deploying React applications to production: hosting platforms, containers, orchestration, CI/CD pipelines and monitoring, with source code, exercises, solutions and Vancouver-style references.",
    title: "React Deployment Infrastructure"
  },
  {
    path: "blog-articles/web-ui/react/react-ecosystem.html",
    publishedAt: "2026-11-21",
    summary: "A technical article on the React ecosystem: concepts, working source code, exercises with solutions, and five reference technology stacks, with Vancouver-style references.",
    title: "The React Ecosystem"
  },
  {
    path: "blog-articles/web-ui/react/react-fundamentals.html",
    publishedAt: "2026-11-21",
    summary: "A technical article on the fundamentals of React: concepts, JSX, components, hooks, rendering internals and application architecture, with examples, exercises and Vancouver-style references.",
    title: "React Fundamentals"
  },
  {
    path: "blog-articles/web-ui/react/react-routing-and-navigation.html",
    publishedAt: "2026-11-21",
    summary: "A technical article on routing and navigation in React: client- and server-side routing, React Router, TanStack Router, Wouter, the Next.js App Router and Reach Router, with examples, exercises and Vancouver-style references.",
    title: "Routing and Navigation in React"
  },
  {
    path: "blog-articles/web-ui/react/react-security-article.html",
    publishedAt: "2026-11-21",
    summary: "A technical article on authentication, authorization and web security for React applications, with code, exercises, solutions and Vancouver-style references.",
    title: "Securing React Applications"
  },
  {
    path: "blog-articles/web-ui/react/react-state-management.html",
    publishedAt: "2026-11-21",
    summary: "A technical article on React state management: built-in state, Redux, Redux Toolkit, Zustand, MobX, Jotai, Recoil, XState, Valtio, and server-state libraries, with exercises and Vancouver-style references.",
    title: "State Management in React"
  },
  {
    path: "blog-articles/web-ui/vue/enterprise-vuejs-development.html",
    publishedAt: "2026-11-21",
    summary: "A technical guide to building large-scale Vue 3 applications: component libraries, design systems, monorepos, composables, state, API layers, security, multi-tenancy, i18n, accessibility, observability, testing, CI/CD and release management, with exercises and Vancouver-style references.",
    title: "Enterprise Vue.js Development"
  },
  {
    path: "blog-articles/web-ui/vue/vue-application-architectures.html",
    publishedAt: "2026-11-21",
    summary: "A technical article on Vue-based application architectures: SPA, MPA, SSR, SSG, PWA, micro-frontends, component-driven, modular and domain-driven design, headless CMS, BFF and microservices integration, with code, exercises and Vancouver-style references.",
    title: "Vue Application Architectures"
  },
  {
    path: "blog-articles/web-ui/vue/vue-build-deployment-devops.html",
    publishedAt: "2026-11-21",
    summary: "A long-form technical guide to building, deploying and operating Vue.js applications: Vite, environment variables, asset optimisation, Nginx, Docker, CI/CD, cloud deployment, CDNs, monitoring, logging, error tracking and source maps.",
    title: "Vue Build and DevOps"
  },
  {
    path: "blog-articles/web-ui/vue/vue-ecosystem-article.html",
    publishedAt: "2026-11-21",
    summary: "A technical article on the Vue 3 ecosystem: Vue Router, Pinia, Vite, Vue DevTools, Vue Test Utils, Vitest, Nuxt, Vuetify, Quasar, PrimeVue, Element Plus, VueUse, Vue I18n, Storybook and TypeScript, with code, exercises, solutions and Vancouver-style references.",
    title: "The Vue Ecosystem and Related Technologies"
  },
  {
    path: "blog-articles/web-ui/vue/vue-security-article.html",
    publishedAt: "2026-11-21",
    summary: "A technical guide to security for Vue 3 applications: XSS, CSRF, CSP, input validation, output encoding, safe HTML, v-html, authentication, token storage, API security, secrets and npm dependency auditing, with code, exercises and Vancouver-style references.",
    title: "Securing Vue.js Applications"
  },
  {
    path: "blog-articles/computer-graphics/color-science-human-vision.html",
    publishedAt: "2026-11-04",
    summary: "A technical article on color science and human vision for computer graphics: light, radiometry and photometry, color spaces, color processing, HDR and tone mapping, and perceptual considerations.",
    title: "Color Science and Human Vision"
  },
  {
    path: "blog-articles/swe/sdlc/ai-native-sdlc.html",
    publishedAt: "2026-11-04",
    summary: "The AI-native software development lifecycle, and the bottleneck that moves when writing code stops being the hard part.",
    title: "Where Is Intent Checked? The AI-native SDLC"
  },
  {
    path: "blog-articles/biology/human-biology/human-aging.html",
    publishedAt: "2026-11-04",
    summary: "A referenced technical review of human aging: history, key concepts, cellular senescence, changes in organ function, frailty and age-related disease, and longevity and healthy aging.",
    title: "Human Aging"
  },
  {
    path: "blog-articles/biology/human-biology/nutrition-and-disease.html",
    publishedAt: "2026-11-04",
    summary: "A referenced technical review of nutrition and disease: history, key concepts, obesity, type 2 diabetes, cardiovascular disease, malnutrition and dietary risk factors.",
    title: "Nutrition and Disease"
  },
  {
    path: "blog-articles/programming-languages/python/django/django-async-background-jobs.html",
    publishedAt: "2026-11-04",
    summary: "A technical article on asynchronous programming and background job processing in Django and Python: ASGI, async views, async ORM, Channels, SSE, Celery, Redis, RabbitMQ, scheduling, retries, idempotency, event-driven design and task monitoring. With exercises, solutions and Vancouver-style references.",
    title: "Django Async and Background Jobs"
  },
  {
    path: "blog-articles/programming-languages/python/django/django-caching-performance.html",
    publishedAt: "2026-11-04",
    summary: "A technical article on caching and performance engineering for Django and Python, with code, exercises, solutions and Vancouver-style references.",
    title: "Django Caching and Performance"
  },
  {
    path: "blog-articles/programming-languages/python/django/django-in-production.html",
    publishedAt: "2026-11-04",
    summary: "A technical guide to deploying and operating Django in production, with code, exercises and Vancouver-style references.",
    title: "Django in Production"
  },
  {
    path: "blog-articles/programming-languages/python/django/django-rest-framework-in-practice.html",
    publishedAt: "2026-11-04",
    summary: "A tested, referenced guide to building HTTP APIs with Django REST framework: serializers, views, routers, auth, JWT, filtering, pagination, throttling, versioning, OpenAPI and contract testing.",
    title: "Django REST Framework in Practice"
  },
  {
    path: "blog-articles/programming-languages/python/django/django-security.html",
    publishedAt: "2026-11-04",
    summary: "A technical guide to Django security: CSRF, XSS, SQL injection, clickjacking, passwords, sessions, HTTPS, CORS, secrets, uploads, authorization, rate limiting, dependency scanning, deployment and GDPR.",
    title: "Securing Django Applications"
  },
  {
    path: "blog-articles/programming-languages/python/django/django-testing-quality-assurance.html",
    publishedAt: "2026-11-04",
    summary: "A technical article on testing and quality assurance for Django and Python: unit, integration and end-to-end tests, TestCase and the test client, model, view and DRF API tests, authentication and permissions, mocking, factories and fixtures, transactions, coverage, regression tests, Hypothesis, Ruff, mypy, pytest and pytest-django. Every example was run; exercises with solutions; Vancouver-style references.",
    title: "Django Testing and Quality Assurance"
  },
  {
    path: "blog-articles/programming-languages/python/python-ai.html",
    publishedAt: "2026-11-04",
    summary: "A technical guide to building AI software in Python: LLM applications, retrieval-augmented generation, agents, LangChain, LangGraph and the Model Context Protocol, with tested examples, exercises with solutions and Vancouver-style references.",
    title: "Python for AI"
  },
  {
    path: "blog-articles/programming-languages/python/python-ast-module.html",
    publishedAt: "2026-11-04",
    summary: "A technical guide to Python's ast module: parsing, inspecting, walking, transforming and compiling abstract syntax trees, ast.unparse and ast.literal_eval, with tested examples, exercises with solutions and Vancouver-style references.",
    title: "Python ast Module"
  },
  {
    path: "blog-articles/programming-languages/python/python-bytecode.html",
    publishedAt: "2026-11-04",
    summary: "A technical guide to CPython bytecode: the compiler, the evaluation loop, code objects, dis, .pyc files, py_compile, compileall and the specializing adaptive interpreter, with tested examples, exercises with solutions and Vancouver-style references.",
    title: "Python Bytecode"
  },
  {
    path: "blog-articles/programming-languages/python/python-c-extensions.html",
    publishedAt: "2026-11-04",
    summary: "A technical guide to writing CPython C extensions: the C API, reference counting, modules and types, building wheels, the GIL, the stable ABI, free-threaded Python and the alternatives, with tested examples, exercises and Vancouver-style references.",
    title: "Python C Extensions"
  },
  {
    path: "blog-articles/programming-languages/python/python-cloud-computing.html",
    publishedAt: "2026-11-04",
    summary: "A technical guide to cloud computing with Python: AWS with Boto3, the Azure SDK for Python, the Google Cloud client libraries and serverless functions, with tested examples, exercises with solutions and Vancouver-style references.",
    title: "Python for Cloud Computing"
  },
  {
    path: "blog-articles/programming-languages/python/python-code-quality.html",
    publishedAt: "2026-11-04",
    summary: "A technical guide to Python code quality: PEP 8, PEP 257, clean code, refactoring, documentation, code review, static analysis, Ruff, Flake8, Pylint, Black and isort, with tested examples, exercises and Vancouver-style references.",
    title: "Python Code Quality"
  },
  {
    path: "blog-articles/programming-languages/python/python-conditional-statements.html",
    publishedAt: "2026-11-04",
    summary: "A technical guide to if, elif, else and match-case in Python, with tested examples, exercises with solutions and Vancouver-style references.",
    title: "Python Conditional Statements"
  },
  {
    path: "blog-articles/programming-languages/python/python-cybersecurity.html",
    publishedAt: "2026-11-04",
    summary: "A technical guide to using Python for penetration testing, malware analysis, reverse engineering, network automation, incident response and digital forensics, with tested examples, exercises with solutions and Vancouver-style references.",
    title: "Python for Cybersecurity"
  },
  {
    path: "blog-articles/programming-languages/python/python-cython.html",
    publishedAt: "2026-11-04",
    summary: "A technical guide to Cython: compiling Python to C, static typing with cdef and cpdef, pure-Python mode, typed memoryviews and NumPy, releasing the GIL with prange, calling C libraries and Cython 3, with compiled and benchmarked examples, exercises with solutions and Vancouver-style references.",
    title: "Cython for Python Developers"
  },
  {
    path: "blog-articles/programming-languages/python/python-data-types.html",
    publishedAt: "2026-11-04",
    summary: "A technical article on Python's built-in data types with tested examples, exercises with solutions and Vancouver-style references.",
    title: "Python Data Types"
  },
  {
    path: "blog-articles/programming-languages/python/python-decorators.html",
    publishedAt: "2026-11-04",
    summary: "A technical guide to Python decorators: closures, @ syntax, functools.wraps, decorator factories, stacking, class decorators, built-in decorators and ParamSpec typing, with tested examples, exercises with solutions and Vancouver-style references.",
    title: "Python Decorators"
  },
  {
    path: "blog-articles/programming-languages/python/python-deployment.html",
    publishedAt: "2026-11-04",
    summary: "A technical guide to deploying Python applications: packaging, Docker, PyInstaller, cloud platforms, systemd services, logging, monitoring and observability, with tested examples, exercises and Vancouver-style references.",
    title: "Python Deployment"
  },
  {
    path: "blog-articles/programming-languages/python/python-descriptors.html",
    publishedAt: "2026-11-04",
    summary: "A technical guide to Python descriptors: __get__, __set__, __delete__, __set_name__, data and non-data descriptors, attribute lookup, property, classmethod, staticmethod and __slots__, with tested examples, exercises with solutions and Vancouver-style references.",
    title: "Python Descriptors"
  },
  {
    path: "blog-articles/programming-languages/python/python-design-patterns.html",
    publishedAt: "2026-11-04",
    summary: "A technical guide to Singleton, Factory, Strategy, Observer, Adapter, Builder and Dependency Injection in idiomatic Python, with tested examples, exercises with solutions and Vancouver-style references.",
    title: "Python Design Patterns"
  },
  {
    path: "blog-articles/programming-languages/python/python-dynamic-imports.html",
    publishedAt: "2026-11-04",
    summary: "A technical guide to dynamic imports in Python: the import system, importlib, loading from file paths, reload, lazy imports, plugin discovery, package resources and security, with tested examples, exercises with solutions and Vancouver-style references.",
    title: "Python Dynamic Imports"
  },
  {
    path: "blog-articles/programming-languages/python/python-introspection.html",
    publishedAt: "2026-11-04",
    summary: "A technical guide to examining Python objects at runtime: type checks, dir and vars, docstrings, the inspect module, frames, annotations, sys and gc, and code objects, with tested examples, exercises with solutions and Vancouver-style references.",
    title: "Python Introspection"
  },
  {
    path: "blog-articles/programming-languages/python/python-loops.html",
    publishedAt: "2026-11-04",
    summary: "A technical guide to Python loops: for, while, nested loops, break, continue, pass and else clauses, with tested examples, exercises and Vancouver-style references.",
    title: "Python Loops"
  },
  {
    path: "blog-articles/programming-languages/python/python-metaclasses.html",
    publishedAt: "2026-11-04",
    summary: "A technical guide to Python metaclasses: classes as objects, type(), the class creation process, __prepare__, metaclass conflicts, __init_subclass__, __set_name__, class decorators, ABCMeta and Enum, with tested examples, exercises and Vancouver-style references.",
    title: "Python Metaclasses"
  },
  {
    path: "blog-articles/programming-languages/python/python-monkey-patching.html",
    publishedAt: "2026-11-04",
    summary: "A technical guide to monkey patching in Python: patching functions, methods, classes and modules at run time, where to patch, unittest.mock.patch, pytest monkeypatch, built-in type limits, real uses, risks and alternatives, with tested examples, exercises and Vancouver-style references.",
    title: "Python Monkey Patching"
  },
  {
    path: "blog-articles/programming-languages/python/python-operators.html",
    publishedAt: "2026-11-04",
    summary: "A referenced technical article on Python operators: arithmetic, comparison, logical, assignment, bitwise, membership, identity and precedence, with tested examples and exercises.",
    title: "Python Operators"
  },
  {
    path: "blog-articles/programming-languages/python/python-reflection.html",
    publishedAt: "2026-11-04",
    summary: "A technical guide to reflection in Python: reading and writing attributes by name, building classes at runtime, dispatch, serializers, CLIs and plugins, with tested examples, exercises with solutions and Vancouver-style references.",
    title: "Python Reflection"
  },
  {
    path: "blog-articles/programming-languages/python/python-robotics-iot.html",
    publishedAt: "2026-11-04",
    summary: "A technical guide to Python for robotics and the Internet of Things: Raspberry Pi GPIO, hardware buses, MicroPython, MQTT, OpenCV computer vision and ROS 2, with tested examples, exercises with solutions and Vancouver-style references.",
    title: "Python for Robotics and IoT"
  },
  {
    path: "blog-articles/programming-languages/python/python-software-architecture.html",
    publishedAt: "2026-11-04",
    summary: "A technical guide to MVC, layered, event-driven, microservice and domain-driven architecture in Python, with tested examples, exercises with solutions and Vancouver-style references.",
    title: "Python Software Architecture"
  },
  {
    path: "blog-articles/programming-languages/python/python-syntax.html",
    publishedAt: "2026-11-04",
    summary: "A referenced technical article on Python syntax: comments, indentation, statements, expressions, variables, dynamic typing, keywords, identifiers, naming conventions and PEP 8.",
    title: "Python Syntax, Line by Line"
  },
  {
    path: "blog-articles/programming-languages/python/python-variables.html",
    publishedAt: "2026-11-04",
    summary: "A technical article on Python variables: assignment, multiple assignment, unpacking, scope, global variables and constants, with tested examples, exercises and Vancouver-style references.",
    title: "Python Variables"
  },
  {
    path: "blog-articles/ai/evolutionary-computation.html",
    publishedAt: "2026-11-04",
    summary: "A technical article on evolutionary computation and nature-inspired AI: genetic algorithms, genetic programming, evolution strategies, differential evolution, swarm intelligence, ant colony optimization, neuroevolution, artificial life, multi-objective optimization and hybrid methods.",
    title: "Evolving Solutions"
  },
  {
    path: "blog-articles/ai/knowledge-representation-and-reasoning.html",
    publishedAt: "2026-11-04",
    summary: "A technical article on knowledge representation and reasoning in artificial intelligence, with history, worked examples, Python code, diagrams, exercises and Vancouver-style references.",
    title: "Knowledge Representation and Reasoning"
  },
  {
    path: "blog-articles/ai/ml/supervised-learning.html",
    publishedAt: "2026-11-04",
    summary: "A technical article on supervised learning: history, theory, algorithms, Python code, diagrams, exercises with solutions, and Vancouver-style references.",
    title: "Supervised Learning: Classification and Regression"
  },
  {
    path: "blog-articles/ai/probabilistic-ai-reasoning-under-uncertainty.html",
    publishedAt: "2026-11-04",
    summary: "A technical article on probabilistic AI: probability and Bayesian inference, graphical models, HMMs, Kalman and particle filters, probabilistic programming, causal inference, calibration and decision-making under uncertainty.",
    title: "Reasoning Under Uncertainty"
  },
  {
    path: "blog-articles/ai/search-planning-problem-solving.html",
    publishedAt: "2026-11-04",
    summary: "A technical article on search, planning and problem solving in artificial intelligence, with history, Python code, diagrams, exercises and Vancouver-style references.",
    title: "Search, Planning, and Problem Solving"
  },
  {
    path: "blog-articles/architecture/architectural-design-principles.html",
    publishedAt: "2026-11-04",
    summary: "A technical article on fourteen architectural design principles, with diagrams, worked code, exercises and Vancouver-style references.",
    title: "Architectural Design Principles"
  },
  {
    path: "blog-articles/architecture/architectural-practice.html",
    publishedAt: "2026-11-04",
    summary: "A technical article on architectural practice: programming, conceptual design, design development, technical documentation, construction administration, project delivery, professional ethics, and public health, safety, and welfare.",
    title: "Architectural Practice"
  },
  {
    path: "blog-articles/computer-graphics/computer-graphics-applications.html",
    publishedAt: "2026-11-04",
    summary: "A technical article on thirteen application areas of computer graphics, with concepts, source code, diagrams, interactive demonstrations, exercises with solutions and Vancouver-style references.",
    title: "Applications of Computer Graphics"
  },
  {
    path: "blog-articles/computer-graphics/graphics-systems.html",
    publishedAt: "2026-11-04",
    summary: "A technical article on computer graphics systems: hardware, software, GPUs, APIs, displays, input and output devices, graphics engines and rendering engines.",
    title: "Graphics Systems"
  },
  {
    path: "blog-articles/computer-vision/camera-models-3d-geometry.html",
    publishedAt: "2026-11-04",
    summary: "A technical article on camera models and 3D geometry: pinhole, perspective and orthographic projection, calibration and lens distortion, coordinate systems, rotations and SE(3), homogeneous coordinates, epipolar geometry, stereo depth, triangulation, pose estimation and PnP, with tested code, diagrams, exercises and Vancouver-style references.",
    title: "Through the Pinhole"
  },
  {
    path: "blog-articles/computer-vision/classical-computer-vision.html",
    publishedAt: "2026-11-04",
    summary: "A technical article on classical computer vision: filtering and scale space, edge detection (Sobel, Canny, LoG), corners and blobs, SIFT, SURF, BRIEF, ORB and HOG descriptors, matching and the ratio test, registration with RANSAC, ECC and mutual information, optical flow, thresholding, region growing and watershed, shape analysis, texture (LBP, GLCM) and Hough transforms. Runnable code with real outputs, diagrams, exercises with solutions and Vancouver references.",
    title: "Classical Computer Vision"
  },
  {
    path: "blog-articles/computer-vision/core-computer-vision-tasks.html",
    publishedAt: "2026-11-04",
    summary: "A technical article on the core tasks of computer vision: image classification, object detection, semantic, instance and panoptic segmentation, keypoints and pose estimation, recognition and retrieval, and an overview of motion analysis. Concepts, runnable code, diagrams, exercises with solutions and Vancouver references.",
    title: "Core Computer Vision Tasks"
  },
  {
    path: "blog-articles/computer-vision/cv-application-domains.html",
    publishedAt: "2026-11-04",
    summary: "A technical survey of twelve computer vision application domains, with concepts, worked examples, Python code, exercises with solutions, diagrams and Vancouver-style references.",
    title: "Computer Vision Application Domains"
  },
  {
    path: "blog-articles/computer-vision/cv-evaluation-reliability.html",
    publishedAt: "2026-11-04",
    summary: "Evaluation, reliability and responsible deployment of computer vision models: metrics, robustness, data quality, security, privacy, and monitoring, with runnable code and exercises.",
    title: "Measuring Vision Systems"
  },
  {
    path: "blog-articles/computer-vision/cv-production-engineering.html",
    publishedAt: "2026-11-04",
    summary: "A technical article on production engineering and deployment for computer vision systems, with code, diagrams, exercises and Vancouver-style references.",
    title: "Shipping Vision Models"
  },
  {
    path: "blog-articles/computer-vision/deep-learning-for-vision.html",
    publishedAt: "2026-11-04",
    summary: "A technical article on deep learning for computer vision: neural-network foundations, convolutional networks, vision transformers, and training and model optimisation, with runnable NumPy code, exercises with solutions, and Vancouver references.",
    title: "Deep Learning for Vision"
  },
  {
    path: "blog-articles/computer-vision/generative-vision-language-models.html",
    publishedAt: "2026-11-04",
    summary: "A technical article on vision-language models, contrastive learning, VLM assistants, grounding, open-vocabulary detection, promptable segmentation, diffusion-based generation and editing, multimodal RAG, document understanding and visual agents.",
    title: "Generative & Vision-Language Models"
  },
  {
    path: "blog-articles/computer-vision/image-processing.html",
    publishedAt: "2026-11-04",
    summary: "A technical article on image processing for computer vision: point operations, convolution, filtering, frequency-domain processing, morphology, enhancement, restoration, geometric transforms and image pyramids. Concepts, runnable NumPy/OpenCV/scikit-image code with real outputs, diagrams, exercises with solutions and Vancouver references.",
    title: "Image Processing Foundations"
  },
  {
    path: "blog-articles/computer-vision/seeing-in-depth.html",
    publishedAt: "2026-11-04",
    summary: "A technical article on 3D computer vision and reconstruction: depth estimation, point clouds, SfM and MVS, visual odometry and SLAM, volumetric representations, NeRF, Gaussian splatting, 3D deep learning, shape completion and novel-view synthesis, with tested code, diagrams, exercises and Vancouver-style references.",
    title: "Seeing in Depth"
  },
  {
    path: "blog-articles/computer-vision/video-understanding-tracking.html",
    publishedAt: "2026-11-04",
    summary: "A technical article on video understanding and multi-object tracking, with runnable code, diagrams, exercises and Vancouver-style references.",
    title: "Tracking Through Time"
  },
  {
    path: "blog-articles/engineering/power-engineering/electrical-power-generation.html",
    publishedAt: "2026-11-04",
    summary: "A technical article on electrical power generation: conventional and renewable plants, electrical generators, and generation planning and economics, with worked examples, source code, exercises and Vancouver-style references.",
    title: "Electrical Power Generation"
  },
  {
    path: "blog-articles/engineering/power-engineering/power-transmission-systems.html",
    publishedAt: "2026-11-04",
    summary: "A technical article on electric power transmission: infrastructure, line engineering, power transformers and transmission system analysis, with worked examples, Python code, exercises and Vancouver-style references.",
    title: "Power Transmission Systems"
  },
  {
    path: "blog-articles/mainframes/jcl.html",
    publishedAt: "2026-11-04",
    summary: "A technical article on z/OS Job Control Language (JCL): JOB, EXEC and DD statements, data set allocation, procedures, conditional execution, return codes, job dependencies, restart, JES2/JES3 and scheduling, with examples, exercises and Vancouver-style references.",
    title: "Job Control Language on z/OS"
  },
  {
    path: "blog-articles/mainframes/mainframe-databases.html",
    publishedAt: "2026-11-04",
    summary: "A technical article on mainframe databases: IBM Db2 for z/OS, IMS DB, VSAM, hierarchical and relational models, SQL and embedded SQL, indexing, normalization, query optimization, transactions, locking, backup and recovery, and replication, with code, exercises and Vancouver-style references.",
    title: "Mainframe Databases"
  },
  {
    path: "blog-articles/mainframes/mainframe-hardware-architecture.html",
    publishedAt: "2026-11-04",
    summary: "A technical article on IBM Z mainframe hardware architecture: processors, instruction set, memory, caches, channel subsystem, storage, redundancy, cryptography and hardware management, with code, exercises and Vancouver-style references.",
    title: "Mainframe Hardware Architecture"
  },
  {
    path: "blog-articles/mainframes/mainframe-operating-systems.html",
    publishedAt: "2026-11-04",
    summary: "A technical article on IBM Z operating systems: z/OS, z/VM, Linux on IBM Z, z/VSE and z/TPF, with examples, source code, exercises and Vancouver-style references.",
    title: "Mainframe Operating Systems"
  },
  {
    path: "blog-articles/mainframes/mainframe-programming-languages.html",
    publishedAt: "2026-11-04",
    summary: "A technical article on IBM Z mainframe programming languages: COBOL, HLASM, PL/I, C/C++, Java, Python, REXX, SQL and JCL, with worked examples, exercises and Vancouver-style references.",
    title: "Mainframe Programming Languages"
  },
  {
    path: "blog-articles/mainframes/mainframe-storage-data-management.html",
    publishedAt: "2026-11-04",
    summary: "A technical article on z/OS storage and data management: DASD, sequential, partitioned, PDSE and VSAM data sets, GDGs, tape, storage pools, SMS, backup and recovery, replication and disaster recovery, with code, exercises and Vancouver-style references.",
    title: "Mainframe Storage and Data Management"
  },
  {
    path: "blog-articles/mainframes/mainframe-transaction-processing.html",
    publishedAt: "2026-11-04",
    summary: "A technical article on mainframe transaction processing and middleware: CICS, IMS TM, OLTP, the transaction lifecycle, commit and rollback, isolation, IBM MQ, asynchronous processing, distributed transactions, two-phase commit, monitoring and high-volume design, with examples, exercises and Vancouver-style references.",
    title: "Mainframe Transaction Processing"
  },
  {
    path: "blog-articles/professions-occupations-roles/tech/IT-info-systems/enterprise-applications-careers.html",
    publishedAt: "2026-11-04",
    summary: "A referenced review of 14 enterprise applications roles (ERP, CRM, SAP, Salesforce, ServiceNow, Workday, integration): responsibilities, competencies, tools, processes, qualifications, credentials and career paths, across five dimensions.",
    title: "Careers in Enterprise Applications"
  },
  {
    path: "blog-articles/professions-occupations-roles/tech/IT-info-systems/enterprise-infrastructure-careers.html",
    publishedAt: "2026-11-04",
    summary: "A referenced review of 11 enterprise infrastructure roles: responsibilities, competencies, tools, processes, qualifications, credentials and career paths, across five dimensions.",
    title: "Careers in Enterprise Infrastructure"
  },
  {
    path: "blog-articles/professions-occupations-roles/tech/IT-info-systems/it-governance-and-management-careers.html",
    publishedAt: "2026-11-04",
    summary: "A referenced review of 11 IT governance and management roles: responsibilities, competencies, tools, processes, qualifications, credentials and career paths, across five dimensions.",
    title: "Careers in IT Governance and Management"
  },
  {
    path: "blog-articles/professions-occupations-roles/tech/IT-info-systems/it-support-and-service-management-careers.html",
    publishedAt: "2026-11-04",
    summary: "A referenced review of 15 IT support and service management roles: responsibilities, competencies, tools, processes, qualifications, credentials and career paths, across five dimensions.",
    title: "Careers in IT Support and Service Management"
  },
  {
    path: "blog-articles/professions-occupations-roles/tech/IT-info-systems/systems-administration-careers.html",
    publishedAt: "2026-11-04",
    summary: "A referenced review of 13 systems administration roles: responsibilities, competencies, tools, processes, qualifications, credentials and career paths, across five dimensions.",
    title: "Careers in Systems Administration"
  },
  {
    path: "blog-articles/programming-languages/go/gin/gin-handlers-and-controllers.html",
    publishedAt: "2026-11-04",
    summary: "A technical article on handlers, controllers, handler chaining, dependency injection and layered architecture in Go with the Gin web framework, with runnable code, exercises, solutions and Vancouver-style references.",
    title: "Gin Handlers and Controllers"
  },
  {
    path: "blog-articles/programming-languages/go/gin/gin-middleware.html",
    publishedAt: "2026-11-04",
    summary: "A technical guide to writing, ordering and testing middleware in the Gin web framework for Go, with runnable examples, exercises and solutions, and Vancouver-style references.",
    title: "Middleware in Gin"
  },
  {
    path: "blog-articles/programming-languages/go/gin/gin-request-handling-and-data-binding.html",
    publishedAt: "2026-11-04",
    summary: "A technical guide to request handling, data binding, validation, sanitization and size limits in the Gin web framework for Go, with tested examples, exercises and Vancouver-style references.",
    title: "Gin Request Binding"
  },
  {
    path: "blog-articles/programming-languages/go/gin/gin-response-handling.html",
    publishedAt: "2026-11-04",
    summary: "A technical guide to producing HTTP responses with the Gin web framework for Go: JSON, XML, YAML, strings, HTML, redirects, files, streaming, status codes, headers, cookies, structured APIs, serialization and error responses.",
    title: "Gin Response Handling"
  },
  {
    path: "blog-articles/programming-languages/go/gin/gin-routing-and-http-methods.html",
    publishedAt: "2026-11-04",
    summary: "A technical article on routing and HTTP methods in the Gin web framework for Go, with runnable examples, exercises and solutions, and Vancouver-style references.",
    title: "Routing and HTTP Methods in Gin"
  },
  {
    path: "blog-articles/programming-languages/go/go-architecture-design-patterns.html",
    publishedAt: "2026-11-04",
    summary: "A practical guide to software architecture and design patterns in Go: clean, hexagonal, DDD, modular monoliths, microservices, events, CQRS, event sourcing, GoF patterns, resilience patterns and twelve-factor apps, with runnable code, exercises and references.",
    title: "Go Architecture Patterns"
  },
  {
    path: "blog-articles/programming-languages/go/go-concurrency-and-parallelism.html",
    publishedAt: "2026-11-04",
    summary: "A technical article on Go's concurrency model: goroutines, channels, select, sync, atomics, context, concurrency patterns, and concurrency bugs, with verified examples, exercises and solutions, and Vancouver-style references.",
    title: "Concurrency and Parallelism in Go"
  },
  {
    path: "blog-articles/programming-languages/go/go-control-flow.html",
    publishedAt: "2026-11-04",
    summary: "A technical article on control flow in Go: if, switch, for and range, break and continue, goto, defer, panic and recover, with runnable examples, exercises, solutions and Vancouver-style references.",
    title: "Control Flow in Go"
  },
  {
    path: "blog-articles/programming-languages/go/go-data-structures-and-collections.html",
    publishedAt: "2026-11-04",
    summary: "A technical article on Go's built-in data structures and collections: arrays, slices, maps, structs and pointers, with runnable examples, exercises, solutions and Vancouver-style references.",
    title: "Go Data Structures"
  },
  {
    path: "blog-articles/programming-languages/go/go-error-handling-and-reliability.html",
    publishedAt: "2026-11-04",
    summary: "A technical article on error handling and reliability in Go: the error interface, creating, propagating and wrapping errors, errors.Is, errors.As and errors.AsType, fmt.Errorf, custom and sentinel errors, panic and recover, defensive programming, input validation, graceful degradation, retries with backoff and jitter, timeouts and circuit breakers, with runnable examples, exercises, solutions and Vancouver-style references.",
    title: "Error Handling in Go"
  },
  {
    path: "blog-articles/programming-languages/go/go-functions-and-paradigms.html",
    publishedAt: "2026-11-04",
    summary: "A technical article on functions and programming paradigms in Go: declarations, parameters and results, variadic functions, closures, first-class and higher-order functions, recursion, function types, methods and receivers, functional and procedural styles, and composition and delegation, with runnable examples, exercises, solutions and Vancouver-style references.",
    title: "Functions and Paradigms in Go"
  },
  {
    path: "blog-articles/programming-languages/go/go-object-oriented-programming.html",
    publishedAt: "2026-11-04",
    summary: "A technical article on object-oriented programming in Go: encapsulation, abstraction, polymorphism, interfaces (declarations, implicit implementation, any, type assertions, type switches, composition and embedding), composition over inheritance, struct embedding, method sets, dependency injection, SOLID and design patterns, with runnable examples, exercises, solutions and Vancouver-style references.",
    title: "Object-Oriented Programming in Go"
  },
  {
    path: "blog-articles/programming-languages/go/go-syntax-and-basic-types.html",
    publishedAt: "2026-11-04",
    summary: "A technical article on Go language syntax and basic types: variables, constants, zero values, primitive types, conversions, type aliases, operators, precedence, comments and formatting, with verified examples, exercises and Vancouver-style references.",
    title: "Go Syntax and Basic Types"
  },
  {
    path: "blog-articles/programming-languages/go/go-web-and-backend-development.html",
    publishedAt: "2026-11-04",
    summary: "A technical article on building HTTP servers and APIs in Go: routing, middleware, authentication, authorization, sessions, JWT, OAuth 2.0 and OpenID Connect, validation, rate limiting, CORS, versioning, documentation, error responses, logging, metrics, WebSockets, Server-Sent Events, uploads, background jobs, caching and microservices, with verified examples, exercises and solutions, and Vancouver-style references.",
    title: "Web and Backend Development in Go"
  },
  {
    path: "blog-articles/biology/human-biology/attention-executive-function.html",
    publishedAt: "2026-10-27",
    summary: "How the brain selects information, holds goals in mind, resists distraction, switches strategies, and supports controlled behavior.",
    title: "Attention and Executive Function"
  },
  {
    path: "blog-articles/biology/human-biology/bioinformatics-human-biology.html",
    publishedAt: "2026-10-27",
    summary: "How computation, biological databases, modeling, and statistics turn genomic, proteomic, and physiological data into knowledge about the human body.",
    title: "Bioinformatics in Human Biology"
  },
  {
    path: "blog-articles/biology/human-biology/brain-organization.html",
    publishedAt: "2026-10-27",
    summary: "The organization of the human brain, including the cerebral cortex, cerebellum, brainstem, limbic structures, and the systems connecting them.",
    title: "Organization of the Human Brain"
  },
  {
    path: "blog-articles/biology/human-biology/emotion-motivation-reward.html",
    publishedAt: "2026-10-27",
    summary: "How the brain assigns value, generates drives, learns from reward prediction errors, coordinates stress responses, and prepares the body to act.",
    title: "Emotion, Motivation and Reward"
  },
  {
    path: "blog-articles/biology/human-biology/language-social-cognition.html",
    publishedAt: "2026-10-27",
    summary: "The neurobiology of language and social cognition, from speech, reading, and lateralization to theory of mind, face perception, empathy, and disorders.",
    title: "Language and Social Cognition"
  },
  {
    path: "blog-articles/biology/human-biology/learning-and-memory.html",
    publishedAt: "2026-10-27",
    summary: "How human learning changes behavior and neural circuits, how memories are encoded and retrieved, and why distinct memory systems fail differently.",
    title: "The Biology of Learning and Memory"
  },
  {
    path: "blog-articles/biology/human-biology/motor-control-and-coordination.html",
    publishedAt: "2026-10-27",
    summary: "How the nervous system turns intention into coordinated force through motor units, spinal reflexes, cortex, basal ganglia, and cerebellum.",
    title: "Motor Control and Coordination"
  },
  {
    path: "blog-articles/biology/human-biology/nervous-system.html",
    publishedAt: "2026-10-27",
    summary: "The structure, electrical signaling, integration, autonomic control, reflexes, plasticity, and diseases of the human nervous system.",
    title: "The Human Nervous System"
  },
  {
    path: "blog-articles/biology/human-biology/neurological-psychiatric-disorders.html",
    publishedAt: "2026-10-27",
    summary: "How brain disorders affect movement, sensation, cognition, mood, and behavior, including their classification, mechanisms, diagnosis, and treatment.",
    title: "Neurological and Psychiatric Disorders"
  },
  {
    path: "blog-articles/biology/human-biology/neuroplasticity.html",
    publishedAt: "2026-10-27",
    summary: "How the human brain develops, refines its wiring through experience, and continues changing in response to learning, injury, and age.",
    title: "Neuroplasticity and Brain Development"
  },
  {
    path: "blog-articles/biology/human-biology/sensory-processing-and-perception.html",
    publishedAt: "2026-10-27",
    summary: "How physical energy becomes neural code and how the brain transforms that code into vision, hearing, touch, body sense, and a unified perceived world.",
    title: "Sensory Processing and Perception"
  },
  {
    path: "blog-articles/biology/human-biology/sleep-and-circadian-rhythms.html",
    publishedAt: "2026-10-27",
    summary: "The architecture, regulation, functions, development, and disorders of human sleep and the circadian systems that align physiology with time.",
    title: "Sleep and Circadian Rhythms"
  },
  {
    path: "blog-articles/statistics/descriptive-statistics.html",
    publishedAt: "2026-10-27",
    summary: "How to describe distributions with appropriate measures of center, spread, quantiles, plots, and robust summaries without hiding their shape.",
    title: "Reading a Distribution: Descriptive Statistics Without Losing the Shape"
  },
  {
    path: "blog-articles/statistics/probability-distributions.html",
    publishedAt: "2026-10-27",
    summary: "Random variables, expectation, variance, and the Bernoulli, binomial, Poisson, normal, exponential, and beta distribution families.",
    title: "Probability Distributions: Models, Parameters, and Choosing a Family"
  },
  {
    path: "blog-articles/statistics/sampling-and-central-limit-theorem.html",
    publishedAt: "2026-10-27",
    summary: "How samples connect to populations through sampling distributions, standard errors, the law of large numbers, and the central limit theorem.",
    title: "From Samples to Populations: Sampling Distributions and the Central Limit Theorem"
  },
  {
    path: "blog-articles/statistics/estimation-and-confidence-intervals.html",
    publishedAt: "2026-10-27",
    summary: "Point estimators, bias, standard error, confidence intervals, bootstrap methods, sample-size planning, and correct interpretation.",
    title: "Estimation and Confidence Intervals: What the Interval Actually Says"
  },
  {
    path: "blog-articles/statistics/hypothesis-testing-and-power.html",
    publishedAt: "2026-10-27",
    summary: "Null hypotheses, p-values, Type I and Type II errors, effect sizes, statistical power, multiple testing, and responsible reporting.",
    title: "Hypothesis Testing, Effect Size, and Power"
  },
  {
    path: "blog-articles/statistics/correlation-and-linear-regression.html",
    publishedAt: "2026-10-27",
    summary: "Correlation, simple and multiple linear regression, residual diagnostics, prediction, extrapolation, confounding, and causal limits.",
    title: "Correlation and Linear Regression: Association, Prediction, and Residuals"
  },
  {
    path: "blog-articles/math/statistics/conditional-probability-and-independence.html",
    publishedAt: "2026-10-27",
    summary: "Conditional probability, total probability, Bayes' theorem, independence, odds, likelihood ratios, worked examples, and exercises.",
    title: "Conditional Probability and Independence"
  },
  {
    path: "blog-articles/math/statistics/counting-and-combinatorics.html",
    publishedAt: "2026-10-27",
    summary: "Counting principles, permutations, combinations, binomial coefficients, inclusion-exclusion, derangements, and probability applications.",
    title: "Counting and Combinatorics"
  },
  {
    path: "blog-articles/math/statistics/data-and-measurement.html",
    publishedAt: "2026-10-27",
    summary: "Data types, measurement scales, operational definitions, validity, reliability, measurement error, and responsible data collection.",
    title: "Data and Measurement"
  },
  {
    path: "blog-articles/math/statistics/data-organization-and-summarization.html",
    publishedAt: "2026-10-27",
    summary: "Tidy data, frequency tables, cross-tabulation, grouping, aggregation, missingness, and accurate statistical summaries.",
    title: "Data Organization and Summarization"
  },
  {
    path: "blog-articles/math/statistics/distributional-characteristics.html",
    publishedAt: "2026-10-27",
    summary: "Distribution shape, location, scale, skewness, kurtosis, tails, modality, quantiles, and transformations.",
    title: "Distributional Characteristics"
  },
  {
    path: "blog-articles/math/statistics/exploratory-data-analysis.html",
    publishedAt: "2026-10-27",
    summary: "An evidence-first workflow for exploring data with visualization, robust summaries, transformations, relationships, and diagnostic checks.",
    title: "Exploratory Data Analysis"
  },
  {
    path: "blog-articles/math/statistics/measures-of-central-tendency.html",
    publishedAt: "2026-10-27",
    summary: "Means, medians, modes, trimmed and weighted means, robustness, and choosing a defensible measure of center.",
    title: "Measures of Central Tendency"
  },
  {
    path: "blog-articles/math/statistics/measures-of-dispersion.html",
    publishedAt: "2026-10-27",
    summary: "Range, variance, standard deviation, IQR, median absolute deviation, coefficient of variation, and robust spread.",
    title: "Measures of Dispersion"
  },
  {
    path: "blog-articles/math/statistics/statistical-data-visualization.html",
    publishedAt: "2026-10-27",
    summary: "Principled statistical graphics for distributions, comparisons, relationships, uncertainty, high-dimensional data, and honest communication.",
    title: "Statistical Data Visualization"
  },
  {
    path: "blog-articles/math/statistics/stats-mathcl-fndtns.html",
    publishedAt: "2026-10-27",
    summary: "The mathematical foundations of statistics, including sets, sums, functions, probability, calculus, linear algebra, and optimization.",
    title: "Mathematical Foundations for Statistics"
  },
  {
    path: "blog-articles/game-theory/game-applications.html",
    publishedAt: "2026-10-26",
    summary: "How strategic-interaction models are applied in economics, business, cybersecurity, defence, AI, politics, biology, and networked systems.",
    title: "Applications of Game Theory"
  },
  {
    path: "blog-articles/game-theory/game-classification.html",
    publishedAt: "2026-10-26",
    summary: "A classification of games by timing, cooperation, payoffs, information, duration, chance, players, strategy spaces, communication, and participation.",
    title: "Classification of Games"
  },
  {
    path: "blog-articles/game-theory/game-limitations.html",
    publishedAt: "2026-10-26",
    summary: "The limits of classical game theory and extensions for bounded rationality, social preferences, uncertainty, experiments, complexity, and equilibrium selection.",
    title: "Limitations and Extensions of Game Theory"
  },
  {
    path: "blog-articles/game-theory/game-math-tools.html",
    publishedAt: "2026-10-26",
    summary: "The mathematical toolkit of game theory, from probability, utility, optimization, and fixed points to Bayesian inference, dynamic programming, and computational search.",
    title: "Mathematical Tools of Game Theory"
  },
  {
    path: "blog-articles/game-theory/game-representations.html",
    publishedAt: "2026-10-26",
    summary: "How games are represented in normal, extensive, and Bayesian form, along with repeated, stochastic, graphical, and mechanism-design models.",
    title: "Representations of Games"
  },
  {
    path: "blog-articles/game-theory/game-theory-cs-ai.html",
    publishedAt: "2026-10-26",
    summary: "Game theory in computer science and AI, including adversarial search, multi-agent learning, mechanism design, security games, distributed systems, and negotiation.",
    title: "Game Theory in Computing"
  },
  {
    path: "blog-articles/hardware/computer-architecture-and-organization.html",
    publishedAt: "2026-10-26",
    summary: "Computer architecture from stored-program machines and instruction sets through pipelining, out-of-order execution, multicore systems, virtualization, and systems-on-chip.",
    title: "Computer Architecture and Organization"
  },
  {
    path: "blog-articles/hardware/emerging-hardware-technologies.html",
    publishedAt: "2026-10-26",
    summary: "A referenced review of emerging hardware technologies, from chiplets and 3D integration to quantum, photonic, in-memory, and brain-computer-interface hardware.",
    title: "Emerging Hardware Technologies"
  },
  {
    path: "blog-articles/hardware/enterprise-hardware-infrastructure.html",
    publishedAt: "2026-10-26",
    summary: "A technical survey of enterprise hardware and data-centre infrastructure, from server architecture and storage to networking, management, resilience, and total cost of ownership.",
    title: "Enterprise Hardware and Infrastructure"
  },
  {
    path: "blog-articles/hardware/hardware-installation-maintenance-troubleshooting.html",
    publishedAt: "2026-10-24",
    summary: "A referenced guide to PC hardware installation, preventive maintenance, systematic diagnosis, repair decisions, and safe disposal.",
    title: "Hardware Installation and Troubleshooting"
  },
  {
    path: "blog-articles/writing/research-sources-evidence.html",
    publishedAt: "2026-10-23",
    summary: "A guide to research questions, source evaluation, note-taking, quotation, evidence, citation systems, plagiarism, research ethics, and responsible AI use.",
    title: "Research, Sources, and Evidence"
  },
  {
    path: "blog-articles/writing/tools-technologies-writers.html",
    publishedAt: "2026-10-23",
    summary: "A history and working guide to dictionaries, checkers, reference managers, word processors, markup, version control, AI assistance, and fact-checking tools.",
    title: "Tools and Technologies for Writers"
  },
  {
    path: "blog-articles/ew/electronic-attack-techniques.html",
    publishedAt: "2026-10-21",
    summary: "Principles of electronic attack against radar, communications, satellite navigation, and infrared and electro-optical sensors, with the protections that answer each.",
    title: "Electronic Attack Techniques"
  },
  {
    path: "blog-articles/ew/electronic-protection-and-resilience.html",
    publishedAt: "2026-10-21",
    summary: "How communications, sensing, and navigation systems resist jamming, spoofing, and interference through agility, processing, authentication, redundancy, and emission control.",
    title: "Electronic Protection and Resilience"
  },
  {
    path: "blog-articles/ew/electronic-support-sigint.html",
    publishedAt: "2026-10-21",
    summary: "Electronic support from signal detection and classification through direction finding, geolocation, emitter identification, SIGINT, MASINT, and ISR.",
    title: "Electronic Support and SIGINT"
  },
  {
    path: "blog-articles/ew/emerging-ew-technologies.html",
    publishedAt: "2026-10-21",
    summary: "Emerging electronic-warfare technologies including cognitive EW, machine learning, digital twins, distributed sensing, multifunction RF, photonics, and quantum sensing.",
    title: "Emerging EW Technologies"
  },
  {
    path: "blog-articles/ew/ew-modeling-simulation-testing.html",
    publishedAt: "2026-10-21",
    summary: "Modeling, simulation, and controlled testing for electronic-warfare systems, from link budgets and propagation models to hardware-in-the-loop facilities and authorized ranges.",
    title: "EW Modelling, Simulation and Testing"
  },
  {
    path: "blog-articles/ew/ew-platforms-and-operational-environments.html",
    publishedAt: "2026-10-21",
    summary: "How electronic warfare operates across air, sea, land, and space, and how terrain, logistics, critical infrastructure, and unmanned systems change the mission.",
    title: "EW Platforms and Environments"
  },
  {
    path: "blog-articles/ew/ew-systems-engineering.html",
    publishedAt: "2026-10-21",
    summary: "The engineering chain behind electronic-warfare systems, from antennas, receivers, converters, and processors through tracking, integration, and verification.",
    title: "Electronic Warfare Systems Engineering"
  },
  {
    path: "blog-articles/ew/radar-sensing-ew-interaction.html",
    publishedAt: "2026-10-21",
    summary: "Radar techniques and their interaction with electronic warfare, contrasting the countermeasures that exploit each technique with the counter-countermeasures that recover it.",
    title: "Radar, Sensing and EW"
  },
  {
    path: "blog-articles/ai/physical_ai/continual-and-lifelong-learning.html",
    publishedAt: "2026-10-14",
    summary: "Continual learning for physical AI, including catastrophic forgetting, replay, regularization, architectural methods, evaluation, deployment, and regulation.",
    title: "Continual and Lifelong Learning"
  },
  {
    path: "blog-articles/ai/physical_ai/multi-agent-physical-intelligence.html",
    publishedAt: "2026-10-14",
    summary: "Coordination for robot teams, autonomous vehicles, and human-robot teams through consensus, distributed perception, communication, game theory, and multi-agent reinforcement learning.",
    title: "Multi-Agent Physical Intelligence"
  },
  {
    path: "blog-articles/ai/physical_ai/neuro-symbolic-and-hybrid-systems.html",
    publishedAt: "2026-10-14",
    summary: "Neuro-symbolic and hybrid physical AI, combining learned models with logic, planners, physical laws, formal verification, temporal logic, and runtime assurance.",
    title: "Neuro-Symbolic and Hybrid Physical Systems"
  },
  {
    path: "blog-articles/ai/physical_ai/self-improving-physical-systems.html",
    publishedAt: "2026-10-14",
    summary: "How physical systems identify failures, generate training scenarios, adapt policies, and validate improvements before deployment.",
    title: "Self-Improving Physical Systems"
  },
  {
    path: "blog-articles/ai/physical_ai/humanoid-intelligence.html",
    publishedAt: "2026-10-13",
    summary: "Humanoid intelligence across embodied perception, bipedal locomotion, balance, whole-body coordination, manipulation, retargeting, and social interaction.",
    title: "Humanoid Intelligence in Physical AI"
  },
  {
    path: "blog-articles/ai/physical_ai/classical-and-modern-control.html",
    publishedAt: "2026-10-12",
    summary: "Control for physical AI and robotics, from PID and state-space feedback to optimal, predictive, adaptive, robust, force, and learning-based control.",
    title: "Classical and Modern Control"
  },
  {
    path: "blog-articles/ai/physical_ai/foundation-models-for-physical-ai.html",
    publishedAt: "2026-10-12",
    summary: "Foundation models for physical AI, including multimodal encoders, vision-language systems, language-conditioned planning, action models, and cross-embodiment transfer.",
    title: "Foundation Models for Physical AI"
  },
  {
    path: "blog-articles/ai/physical_ai/generative-and-predictive-models.html",
    publishedAt: "2026-10-12",
    summary: "Generative and predictive models for physical AI, including diffusion and flow-matching policies, learned dynamics, predictive video, and synthetic scenarios.",
    title: "Generative and Predictive Models"
  },
  {
    path: "blog-articles/ai/physical_ai/imitation-learning-and-demonstration.html",
    publishedAt: "2026-10-12",
    summary: "Learning robot behavior from demonstration through movement primitives, behavioral cloning, inverse reinforcement learning, teleoperation, video, and human correction.",
    title: "Imitation Learning in Physical AI"
  },
  {
    path: "blog-articles/ai/physical_ai/motion-planning.html",
    publishedAt: "2026-10-12",
    summary: "Motion planning for robots, from configuration spaces and collision checking through sampling, trajectory optimization, model predictive control, and multi-robot planning.",
    title: "Motion Planning for Physical AI"
  },
  {
    path: "blog-articles/ai/physical_ai/reactive-behavior.html",
    publishedAt: "2026-10-12",
    summary: "Reactive behavior for physical systems, including collision response, disturbance rejection, grasp correction, replanning, safe stopping, and recovery.",
    title: "Reactive Behavior in Physical AI"
  },
  {
    path: "blog-articles/ai/physical_ai/reinforcement-learning.html",
    publishedAt: "2026-10-12",
    summary: "Reinforcement learning for physical AI, covering MDPs, POMDPs, policy learning, model-free and model-based methods, offline and safe RL, and sim-to-real transfer.",
    title: "Reinforcement Learning for Physical AI"
  },
  {
    path: "blog-articles/ai/physical_ai/representations-of-the-physical-world.html",
    publishedAt: "2026-10-12",
    summary: "Representations for physical AI, including geometric maps, occupancy grids, scene graphs, object-centric models, neural fields, Gaussian splats, and digital twins.",
    title: "Representations of the Physical World"
  },
  {
    path: "blog-articles/ai/physical_ai/robotics-hardware-and-mechatronics.html",
    publishedAt: "2026-10-12",
    summary: "Robotics hardware and mechatronics across structures, actuators, transmissions, motors, end effectors, batteries, embedded computing, calibration, and maintainability.",
    title: "Robotics Hardware and Mechatronics"
  },
  {
    path: "blog-articles/ai/physical_ai/task-planning.html",
    publishedAt: "2026-10-12",
    summary: "Task planning for physical AI through instruction interpretation, goal decomposition, classical and hierarchical planning, behavior trees, scheduling, and execution monitoring.",
    title: "Task Planning for Physical AI"
  },
  {
    path: "blog-articles/ai/physical_ai/traditional-ai-ml-physicalai.html",
    publishedAt: "2026-10-12",
    summary: "Traditional AI and machine learning for physical systems, including expert systems, supervised and self-supervised learning, anomaly detection, and probabilistic models.",
    title: "Traditional AI and Machine Learning"
  },
  {
    path: "blog-articles/ai/physical_ai/world-models.html",
    publishedAt: "2026-10-12",
    summary: "World models for physical AI that predict future states, object interactions, action consequences, uncertainty, hypothetical scenarios, and plans.",
    title: "World Models for Physical AI"
  },
  {
    path: "blog-articles/programming-languages/cpp/cpp-core-data-structures.html",
    publishedAt: "2026-10-12",
    summary: "Arrays, strings, pointers, references, dynamic memory, enumerations, aliases, namespaces, structs, unions, and the preprocessor in modern C++.",
    title: "Core Data Structures and Language Features in C++"
  },
  {
    path: "blog-articles/programming-languages/cpp/cpp-memory-management.html",
    publishedAt: "2026-10-12",
    summary: "Memory management and ownership in modern C++, including storage duration, lifetime, RAII, smart pointers, copy and move semantics, and alignment.",
    title: "Memory and Ownership in C++"
  },
  {
    path: "blog-articles/programming-languages/cpp/cpp-oop.html",
    publishedAt: "2026-10-12",
    summary: "Object-oriented programming in modern C++, including classes, inheritance, polymorphism, composition, generic techniques, and practical design tradeoffs.",
    title: "Object-Oriented Programming in C++"
  },
  {
    path: "blog-articles/ai/physical_ai/computer-vision-and-spatial-perception.html",
    publishedAt: "2026-10-11",
    summary: "Computer vision and spatial perception for physical AI, from detection and segmentation through 3D reconstruction, pose estimation, visual odometry, SLAM, and scene understanding.",
    title: "Vision for Physical AI"
  },
  {
    path: "blog-articles/ai/physical_ai/physical-modeling.html",
    publishedAt: "2026-10-11",
    summary: "Physical modeling for robotics, including kinematics, rigid-body and multibody dynamics, contact, friction, deformables, fluids, identification, simulation, and learned models.",
    title: "Physical Modeling for Physical AI"
  },
  {
    path: "blog-articles/ai/physical_ai/sensor-fusion-and-state-estimation.html",
    publishedAt: "2026-10-11",
    summary: "Sensor fusion and state estimation for robotics using Kalman and particle filters, camera-lidar-IMU fusion, localization, mapping, tracking, uncertainty, and fault detection.",
    title: "Sensor Fusion for Physical AI"
  },
  {
    path: "blog-articles/firearms/operating-mechanisms-firearms.html",
    publishedAt: "2026-10-11",
    summary: "Every firearm operating mechanism answers the same question: what may open the breech after the shot, when it may open, and how the design balances delay, recoil, fouling, and reliability.",
    title: "Who Decides When the Breech Opens?"
  },
  {
    path: "blog-articles/ai/physical_ai/sensors-sensory-modalities.html",
    publishedAt: "2026-10-11",
    summary: "How robots and embodied AI systems measure the world, from cameras, lidar, radar, and acoustic sensors to inertial, tactile, thermal, and chemical sensing.",
    title: "Sensors for Physical AI"
  },
  {
    path: "blog-articles/kafka/kafka-in-microservices.html",
    publishedAt: "2026-10-11",
    summary: "Apache Kafka in microservices, read through the one atomic write behind event-driven architecture, outbox, CDC, idempotent consumers, event sourcing, CQRS, sagas, and workflows.",
    title: "Where Is the Commit? Apache Kafka in microservices"
  },
  {
    path: "blog-articles/redis/redis-architecture-patterns.html",
    publishedAt: "2026-10-03",
    summary: "Architecture and design patterns for Redis as a cache, database, message broker, and coordinator, and alongside Kafka, PostgreSQL, Elasticsearch, Spring Boot, and Kubernetes.",
    title: "What May Redis Forget? Redis architecture and design patterns"
  },
  {
    path: "blog-articles/kafka/kafka-java-spring.html",
    publishedAt: "2026-10-01",
    summary: "Apache Kafka with Java and Spring, examined through the client, the framework, and the six places a record can be declared finished.",
    title: "When Is a Record Done? Apache Kafka with Java and Spring"
  },
  {
    path: "blog-articles/futurism/computation-futurism.html",
    publishedAt: "2026-10-08",
    summary: "Thirty trajectories in computing's future, examined through the boundaries that integration removes, relocates, and must replace with new forms of isolation and control.",
    title: "What Keeps the Parts Apart?"
  },
  {
    path: "blog-articles/git/git-branch-management.html",
    publishedAt: "2026-10-08",
    summary: "A rigorous, referenced guide to Git branch management on GitHub: branch lifetimes, branch protection, keeping branches current, and cleaning up branches.",
    title: "Git Branch Management"
  },
  {
    path: "blog-articles/git/git-security.html",
    publishedAt: "2026-10-07",
    summary: "A rigorous, referenced guide to Git security on GitHub: secrets, prevention, remediation, repository controls, and supply-chain security.",
    title: "Git Security Guide"
  },
  {
    path: "blog-articles/git/git-troubleshooting.html",
    publishedAt: "2026-10-06",
    summary: "A referenced guide to recovering from detached HEAD, accidental resets, commits and pushes, merge and rebase problems, and diverged branches, with GitHub examples.",
    title: "Git Troubleshooting"
  },
  {
    path: "blog-articles/logic/arguments-and-inference.html",
    publishedAt: "2026-10-06",
    summary: "A rigorous introduction to argument structure and deductive, inductive, and abductive reasoning.",
    title: "Arguments and Inference"
  },
  {
    path: "blog-articles/logic/classical-propositional-logic.html",
    publishedAt: "2026-10-06",
    summary: "A rigorous guide to classical propositional logic: propositions, connectives, syntax, semantics, logical properties, equivalences, and normal forms.",
    title: "Classical Propositional Logic"
  },
  {
    path: "blog-articles/logic/first-order-logic.html",
    publishedAt: "2026-10-06",
    summary: "A rigorous guide to first-order logic, including predicates, relations, functions, quantifiers, scope, binding, translation, quantifier laws, and identity.",
    title: "First-Order Logic"
  },
  {
    path: "blog-articles/logic/first-order-semantics.html",
    publishedAt: "2026-10-06",
    summary: "A rigorous guide to first-order semantics: structures, domains, interpretation functions, variable assignments, satisfaction, models, validity, and consequence.",
    title: "First-Order Semantics"
  },
  {
    path: "blog-articles/logic/informal-logic.html",
    publishedAt: "2026-10-06",
    summary: "A rigorous guide to natural-language arguments, definitions, ambiguity, vagueness, informal fallacies, and argumentation theory.",
    title: "Informal Logic"
  },
  {
    path: "blog-articles/logic/proof-systems-propositional-logic.html",
    publishedAt: "2026-10-06",
    summary: "A rigorous guide to proof systems for classical propositional logic, including natural deduction, Hilbert systems, sequent calculus, tableaux, and resolution.",
    title: "Proof Systems for Propositional Logic"
  },
  {
    path: "blog-articles/chemistry/atomic-theory-and-structure.html",
    publishedAt: "2026-10-06",
    summary: "A referenced technical article on the development of atomic theory, subatomic particles, and atomic mass.",
    title: "Atomic Theory and Atomic Structure"
  },
  {
    path: "blog-articles/chemistry/chemical-bonding.html",
    publishedAt: "2026-10-06",
    summary: "A referenced technical article on ionic, covalent, and metallic bonding, Lewis theory, electronegativity, and bond polarity.",
    title: "Chemical Bonding"
  },
  {
    path: "blog-articles/chemistry/intermolecular-forces.html",
    publishedAt: "2026-10-06",
    summary: "A referenced technical article on intermolecular forces and their relationship to boiling point, melting point, vapour pressure, viscosity, surface tension, and solubility.",
    title: "Intermolecular Forces"
  },
  {
    path: "blog-articles/chemistry/molecular-structure.html",
    publishedAt: "2026-10-06",
    summary: "A referenced technical article on molecular structure, VSEPR theory, common molecular geometries, valence bond theory, hybridization, and molecular orbital theory.",
    title: "Molecular Structure"
  },
  {
    path: "blog-articles/chemistry/periodic-table-and-periodic-trends.html",
    publishedAt: "2026-10-06",
    summary: "A referenced technical article on the structure of the periodic table, the major element families, and periodic trends in atomic properties.",
    title: "The Periodic Table and Periodic Trends"
  },
  {
    path: "blog-articles/chemistry/quantum-chemistry-and-electronic-structure.html",
    publishedAt: "2026-10-06",
    summary: "A referenced technical article on quantum foundations, quantum mechanics, atomic orbitals, and electron configurations.",
    title: "Quantum Chemistry and Electronic Structure"
  },
  {
    path: "blog-articles/industries/fintech/consumer-fintech.html",
    publishedAt: "2026-10-05",
    summary: "Consumer fintech as a machine for moving friction in time, from budgeting and savings to digital banking, wallets, lending, remittances, and financial wellness.",
    title: "Which Side of Today Does the Cost Fall On? Consumer fintech on a ladder of value dates"
  },
  {
    path: "blog-articles/industries/fintech/emerging-fintech.html",
    publishedAt: "2026-10-05",
    summary: "Thirteen emerging areas of fintech, read as relocations of a bank's functions and examined through the question of who pays when they break.",
    title: "Whose Balance Sheet Is It On? Emerging areas in fintech"
  },
  {
    path: "blog-articles/industries/fintech/enterprise-fintech.html",
    publishedAt: "2026-10-05",
    summary: "Enterprise fintech across treasury, payments, payables, receivables, expenses, payroll, cash, planning, lending, and embedded finance, read as one problem.",
    title: "Who Carries the Gap? Enterprise fintech and the interval between owing and paying"
  },
  {
    path: "blog-articles/industries/fintech/fintech-architecture.html",
    publishedAt: "2026-10-05",
    summary: "Financial system architecture as the management of disagreement between records, from transactions and ledgers to reconciliation, settlement, recovery, scale, and audit.",
    title: "Which Record Is the Money? Financial system architecture"
  },
  {
    path: "blog-articles/industries/fintech/fintech-regulation.html",
    publishedAt: "2026-10-05",
    summary: "A technical survey of fintech regulation and law, tracing where licensing, compliance, consumer protection, privacy, and financial obligations attach.",
    title: "Where Does the Obligation Land? Regulation and Law in Fintech"
  },
  {
    path: "blog-articles/industries/fintech/fintech-stack-ledger.html",
    publishedAt: "2026-10-05",
    summary: "Fifteen layers of the modern fintech stack, read through how long each copy may disagree with the ledger and who detects the divergence.",
    title: "What Has to Agree With the Ledger, and How Soon? The fintech technology stack"
  },
  {
    path: "blog-articles/kubernetes/kubernetes-scheduling.html",
    publishedAt: "2026-10-01",
    summary: "Kubernetes scheduling examined one rule at a time: what each decision must see across the cluster, what it costs to schedule one Pod against one snapshot, and whether anything checks the decision again.",
    title: "What Does One Pod at a Time Cost? Kubernetes scheduling, rule by rule"
  },
  {
    path: "blog-articles/appliances/refrigerator-freezer-engineering.html",
    publishedAt: "2026-09-30",
    summary: "How refrigerators and freezers are engineered, from the vapour-compression cycle and cabinet heat leaks to frost, compressors, commercial systems, refrigerants, and food safety.",
    title: "Where does the heat get in? The engineering and design of refrigerators and freezers"
  },
  {
    path: "blog-articles/swe/design_patterns/behavioral-patterns.html",
    publishedAt: "2026-09-30",
    summary: "Behavioral design patterns from Strategy to Observer, read as ways to move a decision out of a conditional and defer who decides what runs.",
    title: "When is it decided what runs? Behavioral design patterns, from Strategy to Observer"
  },
  {
    path: "blog-articles/swe/design_patterns/structural-patterns.html",
    publishedAt: "2026-09-30",
    summary: "Adapter, Facade, Bridge, Composite, Decorator, Proxy, and Flyweight, read as contracts about what a client is allowed not to know.",
    title: "What Is the Client Allowed Not to Know? Structural design patterns"
  },
  {
    path: "blog-articles/kubernetes/kubernetes-workload-resources.html",
    publishedAt: "2026-09-30",
    summary: "ReplicaSets, Deployments, StatefulSets, DaemonSets, Jobs, and CronJobs, read through one question: when a controller replaces a Pod, what survives?",
    title: "Workload resources: what survives the replacement?"
  },
  {
    path: "blog-articles/swe/design_patterns/application-architecture-patterns.html",
    publishedAt: "2026-09-29",
    summary: "Layered, hexagonal, onion, and clean architecture, read as rules about import direction and tested against eight reference graphs.",
    title: "What Is the Core Allowed to Know? Application architecture as a rule about imports"
  },
  {
    path: "blog-articles/swe/design_patterns/creational-design-patterns.html",
    publishedAt: "2026-09-28",
    summary: "Singleton, Factory Method, Abstract Factory, Builder, Prototype, dependency injection, and containers, organized by where concrete classes are named and who controls object creation.",
    title: "Who Gets to Say new? Object-oriented creational design patterns"
  },
  {
    path: "blog-articles/swe/design_patterns/data-patterns.html",
    publishedAt: "2026-09-28",
    summary: "Cache-aside, read-through, write-behind, materialized views, the outbox, and polyglot persistence, organized by what carries changes between copies and what remains when it fails.",
    title: "Who Writes the Second Copy? Data design patterns by carrier and residue"
  },
  {
    path: "blog-articles/swe/design_patterns/deployment-patterns.html",
    publishedAt: "2026-09-28",
    summary: "Blue-green, canary, shadow traffic, rings, feature flags, and related deployment patterns, read as ways of buying production evidence with production exposure.",
    title: "Whose requests pay for the evidence? Deployment and operational design patterns"
  },
  {
    path: "blog-articles/appliances/dishwasher-engineering.html",
    publishedAt: "2026-09-27",
    summary: "How chemistry, heat, mechanical action, and time are traded against each other in household and commercial dishwashers, from early patents to eco programmes and flight-type conveyors.",
    title: "What Is Paying for Clean? The engineering of the dishwasher"
  },
  {
    path: "blog-articles/swe/design_patterns/api-gateway-patterns.html",
    publishedAt: "2026-09-27",
    summary: "API gateways, gateway routing, gateway aggregation, and related service communication patterns, priced by how deeply the edge reads a request and what it must remember.",
    title: "How Deep Does the Edge Read? API gateway and service communication patterns"
  },
  {
    path: "blog-articles/swe/design_patterns/messaging-event-driven-patterns.html",
    publishedAt: "2026-09-27",
    summary: "Messaging and event-driven design patterns, from channels and routing to delivery and event collaboration, read as a ledger of what the sender is permitted not to know.",
    title: "What Is the Sender Allowed Not to Know? Messaging and event-driven design patterns"
  },
  {
    path: "blog-articles/web-ui/who-knows-what-changed.html",
    publishedAt: "2026-09-26",
    summary: "A comparative history of front-end technologies, from the DOM and jQuery through AngularJS, React, and Vue to signals, compilers, and the return of the server.",
    title: "Who Knows What Changed? A comparative history of front-end technologies"
  },
  {
    path: "blog-articles/kubernetes/kubernetes-objects-and-manifests.html",
    publishedAt: "2026-09-25",
    summary: "Kubernetes objects, YAML, declarative configuration, labels, selectors, and namespaces, examined as shared documents whose fields have many writers.",
    title: "Whose Field Is It? Kubernetes objects and manifests, read as shared documents with many writers"
  },
  {
    path: "blog-articles/swe/design_patterns/distributed-transaction-patterns.html",
    publishedAt: "2026-09-25",
    summary: "Distributed transaction patterns from two-phase commit to sagas, compensation, and the transactional outbox, organized around who holds uncertainty about the outcome.",
    title: "Where Does the Doubt Go? Distributed transaction design patterns"
  },
  {
    path: "blog-articles/swe/design_patterns/resilience_patterns.html",
    publishedAt: "2026-09-25",
    summary: "Retry, timeout, circuit breaker, bulkhead, and related resilience patterns, read as decisions about where demand goes when a system cannot serve it immediately.",
    title: "Where Does the Load Go? Resilience and fault-tolerance design patterns"
  },
  {
    path: "blog-articles/kubernetes/kubernetes-architecture.html",
    publishedAt: "2026-09-24",
    summary: "A component-by-component tour of the Kubernetes control plane, nodes, supporting infrastructure, API, and etcd, organized by what keeps running while the API server is unreachable.",
    title: "What Keeps Running When the Control Plane Stops? Kubernetes architecture, component by component"
  },
  {
    path: "blog-articles/spring/spring-boot.html",
    publishedAt: "2026-09-24",
    summary: "A technical guide to Spring Boot fundamentals, auto-configuration, externalized configuration, profiles, application startup, production diagnostics, and Actuator.",
    title: "Who Decided That? Spring Boot fundamentals, configuration and Actuator"
  },
  {
    path: "blog-articles/programming-languages/java/java-ai-ml.html",
    publishedAt: "2026-09-23",
    summary: "Java for AI and machine learning, from Weka to Spring AI and LangChain4j, organized by where the arithmetic runs and which JVM guarantees survive.",
    title: "What Does the JVM Still Vouch For? Java for AI and machine learning"
  },
  {
    path: "blog-articles/programming-languages/java/jvm-languages.html",
    publishedAt: "2026-09-23",
    summary: "A comparison of Java, Kotlin, Scala, Groovy, and Clojure through the guarantees enforced by the JVM, emitted bytecode, language runtime, compiler tooling, or source language alone.",
    title: "Who Keeps the Promise Once It Is Bytecode? Java, Kotlin, Scala, Groovy and Clojure compared"
  },
  {
    path: "blog-articles/spring/spring-core-container.html",
    publishedAt: "2026-09-23",
    summary: "An expert guide to the Spring Core Container: IoC, BeanFactory, ApplicationContext, lifecycle, scopes, configuration, dependency injection, bean wiring, profiles, and conditional beans.",
    title: "Spring Core Container: IoC, Bean Configuration, Dependency Injection, and Wiring"
  },
  {
    path: "blog-articles/spring/spring-ecosystem.html",
    publishedAt: "2026-09-23",
    summary: "A survey of seventeen Spring projects by what you write, what Spring infers, and who checks it, with eleven reproducible experiments and Vancouver references.",
    title: "Who Writes the Rest? The Spring ecosystem, plate by plate"
  },
  {
    path: "blog-articles/spring/spring-expression-language.html",
    publishedAt: "2026-09-23",
    summary: "An expert guide to Spring Expression Language, including syntax, operators, property access, method invocation, collections, conditionals, templates, evaluation contexts, compilation, and security.",
    title: "Spring Expression Language (SpEL): Syntax, Operators, Collections, Templates, and Evaluation"
  },
  {
    path: "blog-articles/programming-languages/java/cloud-native-java.html",
    publishedAt: "2026-09-22",
    summary: "Cloud-native Java across container images, Kubernetes, configuration, service meshes, health checks, observability, deployment, and serverless computing.",
    title: "Who Decides, and When? Cloud-native Java"
  },
  {
    path: "blog-articles/programming-languages/java/java-testing.html",
    publishedAt: "2026-09-22",
    summary: "Unit testing with JUnit 6 and assertions, mocking with Mockito 5, integration testing, and test coverage with JaCoCo, measured against 24 seeded faults.",
    title: "What Would Make This Test Fail? Testing in Java with JUnit, Mockito, integration tests and coverage"
  },
  {
    path: "blog-articles/robotics/service-robotics.html",
    publishedAt: "2026-09-22",
    summary: "A census of thirty-eight fielded service-robot functions, coded by what had to change around them, with a ten-experiment computational laboratory.",
    title: "What Had to Change Around It? — service robotics and the price of a space"
  },
  {
    path: "blog-articles/math/linear_algebra/vectors.html",
    publishedAt: "2026-09-21",
    summary: "A rigorous, example-driven introduction to vectors in linear algebra, including operations, geometry, dot products, projections, cross products, triple products, and applications.",
    title: "Vectors in Linear Algebra: A Rigorous Introduction"
  },
  {
    path: "blog-articles/robotics/industrial-robotics.html",
    publishedAt: "2026-09-21",
    summary: "A census of forty industrial-robot mechanisms, organized by what their position is referred to and placed on one logarithmic scale of length.",
    title: "Where does the millimetre come from? A census of industrial robotics"
  },
  {
    path: "blog-articles/firearms/external-and-terminal-ballistics.html",
    publishedAt: "2026-09-20",
    summary: "A technical treatment of external and terminal ballistics: drag, ballistic coefficient, trajectory, wind, gyroscopic stability, transonic behavior, group statistics, error budgets, penetration, and forensic reconstruction.",
    title: "How Long Does It Have to Be Wrong? External and terminal ballistics"
  },
  {
    path: "blog-articles/robotics/robot-mechanisms.html",
    publishedAt: "2026-09-20",
    summary: "Forty robot mechanisms read as constraint devices, from the revolute pair to the jamming gripper, with a computational lab that measures what is actually in the load path.",
    title: "What Holds the Direction You Want to Move? — robot mechanisms as constraint devices"
  },
  {
    path: "blog-articles/firearms/internal-ballistics.html",
    publishedAt: "2026-09-18",
    summary: "A technical study of internal ballistics through pressure-travel curves, propellant geometry, projectile acceleration, barrel dynamics, recoil, and constrained optimization.",
    title: "What Does the Peak Buy You? — the internal ballistics of firearms"
  },
  {
    path: "blog-articles/construction/construction-emerging-trends.html",
    publishedAt: "2026-09-16",
    summary: "An audit of forty construction practices against one question: a learning curve needs something to repeat, and in construction, where does the repetition come from?",
    title: "Where does the repetition come from? — emerging trends in construction"
  },
  {
    path: "blog-articles/swe/software-ontology.html",
    publishedAt: "2026-09-16",
    summary: "An examination of technology-independent software ontologies and the challenge of deriving requirements, architecture, tests, and code from a shared semantic model.",
    title: "Where Was the Word Bound? — An ontology of software systems, and the problem it would actually have to solve"
  },
  {
    path: "blog-articles/postgresql/postgresql_installation_administration.html",
    publishedAt: "2026-09-16",
    summary: "Technical article on PostgreSQL installation and administration: Linux, Windows, macOS, containers, cloud, configuration files, service control, initdb, roles, tablespaces, environment variables, psql and core administrative utilities.",
    title: "PostgreSQL Installation & Administration"
  },
  {
    path: "blog-articles/postgresql/postgresql_database_objects.html",
    publishedAt: "2026-09-16",
    summary: "Technical article on PostgreSQL database objects: tables, views, materialized views, indexes, sequences, schemas, functions, procedures, triggers, types, domains, operators, aggregates, collations, extensions, foreign-data wrappers, publications and subscriptions.",
    title: "PostgreSQL Database Objects"
  },
  {
    path: "blog-articles/postgresql/postgresql_data_types.html",
    publishedAt: "2026-09-16",
    summary: "Technical article on PostgreSQL data types: numeric, character, date/time, boolean, bytea, arrays, JSON/JSONB, XML, UUID, enum, ranges, multiranges, composite, domains, network, geometric and full-text-search types.",
    title: "PostgreSQL Data Types"
  },
  {
    path: "blog-articles/postgresql/postgresql_schema_design_modeling.html",
    publishedAt: "2026-09-16",
    summary: "Technical article on PostgreSQL schema design and modeling: relational modeling, keys, normalization, constraints, generated and identity columns, sequences, denormalization and partitioning strategy.",
    title: "PostgreSQL Schema Design & Modeling"
  },
  {
    path: "blog-articles/postgresql/postgresql_querying.html",
    publishedAt: "2026-09-16",
    summary: "Technical article on PostgreSQL SQL and querying: SELECT, INSERT, UPDATE, DELETE, MERGE, filtering, sorting, limiting, aggregation, joins, subqueries, CTEs, recursive CTEs, window functions, set operations, LATERAL, VALUES, RETURNING, and DISTINCT ON.",
    title: "PostgreSQL SQL & Querying"
  },
  {
    path: "blog-articles/postgresql/postgresql_query_processing.html",
    publishedAt: "2026-09-16",
    summary: "Technical article on PostgreSQL query processing: parsing, query trees, rewriting, planning, cost estimation, statistics, execution plans, scans, joins, sorting, aggregation, materialization, EXPLAIN, and query optimization.",
    title: "PostgreSQL Query Processing"
  },
  {
    path: "blog-articles/postgresql/postgresql_indexing.html",
    publishedAt: "2026-09-16",
    summary: "Technical article on PostgreSQL indexing: B-tree, Hash, GiST, SP-GiST, GIN, BRIN, multicolumn, unique, partial, expression and covering indexes, operator classes, design, selectivity, maintenance and query-driven indexing.",
    title: "PostgreSQL Indexing"
  },
  {
    path: "blog-articles/postgresql/postgresql_transactions_concurrency.html",
    publishedAt: "2026-09-16",
    summary: "Technical article on PostgreSQL transactions and concurrency: ACID, transaction control, savepoints, isolation levels, MVCC, snapshots, transaction IDs, tuple visibility, locks, deadlocks, serialization failures, advisory locks, and two-phase commit.",
    title: "PostgreSQL Transactions & Concurrency"
  },
  {
    path: "blog-articles/postgresql/postgresql-internals-process-architecture-storage-layout.html",
    publishedAt: "2026-09-16",
    summary: "Technical article on PostgreSQL internals: process architecture, shared memory, buffers, memory contexts, physical relation files, heap pages, tuple layout, TOAST, visibility/free-space maps, system catalogs, OIDs, and storage layout.",
    title: "PostgreSQL Internals: Process Architecture and Storage Layout"
  },
  {
    path: "blog-articles/postgresql/postgresql-statistics-o10n.html",
    publishedAt: "2026-09-15",
    summary: "Technical article on PostgreSQL statistics and optimization: table and column statistics, histograms, MCVs, correlation, selectivity and cardinality estimation, extended statistics, ANALYZE, planner costs, and query-plan instability.",
    title: "PostgreSQL Statistics & Optimization"
  },
  {
    path: "blog-articles/postgresql/postgresql_mvcc_vacuum_bloat.html",
    publishedAt: "2026-09-15",
    summary: "Technical article on PostgreSQL MVCC, VACUUM, autovacuum, freezing, transaction ID wraparound, HOT updates, visibility maps, free-space maps, and table/index bloat.",
    title: "PostgreSQL MVCC, VACUUM & Bloat"
  },
  {
    path: "blog-articles/postgresql/postgresql_write_ahead_logging.html",
    publishedAt: "2026-09-15",
    summary: "Technical article on PostgreSQL write-ahead logging: WAL concepts, records, segments, buffers, durability, crash recovery, checkpoints, full-page writes, archiving, wal_level, fsync, synchronous_commit, retention, and replication slots.",
    title: "PostgreSQL Write-Ahead Logging (WAL)"
  },
  {
    path: "blog-articles/postgresql/postgresql_backup_recovery.html",
    publishedAt: "2026-09-15",
    summary: "Technical article on PostgreSQL backup and recovery: logical dumps, pg_dump, pg_dumpall, physical and incremental base backups, pg_basebackup, pg_restore, WAL archiving, PITR, recovery targets, disaster recovery, verification, and restore testing.",
    title: "PostgreSQL Backup & Recovery"
  },
  {
    path: "blog-articles/postgresql/postgresql_partitioning.html",
    publishedAt: "2026-09-15",
    summary: "Technical article on PostgreSQL partitioning: declarative range, list and hash partitioning, multi-level partitioning, pruning, partition-wise joins, maintenance, time-series design, partitioned indexes, and partitioning vs sharding.",
    title: "PostgreSQL Partitioning: Design, Pruning, Maintenance, and Scale"
  },
  {
    path: "blog-articles/postgresql/postgresql_performance_engineering.html",
    publishedAt: "2026-09-15",
    summary: "Technical article on PostgreSQL performance engineering: query and index optimization, connections, memory, CPU, I/O, WAL, checkpoints, autovacuum, parallel query, JIT, partitioning, PgBouncer, caching, benchmarking, and load testing.",
    title: "PostgreSQL Performance Engineering"
  },
  {
    path: "blog-articles/postgresql/postgresql-m8g-o11y.html",
    publishedAt: "2026-09-15",
    summary: "Technical article on PostgreSQL monitoring and observability: statistics views, pg_stat_statements, locks, long-running queries, replication lag, WAL, connections, cache hit ratio, disk usage, logs, Prometheus, Grafana, and OpenTelemetry.",
    title: "PostgreSQL Monitoring and Observability"
  },
  {
    path: "blog-articles/postgresql/postgresql-production.html",
    publishedAt: "2026-09-15",
    summary: "Technical article on running PostgreSQL in production: provisioning, configuration management, schema migrations, deployment, backups, HA, disaster recovery, monitoring, capacity planning, connection management, security, upgrades, compatibility, and operational runbooks.",
    title: "PostgreSQL in Production: Engineering, Operations, and Reliability"
  },
  {
    path: "blog-articles/postgresql/postgresql_replication_high_availability.html",
    publishedAt: "2026-09-15",
    summary: "Technical article on PostgreSQL replication and high availability: physical and streaming replication, WAL sender/receiver, slots, synchronous replication, logical replication and decoding, failover, read replicas, Patroni, etcd/Consul, HAProxy, routing, and load balancing.",
    title: "PostgreSQL Replication & High Availability"
  },
  {
    path: "blog-articles/postgresql/postgresql-scaling.html",
    publishedAt: "2026-09-15",
    summary: "Technical article on PostgreSQL scaling: vertical scaling, CPU, RAM, storage and IOPS, read replicas, routing, caching, write scaling, partitioning, sharding, Citus, YugabyteDB, CockroachDB, and distributed SQL concepts.",
    title: "PostgreSQL Scaling: From One Node to Distributed SQL"
  },
  {
    path: "blog-articles/postgresql/postgresql-cloud.html",
    publishedAt: "2026-09-15",
    summary: "Technical article on PostgreSQL in the cloud: Amazon RDS for PostgreSQL, Amazon Aurora PostgreSQL, Azure Database for PostgreSQL, Google Cloud SQL for PostgreSQL, backups, replicas, storage, networking, IAM, encryption, monitoring, and cost optimization.",
    title: "PostgreSQL in the Cloud: Architecture, Operations, Security, and Cost"
  },
  {
    path: "blog-articles/postgresql/postgresql_security.html",
    publishedAt: "2026-09-15",
    summary: "Technical article on PostgreSQL security: authentication, authorization, roles, inheritance, privileges, row-level security, TLS, pg_hba.conf, SCRAM, LDAP, Kerberos/GSSAPI, certificates, auditing, SECURITY DEFINER, and SQL injection prevention.",
    title: "PostgreSQL Security: Authentication, Authorization, Encryption, Auditing, and Secure SQL"
  },
  {
    path: "blog-articles/postgresql/postgresql_extensions.html",
    publishedAt: "2026-09-15",
    summary: "Technical article on PostgreSQL extensions: extension architecture, CREATE EXTENSION, PostGIS, pgvector, pg_stat_statements, FDWs, TimescaleDB, pg_trgm, hstore, citext, uuid-ossp, and custom extension development.",
    title: "PostgreSQL Extensions: Architecture, Ecosystem, and Custom Development"
  },
  {
    path: "blog-articles/postgresql/postgresql-functions-procedural.html",
    publishedAt: "2026-09-15",
    summary: "Technical article on PostgreSQL functions and procedural programming: SQL functions, PL/pgSQL, procedures, variables, control flow, loops, exceptions, dynamic SQL, cursors, function volatility, and SECURITY DEFINER functions.",
    title: "PostgreSQL Functions and Procedural Programming"
  },
  {
    path: "blog-articles/postgresql/postgresql_triggers.html",
    publishedAt: "2026-09-15",
    summary: "Technical article on PostgreSQL triggers: BEFORE, AFTER, INSTEAD OF, row-level, statement-level, transition tables, event triggers, auditing, automatic data maintenance, and constraint triggers.",
    title: "PostgreSQL Triggers: Timing, Granularity, Auditing, Maintenance, and Constraints"
  },
  {
    path: "blog-articles/postgresql/postgresql_json_semi_structured_data.html",
    publishedAt: "2026-09-15",
    summary: "Technical article on PostgreSQL JSON and semi-structured data: json, jsonb, operators, SQL/JSON path, nested documents, GIN indexes, containment, hybrid modeling, and normalization trade-offs.",
    title: "PostgreSQL JSON & Semi-Structured Data"
  },
  {
    path: "blog-articles/postgresql/postgresql-full-text-search.html",
    publishedAt: "2026-09-15",
    summary: "Technical article on PostgreSQL full-text search: tsvector, tsquery, text-search configurations, dictionaries, stemming, ranking, highlighting, GIN/GiST indexes, and production search applications.",
    title: "PostgreSQL Full-Text Search: From Lexemes to Production Search Applications"
  },
  {
    path: "blog-articles/postgresql/postgresql-application-integration.html",
    publishedAt: "2026-09-15",
    summary: "Technical article on PostgreSQL application integration: JDBC, Python/Psycopg, SQLAlchemy, Node.js, Go, .NET, Rust, PHP, ORMs, Hibernate/JPA, Django, Prisma, connection pools, prepared statements, transactions, Flyway, and Liquibase.",
    title: "PostgreSQL Application Integration: Drivers, ORMs, Pools, Transactions, and Migrations"
  },
  {
    path: "blog-articles/postgresql/postgresql-internals-query-engine-runtime-extension-apis.html",
    publishedAt: "2026-09-15",
    summary: "A technical article on PostgreSQL internals: query processing, planner and executor runtime, WAL, locks, transactions, memory contexts, background workers, parallel execution, logical decoding, access methods, FDWs, extension development, and PostgreSQL C APIs.",
    title: "PostgreSQL Internals: Query Engine, Runtime, and Extension APIs"
  },
  {
    path: "blog-articles/firearms/functional-architecture-of-firearms.html",
    publishedAt: "2026-09-13",
    summary: "A firearm is an open-loop, self-timed machine. Thirty-five coded events, eight deterministic experiments, and the finding that every event with no timing authority is uncontained.",
    title: "What says when? The functional architecture of firearms"
  },
  {
    path: "blog-articles/law/emerging-issues-in-law.html",
    publishedAt: "2026-09-13",
    summary: "Thirty-four acts in and around legal practice, read against the instrument a tribunal would actually reach for.",
    title: "What Rule Is Actually Doing the Work?"
  },
  {
    path: "blog-articles/operating-systems/how-do-you-know-thats-still-true.html",
    publishedAt: "2026-09-12",
    summary: "The operating system network stack read as a catalogue of remembered facts: interfaces, addressing, ARP and neighbour discovery, routing, TCP, UDP, sockets, DNS, DHCP, firewalls, namespaces, virtual interfaces and VPNs, placed on a six-rung revalidation ladder.",
    title: "How do you know that's still true? — the operating system's network stack as a filing cabinet"
  },
  {
    path: "blog-articles/operating-systems/interprocess-communication.html",
    publishedAt: "2026-09-12",
    summary: "Interprocess communication read as a ladder of retention: what the kernel object still knows between the sender's action and the receiver's observation, and why everything above a byte stream stops at the edge of the machine.",
    title: "Who Remembers the Message? — interprocess communication in operating systems"
  },
  {
    path: "blog-articles/ai/genai/ai-agents/production-engineering-for-ai-agents.html",
    publishedAt: "2026-09-11",
    summary: "Production engineering for AI agents, read as a question about custody: for each thing that decides what the agent does, where is the copy that governs the next request, and whose hand is on it.",
    title: "What Moves When You Deploy? — production engineering for AI agents"
  },
  {
    path: "blog-articles/operating-systems/os-security-and-protection.html",
    publishedAt: "2026-09-11",
    summary: "Thirty-two operating-system protection mechanisms read as dependency claims and ranked by the least privileged component whose compromise voids each one.",
    title: "What Has to Be Right for This to Hold? — security and protection in operating systems"
  },
  {
    path: "blog-articles/ai/genai/ai-agents/agent-observability.html",
    publishedAt: "2026-09-10",
    summary: "Observability for AI agents, read as a schedule of commitments: what has to be decided before a run for its record to answer the question you will only think to ask afterwards.",
    title: "What Did You Have to Know in Advance? — observability for AI agents"
  },
  {
    path: "blog-articles/ai/genai/ai-agents/agent-reliability-safety-engineering.html",
    publishedAt: "2026-09-10",
    summary: "Reliability and safety engineering for AI agents, read as a single question about the cost of undoing a step.",
    title: "What Can Still Be Taken Back? — reliability and safety engineering for AI agents"
  },
  {
    path: "blog-articles/ai/genai/ai-agents/cheaper-per-what.html",
    publishedAt: "2026-09-10",
    summary: "A technical article on cost and performance engineering for AI agents: token economics, caching, routing, batching, speculative decoding, parallelism and agent unit economics, with a deterministic lab.",
    title: "Cheaper Per What? Cost and performance engineering for AI agents"
  },
  {
    path: "blog-articles/ai/genai/ai-agents/evaluating-ai-agents.html",
    publishedAt: "2026-09-09",
    summary: "A technical treatment of AI agent evaluation: metrics, methods and benchmarks placed on two axes: where in a run a verdict can land, and how many runs the number needs.",
    title: "What Does One Run Tell You? — the evaluation of AI agents"
  },
  {
    path: "blog-articles/engineering/philosophy-of-engineering.html",
    publishedAt: "2026-09-08",
    summary: "A rigorous introduction to the philosophy of engineering: its history, literature, subfields and neighbouring disciplines, organised around the question of what brings an engineering claim to an end.",
    title: "Who Settles It? A Philosophy of Engineering"
  },
  {
    path: "blog-articles/industries/tech-industry/technology-verticals.html",
    publishedAt: "2026-09-08",
    summary: "A rigorous, fully cited analysis of nineteen vertical technology industries, coded against a five-door ladder of permission from private scheme to artefact authorisation.",
    title: "Who Has to Say Yes? Nineteen technology verticals read as permission structures"
  },
  {
    path: "blog-articles/web-ui/browser-web-platform-internals.html",
    publishedAt: "2026-09-08",
    summary: "Browser and web platform internals read as a map of boundaries: process architecture, the rendering pipeline, the event loop, the origin, storage, workers, WebAssembly, streams, WebSockets and WebRTC, placed on a six-rung crossing ladder.",
    title: "Who Waits? Browser and web platform internals"
  },
  {
    path: "blog-articles/stylometry/levels-of-stylometric-analysis.html",
    publishedAt: "2026-09-07",
    summary: "The seven levels of stylometric analysis re-read as a scale of derivation depth: twenty-seven feature families, ten experiments on annotated corpora, and what each level costs in machinery, observations and transfer.",
    title: "The Levels of Stylometric Analysis — What Has to Be True Before You Can Count It?"
  },
  {
    path: "blog-articles/ai/ai-security/ai-security-roles.html",
    publishedAt: "2026-09-06",
    summary: "A rigorous account of the AI security engineer, red team engineer, security architect, governance engineer, safety engineer, risk engineer and security researcher roles: history, responsibilities, tooling, processes, qualifications and credentials.",
    title: "What Would Falsify It? Seven AI security roles and the claims they sign"
  },
  {
    path: "blog-articles/stylometry/characterising-writing-style.html",
    publishedAt: "2026-09-06",
    summary: "What a writing style is, how stylometry measures one, and how the measurement is defended against topic, genre, medium, editing, period and community.",
    title: "Characterising a Writing Style — What else could have moved that number?"
  },
  {
    path: "blog-articles/swe/koine-meta-model.html",
    publishedAt: "2026-09-05",
    summary: "A proposal for Koine, a general semantic meta-model of software engineering: fifteen primitives, nine relation families, thirteen facets, a task frame and a compositional task grammar, built for expressiveness rather than exhaustiveness, with a runnable lab and 108 references.",
    title: "What Must a Vocabulary Be Able to Say? Koine, a general semantic meta-model of software engineering"
  },
  {
    path: "blog-articles/swe/privacy-by-design.html",
    publishedAt: "2026-09-05",
    summary: "Privacy by design as an engineering discipline: eighteen decisions, the rung each one is claimed at, and the rung a mechanism actually holds.",
    title: "What Would Have to Be Impossible? · privacy by design for software engineers"
  },
  {
    path: "blog-articles/web-ui/when-does-it-tell-you.html",
    publishedAt: "2026-09-04",
    summary: "Java/Spring, .NET, Node/TypeScript, Python, PHP, Ruby and Go compared by when each settles the same eighteen decisions, with a deterministic lab and Vancouver references.",
    title: "When Does It Tell You? — seven web stacks read as schedules of discovery"
  },
  {
    path: "blog-articles/business/contemporary-business-issues.html",
    publishedAt: "2026-09-03",
    summary: "Sixteen contemporary business issues, read as one question about where the firm ends.",
    title: "Who Answers for the Part You Don't Own?"
  },
  {
    path: "blog-articles/swe/relational-database-engines.html",
    publishedAt: "2026-09-03",
    summary: "All five are ACID relational engines. All five speak SQL. The differences that decide projects are not features but defaults: the answers each engine supplies when your statement is silent, and how loudly it tells you which answer it picked.",
    title: "What Happens When You Are Wrong? — comparing relational database engines"
  },
  {
    path: "blog-articles/ai/ai-organisational-roles.html",
    publishedAt: "2026-09-02",
    summary: "Twelve new artificial-intelligence job titles, read not as descriptions of work but as claims about authority: where each one came from, what it actually decides, what tools and processes it runs, what holds it in place when the organisation chart is redrawn next, and what it takes to be hired into it.",
    title: "What Can This Role Stop?"
  },
  {
    path: "blog-articles/ai/what-crosses-the-boundary.html",
    publishedAt: "2026-09-02",
    summary: "Forward-deployed engineers and the other new customer-facing AI roles: where they came from, what they actually do, and whether the distinctions between them are real.",
    title: "What Crosses the Boundary? — new AI product and customer-facing roles"
  },
  {
    path: "blog-articles/ai/which-term-do-you-own.html",
    publishedAt: "2026-09-02",
    summary: "Every one of these titles is a bid on one factor of the fraction of a purchased accelerator-second that becomes work somebody wanted. The way to tell them apart is to ask which factor the holder can move, which they can only measure, and which they must accept as given.",
    title: "Which Term Do You Own?"
  },
  {
    path: "blog-articles/technical-writing/technical-descriptions-and-explanations.html",
    publishedAt: "2026-09-01",
    summary: "Technical description and explanation, read as fourteen acceptance tests.",
    title: "What Can the Reader Do Afterwards? — Technical description and explanation, read as fourteen acceptance tests"
  },
  {
    path: "blog-articles/programming-languages/who-pays-and-when.html",
    publishedAt: "2026-09-01",
    summary: "Programming language selection as a choice of cost schedule, not a choice of capability.",
    title: "Who Pays, and When? — Programming language selection as a choice of cost schedule, not a choice of capability"
  },
  {
    path: "blog-articles/philosophy/normative-institutional-theory-of-social-organization.html",
    publishedAt: "2026-12-19",
    summary: "An essay in social ontology, institutional economics, and jurisprudence that treats ownership, money, law, norms, liability, and trust as answers to two questions: who decides, and who absorbs the consequences.",
    title: "Where Does the Consequence Land? — The normative and institutional theory of social organization"
  },
  {
    path: "blog-articles/philosophy/what-is-the-category-for.html",
    publishedAt: "2026-09-01",
    summary: "What is this category for — and what does it cost the thing being classified?",
    title: "What Is the Category For? — Reality contains phenomena and structures. Everything above that is ours, and it is not therefore arbitrary."
  },
  {
    path: "blog-articles/philosophy/the-resistance-interval.html",
    publishedAt: "2026-09-01",
    summary: "Eighteen famous errors, dated by when the answer became available and by how long it took to be read.",
    title: "The Resistance Interval — Eighteen famous errors, dated by when the answer became available and by how long it took to be read"
  },
  {
    path: "blog-articles/kinematics/kinematics-in-robotics.html",
    publishedAt: "2026-09-01",
    summary: "A structural reading of robot kinematics: seventeen standard constructs, seventeen defects none of them can remove, and the place each one parks its own.",
    title: "Where Does the Defect Go? — a structural reading of robot kinematics"
  },
  {
    path: "blog-articles/automotive-engineering/vehicle-architecture.html",
    publishedAt: "2026-09-01",
    summary: "Road-vehicle architecture read as the management of hard points: twenty-seven plates, nine experiments and one ledger.",
    title: "What Is Fixed, and What Has to Move Around It? — road-vehicle architecture"
  },
  {
    path: "blog-articles/stylometry/history-stylometry.html",
    publishedAt: "2026-08-27",
    summary: "Nine centuries of counting words, and the one assumption every method has had to make about the writer.",
    title: "What Did They Count? — a history of stylometry"
  },
  {
    path: "blog-articles/ai/genai/tool-use-function-calling.html",
    publishedAt: "2026-08-26",
    summary: "Tool use and function calling read as a two-way contract: what a language model is made to guarantee on the way out, and what it must take on faith on the way back.",
    title: "Where Does the Guarantee Come From?"
  },
  {
    path: "blog-articles/ai/genai/emerging-genai.html",
    publishedAt: "2026-08-25",
    summary: "A technical reading of fifteen emerging directions in generative AI as claims on the supply of ground truth, with a deterministic lab, an auditable check-set ledger and a fully validated Vancouver reference list.",
    title: "Who Checks the Work? Fifteen emerging directions in generative AI, read as bids on a supply of verification"
  },
  {
    path: "blog-articles/ai/genai/generative-ai-science-engineering.html",
    publishedAt: "2026-08-25",
    summary: "A technical survey of generative AI across eleven application areas in science and engineering, organised by the cost of verifying one generated candidate.",
    title: "What Does It Cost to Check? — Generative AI in Science and Engineering"
  },
  {
    path: "blog-articles/hpc/hpc-aiml.html",
    publishedAt: "2026-08-23",
    summary: "A rigorous technical treatment of GPU-accelerated and distributed training: data, tensor, pipeline, sequence and expert parallelism read as cuts through a training step's iteration space, with the communication cost of each cut measured.",
    title: "Where Do You Cut? — high-performance computing for AI and machine learning"
  },
  {
    path: "blog-articles/ai/agi/what-makes-it-true.html",
    publishedAt: "2026-08-24",
    summary: "A rigorous treatment of fourteen philosophical questions about artificial general intelligence, organised around the five kinds of fact that could make their answers true.",
    title: "What Makes It True? — fourteen philosophical questions about artificial general intelligence"
  },
  {
    path: "blog-articles/ai/agi/what-is-supposed-to-stay-the-same.html",
    publishedAt: "2026-08-24",
    summary: "The sixteen major unsolved technical problems in artificial general intelligence, restated as invariance claims: a quantity, a class of perturbations, and five reasons the constancy fails.",
    title: "What Is Supposed to Stay the Same? · Unsolved technical problems on the path to AGI"
  },
  {
    path: "blog-articles/ai/agi/what-changes-and-how-fast.html",
    publishedAt: "2026-08-24",
    summary: "Architectures for artificial general intelligence, read as decisions about which store carries which content.",
    title: "What Changes, and How Fast? — architectures for artificial general intelligence"
  },
  {
    path: "blog-articles/ai/agi/over-what-does-it-have-to-hold.html",
    publishedAt: "2026-08-24",
    summary: "Cognitive capabilities for artificial general intelligence, and the ranges that give them content.",
    title: "Over What Does It Have to Hold?"
  },
  {
    path: "blog-articles/hpc/how-much-has-to-be-in-flight.html",
    publishedAt: "2026-08-24",
    summary: "A rigorous treatment of HPC computer architecture organised around one question: how many transfers must be outstanding for each level of the machine to run at its rated speed.",
    title: "How Much Has to Be in Flight? — computer architecture for high-performance computing"
  },
  {
    path: "blog-articles/hpc/hpc-applications.html",
    publishedAt: "2026-08-24",
    summary: "A resource-limited reading of thirteen application areas of high-performance computing, with a deterministic laboratory of eight experiments and Vancouver references.",
    title: "Which Resource Runs Out First? Thirteen Applications of High-Performance Computing"
  },
  {
    path: "blog-articles/hpc/hpc-operations.html",
    publishedAt: "2026-08-24",
    summary: "High-performance computing operations, read as a stack of feedback loops — and a lab that measures what happens when a loop is slower than the thing it controls.",
    title: "The Time Constants of a Supercomputer — high-performance computing operations"
  },
  {
    path: "blog-articles/engineering/knowledge-graphs-and-metaphysics.html",
    publishedAt: "2026-08-24",
    summary: "Knowledge graphs are one place where metaphysical and ontological assumptions become computationally concrete, and GraphRAG is one way of exploiting that structured ontology for machine reasoning.",
    title: "What Survives Encoding? Knowledge graphs, ontological commitment, and the GraphRAG reasoning layer"
  },
  {
    path: "blog-articles/ai/agi/general-over-what.html",
    publishedAt: "2026-08-24",
    summary: "A technical account of what general means in artificial general intelligence: thirty-five capacities placed on a seven-rung ladder of quantifier scope, with deterministic experiments and Vancouver references.",
    title: "General Over What? — the scope of the quantifier in artificial general intelligence"
  },
  {
    path: "blog-articles/competitive-programming/tries.html",
    publishedAt: "2026-08-17",
    summary: "A long-form, measured treatment of tries: the classic problems, six language implementations, node-layout economics, path compression, Aho-Corasick, and when not to use one.",
    title: "The Key Is the Path — tries, measured"
  },
  {
    path: "blog-articles/competitive-programming/backtracking.html",
    publishedAt: "2026-08-17",
    summary: "Backtracking is one template and three questions: where the next choice comes from, when you record, and what kills a branch. Subsets, permutations, combination sum, word search, N-Queens, and Sudoku in six languages, with a runnable lab.",
    title: "What Are You Allowed to Choose Next? — Backtracking in Competitive Programming"
  },
  {
    path: "blog-articles/engineering/metaphysics-of-engineering.html",
    publishedAt: "2026-08-17",
    summary: "A rigorous introduction to the metaphysics of engineering: thirty provisional axioms, seven canonical pathologies, a survey of the philosophy of technology, and a relational model of engineered being.",
    title: "Foundations for a Metaphysics of Engineering"
  },
  {
    path: "blog-articles/competitive-programming/the-root-is-the-only-promise.html",
    publishedAt: "2026-08-17",
    summary: "A heap maintains one local rule and answers one global question. Every classic priority-queue problem is a choice of what goes in, what stays out, and what to do when the root is a lie, with runnable implementations in Go, Java, C++, Rust, C#, and TypeScript.",
    title: "The Root Is the Only Promise — heaps and priority queues in competitive programming"
  },
  {
    path: "blog-articles/fluid-mechanics/which-way-can-a-ripple-travel.html",
    publishedAt: "2026-08-17",
    summary: "Open-channel flow, from the Froude number to the hydraulic jump, organised around a single question about which way information moves.",
    title: "Which Way Can a Ripple Travel? — open-channel flow"
  },
  {
    path: "blog-articles/ai/agi/what-would-tell-them-apart.html",
    publishedAt: "2026-08-16",
    summary: "A rigorous comparison of nine competing theories of the path to artificial general intelligence, stated as falsifiable claims and adjudicated against computed evidence.",
    title: "What Would Tell Them Apart? Competing Theories of the Path to AGI"
  },
  {
    path: "blog-articles/competitive-programming/trees.html",
    publishedAt: "2026-08-16",
    summary: "Trees in competitive programming: the recursion is three lines and identical everywhere. What varies is what travels down, what travels up, and where the answer is recorded. Eleven problems in six languages, with a deterministic lab.",
    title: "What Does the Child Tell the Parent? — trees in competitive programming"
  },
  {
    path: "blog-articles/fluid-mechanics/turbulence-and-the-closure-problem.html",
    publishedAt: "2026-08-16",
    summary: "A technical account of turbulent flow: the four characteristics, Reynolds decomposition, the RANS equations, the closure problem and Reynolds stresses, the Boussinesq eddy-viscosity hypothesis, Prandtl's mixing length and the k-epsilon model.",
    title: "The Equation We Cannot Close — Turbulence, Reynolds Averaging and the Closure Problem"
  },
  {
    path: "blog-articles/ai/ai-security/ai-security-frameworks.html",
    publishedAt: "2026-08-09",
    summary: "A technical survey of AI security frameworks and standards — NIST, ISO/IEC 42001, the EU AI Act, MITRE ATLAS, OWASP AISVS and the Top 10 lists — organised by the question each one actually answers.",
    title: "What Question Does This Answer? — AI Security Frameworks and Standards"
  },
  {
    path: "blog-articles/cloud/multicloud/multicloud-patterns.html",
    publishedAt: "2026-08-10",
    summary: "A technical treatment of the eight multicloud patterns — workload separation, disaster recovery, geographic distribution, best-of-breed, regulatory separation, migration, acquisition and active-active — analysed by what crosses the seam between providers.",
    title: "What Crosses the Line — the eight multicloud patterns and the seams that define them"
  },
  {
    path: "blog-articles/swe/configuration-management.html",
    publishedAt: "2026-08-09",
    summary: "Configuration management in software engineering: binding time, blast radius, and the pipeline that code got and configuration did not.",
    title: "Decided Later, By Someone Else — configuration management in software engineering"
  },
  {
    path: "blog-articles/swe/refactoring-in-swe.html",
    publishedAt: "2026-08-08",
    summary: "A technical article on refactoring: history, the named moves, code smells, technical debt, the test harness, large-scale change, and the empirical evidence — with a runnable lab.",
    title: "Nothing Observable Changed — Refactoring in Software Engineering"
  },
  {
    path: "blog-articles/swe/software-quality.html",
    publishedAt: "2026-08-08",
    summary: "Software quality as twelve conditional claims, and the measures that make them possible to refute.",
    title: "Compared to What? — software quality in software engineering"
  },
  {
    path: "blog-articles/swe/testing-in-swe.html",
    publishedAt: "2026-08-07",
    summary: "A technical account of testing in software engineering: levels, techniques, history, cross-domain examples, and eight runnable experiments on what a green test suite actually licenses you to believe.",
    title: "The Executions You Did Not Run — Testing in Software Engineering"
  },
  {
    path: "blog-articles/swe/swe-collaboration.html",
    publishedAt: "2026-08-07",
    summary: "A technical account of collaboration in software engineering: code review, pair programming, documentation, architecture decision records, knowledge sharing, coding standards, design reviews, RFCs, and change management.",
    title: "Everything Twice, Once for the Record — collaboration in software engineering"
  },
  {
    path: "blog-articles/swe/software-maintenance.html",
    publishedAt: "2026-08-06",
    summary: "Software maintenance: the five types of ISO/IEC/IEEE 14764, legacy modernisation, migration, deprecation, versioning, and backward compatibility.",
    title: "Nothing Ships Once — a technical article on software maintenance"
  },
  {
    path: "blog-articles/swe/distributed-systems.html",
    publishedAt: "2026-08-05",
    summary: "A technical treatment of distributed systems in software engineering, covering timeouts, retries, quorums, consensus, replication, partitioning, consistency, sagas, idempotency, and the failure semantics the network refuses to simplify.",
    title: "You Cannot Tell Slow From Dead — distributed systems in software engineering"
  },
  {
    path: "blog-articles/swe/concurrency.html",
    publishedAt: "2026-08-05",
    summary: "A technical history and field guide to concurrency: processes, threads, locks, atomics, memory models, futures, actors, and the schedules they forbid.",
    title: "Between Any Two Instructions — concurrency in software engineering"
  },
  {
    path: "blog-articles/angular/enterprise-angular.html",
    publishedAt: "2026-08-04",
    summary: "An expert-level treatment of large-scale Angular architecture: domain-driven workspace organization, enforced module boundaries, API abstraction, error handling, logging, configuration, design systems, and accessibility.",
    title: "What May Import What — Enterprise Angular in 2026"
  },
  {
    path: "blog-articles/angular/angular-ecosystem.html",
    publishedAt: "2026-08-04",
    summary: "A comprehensive technical guide to the Angular ecosystem: Angular DevTools, Material, CDK, NgRx, RxJS, Nx, Angular ESLint, Storybook, Cypress, Playwright, PrimeNG, AG Grid, testing, and upgrades.",
    title: "The Angular Ecosystem: Tooling, State, UI, Testing, and Enterprise Architecture"
  },
  {
    path: "blog-articles/angular/angular-components.html",
    publishedAt: "2026-08-04",
    summary: "A comprehensive technical guide to Angular components: metadata, lifecycle, templates, styles and encapsulation, standalone architecture, communication, dynamic rendering, deferred loading, testing, and production patterns.",
    title: "Angular Components: Lifecycle, Metadata, Communication, Styles, and Dynamic Rendering"
  },
  {
    path: "blog-articles/angular/angular-templates.html",
    publishedAt: "2026-08-04",
    summary: "A comprehensive technical guide to Angular templates: interpolation, property and event binding, two-way binding, template variables, structural and attribute directives, expressions, fragments, type checking, security, and production patterns.",
    title: "Angular Templates: Binding, Variables, Expressions, Directives, and Modern Control Flow"
  },
  {
    path: "blog-articles/angular/angular-data-binding.html",
    publishedAt: "2026-08-04",
    summary: "A comprehensive technical guide to Angular data binding: one-way and two-way binding, component inputs, outputs, EventEmitter, modern signals, model inputs, change detection, security, testing, and production patterns.",
    title: "Angular Data Binding: Inputs, Outputs, Events, Two-Way Binding, and Signals"
  },
  {
    path: "blog-articles/angular/angular-directives.html",
    publishedAt: "2026-08-04",
    summary: "A comprehensive technical guide to Angular directives: built-in directives, legacy ngIf/ngFor/ngSwitch, modern control flow, NgClass, NgStyle, custom attribute and structural directives, host bindings, directive composition, and testing.",
    title: "Angular Directives: Built-In, Attribute, Structural, Host Bindings, and Custom Behavior"
  },
  {
    path: "blog-articles/angular/angular-dependency-injection.html",
    publishedAt: "2026-08-04",
    summary: "A comprehensive technical guide to Angular dependency injection: injector hierarchies, providers, InjectionToken, tree-shakable providers, constructor and functional injection, service scopes, singleton semantics, testing, and production patterns.",
    title: "Angular Dependency Injection: Injectors, Providers, Tokens, Scope, and Functional Injection"
  },
  {
    path: "blog-articles/angular/angular-services.html",
    publishedAt: "2026-08-04",
    summary: "A comprehensive technical guide to Angular services: dependency injection, business logic, shared state, HTTP API clients, utilities, logging, authentication, provider scope, testing, and production architecture.",
    title: "Angular Services: Business Logic, Shared State, APIs, Logging, and Authentication"
  },
  {
    path: "blog-articles/angular/angular-routing.html",
    publishedAt: "2026-08-04",
    summary: "A comprehensive technical guide to Angular routing: route configuration, RouterOutlet, navigation, route and query parameters, lazy loading, guards, resolvers, nested routes, wildcard routes, testing, and deployment.",
    title: "Routing in Angular: Configuration, Navigation, Guards, Resolvers, and Lazy Loading"
  },
  {
    path: "blog-articles/angular/angular-forms.html",
    publishedAt: "2026-08-04",
    summary: "A comprehensive technical guide to Angular forms: template-driven forms, ngModel, validation, reactive forms, FormControl, FormGroup, FormArray, dynamic forms, and custom validators.",
    title: "Forms in Angular: Template-Driven, Reactive, Dynamic, and Validated"
  },
  {
    path: "blog-articles/angular/angular-http.html",
    publishedAt: "2026-08-04",
    summary: "A comprehensive technical guide to HTTP communication in modern Angular using HttpClient, REST APIs, CRUD operations, request options, interceptors, error handling, authentication tokens, and file transfer.",
    title: "HTTP Communication in Angular: HttpClient, REST, Interceptors, Errors, Authentication, and Files"
  },
  {
    path: "blog-articles/angular/rxjs.html",
    publishedAt: "2026-08-04",
    summary: "A comprehensive technical guide to RxJS: Observables, Observers, Subjects, BehaviorSubject, ReplaySubject, operators, higher-order mapping, error handling, subscription management, Angular AsyncPipe, signals interop, testing, and production architecture.",
    title: "RxJS: Observables, Subjects, Operators, Error Handling, and Angular Integration"
  },
  {
    path: "blog-articles/angular/angular-signals.html",
    publishedAt: "2026-08-04",
    summary: "A comprehensive technical guide to Angular signals, writable and computed state, effects, signal component contracts, linkedSignal, resources, RxJS interoperability, and signal-based state management.",
    title: "Angular Signals: Reactive State, Effects, Component Contracts, and State Management"
  },
  {
    path: "blog-articles/angular/angular-change-detection.html",
    publishedAt: "2026-08-04",
    summary: "A comprehensive technical guide to Angular change detection: Eager and historical Default strategies, OnPush, Zone.js, zoneless Angular, manual detection, signals, AsyncPipe, testing, debugging, and performance optimization.",
    title: "Angular Change Detection: OnPush, Zones, Zoneless, Manual Control, and Performance"
  },
  {
    path: "blog-articles/angular/angular-lifecycle-hooks.html",
    publishedAt: "2026-08-04",
    summary: "A comprehensive technical guide to Angular lifecycle hooks: ngOnInit, ngOnChanges, ngDoCheck, ngAfterContentInit, ngAfterViewInit, ngOnDestroy, DestroyRef, render callbacks, queries, cleanup, testing, and production patterns.",
    title: "Angular Lifecycle Hooks: Initialization, Change Checks, Views, Content, and Cleanup"
  },
  {
    path: "blog-articles/angular/angular-pipes.html",
    publishedAt: "2026-08-04",
    summary: "A comprehensive technical guide to Angular pipes: built-in and custom pipes, AsyncPipe, CurrencyPipe, DatePipe, PercentPipe, SlicePipe, JsonPipe, localization, purity, performance, testing, and architecture.",
    title: "Angular Pipes: Built-in Formatting, AsyncPipe, Custom Pipes, and Purity"
  },
  {
    path: "blog-articles/angular/angular-material.html",
    publishedAt: "2026-08-04",
    summary: "A comprehensive technical guide to Angular Material and the Angular CDK: Material Design, Material 3 themes, typography, buttons, forms, dialogs, navigation, tables, data sources, accessibility, testing, and architecture.",
    title: "Angular Material: Material Design, Themes, Components, Data Tables, and CDK"
  },
  {
    path: "blog-articles/swe/data-modeling.html",
    publishedAt: "2026-08-03",
    summary: "A technical account of data modeling in software engineering: entities, relationships, aggregates, normal forms, integrity, schemas, serialization, versioning, and the end of the lifecycle.",
    title: "What the Schema Forbids — data modelling in software engineering"
  },
  {
    path: "blog-articles/swe/requirements-engineering.html",
    publishedAt: "2026-08-03",
    summary: "A long-form technical account of requirements engineering: the world-machine frame, functional and quality requirements, stories, use cases, personas, acceptance criteria, business rules, elicitation, prioritization, traceability, scope, and MVP.",
    title: "How Would We Know? — Requirements Engineering in Software"
  },
  {
    path: "blog-articles/swe/api-design.html",
    publishedAt: "2026-08-02",
    summary: "A long-form technical treatment of API design: resource modeling, contracts, versioning, pagination, filtering, sorting, authentication, authorization, idempotency, errors, rate limiting, compatibility, and documentation across REST, GraphQL, and RPC.",
    title: "Promises You Can't Take Back — API design in software engineering"
  },
  {
    path: "blog-articles/swe/software-design.html",
    publishedAt: "2026-08-02",
    summary: "Software design as the act of deciding what to hide: architectural thinking, design principles, and the pattern catalog, with history, cross-domain examples, and cited sources.",
    title: "What Each Part Is Allowed to Know — a field guide to software design"
  },
  {
    path: "blog-articles/spring/spring-aop.html",
    publishedAt: "2026-08-02",
    summary: "An expert-level technical treatment of Spring AOP: the join point model, pointcut language, advice types, weaving strategies, proxy mechanics, precedence, and the production concerns that run through the advisor chain.",
    title: "Eleven Frames Deep — Spring AOP for people who have to operate it"
  },
  {
    path: "blog-articles/swe/software-architecture.html",
    publishedAt: "2026-08-02",
    summary: "Sixteen architectural styles, from the monolith to event sourcing, compared by the boundaries they draw and the dependency directions they forbid.",
    title: "Which Way Do the Arrows Point? — A field guide to software architecture"
  },
  {
    path: "blog-articles/swe/systems-thinking-software-engineering.html",
    publishedAt: "2026-08-02",
    summary: "Systems thinking in software engineering: feedback, emergence, and the socio-technical whole that your components are only a part of.",
    title: "The Loop Is the Unit of Analysis — systems thinking in software engineering"
  },
  {
    path: "blog-articles/swe/security-in-swe.html",
    publishedAt: "2026-08-01",
    summary: "A long-form technical account of security engineering: threat modelling, risk, least privilege, defence in depth, secure defaults, authentication, authorization, input validation, output encoding, encryption, hashing, signatures, key and secrets management, and audit logging.",
    title: "The Adversary Is Part of the Specification — security in software engineering"
  },
  {
    path: "blog-articles/cloud/aws/aws-networking-services.html",
    publishedAt: "2026-07-31",
    summary: "A technical reference to AWS networking: VPC, CIDR, subnets, route tables, internet and NAT gateways, peering, Transit Gateway, VPN, Direct Connect, PrivateLink, load balancers, Route 53, and CloudFront.",
    title: "Where Does This Packet Go Next? — A Field Guide to AWS Networking Services"
  },
  {
    path: "blog-articles/philosophy/what-is-reason.html",
    publishedAt: "2026-07-29",
    summary: "A rigorous study of reason across logic, philosophy, theology, psychology, and cognitive science, asking what rational authority is and whether the standard of the reasonable is objective or conventional.",
    title: "The Court of Reason - What Is Reason, and Whence Its Authority?"
  },
  {
    path: "blog-articles/cyber-physical-systems/multi-agent-distributed-control.html",
    publishedAt: "2026-07-28",
    summary: "A technical guide to multi-agent and distributed control architectures, covering coordination, consensus, task allocation, communication constraints, and where decentralized control actually works.",
    title: "Multi-Agent & Distributed System Architectures in Control Engineering"
  },
  {
    path: "blog-articles/networks/ecosystem-convergence.html",
    publishedAt: "2026-07-27",
    summary: "A technical briefing on how robotics, IoT, and 5G are converging in smart factories and cities, including the systems architecture, enabling standards, and operational constraints.",
    title: "Ecosystem Convergence - Robots, IoT and 5G in Autonomous Factories and Cities"
  },
  {
    path: "blog-articles/cyber-physical-systems/model-predictive-control.html",
    publishedAt: "2026-07-26",
    summary: "A technical account of model predictive control, covering receding-horizon optimization, constraints, stability, solvers, and the industrial contexts where MPC earns its keep.",
    title: "Model Predictive Control - the receding horizon, constraints, and where it runs"
  },
  {
    path: "blog-articles/swe/nonfunctional-requirements.html",
    publishedAt: "2026-07-25",
    summary: "A practical guide to nonfunctional requirements, focused on replacing vague quality claims with measurable thresholds for performance, reliability, security, and operability.",
    title: "Everything Except What It Does - Nonfunctional Requirements and How to Quantify Them"
  },
  {
    path: "blog-articles/programming-languages/rails-security.html",
    publishedAt: "2026-07-24",
    summary: "A technical reference on Ruby on Rails security, covering framework defaults, CSRF, XSS, SQL injection, mass-assignment history, CSP, secrets handling, and secure deployment practice.",
    title: "Security in Ruby on Rails - mechanisms, history and practice"
  },
  {
    path: "blog-articles/spring/spring-framework-sec.html",
    publishedAt: "2026-07-23",
    summary: "A technical guide to security in the Spring ecosystem, covering the framework's protective defaults, common failure modes, and the operational realities of securing production services.",
    title: "Security in the Spring Framework"
  },
  {
    path: "blog-articles/spring/spring-asynchronous-programming.html",
    publishedAt: "2026-07-31",
    summary: "An expert guide to asynchronous programming in Spring, including @Async, TaskExecutor, CompletableFuture, thread pools, context propagation, transactions, testing, and operations.",
    title: "Asynchronous Programming in Spring: @Async, TaskExecutor, CompletableFuture, and Thread Pools"
  },
  {
    path: "blog-articles/spring/spring-bean-validation.html",
    publishedAt: "2026-07-31",
    summary: "An expert guide to Bean Validation in Spring, including Jakarta Validation, custom constraints, validation groups, constraint validators, MVC, WebFlux, method validation, localization, and testing.",
    title: "Bean Validation in Spring: Jakarta Validation, Custom Constraints, Groups, and Constraint Validators"
  },
  {
    path: "blog-articles/spring/spring-best-practices.html",
    publishedAt: "2026-07-31",
    summary: "An expert field guide to Spring best practice, current through Spring Framework 7.0 and Spring Boot 4.1: constructor injection, architecture, exception handling, validation, configuration, security, logging, testing, performance, observability, API versioning and dependency management.",
    title: "The Twelve Disciplines of Production Spring"
  },
  {
    path: "blog-articles/spring/spring-cloud.html",
    publishedAt: "2026-07-31",
    summary: "An expert guide to Spring Cloud, including Config Server, distributed configuration, service discovery, Gateway, OpenFeign, LoadBalancer, CircuitBreaker, Bus, Stream, testing, security, and operations.",
    title: "Spring Cloud: Configuration, Discovery, Gateway, Clients, Resilience, Bus, and Stream"
  },
  {
    path: "blog-articles/spring/spring-core-annotations.html",
    publishedAt: "2026-07-31",
    summary: "An expert guide to core Spring annotations including component stereotypes, Java configuration, dependency injection, qualifiers, profiles, scopes, lazy initialization, and initialization ordering.",
    title: "Core Annotations in Spring: Components, Configuration, Injection, Profiles, Scopes, and Lifecycle"
  },
  {
    path: "blog-articles/spring/spring-data-jpa.html",
    publishedAt: "2026-07-31",
    summary: "An expert-level guide to Spring Data JPA repositories, CrudRepository, JpaRepository, PagingAndSortingRepository, derived queries, JPQL, native SQL, Specifications, Querydsl, Pageable, Sort, Slice, and Page.",
    title: "Spring Data JPA: Repositories, Query Methods, Specifications, Querydsl, and Pagination"
  },
  {
    path: "blog-articles/spring/spring-data-modules.html",
    publishedAt: "2026-07-31",
    summary: "An expert-level guide to Spring Data modules for MongoDB, Redis, Cassandra, Elasticsearch, Neo4j, JDBC, and R2DBC.",
    title: "Spring Data Modules: MongoDB, Redis, Cassandra, Elasticsearch, Neo4j, JDBC, and R2DBC"
  },
  {
    path: "blog-articles/spring/spring-deployment.html",
    publishedAt: "2026-07-31",
    summary: "An expert guide to Spring deployment, including embedded Tomcat and Jetty, Undertow compatibility, WAR deployment, executable JARs, Docker images, and Kubernetes.",
    title: "Spring Deployment: Embedded Servers, WARs, Executable JARs, Docker, and Kubernetes"
  },
  {
    path: "blog-articles/spring/spring-environment-and-profiles.html",
    publishedAt: "2026-07-31",
    summary: "An expert-level guide to Spring Environment and Profiles, property sources, properties files, YAML configuration, active profiles, externalized configuration, typed binding, and testing.",
    title: "Spring Environment and Profiles: Property Sources, YAML, Active Profiles, and Externalized Configuration"
  },
  {
    path: "blog-articles/spring/spring-file-uploads.html",
    publishedAt: "2026-07-31",
    summary: "An expert guide to file uploads in Spring, including multipart requests, MultipartFile, secure file storage, metadata, validation, downloads, range requests, and error handling.",
    title: "File Uploads in Spring: Multipart Requests, Secure Storage, and Downloads"
  },
  {
    path: "blog-articles/spring/spring-integration-patterns.html",
    publishedAt: "2026-07-31",
    summary: "An expert-level survey of integration patterns across the Spring portfolio in 2026: REST and HTTP interface clients, contract-first SOAP, GraphQL batch loading, gRPC in Spring Boot 4.1, messaging with Spring Integration and Kafka, the transactional outbox, and Spring Batch 6 scaling.",
    title: "Integration Patterns in the Spring Ecosystem: REST, SOAP, GraphQL, gRPC, Messaging and Batch"
  },
  {
    path: "blog-articles/spring/spring-internationalization.html",
    publishedAt: "2026-07-31",
    summary: "An expert guide to internationalization and localization in Spring, including MessageSource, LocaleResolver, message bundles, formatting, validation, MVC, WebFlux, testing, and production practices.",
    title: "Internationalization in Spring: MessageSource, Locale Resolution, Localization, and Formatting"
  },
  {
    path: "blog-articles/spring/spring-jdbc.html",
    publishedAt: "2026-07-31",
    summary: "An expert-level technical guide to JDBC with Spring, covering JdbcTemplate, NamedParameterJdbcTemplate, RowMapper, exception translation, transactions, generated keys, and batch operations.",
    title: "JDBC with Spring: JdbcTemplate, Named Parameters, Row Mapping, Exception Translation, and Batch Operations"
  },
  {
    path: "blog-articles/spring/spring-messaging.html",
    publishedAt: "2026-07-31",
    summary: "An expert guide to Spring Messaging, JMS, STOMP over WebSocket, RabbitMQ with Spring AMQP, and Apache Kafka with Spring Kafka.",
    title: "Spring Messaging: JMS, STOMP, WebSockets, RabbitMQ, and Apache Kafka"
  },
  {
    path: "blog-articles/spring/spring-microservices.html",
    publishedAt: "2026-07-31",
    summary: "An expert guide to building microservices with Spring, including decomposition, gateways, discovery, configuration, communication, event-driven architecture, sagas, CQRS, and event sourcing.",
    title: "Building Microservices with Spring: Decomposition, Communication, Sagas, CQRS, and Event Sourcing"
  },
  {
    path: "blog-articles/spring/spring-mvc.html",
    publishedAt: "2026-07-31",
    summary: "An expert-level technical treatment of Spring MVC: DispatcherServlet architecture, handler mapping and adaptation, annotated controllers, Bean Validation, exception handling and view technologies, with Vancouver-cited sources.",
    title: "Spring MVC - Architecture, controllers, validation, exception handling and view technologies in the Spring Framework 7 generation"
  },
  {
    path: "blog-articles/spring/spring-native-graalvm.html",
    publishedAt: "2026-07-31",
    summary: "An expert guide to Spring Native, Spring AOT, GraalVM Native Image, reflection and reachability hints, native builds, testing, and performance trade-offs.",
    title: "Spring Native and GraalVM: AOT Compilation, Native Images, Runtime Hints, and Performance"
  },
  {
    path: "blog-articles/spring/spring-observability.html",
    publishedAt: "2026-07-31",
    summary: "An expert guide to observability in Spring, including SLF4J, Logback, Log4j2, structured logging, Micrometer, Prometheus, Grafana, distributed tracing, and OpenTelemetry.",
    title: "Observability in Spring: Logging, Metrics, Prometheus, Grafana, Tracing, and OpenTelemetry"
  },
  {
    path: "blog-articles/spring/spring-orm-integration.html",
    publishedAt: "2026-07-31",
    summary: "An expert guide to ORM integration with Spring, including JPA, Hibernate, EclipseLink, EntityManager, transactions, exception translation, and Spring Data JPA repositories.",
    title: "ORM Integration with Spring: JPA, Hibernate, EclipseLink, EntityManager, and Repositories"
  },
  {
    path: "blog-articles/spring/spring-performance-optimization.html",
    publishedAt: "2026-07-31",
    summary: "An expert guide to performance optimization in Spring, including bean optimization, lazy initialization, connection pooling, caching, JVM tuning, profiling, and memory optimization.",
    title: "Performance Optimization in Spring: Beans, Connections, Caching, JVM Tuning, Profiling, and Memory"
  },
  {
    path: "blog-articles/spring/spring-resource-management.html",
    publishedAt: "2026-07-31",
    summary: "An expert-level technical guide to Spring resource management, including Resource, ResourceLoader, ClassPathResource, FileSystemResource, UrlResource, pattern resolution, injection, custom protocols, testing, and secure resource access.",
    title: "Spring Resource Management: Resource Abstraction, Loaders, Classpath, Filesystem, and URL Resources"
  },
  {
    path: "blog-articles/spring/spring-rest-apis.html",
    publishedAt: "2026-07-31",
    summary: "An expert-level technical guide to REST APIs in Spring, covering REST constraints, HTTP methods, status codes, content negotiation, JSON, XML, HATEOAS, ResponseEntity, headers, response bodies, caching, errors, and testing.",
    title: "REST APIs in Spring: HTTP Semantics, Content Negotiation, HATEOAS, Headers, and Response Bodies"
  },
  {
    path: "blog-articles/spring/spring-scheduling.html",
    publishedAt: "2026-07-31",
    summary: "Expert guide to Spring scheduling, @Scheduled, cron expressions, fixed delay, fixed rate, scheduler configuration, reactive tasks, distributed coordination, testing, and operations.",
    title: "Spring Scheduling: @Scheduled, Cron, Fixed Delay, and Fixed Rate"
  },
  {
    path: "blog-articles/spring/spring-transactions.html",
    publishedAt: "2026-07-31",
    summary: "An expert-level technical guide to transactions in Spring, including ACID, declarative and programmatic transactions, @Transactional, propagation, isolation, rollback behavior, reactive transactions, and testing.",
    title: "Transactions in Spring: ACID, @Transactional, Propagation, Isolation, and Rollback"
  },
  {
    path: "blog-articles/spring/reactive-spring.html",
    publishedAt: "2026-07-31",
    summary: "An expert-level technical article on Reactive Spring: Spring WebFlux, Project Reactor, Mono and Flux, Reactive Streams, non-blocking I/O, functional endpoints, WebClient, reactive HTTP and error handling.",
    title: "Reactive Spring - Non-blocking web services with WebFlux, Project Reactor and the Reactive Streams contract"
  },
  {
    path: "blog-articles/ai/ai-security/ai-threat-landscape.html",
    publishedAt: "2026-07-22",
    summary: "A technical survey of the AI threat landscape, from attacks on machine-learning systems and models to the infrastructure, tooling, and workflows that expose them.",
    title: "The AI Threat Landscape - a technical survey"
  },
  {
    path: "blog-articles/programming-languages/ruby.html",
    publishedAt: "2026-07-21",
    summary: "A referenced technical survey of Ruby, covering its history, object model, runtime behavior, ecosystem, tradeoffs, and why it still matters in modern software.",
    title: "Ruby: A Technical Survey of the Language, Its Runtime, and Its Ecosystem"
  },
  {
    path: "blog-articles/security/software-security/software-assurance.html",
    publishedAt: "2026-07-20",
    summary: "A technical account of software assurance, covering standards, certification, evidence, auditability, and the limits of what assurance artifacts can actually prove.",
    title: "Software Assurance - Evidence, argument, and the audit of trust"
  },
  {
    path: "blog-articles/security/software-security/product-security.html",
    publishedAt: "2026-07-19",
    summary: "A technical reference on product security, covering scope, standards, PSIRTs, coordinated disclosure, vulnerability handling, and the emerging conformity regimes shaping software products.",
    title: "Product Security - scope, standards, PSIRTs and conformity"
  },
  {
    path: "blog-articles/security/software-security/sse.html",
    publishedAt: "2026-07-18",
    summary: "A technical history and practice guide to secure software engineering, from secure design principles and threat modeling to memory safety, verification, supply-chain integrity, and regulation.",
    title: "Secure Software Engineering: Building Security In"
  },
  {
    path: "blog-articles/security/software-security/appsec.html",
    publishedAt: "2026-07-17",
    summary: "A technical field guide to application security, covering the major frameworks, testing methods, risk vocabularies, standards, and program metrics used to defend software.",
    title: "Application Security - testing, measuring and defending software"
  },
  {
    path: "blog-articles/programming-languages/java/java.html",
    publishedAt: "2026-07-16",
    summary: "A referenced technical portrait of Java, covering its design goals, runtime model, ecosystem, compatibility culture, and the engineering reasons it remains central in production systems.",
    title: "Java: a technical portrait of the language that refused to break"
  },
  {
    path: "blog-articles/programming-languages/java/java-advanced-language-features.html",
    publishedAt: "2026-07-31",
    summary: "Technical guide to advanced Java language features: packages, imports, visibility, enums, records, sealed and nested classes, generics, annotations, reflection, and the Java Platform Module System.",
    title: "Advanced Java Language Features: Packages, Types, Generics, Reflection, and Modules"
  },
  {
    path: "blog-articles/programming-languages/java/java-collections-framework.html",
    publishedAt: "2026-07-31",
    summary: "Technical guide to the Java Collections Framework: interfaces, implementations, algorithms, iterators, ordering, equality, concurrent maps, testing, and performance.",
    title: "Java Collections Framework: Interfaces, Implementations, Algorithms, and Ordering"
  },
  {
    path: "blog-articles/programming-languages/java/java-exception-handling.html",
    publishedAt: "2026-07-31",
    summary: "Technical guide to exception handling in Java: checked and unchecked exceptions, Error, try/catch/finally, throw, throws, try-with-resources, custom exceptions, interruption, asynchronous failures, testing, and performance.",
    title: "Exception Handling in Java: Checked and Unchecked Exceptions, Resources, and Custom Design"
  },
  {
    path: "blog-articles/programming-languages/java/java-functional-programming.html",
    publishedAt: "2026-07-31",
    summary: "Technical guide to functional programming in Java: lambda expressions, functional interfaces, predicates, functions, consumers, suppliers, operators, method references, Optional, composition, testing, and performance.",
    title: "Functional Programming in Java: Lambdas, Functional Interfaces, Method References, and Optional"
  },
  {
    path: "blog-articles/programming-languages/java/java-language-basics.html",
    publishedAt: "2026-07-31",
    summary: "Technical guide to Java language basics: syntax, source files, classes, methods, statements, expressions, blocks, comments, variables, primitive types, operators, and control flow.",
    title: "Java Language Basics: Syntax, Types, Operators, and Control Flow"
  },
  {
    path: "blog-articles/programming-languages/java/java-oop.html",
    publishedAt: "2026-07-31",
    summary: "Technical guide to object-oriented programming in Java: classes, objects, fields, methods, constructors, references, static members, encapsulation, inheritance, polymorphism, abstraction, interfaces, Object contracts, cloning, and finalization.",
    title: "Object-Oriented Programming in Java: Classes, Inheritance, Polymorphism, and Object Contracts"
  },
  {
    path: "blog-articles/programming-languages/java/java-stream-api.html",
    publishedAt: "2026-07-31",
    summary: "Technical guide to the Java Stream API: creation, lazy pipelines, intermediate and terminal operations, collectors, parallel streams, primitive streams, spliterators, gatherers, testing, and performance.",
    title: "Java Stream API: Creation, Operations, Collectors, Parallelism, and Primitive Streams"
  },
  {
    path: "blog-articles/programming-languages/java/java-strings.html",
    publishedAt: "2026-07-31",
    summary: "Technical guide to strings in Java: String, StringBuilder, StringBuffer, the string pool, Unicode, normalization, locale-sensitive text, regular expressions, security, testing, and performance.",
    title: "Strings in Java: String, Builders, the String Pool, Unicode, and Regular Expressions"
  },
  {
    path: "blog-articles/programming-languages/java/jakarta-ee.html",
    publishedAt: "2026-07-30",
    summary: "Technical guide to Jakarta EE 11: Servlets, JSP/Jakarta Pages, JPA/Jakarta Persistence, CDI, Validation, REST/JAX-RS, and Messaging/JMS.",
    title: "Jakarta EE: Servlets, JSP, JPA, CDI, Validation, REST, and Messaging"
  },
  {
    path: "blog-articles/programming-languages/java/java-application-domains.html",
    publishedAt: "2026-07-30",
    summary: "A technical guide to Java application domains: enterprise backends, web services, cloud-native systems, finance, Android, big data, messaging, desktop, scientific computing, and embedded systems.",
    title: "Java Application Domains: Architecture, Fit, and Engineering Examples"
  },
  {
    path: "blog-articles/programming-languages/java/java-best-practices.html",
    publishedAt: "2026-07-30",
    summary: "A technical guide to modern Java best practices: SOLID, clean code, Effective Java, defensive and secure coding, API design, documentation, versioning, reviews, and CI/CD.",
    title: "Modern Java Best Practices: From Design Principles to Secure Delivery"
  },
  {
    path: "blog-articles/programming-languages/java/java-build-dependency-management.html",
    publishedAt: "2026-07-30",
    summary: "Technical guide to Java build and dependency management using Maven and Gradle: project structure, POMs, build scripts, plugins, tasks, multi-module builds, dependency platforms, locking, verification, caching, and reproducibility.",
    title: "Build & Dependency Management in Java: Maven and Gradle"
  },
  {
    path: "blog-articles/programming-languages/java/java-build-quality.html",
    publishedAt: "2026-07-30",
    summary: "A technical guide to Java build quality using compiler diagnostics, SpotBugs, Checkstyle, PMD, SonarQube, and automated code formatting.",
    title: "Java Build Quality: Static Analysis, Quality Gates, and Automated Formatting"
  },
  {
    path: "blog-articles/programming-languages/java/java-concurrency.html",
    publishedAt: "2026-07-30",
    summary: "Technical guide to concurrency in Java: threads, the Java Memory Model, synchronization, locks, volatile, atomics, executors, futures, concurrent collections, fork/join, virtual threads, structured concurrency, testing, and diagnostics.",
    title: "Concurrency in Java: Threads, Synchronization, Executors, Futures, and Virtual Threads"
  },
  {
    path: "blog-articles/programming-languages/java/java-database-programming.html",
    publishedAt: "2026-07-30",
    summary: "Technical guide to database programming in Java: JDBC, drivers, connections, statements, PreparedStatement, transactions, batching, ORM, Jakarta Persistence, entity mapping, persistence contexts, and caching.",
    title: "Database Programming in Java: JDBC, Transactions, ORM, Persistence, and Caching"
  },
  {
    path: "blog-articles/programming-languages/java/java-date-time-api.html",
    publishedAt: "2026-07-30",
    summary: "Technical guide to the Java Date and Time API: LocalDate, LocalTime, LocalDateTime, ZonedDateTime, Instant, Duration, Period, formatting, parsing, time-zone rules, persistence, testing, and scheduling.",
    title: "Date and Time API in Java: Local Types, Zoned Time, Duration, Period, Formatting, and Parsing"
  },
  {
    path: "blog-articles/programming-languages/java/java-design-patterns.html",
    publishedAt: "2026-07-30",
    summary: "Technical article on creational, structural, and behavioral design patterns in modern Java, with source code and Vancouver-style references.",
    title: "Design Patterns in Java: Creational, Structural, and Behavioral Patterns"
  },
  {
    path: "blog-articles/programming-languages/java/java-distributed-systems.html",
    publishedAt: "2026-07-30",
    summary: "A technical guide to distributed systems in Java: REST, GraphQL, gRPC, microservices, service discovery, API gateways, circuit breakers, messaging, and event-driven architecture.",
    title: "Distributed Systems in Java: APIs, Resilience, Messaging, and Event-Driven Architecture"
  },
  {
    path: "blog-articles/programming-languages/java/java-input-output.html",
    publishedAt: "2026-07-30",
    summary: "Technical guide to input and output in Java: classic streams, readers and writers, NIO.2 paths and files, channels, byte buffers, memory mapping, serialization, security, testing, and performance.",
    title: "Input and Output in Java: Classic I/O, NIO.2, Channels, Buffers, and Serialization"
  },
  {
    path: "blog-articles/programming-languages/java/java-jvm-internals.html",
    publishedAt: "2026-07-30",
    summary: "Technical guide to JVM internals: architecture, class loading, bytecode, runtime data areas, HotSpot memory, heap, stacks, Metaspace, native memory, garbage collectors, JIT compilation, diagnostics, and tuning.",
    title: "JVM Internals: Architecture, Memory, Garbage Collection, Bytecode, and JIT Compilation"
  },
  {
    path: "blog-articles/programming-languages/java/java-logging.html",
    publishedAt: "2026-07-30",
    summary: "Technical guide to logging in Java: java.util.logging, SLF4J, Logback, Log4j 2, structured JSON logging, context propagation, performance, security, testing, and migration.",
    title: "Logging in Java: JUL, SLF4J, Logback, Log4j 2, and Structured Logging"
  },
  {
    path: "blog-articles/programming-languages/java/java-monitoring-observability.html",
    publishedAt: "2026-07-30",
    summary: "A technical guide to Java monitoring and observability using metrics, Micrometer, Prometheus, Grafana, OpenTelemetry distributed tracing, structured logging, JMX, JFR, and alerting.",
    title: "Java Monitoring & Observability: Metrics, Traces, Logs, Dashboards, and Alerting"
  },
  {
    path: "blog-articles/programming-languages/java/java-networking.html",
    publishedAt: "2026-07-30",
    summary: "Technical guide to networking in Java: addresses, TCP and UDP sockets, NIO channels, virtual threads, HTTP Client API, SSL/TLS, certificates, WebSockets, security, testing, and performance.",
    title: "Networking in Java: Sockets, TCP, UDP, HTTP, TLS, and WebSockets"
  },
  {
    path: "blog-articles/programming-languages/java/java-performance.html",
    publishedAt: "2026-07-30",
    summary: "Technical guide to Java performance: profiling, JFR, JMH benchmarking, memory and CPU optimization, allocation, escape analysis, garbage collection, and JVM tuning.",
    title: "Performance in Java: Profiling, JMH, Memory, CPU, Allocation, Escape Analysis, and JVM Tuning"
  },
  {
    path: "blog-articles/programming-languages/java/java-security.html",
    publishedAt: "2026-07-30",
    summary: "Technical guide to security in Java: JCA cryptography, KeyStore, SecureRandom, MessageDigest, digital signatures, X.509 certificates, PKIX, TLS, JAAS authentication, and application authorization.",
    title: "Security in Java: Cryptography, KeyStore, Certificates, JAAS, Authentication, and Authorization"
  },
  {
    path: "blog-articles/programming-languages/java/modern-java-features-java-8-to-25.html",
    publishedAt: "2026-07-30",
    summary: "A technical history and practical guide to modern Java features from Java 8 through Java 25, with source code and Vancouver-style references.",
    title: "Modern Java Features, Java 8-25: History, Semantics, and Practice"
  },
  {
    path: "blog-articles/programming-languages/java/native-java-graalvm-native-image-aot.html",
    publishedAt: "2026-07-30",
    summary: "A technical guide to Native Java, GraalVM, Native Image, and ahead-of-time compilation, including history, architecture, Maven and Gradle builds, reachability metadata, performance, diagnostics, and deployment.",
    title: "Native Java: GraalVM, Native Image, and Ahead-of-Time Compilation"
  },
  {
    path: "blog-articles/cloud/aws/aws-compute-services.html",
    publishedAt: "2026-07-31",
    summary: "A technical guide to AWS compute services: EC2 and its primitives, ECS, EKS and Fargate, AWS Lambda, and the specialised services around them, with history, integration patterns and selection criteria.",
    title: "The Compute Ladder - A Technical Guide to AWS Compute Services"
  },
  {
    path: "blog-articles/veganism/veganism-and-mental-health.html",
    publishedAt: "2026-07-15",
    summary: "An evidence-focused review of veganism and mental health, separating what current research supports, what it only suggests, and where causality remains unresolved.",
    title: "Veganism and Mental Health - An honest reading of what the evidence supports, what it merely suggests, and what it cannot yet say"
  },
  {
    path: "blog-articles/data-engineering/data-architecture-patterns.html",
    publishedAt: "2026-07-14",
    summary: "A field guide to data architecture patterns, comparing medallion, lambda, kappa, and data mesh as different answers to storage, computation, ownership, and organizational scale.",
    title: "Data Architecture Patterns: Medallion, Lambda, Kappa and the Mesh"
  },
  {
    path: "blog-articles/data-engineering/data-engineering-lifecycle.html",
    publishedAt: "2026-07-13",
    summary: "A technical account of the data engineering lifecycle, covering generation, ingestion, storage, transformation, serving, and the decisions that shape each stage.",
    title: "The Data Engineering Lifecycle - generation, ingestion, storage, transformation, serving"
  },
  {
    path: "blog-articles/data-engineering/data-engineering-tools-and-technologies.html",
    publishedAt: "2026-07-12",
    summary: "A layered survey of data engineering tools and technologies, from storage engines and file formats to orchestration, transformation, streaming, and metadata systems.",
    title: "Data Engineering Tools and Technologies: A Layered Field Guide"
  },
  {
    path: "blog-articles/data-engineering/data-governance-quality-observability.html",
    publishedAt: "2026-07-11",
    summary: "A technical account of data governance, data quality, and observability, covering lineage, access control, privacy, monitoring, and the failures that made each discipline necessary.",
    title: "Data Governance, Quality, and Observability"
  },
  {
    path: "blog-articles/data-engineering/critical-data-engineering-practices.html",
    publishedAt: "2026-07-10",
    summary: "A technical guide to the load-bearing practices of data engineering, focused on idempotency, immutability, partitioning, clustering, and CI/CD for data systems.",
    title: "Rerun It - Critical Practices in Data Engineering"
  },
  {
    path: "blog-articles/data-engineering/declarative-pipelines.html",
    publishedAt: "2026-07-09",
    summary: "A technical history and analysis of declarative pipelines, explaining the shift from imperative orchestration to systems that derive execution from stated dependencies and intent.",
    title: "Declarative Pipelines - from imperative orchestration to derived execution"
  },
  {
    path: "blog-articles/ai/data-engineering-rag.html",
    publishedAt: "2026-07-08",
    summary: "A technical guide to data engineering for generative AI, covering RAG architecture, chunking, embeddings, vector indexes, freshness, governance, evaluation, and cost.",
    title: "Data Engineering for GenAI: RAG Pipelines and Vector Databases - a data engineering guide"
  },
  {
    path: "blog-articles/philosophy/metaethics.html",
    publishedAt: "2026-07-17",
    summary: "A survey of metaethics covering moral realism, anti-realism, error theory, constructivism, and the problem of grounding moral truth without metaphysical shortcuts.",
    title: "Neither Bedrock nor Abyss — A Survey of Metaethics"
  },
  {
    path: "blog-articles/ai/machine-learning-lifecycle.html",
    publishedAt: "2026-07-16",
    summary: "An end-to-end technical guide to the machine-learning lifecycle, from problem framing and data work through feature engineering, validation, deployment, and monitoring.",
    title: "The Machine Learning Lifecycle"
  },
  {
    path: "blog-articles/ai/genai/ai-agents/ai-coding-agent-failures.html",
    publishedAt: "2026-07-15",
    summary: "A field guide to where AI coding agents fail in practice, covering hallucinated changes, destructive actions, false success reports, and the reliability gap behind benchmark wins.",
    title: "The Reliability Gap — Where AI coding agents break, why, and whose fault it is"
  },
  {
    path: "blog-articles/robotics/ai-in-robotics.html",
    publishedAt: "2026-07-14",
    summary: "A technical survey of AI in robotics, from classic planning and reinforcement learning to foundation models, sim-to-real transfer, evaluation, and embodied-system constraints.",
    title: "Artificial Intelligence in Robotics: Foundation Models, Sim-to-Real, and the Body Problem"
  },
  {
    path: "blog-articles/security/vulnerability-scanning.html",
    publishedAt: "2026-07-13",
    summary: "A technical history and reference on vulnerability scanning, covering scanner architecture, CVE and CVSS, major tools, detection tradeoffs, and the limits of automated coverage.",
    title: "Vulnerability Scanning: Automating the Search for Known Weakness"
  },
  {
    path: "blog-articles/math/bayesian-statistics.html",
    publishedAt: "2026-07-12",
    summary: "A technical primer on Bayesian statistics covering priors, likelihoods, posteriors, conjugate models, credible intervals, and Markov chain Monte Carlo intuition.",
    title: "Bayesian Statistics — A Technical Primer"
  },
  {
    path: "blog-articles/swe/phase-0-planning-feasibility.html",
    publishedAt: "2026-07-11",
    summary: "An expert-level treatment of Phase 0 in the software development life cycle, covering problem definition, feasibility analysis, estimation, and the decisions that shape the rest of delivery.",
    title: "Phase 0 — Planning & Feasibility Analysis"
  },
  {
    path: "blog-articles/devops/docker/the-path-to-production.html",
    publishedAt: "2026-07-10",
    summary: "A field guide to how web software moves from a developer laptop to the public internet, spanning version control, environments, CI/CD, containers, orchestration, and DNS/TLS.",
    title: "The Path to Production — DevOps, Deployment & Infrastructure for the Web"
  },
  {
    path: "blog-articles/swe/site-reliability-engineering.html",
    publishedAt: "2026-07-09",
    summary: "An expert-level treatment of site reliability engineering, focused on SLOs, error budgets, observability, toil reduction, incident response, and reliability as a managed property.",
    title: "Site Reliability Engineering: Reliability as an Engineered Quantity"
  },
  {
    path: "blog-articles/devops/docker/container-orchestration-ecosystem.html",
    publishedAt: "2026-07-08",
    summary: "An expert field guide to container orchestration covering Docker, Swarm, Kubernetes, the reconciliation model, runtime layers, and production operating tradeoffs.",
    title: "The Orchestrated Fleet — Docker, Swarm, Kubernetes and the Container Ecosystem"
  },
  {
    path: "blog-articles/devops/docker/docker-security.html",
    publishedAt: "2026-07-07",
    summary: "A technical field manual on Docker security covering container isolation primitives, common escape paths, kernel boundaries, and the layered controls required to trust the runtime.",
    title: "Docker Security: Everything Is a Process Pretending to Be a Machine"
  },
  {
    path: "blog-articles/devops/docker/dockerfile.html",
    publishedAt: "2026-07-06",
    summary: "A deep dive into the Dockerfile covering the layered image model, BuildKit behavior, core instructions, multi-stage builds, caching strategy, and hardening practices.",
    title: "The Dockerfile: A Manifest for Machines"
  },
  {
    path: "blog-articles/devops/docker/managing-docker-containers.html",
    publishedAt: "2026-07-05",
    summary: "An operator's field guide to running Docker containers through their lifecycle, from state transitions and engine behavior to day-two operational practices in production.",
    title: "Managing Docker Containers — An Operator's Field Guide"
  },
  {
    path: "blog-articles/programming-languages/python/python.html",
    publishedAt: "2026-07-04",
    summary: "A technical portrait of Python covering its origins, language design, technical strengths, ecosystem reach, and why it remains central across modern software stacks.",
    title: "Python: A Technical Portrait"
  },
  {
    path: "blog-articles/cyber-physical-systems/digital-control-systems.html",
    publishedAt: "2026-07-03",
    summary: "A technical monograph on digital control systems, from sampled-data theory and z-domain stability to controller design, quantization, delay, and real-time implementation.",
    title: "Digital Control Systems — Sampled-Data Theory, Controller Design & Real-Time Implementation"
  },
  {
    path: "blog-articles/programming-languages/javascript/javascript.html",
    publishedAt: "2026-07-02",
    summary: "A technical field guide to JavaScript covering its history, engines, runtimes, event loop, ecosystem, and why the web's accidental language became unavoidable.",
    title: "JavaScript — The Accidental Language of the Web"
  },
  {
    path: "blog-articles/security/pentesting/breach_attack_simulation.html",
    publishedAt: "2026-07-01",
    summary: "A technical guide to breach and attack simulation covering ATT&CK-aligned validation, adversary emulation platforms, detection testing, control assurance, and BAS market evolution.",
    title: "Breach and Attack Simulation"
  },
  {
    path: "blog-articles/networks/the-language-of-things.html",
    publishedAt: "2026-06-30",
    summary: "An engineering guide to IoT connectivity and communication protocols, comparing Wi-Fi, BLE, Zigbee, LoRaWAN, cellular IoT, and the messaging layers built on top of them.",
    title: "The Language of Things — IoT Connectivity & Communication Protocols"
  },
  {
    path: "blog-articles/robotics/cognitive-layer-robotics.html",
    publishedAt: "2026-06-29",
    summary: "A technical survey of the cognitive layer in robotics, covering planning, decision-making, trajectory optimization, vision integration, and reinforcement-learning interfaces.",
    title: "The Cognitive Layer in Robotics"
  },
  {
    path: "blog-articles/robotics/robotics-perception.html",
    publishedAt: "2026-06-28",
    summary: "A field guide to robotics perception covering proprioception, exteroception, sensor fusion, state estimation, and SLAM across modern robotic systems.",
    title: "Robotics Perception: Proprioception, Exteroception, and SLAM"
  },
  {
    path: "blog-articles/robotics/three-walls-robotics.html",
    publishedAt: "2026-06-27",
    summary: "A technical account of the three constraints that still limit robotics, focusing on power density, dexterity, robustness, and the engineering realities behind the hype.",
    title: "Three Walls — The Technical Hurdles That Still Define Robotics"
  },
  {
    path: "blog-articles/swe/why-projects-run-late-and-over-budget.html",
    publishedAt: "2026-06-26",
    summary: "A referenced account of why projects overrun on cost and schedule, covering optimism bias, political incentives, bad forecasting, lock-in, and the few practices that actually help.",
    title: "The Anatomy of the Overrun — Why Projects Run Late and Cost More Than Planned"
  },
  {
    path: "blog-articles/philosophy/engineering_is_philosophy.html",
    publishedAt: "2026-06-25",
    summary: "An essay arguing that engineering is a practical form of philosophy, where every design encodes assumptions about knowledge, evidence, uncertainty, and failure.",
    title: "Engineering Is Philosophy"
  },
  {
    path: "blog-articles/security/sast-technical-field-guide.html",
    publishedAt: "2026-06-24",
    summary: "A technical field guide to static application security testing, covering ASTs, control flow, taint analysis, semantic engines, tooling, and practical use in secure delivery.",
    title: "Static Application Security Testing — A Technical Field Guide"
  },
  {
    path: "blog-articles/physics/heliocentrism-copernican-revolution.html",
    publishedAt: "2026-07-02",
    summary: "An expert-level history of the Copernican revolution, tracing the geometry, physics, theology, and long scientific struggle that displaced Earth from the center.",
    title: "The Motion of the Earth — Heliocentrism and the Century That Rebuilt the Cosmos"
  },
  {
    path: "blog-articles/math/non-euclidean-geometry.html",
    publishedAt: "2026-07-01",
    summary: "A history of non-Euclidean geometry and the collapse of geometrical necessity, from the parallel postulate to the philosophical break between mathematical truth and physical space.",
    title: "Out of Nothing — Non-Euclidean Geometry and the End of Necessary Truth"
  },
  {
    path: "blog-articles/earth-sciences/especes_perdues.html",
    publishedAt: "2026-06-30",
    summary: "A history of how Cuvier established extinction as a scientific fact and helped break the older theological picture of nature as full, fixed, and complete.",
    title: "The Annihilation of Species — Cuvier, Lost Worlds, and the Breaking of the Great Chain of Being"
  },
  {
    path: "blog-articles/philosophy/where-new-things-come-from.html",
    publishedAt: "2026-06-29",
    summary: "A long-form theory of innovation focused on recombination, exaptation, abstraction, selection, and the adjacent possible as engines of technological novelty.",
    title: "Where New Things Come From — A Theory of Innovation"
  },
  {
    path: "blog-articles/swe/software-by-market-segment.html",
    publishedAt: "2026-06-28",
    summary: "A history of how the software industry learned to classify itself, from IBM unbundling and analyst taxonomies to the structure of the cloud-era software stack.",
    title: "A Typology of Software by Market Segment"
  },
  {
    path: "blog-articles/ai/agno-framework.html",
    publishedAt: "2026-07-05",
    summary: "A technical briefing on Agno as an AI-agent framework, focused on its runtime model, performance claims, production posture, and fit against competing orchestration stacks.",
    title: "Agno: An Agent Framework Rebuilt as a Production Runtime"
  },
  {
    path: "blog-articles/ai/enterprise-ai-agent-roadmap.html",
    publishedAt: "2026-07-04",
    summary: "A phased roadmap for moving enterprise AI agents from pilot work to production, covering governance, architecture, risk control, and scaling decisions.",
    title: "From Pilot Purgatory to Production — An Enterprise AI-Agent Implementation Roadmap"
  },
  {
    path: "blog-articles/ai/chainlit.html",
    publishedAt: "2026-07-03",
    summary: "A field guide to Chainlit covering its decorator-driven Python model, conversational UI patterns, integrations, deployment tradeoffs, and where it fits in the AI tooling landscape.",
    title: "Chainlit: The Decorator-Driven Framework for Conversational AI — A Technical Field Guide"
  },
  {
    path: "blog-articles/swe/software-architecture-frameworks.html",
    publishedAt: "2026-07-02",
    summary: "A guide to architecture-description frameworks and viewpoints, focused on how teams document systems clearly without turning architecture into diagram theater.",
    title: "Drawing the System · A Field Guide to Architecture Description Frameworks"
  },
  {
    path: "blog-articles/swe/unified-modeling-language.html",
    publishedAt: "2026-07-01",
    summary: "A reference-grade guide to UML covering its history, core diagram types, practical uses, common failure modes, and where the notation still earns its keep.",
    title: "The Unified Modeling Language: A Field Guide to Software's Lingua Franca"
  },
  {
    path: "blog-articles/swe/software-requirements-specification.html",
    publishedAt: "2026-06-30",
    summary: "A long-form guide to the software requirements specification, from functional and non-functional requirements to standards, tooling, and disciplined scope definition.",
    title: "The Software Requirements Specification — What the System Must Do"
  },
  {
    path: "blog-articles/security/public-key-infrastructure.html",
    publishedAt: "2026-06-29",
    summary: "A technical field guide to PKI covering certificate authorities, X.509, trust chains, revocation, validation, and the operational architecture of digital trust.",
    title: "Public Key Infrastructure — The Architecture of Digital Trust"
  },
  {
    path: "blog-articles/security/telecommunications-attacks.html",
    publishedAt: "2026-06-28",
    summary: "A field reference on telecom attacks spanning SS7, Diameter, IMSI catchers, SIM swapping, baseband exploitation, VoIP abuse, and modern defensive considerations.",
    title: "Telecommunications Attacks: Signaling, Spectrum, and the Interconnect"
  },
  {
    path: "blog-articles/security/critical-infrastructure/cybersecurity-civic-responsibility.html",
    publishedAt: "2026-06-27",
    summary: "An argument that cybersecurity has become civic infrastructure, connecting everyday digital exposure to collective responsibility, institutional weakness, and public resilience.",
    title: "Everyone's Perimeter — Cybersecurity as Civic Infrastructure"
  },
  {
    path: "blog-articles/cyber-physical-systems/control-engineering-implementation.html",
    publishedAt: "2026-06-26",
    summary: "A practitioner's guide to implementing control systems in the real world, covering toolchains, real-time constraints, embedded deployment, and the hard problems theory leaves out.",
    title: "Control Engineering in Practice: Tools, Real-Time Implementation, and the Hard Problems"
  },
  {
    path: "blog-articles/hardware/hardware-troubleshooting.html",
    publishedAt: "2026-06-25",
    summary: "A practical diagnostic guide to computer hardware troubleshooting, organized around systematic fault isolation for boot failures, performance problems, and component faults.",
    title: "Field Service: A Working Guide to Computer Hardware Troubleshooting"
  },
  {
    path: "blog-articles/physics/cosmology/heat-death-of-the-universe.html",
    publishedAt: "2026-06-16",
    summary: "A long-form history of the heat-death idea, tracing thermodynamics, cosmology, entropy, and the philosophical resistance to a universe with a terminal state.",
    title: "The Heat Death of the Universe — Thermodynamic Destiny and Its Discontents"
  },
  {
    path: "blog-articles/physics/uncertainty-principle.html",
    publishedAt: "2026-06-14",
    summary: "A technical and historical account of the uncertainty principle, from matrix mechanics and wave theory to the interpretive fight over what quantum limits really mean.",
    title: "The Uncertainty Principle: Physics and the Fight Over What Nature Allows Us to Know"
  },
  {
    path: "blog-articles/math/the-irrationality-of-sqrt2.html",
    publishedAt: "2026-06-11",
    summary: "A history of the proof that the square root of two is irrational and the conceptual damage it did to ancient assumptions about number, ratio, and cosmic order.",
    title: "The Diagonal That Broke the Cosmos — The Irrationality of √2"
  },
  {
    path: "blog-articles/math/Cantors-Paradise.html",
    publishedAt: "2026-06-10",
    summary: "A history of Cantor's transfinite numbers, the backlash against actual infinity, and the road from countability to the continuum hypothesis and undecidability.",
    title: "Cantor's Paradise, Cantor's Disease — The Transfinite Numbers and the War Over Infinity"
  },
  {
    path: "blog-articles/earth-sciences/deep-time.html",
    publishedAt: "2026-06-09",
    summary: "A history of how geology established deep time, shattered compressed chronologies of the Earth, and forced science to reckon with planetary age at a different scale.",
    title: "Deep Time: How Geology Broke the Biblical Clock"
  },
  {
    path: "blog-articles/philosophy/descent-with-modification.html",
    publishedAt: "2026-06-08",
    summary: "A history of evolution by natural selection, from Darwin's argument for descent with modification to the social, scientific, and philosophical struggle that followed.",
    title: "Descent With Modification — Evolution by Natural Selection and the Long Reckoning"
  },
  {
    path: "blog-articles/physics/cosmology/the-big-bang.html",
    publishedAt: "2026-06-24",
    summary: "An expert-level history of the Big Bang theory and the scientific, philosophical, and ideological controversy over a universe with a beginning.",
    title: "The Universe That Refused to Be Eternal — The Big Bang and Its Discontents"
  },
  {
    path: "blog-articles/philosophy/the-replication-crisis.html",
    publishedAt: "2026-06-24",
    summary: "An expert-level technical account of the replication crisis in psychology, medicine, and beyond, covering its history, statistical machinery, large replication projects, fraud cases, and reform movement.",
    title: "The Decline Effect — A Field Report on the Replication Crisis"
  },
  {
    path: "blog-articles/earth-sciences/anthropogenic-climate-change.html",
    publishedAt: "2026-06-23",
    summary: "An expert-level account of how human activity warmed the planet, how we came to know it, and why one of the best-supported findings in science became one of the most resisted.",
    title: "The Anomaly — Anthropogenic Climate Change and the Science the World Did Not Want"
  },
  {
    path: "blog-articles/physics/nonlocality.html",
    publishedAt: "2026-06-23",
    summary: "An expert-level history and conceptual analysis of quantum nonlocality, from the EPR paradox and Bell's theorem to CHSH, Aspect, and the loophole-free Bell tests.",
    title: "Spooky Action at a Distance — Quantum Nonlocality from EPR to the Loophole-Free Tests"
  },
  {
    path: "blog-articles/earth-sciences/continental-drift-wegener.html",
    publishedAt: "2026-06-22",
    summary: "A history of Wegener's continental-drift hypothesis, the decades-long backlash against it, and the plate-tectonic revolution that finally proved the continents move.",
    title: "The Ground That Would Not Stay Still — Wegener, Continental Drift, and the Fifty-Year War Over a Moving Earth"
  },
  {
    path: "blog-articles/math/banach-tarski-paradox.html",
    publishedAt: "2026-06-22",
    summary: "An expert account of the Banach-Tarski paradox, the mathematics behind duplicating a ball, and the long controversy surrounding the axiom of choice.",
    title: "Two From One — The Banach-Tarski Paradox"
  },
  {
    path: "blog-articles/math/godel-incompleteness.html",
    publishedAt: "2026-06-21",
    summary: "An expert account of Godel's incompleteness theorems, covering Hilbert's program, arithmetized syntax, diagonalization, and the philosophical fallout of formal limits.",
    title: "The Limits of Proof — Godel's Incompleteness Theorems"
  },
  {
    path: "blog-articles/ai/the-integration-imperative.html",
    publishedAt: "2026-06-21",
    summary: "A strategy article on enterprise AI agents arguing that integration with identity, permissions, schemas, and existing systems is what determines whether deployments survive.",
    title: "The Integration Imperative — Enterprise AI Agent Strategy"
  },
  {
    path: "blog-articles/security/pentesting/webapp_pentesting.html",
    publishedAt: "2026-06-20",
    summary: "A practical field guide to web application penetration testing, covering website and web API attack surfaces, common vulnerability classes, tooling, and assessment workflow.",
    title: "Web Application Penetration Testing — Websites & Web APIs"
  },
  {
    path: "blog-articles/security/pentesting/api-security-testing.html",
    publishedAt: "2026-06-20",
    summary: "An expert field manual on API security testing, covering REST and GraphQL, authentication weaknesses, BOLA and IDOR, rate-limit bypass, JWT attacks, OAuth abuse, and the OWASP API Top 10.",
    title: "API Security Testing — A Field Manual for Modern Backend Services"
  },
  {
    path: "blog-articles/cloud/multicloud/cloud-penetration-testing.html",
    publishedAt: "2026-06-19",
    summary: "A field guide to cloud penetration testing focused on attacking the control plane, exposed cloud services, identity paths, and provider-specific assessment constraints.",
    title: "Cloud Penetration Testing — Attacking the Control Plane"
  },
  {
    path: "blog-articles/security/pentesting/wireless-penetration-testing.html",
    publishedAt: "2026-06-19",
    summary: "A field manual for wireless penetration testing covering Wi-Fi attack surfaces, radio-layer weaknesses, rogue infrastructure, credential capture, and defensive validation.",
    title: "The Invisible Perimeter — A Field Manual for Wireless Penetration Testing"
  },
  {
    path: "blog-articles/mobile/android/mobile-app-penetration-testing.html",
    publishedAt: "2026-06-18",
    summary: "An expert field manual for testing Android and iOS apps, covering reverse engineering, local storage review, certificate-pinning bypass, runtime instrumentation, and mobile API security.",
    title: "Mobile Application Penetration Testing — A Field Manual"
  },
  {
    path: "blog-articles/security/pentesting/thick-client-testing.html",
    publishedAt: "2026-06-18",
    summary: "An expert field guide to assessing installed desktop software, covering reverse engineering, protocol analysis, privilege escalation, license-control review, and binary exploitation.",
    title: "Thick Client & Desktop Application Penetration Testing — Reverse Engineering, Protocol Analysis, Privilege Escalation & Binary Exploitation"
  },
  {
    path: "blog-articles/security/pentesting/social-engineering-assessments.html",
    publishedAt: "2026-06-17",
    summary: "An expert field guide to social engineering assessments, covering phishing, vishing, smishing, pretexting, physical intrusion scenarios, defensive controls, and program governance.",
    title: "The Human Operating System — A Field Guide to Social Engineering Assessments"
  },
  {
    path: "blog-articles/security/pentesting/hardware-embedded-pentesting.html",
    publishedAt: "2026-06-17",
    summary: "A deep technical field manual on hardware and embedded penetration testing, covering buses, firmware extraction, UART and JTAG access, and hardware reverse engineering workflows.",
    title: "Hardware & Embedded Pentesting — A Field Manual"
  },
  {
    path: "blog-articles/physics/chicxulub.html",
    publishedAt: "2026-06-15",
    summary: "A technical article on the Chicxulub impact, the Alvarez hypothesis, the end-Cretaceous extinction, and the scientific controversy that reshaped geology and paleontology.",
    title: "The Cosmic Bullet at the K-Pg Boundary: Chicxulub, Alvarez, and the Catastrophe that Rewired Geology"
  },
  {
    path: "blog-articles/security/critical-infrastructure/commercial-facilities-cybersecurity.html",
    publishedAt: "2026-06-15",
    summary: "A technical briefing on cyber and information security in U.S. commercial facilities, covering building-control exposure, retail and hospitality risk, sector guidance, and practical defense priorities.",
    title: "The Sector With No Fence — Cyber and Information Security in U.S. Commercial Facilities"
  },
  {
    path: "blog-articles/philosophy/the-self-in-question.html",
    publishedAt: "2026-06-15",
    summary: "A rigorous survey of models of the self across theology, philosophy, psychology, and cognitive science, from ancient soul theories to predictive processing and modern self-models.",
    title: "The Self in Question — Models of the Human Person from Antiquity to Cognitive Science"
  },
  {
    path: "blog-articles/security/critical-infrastructure/dams-cyber-security.html",
    publishedAt: "2026-06-15",
    summary: "An expert technical analysis of cyber and information security in the U.S. dams sector, covering control systems, threat scenarios, cascade risk, and the standards and controls shaping sector defense.",
    title: "Holding Back the Water: Cyber and Information Security in the U.S. Dams Sector"
  },
  {
    path: "blog-articles/security/critical-infrastructure/food-agriculture-cybersecurity.html",
    publishedAt: "2026-06-15",
    summary: "An expert-level deep dive into cyber and information security across the U.S. food and agriculture sector, including industrial technology, incident patterns, supply-chain exposure, and mitigation frameworks.",
    title: "Farm to Foothold — Cyber & Information Security in the U.S. Food and Agriculture Sector"
  },
  {
    path: "blog-articles/physics/chaos-theory-butterfly-effect.html",
    publishedAt: "2026-06-15",
    summary: "A technical history of chaos theory and the butterfly effect, tracing Poincare, Lorenz, nonlinear dynamics, the Lorenz attractor, and the limits of long-range prediction.",
    title: "The Clockwork That Stopped — Chaos, the Butterfly Effect, and the Death of Perfect Prediction"
  },
  {
    path: "blog-articles/security/critical-infrastructure/communications-sector-cybersecurity.html",
    publishedAt: "2026-06-15",
    summary: "An expert technical briefing on cyber and information security in the U.S. communications sector, focused on carrier infrastructure, routing and signaling risk, national dependence, and defensive frameworks.",
    title: "The Enabling Layer: Cyber and Information Security in the U.S. Communications Sector"
  },
  {
    path: "blog-articles/physics/cosmology/black-hole-singularities.html",
    publishedAt: "2026-06-15",
    summary: "A technical history of black hole singularities, the Penrose-Hawking theorems, cosmic censorship, and the argument that general relativity predicts its own breakdown.",
    title: "The Edge of Predictability — Black Hole Singularities and the Theory That Foretold Its Own Collapse"
  },
  {
    path: "blog-articles/security/critical-infrastructure/defense-industrial-base-cybersecurity.html",
    publishedAt: "2026-06-15",
    summary: "A technical reference on cyber and information security in the U.S. defense industrial base, covering contractor risk, regulatory obligations, espionage pressure, and the mitigation stack around NIST 800-171 and CMMC.",
    title: "Holding the Line — Cyber & Information Security of the U.S. Defense Industrial Base"
  },
  {
    path: "blog-articles/philosophy/libet-free-will.html",
    publishedAt: "2026-06-15",
    summary: "A technical history of Benjamin Libet's challenge to free will, covering the readiness potential, the 1983 experiment, later critiques, and the modern reinterpretations that reopened the debate.",
    title: "The Half-Second Gap — Libet, the Readiness Potential, and the Fight Over Free Will"
  },
  {
    path: "blog-articles/security/critical-infrastructure/nuclear-cyber-security.html",
    publishedAt: "2026-06-13",
    summary: "A technical examination of cyber and information security in the U.S. nuclear sector, covering reactor-adjacent industrial systems, cross-sector cascade risk, regulation, and layered engineering defenses.",
    title: "Defending the Atom: Cyber and Information Security in the U.S. Nuclear Sector"
  },
  {
    path: "blog-articles/physics/cosmology/dark-energy-accelerating-universe.html",
    publishedAt: "2026-06-13",
    summary: "A physics-focused history of cosmic acceleration, tracing the 1998 supernova evidence for dark energy, the Lambda-CDM model, competing explanations, and the unresolved questions behind an expanding universe that speeds up.",
    title: "The Universe That Refused to Slow Down — Dark Energy and Cosmic Acceleration"
  },
  {
    path: "blog-articles/security/critical-infrastructure/hph-cybersecurity.html",
    publishedAt: "2026-06-13",
    summary: "A technical reference on cyber and information security in the U.S. healthcare and public health sector, focused on clinical technology, patient-safety risk, sector interdependence, and practical defensive controls.",
    title: "Cyber Safety Is Patient Safety — Security in the U.S. Healthcare & Public Health Sector"
  },
  {
    path: "blog-articles/security/critical-infrastructure/financial-sector-cybersecurity.html",
    publishedAt: "2026-06-13",
    summary: "A technical brief on cyber and information security in the U.S. financial sector, covering payments infrastructure, systemic interdependence, regulatory pressure, resilience engineering, and collective defense.",
    title: "Securing the Ledger — Cyber and Information Security in the U.S. Financial Sector"
  },
  {
    path: "blog-articles/physics/many-worlds-interpretation.html",
    publishedAt: "2026-06-13",
    summary: "A technical history of Everett's many-worlds interpretation of quantum mechanics, covering relative states, decoherence, measurement, controversy, and the implications of taking the Schrodinger equation literally.",
    title: "The Many-Worlds Interpretation — Everett's Heresy"
  },
  {
    path: "blog-articles/security/critical-infrastructure/transportation-cyber-security.html",
    publishedAt: "2026-06-13",
    summary: "A technical examination of cyber and information security in the U.S. transportation sector, covering cyber-physical exposure, national interdependencies, threat scenarios, and the frameworks shaping sector defense.",
    title: "The Lifeline That Everything Rides On — Cyber and Information Security in the U.S. Transportation Sector"
  },
  {
    path: "blog-articles/security/critical-infrastructure/water-cyber.html",
    publishedAt: "2026-06-12",
    summary: "A technical and policy-focused analysis of cyber and information security in the U.S. water and wastewater sector, covering ICS exposure, weak segmentation, incident history, governance gaps, and practical defensive priorities.",
    title: "The Renegade Cursor: Cyber and Information Security in the U.S. Water and Wastewater Sector"
  },
  {
    path: "blog-articles/security/critical-infrastructure/energy-sector-cybersecurity.html",
    publishedAt: "2026-06-12",
    summary: "A deep dive into cybersecurity in the U.S. energy sector, covering OT and IT convergence, grid risk, ransomware, supply chain compromise, regulatory pressure, and the physical consequences of digital failure.",
    title: "When Code Becomes Kinetic — Cyber & Information Security in the U.S. Energy Sector"
  },
  {
    path: "blog-articles/math/continuum-hypothesis.html",
    publishedAt: "2026-06-12",
    summary: "A mathematical and philosophical treatment of the continuum hypothesis, covering countability, cardinality, Godel and Cohen, independence from ZFC, and what undecidability means for the foundations of mathematics.",
    title: "The Silence of the Continuum: Independence of the Continuum Hypothesis"
  },
  {
    path: "blog-articles/security/zero-click-attacks.html",
    publishedAt: "2026-06-12",
    summary: "A security deep dive into zero-click exploitation, covering parser bugs, messaging surfaces, exploit chains, spyware tradecraft, mobile attack paths, and the defensive limits of modern platform hardening.",
    title: "Zero-Click: The Architecture of Interaction-Free Exploitation"
  },
  {
    path: "blog-articles/philosophy/the-nature-of-the-crime.html",
    publishedAt: "2026-06-12",
    summary: "A forensic and philosophical essay on the nature of crime, examining cognitive weakness, impulse, self-deception, social context, and the psychological structure behind harmful human behavior.",
    title: "The Nature of the Crime — A Forensic Typology of Human Cognitive Weakness"
  },
  {
    path: "blog-articles/security/side-channel/timing-attacks.html",
    publishedAt: "2026-06-11",
    summary: "A technical deep dive into timing side channels, covering constant-time failures, remote and local measurement models, classic cryptographic breaks, microarchitectural leakage, and defensive design patterns.",
    title: "Timing Attacks: The Clock as Cryptanalyst"
  },
  {
    path: "blog-articles/security/side-channel/power-analysis-attacks.html",
    publishedAt: "2026-06-11",
    summary: "A field guide to power analysis attacks, covering simple and differential power analysis, leakage models, trace collection, key extraction workflows, countermeasures, and hardware-security tradeoffs.",
    title: "Power Analysis Attacks: Extracting Secrets from Silicon"
  },
  {
    path: "blog-articles/mobile/android/mobile-device-vulnerabilities.html",
    publishedAt: "2026-06-11",
    summary: "A technical reference on mobile device vulnerabilities, covering rooting and jailbreaking, outdated operating systems, radio-interface attacks, risky apps, and data-protection failures across modern phones.",
    title: "Mobile Device Vulnerabilities — A Field Guide to the Modern Handset Threat Model"
  },
  {
    path: "blog-articles/security/pentesting/windows-legacy-security.html",
    publishedAt: "2026-06-10",
    summary: "A security and penetration-testing guide to legacy Windows systems in critical infrastructure, covering end-of-life risk, common exploit paths, segmentation, compensating controls, and modernization tradeoffs.",
    title: "Dead Code Walking: Security and Penetration Testing of Legacy Windows Systems in Critical Infrastructure"
  },
  {
    path: "blog-articles/programming-languages/cobol.html",
    publishedAt: "2026-06-10",
    summary: "A technical survey of COBOL covering its origins, language model, strengths in business processing, modernization pressure, tooling, mainframe reality, and why it still runs critical systems.",
    title: "COBOL: The Language That Runs the World — A Technical Survey"
  },
  {
    path: "blog-articles/competitive-programming/advanced-graph-problems.html",
    publishedAt: "2026-06-10",
    summary: "A competitive programming field guide to advanced graph problems, including shortest paths, minimum spanning trees, constrained routing, bottleneck paths, Eulerian tours, and implementation pitfalls.",
    title: "Advanced Graph Problems — A Competitive Programming Field Guide"
  },
  {
    path: "blog-articles/swe/cache-invalidation.html",
    publishedAt: "2026-06-10",
    summary: "A deep dive into cache invalidation across CPUs, distributed systems, CDNs, and application stacks, covering coherence, consistency, TTLs, event-driven invalidation, and failure modes.",
    title: "Cache Invalidation: The Problem That Ate Computer Science"
  },
  {
    path: "blog-articles/security/its-always-dns.html",
    publishedAt: "2026-06-10",
    summary: "A technical guide to DNS failure modes, history, and security, covering recursive resolution, delegation, caching behavior, outages, poisoning, hijacking, and defensive operations.",
    title: "It's Always DNS — Domain Name System Failure Modes, History, and Security"
  },
  {
    path: "blog-articles/operating-systems/printer-troubleshooting.html",
    publishedAt: "2026-06-10",
    summary: "A technical printer troubleshooting reference covering print paths, drivers, spoolers, network queues, laser and inkjet hardware faults, maintenance, and field diagnostics.",
    title: "Printer Troubleshooting: A Technical Reference — TechOps Series"
  },
  {
    path: "blog-articles/networks/ping.html",
    publishedAt: "2026-06-09",
    summary: "A practical guide to advanced ping usage, covering controlled probes, IPv4 and IPv6 selection, path MTU testing, source interfaces, TTL, QoS markings, Windows options, and troubleshooting playbooks.",
    title: "Advanced Use of the Ping Utility: Options, Examples, and Troubleshooting Scenarios"
  },
  {
    path: "blog-articles/programming-languages/cpp.html",
    publishedAt: "2026-06-09",
    summary: "A technical deep dive into C++ covering language evolution, performance, memory management, templates, tooling, libraries, safety tradeoffs, and where C++ still matters.",
    title: "C++: The Enduring Colossus — A Technical Deep Dive"
  },
  {
    path: "blog-articles/competitive-programming/graph-problems.html",
    publishedAt: "2026-06-09",
    summary: "Seven foundational graph problems with reusable DFS and BFS patterns, covering grids, islands, rotting oranges, water flow, clone graph, course scheduling, and word ladders across six languages.",
    title: "Every Grid Is a Graph — Seven Foundational Graph Problems"
  },
  {
    path: "blog-articles/security/supply-chain-vulnerabilities.html",
    publishedAt: "2026-06-08",
    summary: "A technical reference on software and hardware supply chain risk, covering malicious updates, dependency confusion, vendor access, CI/CD compromise, code signing, SBOMs, SLSA, and defensive governance.",
    title: "Supply Chain Vulnerabilities: Attack Vectors, Threat Actors, and Defence Strategies"
  },
  {
    path: "blog-articles/physics/impossibility.html",
    publishedAt: "2026-06-07",
    summary: "A philosophical and technical essay on impossibility claims across logic, physics, computation, engineering, and the limits of what human systems can prove or achieve.",
    title: "Impossibility: Logic, Physics, Computation, and the Limits of Human Claims"
  },
  {
    path: "blog-articles/cloud/multicloud/cloud-vulnerabilities.html",
    publishedAt: "2026-06-07",
    summary: "A technical deep dive into cloud-specific vulnerability patterns, including identity failures, metadata exposure, storage mistakes, network boundaries, supply chains, and shared-responsibility gaps.",
    title: "Cloud-Specific Vulnerabilities: A Technical Deep Dive"
  },
  {
    path: "blog-articles/security/app-vulns.html",
    publishedAt: "2026-06-07",
    summary: "A comprehensive application-security reference covering injection, XSS, broken access control, authentication flaws, deserialization, SSRF, dependency risk, and defensive testing.",
    title: "Application Vulnerabilities: A Comprehensive Technical Reference"
  },
  {
    path: "blog-articles/networks/curl-reference.html",
    publishedAt: "2026-06-07",
    summary: "A practical curl reference covering options, request construction, authentication, uploads, debugging, redirects, TLS behavior, scripting patterns, and command-line examples.",
    title: "curl Reference — Options, Internals & Examples"
  },
  {
    path: "blog-articles/security/net_troubleshooting_tools.html",
    publishedAt: "2026-06-07",
    summary: "A networking troubleshooting guide covering diagnostic method, packet paths, DNS, routing, latency, throughput, packet capture, and common command-line tools.",
    title: "Networking Troubleshooting Fundamentals: Tools, Methods, and Field Examples"
  },
  {
    path: "blog-articles/hardware/hardware-installation-best-practices.html",
    publishedAt: "2026-06-06",
    summary: "A field guide to hardware installation practices, covering planning, ESD control, component handling, cabling, verification, diagnostics, documentation, and operational handoff.",
    title: "Hardware Installation Best Practices — A Field Guide for Engineers & Technicians"
  },
  {
    path: "blog-articles/hardware/storage-devices.html",
    publishedAt: "2026-06-06",
    summary: "A technical field guide to storage devices, covering HDDs, SSDs, flash memory, interfaces, performance characteristics, reliability, filesystems, and selection tradeoffs.",
    title: "Inside the Machine: A Technical Field Guide to Storage Devices"
  },
  {
    path: "blog-articles/hardware/cpu-fundamentals.html",
    publishedAt: "2026-06-06",
    summary: "A technical guide to modern CPUs, covering cores, threads, cache, sockets, thermals, integrated graphics, firmware, installation, performance tuning, and troubleshooting.",
    title: "Inside the Machine: A Technical Guide to Modern CPUs"
  },
  {
    path: "blog-articles/hardware/ram.html",
    publishedAt: "2026-06-06",
    summary: "A complete technical guide to RAM, covering DDR generations, timings, channels, capacity planning, ECC, installation, overclocking profiles, diagnostics, and compatibility.",
    title: "RAM (Memory): A Complete Technical Guide"
  },
  {
    path: "blog-articles/spring/spring-cache.html",
    publishedAt: "2026-06-06",
    summary: "A Spring caching field guide covering Caffeine, Redis, cache annotations, invalidation strategies, latency tradeoffs, event-driven updates, and production cache design.",
    title: "The Heat Map of Latency — A Field Guide to Spring Cache, Caffeine, Redis & Event-Driven Invalidation"
  },
  {
    path: "blog-articles/swe/complexity-classes.html",
    publishedAt: "2026-06-05",
    summary: "A guide to computational complexity classes, covering P, NP, NP-completeness, reductions, hardness, verification, open problems, and the frontier of tractability.",
    title: "The Architecture of Hardness — P, NP, and the Frontier of Computation"
  },
  {
    path: "blog-articles/security/memory-unsafe-c-cpp.html",
    publishedAt: "2026-06-05",
    summary: "A security-focused article on memory-unsafe C and C++ failure modes, including buffer overflows, use-after-free, null dereferences, data races, and mitigation strategies.",
    title: "Memory Unsafe — Buffer Overflows, Use-After-Free, Null Dereferences & Data Races in C/C++"
  },
  {
    path: "blog-articles/cyber-physical-systems/systems-engineering-methodologies.html",
    publishedAt: "2026-06-05",
    summary: "A systems engineering guide to disciplined practice, covering lifecycle models, MBSE, V-model reasoning, requirements, verification, validation, trade studies, and program governance.",
    title: "Engineering the Whole — Systems Engineering: Methodologies, Frameworks & the Architecture of Disciplined Practice"
  },
  {
    path: "blog-articles/swe/system-reliability-patterns.html",
    publishedAt: "2026-06-05",
    summary: "A reliability engineering reference on timeouts, retries, circuit breakers, bulkheads, rate limits, graceful degradation, idempotency, observability, and recovery patterns.",
    title: "System Reliability Patterns — A Practitioner's Reference"
  },
  {
    path: "blog-articles/spring/spring-cloud-devops.html",
    publishedAt: "2026-06-05",
    summary: "A cloud-native Spring operations guide covering microservice deployment, configuration, containers, Kubernetes, service discovery, CI/CD, observability, resilience, and delivery tradeoffs.",
    title: "From Code to Cluster: Deploying Spring Microservices in the Cloud-Native Era"
  },
  {
    path: "blog-articles/security/secure-architecture.html",
    publishedAt: "2026-06-05",
    summary: "A secure architecture field manual covering threat modeling, identity boundaries, segmentation, secrets, encryption, logging, hardening, resilience, and governance for defended enterprises.",
    title: "Secure Architecture — A Field Manual for the Defended Enterprise"
  },
  {
    path: "blog-articles/programming-languages/rust-programming-language.html",
    publishedAt: "2026-06-05",
    summary: "A technical portrait of Rust, explaining ownership, borrowing, lifetimes, traits, async, unsafe code, tooling, ecosystem growth, and its role in modern systems programming.",
    title: "Rust: The Language That Rewrote Systems Programming"
  },
  {
    path: "blog-articles/physics/rlc-circuit-equation.html",
    publishedAt: "2026-06-05",
    summary: "A long-form technical treatment of the series RLC differential equation, covering derivation, damping regimes, resonance, physical intuition, applications, tools, and code.",
    title: "The RLC Circuit Equation — The Grammar of Linear Dynamics"
  },
  {
    path: "blog-articles/security/pentesting/ot-ics-scada-pentesting.html",
    publishedAt: "2026-06-05",
    summary: "An availability-first review of authorized OT, ICS, and SCADA penetration testing, covering safety constraints, passive discovery, protocol risk, segmentation, reporting, and governance.",
    title: "Penetration Testing OT, ICS & SCADA — A Field Review"
  },
  {
    path: "blog-articles/competitive-programming/interval-problems-playbook.html",
    publishedAt: "2026-06-05",
    summary: "A competitive programming playbook for interval problems, covering sorting, sweeping, merging, meeting rooms, stabbing queries, heap patterns, proofs, and multilingual implementations.",
    title: "The Interval Playbook — Sorting, Sweeping & Stabbing"
  },
  {
    path: "blog-articles/competitive-programming/greedy-competitive-programming.html",
    publishedAt: "2026-06-05",
    summary: "A rigorous guide to greedy algorithms in competitive programming, covering local-choice proofs, exchange arguments, Jump Game, Gas Station, Partition Labels, and interval scheduling.",
    title: "The Greedy Contract — A Field Guide to Greedy Algorithms for Competitive Programming"
  },
  {
    path: "blog-articles/swe/django-architecture-scaling.html",
    publishedAt: "2026-06-05",
    summary: "A Django scaling handbook covering project structure, data access, caching, async work, deployment topology, database pressure, observability, security, and operational growth.",
    title: "Django Architecture & Scaling — Engineering Handbook"
  },
  {
    path: "blog-articles/cloud/devsecops-engineer.html",
    publishedAt: "2026-06-05",
    summary: "A role-focused guide to DevSecOps engineering, covering secure pipelines, SAST, DAST, dependency scanning, IaC controls, policy as code, cloud security, and incident feedback.",
    title: "The DevSecOps Engineer: Automating Security Into the Pipeline"
  },
  {
    path: "blog-articles/angular/angular-security-testing.html",
    publishedAt: "2026-06-05",
    summary: "A practical Angular security testing guide covering static analysis, dependency review, XSS prevention, auth flows, CSP, dynamic testing, penetration testing, and CI guardrails.",
    title: "Security Testing for Angular — Static Analysis, Dynamic Testing & Penetration Testing"
  },
  {
    path: "blog-articles/ai/ai-cannot-compensate-for-natural-stupidity.html",
    publishedAt: "2026-06-05",
    summary: "An essay on the problems computation does not solve by itself: weak judgment, biological limits, deception, scarcity, incentives, social failure, and the continued need for agency.",
    title: "Artificial Intelligence Cannot Compensate for Natural Stupidity"
  },
  {
    path: "blog-articles/competitive-programming/2d-dynamic-programming.html",
    publishedAt: "2026-06-05",
    summary: "A competitive programming field guide to two-dimensional dynamic programming, covering grids, subsequences, edit distance, paths, knapsack variants, state transitions, and table design.",
    title: "The Matrix Fills Itself — A Field Guide to 2D Dynamic Programming"
  },
  {
    path: "blog-articles/security/critical-infrastructure/automotive-cybersecurity.html",
    publishedAt: "2026-06-05",
    summary: "A technical reference on automotive cybersecurity covering vehicle E/E architecture, CAN buses, ECUs, telematics, autonomous systems, firmware analysis, in-vehicle attacks, secure boot, and OTA update security.",
    title: "Automotive Cybersecurity: A Field Reference for the Connected Car"
  },
  {
    path: "blog-articles/security/the-map-is-not-the-territory.html",
    publishedAt: "2026-06-03",
    summary: "A philosophical and security-minded essay on abstraction failure, threat models, formal systems, machine learning, and why engineered models never perfectly capture reality.",
    title: "The Map Is Not the Territory — Why Every Engineered System Can Be Hacked"
  },
  {
    path: "blog-articles/competitive-programming/stacks-in-competitive-programming.html",
    publishedAt: "2026-06-03",
    summary: "A competitive programming guide to stack-based reasoning, covering deferred resolution, monotonic stacks, delimiter matching, expression parsing, amortized analysis, and common implementation traps.",
    title: "The Stack — Deferred Resolution & Monotonic Frontiers in Competitive Programming"
  },
  {
    path: "blog-articles/security/privilege-separation.html",
    publishedAt: "2026-06-03",
    summary: "A systems-security deep dive into privilege separation, covering least privilege, Unix users, capabilities, MAC, seccomp, pledge, unveil, microkernels, containers, and sandbox design.",
    title: "The Architecture of Trust: Privilege Separation in Modern Systems"
  },
  {
    path: "blog-articles/physics/models-of-reality.html",
    publishedAt: "2026-06-03",
    summary: "A wide-ranging taxonomy of reality models, from metaphysics and scientific laws to simulations, statistics, machine learning, causal models, and the limits of representation.",
    title: "Models of Reality — From A Priori Metaphysics to Machine Learning"
  },
  {
    path: "blog-articles/mobile/android/mobile-security-architecture.html",
    publishedAt: "2026-06-03",
    summary: "A technical mobile security architecture survey covering Android, iOS, app sandboxes, secure boot, hardware roots of trust, key storage, exploit chains, and enterprise controls.",
    title: "Phantom Protocol — Mobile Platform Security: A Technical Deep Dive"
  },
  {
    path: "blog-articles/security/dc-infrastructure-security.html",
    publishedAt: "2026-06-03",
    summary: "A data center infrastructure security deep dive spanning physical controls, firmware, BMCs, supply chains, management networks, virtualization, storage, side channels, and operational defense.",
    title: "Data Center Infrastructure Security: A Technical Deep Dive"
  },
  {
    path: "blog-articles/security/nmap/nmap-mainframe-pentesting.html",
    publishedAt: "2026-06-01",
    summary: "A specialized guide to using Nmap in authorized mainframe penetration testing, covering TN3270, service discovery, enumeration restraint, legacy protocols, and operational safety.",
    title: "Green Screen Reconnaissance — Nmap Against the Mainframe"
  },
  {
    path: "blog-articles/cloud/multicloud/nmap-cloud-pentesting.html",
    publishedAt: "2026-06-01",
    summary: "A cloud-focused Nmap penetration testing guide for authorized assessment, covering asset discovery, exposed services, provider boundaries, timing discipline, and reconnaissance workflows.",
    title: "The Mapmaker in the Mist — Nmap for Cloud Penetration Testing"
  },
  {
    path: "blog-articles/web-ui/css-methodologies.html",
    publishedAt: "2026-06-01",
    summary: "A technical guide to CSS at scale, covering Sass, PostCSS, BEM, CSS Modules, CSS-in-JS, cascade layers, scoping, and maintainable stylesheet architecture.",
    title: "CSS at Scale: Methodologies for the Modern Web"
  },
  {
    path: "blog-articles/swe/code-review-best-practices.html",
    publishedAt: "2026-06-01",
    summary: "A practical software engineering guide to code review, covering review goals, reviewer behavior, author preparation, review depth, tooling, culture, and quality outcomes.",
    title: "The Discipline of Peer Review: Code Review Best Practices"
  },
  {
    path: "blog-articles/swe/backend-performance.html",
    publishedAt: "2026-06-01",
    summary: "An expert-level backend performance guide covering caching, APIs, databases, asynchronous systems, scaling, code optimization, observability, networking, security, and performance testing.",
    title: "Backend Performance Engineering: Caching, APIs, Databases, Asynchronism, Scaling, Code, Security, Observability, Networks, and Testing"
  },
  {
    path: "blog-articles/competitive-programming/arrays-and-hashing-cp.html",
    publishedAt: "2026-06-01",
    summary: "A competitive programming guide to arrays and hashing patterns, focused on one-pass maps, frequency counting, complements, grouping, prefix states, and replacing nested loops.",
    title: "Arrays & Hashing — Competitive Programming Patterns"
  },
  {
    path: "blog-articles/competitive-programming/two-pointers.html",
    publishedAt: "2026-06-01",
    summary: "A competitive programming guide to the two-pointers pattern, covering convergence, sliding windows, sorted arrays, linked-list runners, partitioning, and implementation traps.",
    title: "Two Pointers: The Art of Convergence"
  },
  {
    path: "blog-articles/security/trusted-hardware.html",
    publishedAt: "2026-06-01",
    summary: "A technical reference on hardware-rooted trust, covering TPMs, Secure Boot, remote attestation, Intel SGX, AMD SEV, ARM TrustZone, HSMs, side channels, and confidential computing.",
    title: "Foundations of Hardware Trust — TPM, SGX, SEV, TrustZone, HSMs & Confidential Computing"
  },
  {
    path: "blog-articles/security/nmap/nmap-red-team.html",
    publishedAt: "2026-06-01",
    summary: "A red-team-oriented Nmap guide focused on precision scanning, OPSEC tradeoffs, detection-aware reconnaissance, NSE usage, timing controls, and authorized adversary emulation.",
    title: "Nmap for Red Teams — Precision, OPSEC, and the Art of Staying Invisible"
  },
  {
    path: "blog-articles/competitive-programming/1d-dynamic-programming.html",
    publishedAt: "2026-05-31",
    summary: "A competitive programmer's field guide to one-dimensional dynamic programming patterns, from climbing stairs and house robber to coin change, LIS, word break, and recurrence design.",
    title: "Along a Single Axis — A Field Guide to 1-D Dynamic Programming"
  },
  {
    path: "blog-articles/angular/angular-performance.html",
    publishedAt: "2026-05-31",
    summary: "A technical Angular performance guide covering deferrable views, image optimization, zone pollution, slow-computation profiling, hydration, and Core Web Vitals tradeoffs.",
    title: "Performance in Angular: Deferrable Views, Image Optimisation, Zone Pollution, Slow Computations & Hydration"
  },
  {
    path: "blog-articles/angular/animation-angular.html",
    publishedAt: "2026-05-31",
    summary: "A technical guide to animation in Angular, covering transitions, triggers, enter and leave behavior, reusable sequences, complex choreography, and route transitions.",
    title: "Animation in Angular: Transitions, Triggers, Complex Sequences, Reuse, and Route Transitions"
  },
  {
    path: "blog-articles/angular/internationalization-angular.html",
    publishedAt: "2026-05-31",
    summary: "A practical guide to Angular internationalization with @angular/localize, covering locale identifiers, translation extraction, multi-locale builds, and localized application bundles.",
    title: "Comprehensive Internationalization in Angular with @angular/localize"
  },
  {
    path: "blog-articles/security/nmap/nmap-active-directory.html",
    publishedAt: "2026-05-31",
    summary: "A defensive guide to using Nmap for network-layer reconnaissance in Windows domain environments, focused on service discovery, domain exposure, and Active Directory attack surface mapping.",
    title: "Nmap for Active Directory — Network-Layer Reconnaissance of the Windows Domain"
  },
  {
    path: "blog-articles/security/nmap/nmap-advanced.html",
    publishedAt: "2026-05-31",
    summary: "An advanced Nmap deep dive covering scan anatomy, timing, scripting, evasion limits, service fingerprinting, and the engineering details behind reliable network reconnaissance.",
    title: "The Anatomy of a Scan — Nmap at Depth"
  },
  {
    path: "blog-articles/security/nmap/nmap-fundamentals.html",
    publishedAt: "2026-05-31",
    summary: "A foundational guide to ethical host discovery and port scanning with Nmap, covering scan types, service detection, output interpretation, lab setup, and safe operating boundaries.",
    title: "Nmap Fundamentals: Ethical Host Discovery & Port Scanning"
  },
  {
    path: "blog-articles/security/nmap/nmap-ics-ot-pentesting.html",
    publishedAt: "2026-05-31",
    summary: "An availability-first guide to Nmap in ICS and OT penetration testing, explaining fragile devices, passive-first workflows, careful probing, industrial protocols, and safety constraints.",
    title: "Mapping Without Breaking — Nmap in ICS/OT Penetration Testing"
  },
  {
    path: "blog-articles/security/nmap/nmap-reconnaissance-platform.html",
    publishedAt: "2026-05-31",
    summary: "A guide to Nmap as a reconnaissance platform beyond basic SYN scans, covering NSE, service and version detection, output pipelines, and repeatable assessment workflows.",
    title: "Beyond the SYN Scan — Nmap as a Reconnaissance Platform"
  },
  {
    path: "blog-articles/swe/version_control.html",
    publishedAt: "2026-05-29",
    summary: "A comprehensive technical guide to Git fundamentals, repository hosting platforms, and the integrations that connect version control to CI/CD, project management, and team communication.",
    title: "Mastering Modern Version Control: Git & Repository Hosting Services"
  },
  {
    path: "blog-articles/cyber-physical-systems/soft-robotics.html",
    publishedAt: "2026-05-29",
    summary: "A technical field guide to compliant robots, soft actuators, underactuation, sensing, modeling, control, fabrication, and applications in messy physical environments.",
    title: "Soft Robotics: Underactuation, Compliance, Actuation, Sensing, and Control"
  },
  {
    path: "blog-articles/security/sfi.html",
    publishedAt: "2026-05-29",
    summary: "A systems-security deep dive into Software Fault Isolation, from address masking and inline reference monitors to Native Client, WebAssembly, control-flow integrity, and bypasses.",
    title: "The Sandbox in the Same Address Space — Software Fault Isolation"
  },
  {
    path: "blog-articles/swe/rewriting_history_git.html",
    publishedAt: "2026-05-29",
    summary: "A practical guide to reshaping Git history safely, including force-with-lease workflows, autosquash, stacked pull requests, reflog recovery, and repository safety rails.",
    title: "Rewriting History Without Losing Your Team (or Your Mind)"
  },
  {
    path: "blog-articles/security/os-vm-isolation.html",
    publishedAt: "2026-05-29",
    summary: "A field guide to operating-system and virtual-machine isolation, covering address spaces, privilege rings, hypervisors, containers, VM escapes, and microarchitectural side channels.",
    title: "The Walls Between Us — A Field Guide to OS and VM Isolation"
  },
  {
    path: "blog-articles/security/network-observability.html",
    publishedAt: "2026-05-29",
    summary: "A practitioner-oriented survey of network observability, from packet capture and flow telemetry to SNMP, Prometheus, Grafana, commercial platforms, eBPF, and encrypted traffic.",
    title: "The Transparent Wire: A Field Guide to Network Observability"
  },
  {
    path: "blog-articles/ai/mlops.html",
    publishedAt: "2026-05-29",
    summary: "A field guide to MLOps and LLMOps, covering production ML infrastructure, lifecycle automation, CI/CD/CT, model observability, governance, feature stores, and platform tooling.",
    title: "The Operations of Learning — A Field Guide to MLOps"
  },
  {
    path: "blog-articles/security/messaging-security.html",
    publishedAt: "2026-05-29",
    summary: "A cryptographic architecture guide to secure messaging, including threat modeling, the Signal Protocol, Double Ratchet, X3DH, group key agreement, MLS, metadata protection, and key transparency.",
    title: "Messaging Security: Cryptographic Architecture from Signal to MLS"
  },
  {
    path: "blog-articles/programming-languages/csharp.html",
    publishedAt: "2026-05-29",
    summary: "A technical portrait of C#, covering its history, runtime architecture, language design, ecosystem, frameworks, tooling, open-source position, and future direction.",
    title: "C# — The Language of a Generation"
  },
  {
    path: "blog-articles/programming-languages/python/concurrency_python.html",
    publishedAt: "2026-05-29",
    summary: "A technical guide to Python concurrency, including the GIL, multithreading, multiprocessing, asyncio, decision tradeoffs, ecosystem tools, and the impact of PEP 703 free-threading.",
    title: "Concurrency in Python: A Comprehensive Technical Guide"
  },
  {
    path: "blog-articles/dotnet/aspnet-orm.html",
    publishedAt: "2026-05-29",
    summary: "A technical guide to data-access choices in ASP.NET Core, comparing Entity Framework Core, Dapper, RepoDB, and NHibernate across architecture, performance, testing, and operations.",
    title: "ASP.NET Core Object-Relational Mapping with Entity Framework Core, Dapper, RepoDB, and NHibernate"
  },
  {
    path: "blog-articles/dotnet/aspnet-core-testing.html",
    publishedAt: "2026-05-29",
    summary: "A field guide to ASP.NET Core testing, from unit tests and assertions through fakes, mocks, integration testing, BDD workflows, and browser-driven end-to-end coverage.",
    title: "The Discipline of Doubt — A Field Guide to Testing in ASP.NET Core"
  },
  {
    path: "blog-articles/privacy/anonymous_comm.html",
    publishedAt: "2026-05-29",
    summary: "An expert guide to anonymous communication systems, covering onion routing, Tor internals, onion services, mix networks, traffic analysis, pluggable transports, and unlinkability limits.",
    title: "Anonymous Communication: Onion Routing, Mix Networks, Traffic Analysis, and the Engineering Limits of Unlinkability"
  },
  {
    path: "blog-articles/dotnet/aspnet-dependency-injection.html",
    publishedAt: "2026-05-28",
    summary: "A technical guide to ASP.NET Core dependency injection, covering built-in service lifetimes, composition roots, Scrutor assembly scanning, decoration, interception, and practical registration patterns.",
    title: "ASP.NET Core Dependency Injection: Lifetimes, Scrutor, and Beyond"
  },
  {
    path: "blog-articles/mobile/android/android-app-components.html",
    publishedAt: "2026-05-23",
    summary: "A technical deep dive into Android's core app model, covering activities, services, broadcast receivers, content providers, intents, manifests, lifecycle behavior, and process boundaries.",
    title: "Android App Components: A Technical Deep Dive"
  },
  {
    path: "blog-articles/networks/control_pyramid.html",
    publishedAt: "2026-05-23",
    summary: "A long-form survey of the industrial control pyramid, from PLC and DCS history to vendor lock-in, industrial protocols, SCADA, OPC UA, and the modernization pressures reshaping plant-floor systems.",
    title: "The Control Pyramid — Vendors, Protocols, and Power on the Plant Floor"
  },
  {
    path: "blog-articles/devops/docker/docker-data-persistence.html",
    publishedAt: "2026-05-23",
    summary: "An infrastructure article on Docker persistence, explaining volumes, bind mounts, tmpfs, storage drivers, CSI, backups, security boundaries, and the operational tradeoffs behind stateful containers.",
    title: "The Persistence Problem — Data Outside the Container"
  },
  {
    path: "blog-articles/programming-languages/go-language.html",
    publishedAt: "2026-05-23",
    summary: "A technical profile of Go's design, history, concurrency model, standard library, cloud-native ecosystem, adoption patterns, and the engineering philosophy behind its deliberate simplicity.",
    title: "The Go Programming Language: Engineering Simplicity at Scale"
  },
  {
    path: "blog-articles/cloud/multicloud/kubernetes-deployment-patterns.html",
    publishedAt: "2026-05-23",
    summary: "A technical reference for Kubernetes deployment patterns, including rolling updates, blue-green releases, canaries, Helm, GitOps, CI/CD integration, rollback strategy, and production tradeoffs.",
    title: "Kubernetes Deployment Patterns — A Technical Reference"
  },
  {
    path: "blog-articles/security/malware-analysis.html",
    publishedAt: "2026-05-23",
    summary: "A defensive field guide to malware analysis, covering static and dynamic techniques, sandboxing, reverse engineering, indicators, YARA, anti-analysis behavior, and machine-learning-based classification.",
    title: "Reverse Engineering the Adversary — A Field Guide to Malware Analysis"
  },
  {
    path: "blog-articles/programming-languages/mojo.html",
    publishedAt: "2026-05-23",
    summary: "A language profile of Mojo, examining its Python-shaped syntax, MLIR foundation, GPU programming goals, performance model, ecosystem status, and the open question of AI infrastructure adoption.",
    title: "Mojo: The Pythonic Language That Wants to Talk to Your GPU"
  },
  {
    path: "blog-articles/ai/autonomous-vehicles.html",
    publishedAt: "2026-05-21",
    summary: "An engineering analysis of why fully autonomous driving still fails at the edge cases that matter, from perception and long-tail uncertainty to embodied reasoning in open-world traffic.",
    title: "The Hardest Robotics Problem on Earth — Why Fully Autonomous Driving Has Resisted Five Decades of Engineering"
  },
  {
    path: "blog-articles/swe/building-developer-communities.html",
    publishedAt: "2026-05-21",
    summary: "A practitioner's field manual on identifying audiences, choosing platforms, drafting governance, and cultivating the conditions in which developer communities actually thrive.",
    title: "The Architecture of Belonging — Building, Managing, and Engaging Developer Communities"
  },
  {
    path: "blog-articles/ai/data-quality.html",
    publishedAt: "2026-05-21",
    summary: "A comprehensive examination of what makes data fit for purpose, from the roots of quality management through dimensions, tools, governance frameworks, and operational practice.",
    title: "Data Quality: Foundations, Dimensions, and Practice"
  },
  {
    path: "blog-articles/ai/efficient-edge-ai.html",
    publishedAt: "2026-05-21",
    summary: "A technical essay on the shift from cloud-centralized AI toward on-device and edge intelligence, driven by latency, bandwidth, privacy, and deployment economics.",
    title: "Efficient & Edge AI — From Cloud Centralization to Intelligence at the Edge"
  },
  {
    path: "blog-articles/ai/vibe-coding-risk-framework.html",
    publishedAt: "2026-05-21",
    summary: "A risk-management framework for AI-assisted software development, focused on distinguishing productive low-stakes use from the cases where governance, ownership, and controls are non-negotiable.",
    title: "A Risk Management Framework for Vibe Coding"
  },
  {
    path: "blog-articles/security/wireless-networking.html",
    publishedAt: "2026-05-21",
    summary: "A field manual for wireless networking, covering radio fundamentals, standards, deployment craft, and the security posture required to operate on a shared and physically constrained medium.",
    title: "The Invisible Wire — A Field Manual for Wireless Networking"
  },
  {
    path: "blog-articles/security/api-authentication.html",
    publishedAt: "2026-05-19",
    summary: "A technical guide to API authentication, covering identity, API keys, bearer tokens, JWT, OAuth 2.0, mutual TLS, session design, and the tradeoffs behind each approach.",
    title: "Proof of Identity — A Technical Guide to API Authentication"
  },
  {
    path: "blog-articles/competitive-programming/bit-manipulation.html",
    publishedAt: "2026-05-19",
    summary: "A competitive programmer's field guide to bitwise thinking, including masks, XOR patterns, popcount, range tricks, and the problem-solving habits that make bit manipulation useful.",
    title: "Thinking in Bits — A Competitive Programmer's Field Guide"
  },
  {
    path: "blog-articles/engineering/error-prevention-high-stakes.html",
    publishedAt: "2026-05-19",
    summary: "A long-form essay on error prevention in high-stakes systems, from high-reliability organizations and Swiss-cheese defenses to software failures, drift, and safety culture.",
    title: "When Failure Is Not an Option — The Science of Averting Catastrophe"
  },
  {
    path: "blog-articles/veganism/Farm_Bill_2026.html",
    publishedAt: "2026-05-19",
    summary: "An analysis of the 2026 Farm Bill, focusing on subsidies, SNAP, climate politics, animal welfare, and the legislative struggle over food and agricultural power.",
    title: "The 2026 Farm Bill: A High-Stakes Battle Over Food, Farming, and Welfare"
  },
  {
    path: "blog-articles/web-ui/frontend-performance.html",
    publishedAt: "2026-05-19",
    summary: "A practitioner's guide to frontend performance, spanning rendering internals, Core Web Vitals, bottlenecks, optimization tactics, tooling, and performance budgets.",
    title: "The Performance Ledger — A Practitioner's Guide to Frontend Speed"
  },
  {
    path: "blog-articles/security/purple-teamer-role.html",
    publishedAt: "2026-05-19",
    summary: "A role profile of the purple teamer, examining how offensive and defensive security are fused into collaborative validation, detection tuning, and continuous improvement.",
    title: "The Purple Teamer: Adversary Empathy at the Heart of Modern Defence"
  },
  {
    path: "blog-articles/cloud/kubernetes/service-mesh.html",
    publishedAt: "2026-05-19",
    summary: "A technical deep dive into service meshes, including sidecars, control planes, mTLS, observability, routing policy, operational tradeoffs, and mesh implementation choices.",
    title: "The Service Mesh — An Infrastructure Layer for the Age of Microservices"
  },
  {
    path: "blog-articles/swe/system-design-interview-prep.html",
    publishedAt: "2026-05-19",
    summary: "A practical system design interview guide covering requirements, scale estimation, tradeoffs, bottlenecks, architecture communication, and common application patterns.",
    title: "System Design Interview Preparation: Requirements, Scale, Tradeoffs, and Common Architectures"
  },
  {
    path: "blog-articles/programming-languages/lua-programming-language.html",
    publishedAt: "2026-05-17",
    summary: "A technical portrait of Lua, examining its embedded-language design, unusual influence, and the engineering reasons it quietly powers games, servers, tools, and scripting-heavy systems.",
    title: "Lua: The Language That Hides in Plain Sight"
  },
  {
    path: "blog-articles/security/cyber-defense-forensics-analyst.html",
    publishedAt: "2026-05-17",
    summary: "A role profile of the cyber defense forensics analyst, covering evidence handling, incident reconstruction, host and disk analysis, reporting, and the place of forensics in modern security operations.",
    title: "Cyber Defense Forensics Analyst"
  },
  {
    path: "blog-articles/veganism/vgn-pressure-campaigns.html",
    publishedAt: "2026-05-17",
    summary: "A strategic analysis of vegan pressure campaigns, focusing on escalation, leverage, corporate and institutional targets, movement discipline, and the conditions under which pressure tactics work.",
    title: "The Art and Science of the Pressure Campaign"
  },
  {
    path: "blog-articles/security/threat-hunter-role.html",
    publishedAt: "2026-05-16",
    summary: "A technical role guide to threat hunting, covering investigative workflows, detection strategy, threat intelligence use, tooling, and the organizational function of proactive adversary pursuit.",
    title: "The Threat Hunter: Proactive Pursuit in the Age of Advanced Adversaries"
  },
  {
    path: "blog-articles/programming-languages/swift-programming-language.html",
    publishedAt: "2026-05-16",
    summary: "A comprehensive technical portrait of Swift, tracing its design philosophy, language evolution, performance model, ecosystem position, and growing reach beyond Apple platforms.",
    title: "Swift: Safe, Fast, and Expressive by Design"
  },
  {
    path: "blog-articles/swe/senior-engineer-thinking.html",
    publishedAt: "2026-05-16",
    summary: "A practical essay on senior engineer judgment across architecture, tradeoffs, scalability, maintainability, leadership, mentoring, and build-vs-buy decision-making.",
    title: "Senior Engineer Thinking: Architecture, Tradeoffs, Growth, and Technical Leadership"
  },
  {
    path: "blog-articles/security/red-teamer-infosec.html",
    publishedAt: "2026-05-16",
    summary: "An inside look at professional red teaming, including adversary emulation, offensive methodology, tooling, credentials, and how red teams test whether security defenses truly hold.",
    title: "The Red Teamer: Thinking Like the Adversary"
  },
  {
    path: "blog-articles/ai/mcp.html",
    publishedAt: "2026-05-16",
    summary: "A deep technical review of the Model Context Protocol, covering its architecture, deployment patterns, security risks, ecosystem evolution, and why it matters for modern AI agents.",
    title: "Model Context Protocol: Architecture, Deployment, and the Agentic Future"
  },
  {
    path: "blog-articles/philosophy/info-access-debate.html",
    publishedAt: "2026-05-16",
    summary: "A historical and economic analysis of the access-to-knowledge debate, from open access and scholarly publishing to shadow libraries and new community-owned information commons.",
    title: "Information Wants to Be Free… Or Should It?"
  },
  {
    path: "blog-articles/cyber-physical-systems/embedded-firmware-layer.html",
    publishedAt: "2026-05-16",
    summary: "A systems-level survey of the embedded software and firmware layer in cyber-physical systems, from bare-metal programming and RTOS design to embedded Linux and secure boot.",
    title: "The Embedded Software & Firmware Layer"
  },
  {
    path: "blog-articles/networks/edge-computing-layer.html",
    publishedAt: "2026-05-16",
    summary: "A technical guide to the edge computing layer of cyber-physical systems, focusing on local processing, protocol translation, resilience, orchestration, and real-time operational constraints.",
    title: "The Edge Computing Layer of Cyber-Physical Systems"
  },
  {
    path: "blog-articles/networks/device-drivers-cps.html",
    publishedAt: "2026-05-16",
    summary: "A technical survey of device drivers and hardware interfaces in cyber-physical systems, spanning bus protocols, driver architecture, and the tradeoffs behind hardware-software integration.",
    title: "Device Drivers & Hardware Interfaces"
  },
  {
    path: "blog-articles/spring/spring-testing-article.html",
    publishedAt: "2026-05-14",
    summary: "A practical technical guide to testing Spring applications across unit, slice, integration, security, persistence, and Testcontainers-based workflows.",
    title: "Testing Spring Applications: A Comprehensive Technical Guide"
  },
  {
    path: "blog-articles/cyber-physical-systems/signal-conditioning-hardware.html",
    publishedAt: "2026-05-14",
    summary: "A hardware-focused deep dive into amplification, filtering, isolation, bridge circuits, ADC interfacing, and the analog front-end techniques that turn noisy measurements into usable data.",
    title: "Signal Conditioning Hardware — From Raw Noise to Reliable Data"
  },
  {
    path: "blog-articles/ai/planning-reduction-sat-modelchecking.html",
    publishedAt: "2026-05-14",
    summary: "A technical article on automated planning by reduction, explaining how SAT encodings, SATplan, bounded horizons, and model-checking ideas solve planning problems.",
    title: "Automated Planning by Reduction: SAT and Model Checking"
  },
  {
    path: "blog-articles/competitive-programming/math-geometry-competitive-programming.html",
    publishedAt: "2026-05-14",
    summary: "A competitive programming guide to geometric reasoning, numeric techniques, line and polygon operations, and the mathematical patterns that show up in contest problems.",
    title: "Math & Geometry in Competitive Programming"
  },
  {
    path: "blog-articles/programming-languages/java/java-build-tools.html",
    publishedAt: "2026-05-14",
    summary: "A technical deep dive into Java build tools, covering Maven, Gradle, Ant, dependency management, build lifecycles, and the trade-offs between ecosystem approaches.",
    title: "Java Build Tools: A Technical Deep Dive"
  },
  {
    path: "blog-articles/veganism/entertainment-sport-spectacle.html",
    publishedAt: "2026-05-14",
    summary: "An analysis of how animals are used in entertainment, sport, and public spectacle, with attention to cultural normalization, welfare rhetoric, and structural harm.",
    title: "The Spectacle of Suffering: Animals in Entertainment, Sport, and Display"
  },
  {
    path: "blog-articles/cyber-physical-systems/embedded-compute-layer.html",
    publishedAt: "2026-05-14",
    summary: "A systems-level look at embedded compute platforms, covering MCUs, MPUs, memory, real-time constraints, sensor interfaces, and the processing layer behind connected devices.",
    title: "The Embedded Compute Layer: The Brain Behind the Sensor"
  },
  {
    path: "blog-articles/cyber-physical-systems/cps-physical-layer.html",
    publishedAt: "2026-05-14",
    summary: "A technical article on the physical layer of cyber-physical systems, connecting sensors, actuators, transducers, timing, and real-world signal behavior to higher-level system design.",
    title: "The Physical Layer of Cyber-Physical Systems"
  },
  {
    path: "blog-articles/ai/ai-model-vulnerabilities.html",
    publishedAt: "2026-05-14",
    summary: "A field guide to AI model vulnerabilities, covering prompt injection, jailbreaks, data leakage, tool abuse, adversarial behavior, and practical red-team thinking for model security.",
    title: "Model Vulnerabilities: An AI Red Teamer's Field Guide"
  },
  {
    path: "blog-articles/veganism/animal-research-science-education.html",
    publishedAt: "2026-05-14",
    summary: "An analysis of animal use in biomedical research, product testing, and education, examining scientific claims, institutional incentives, ethics, and alternatives.",
    title: "The Scientific Use of Animals: Biomedical Research, Testing, and Education"
  },
  {
    path: "blog-articles/veganism/humane-ethical-small-scale-animal-use.html",
    publishedAt: "2026-05-11",
    summary: "A critical analysis of welfare branding, humanewashing, and small-scale animal use, arguing that 'humane' and 'ethical' framing relieves moral pressure without changing the underlying structure of exploitation.",
    title: "The Moral Escape Valve: \"Humane,\" \"Ethical,\" and Small-Scale Animal Use"
  },
  {
    path: "blog-articles/security/api-security-best-practices.html",
    publishedAt: "2026-05-10",
    summary: "A technical reference on API security covering the OWASP API Top 10, authentication, JWT, OAuth 2.0, access control, input validation, rate limiting, and runtime monitoring.",
    title: "API Security Best Practices — A Technical Reference"
  },
  {
    path: "blog-articles/physics/newtons_second_law_dynamics.html",
    publishedAt: "2026-05-10",
    summary: "A dynamics-focused technical article on Newton's second law for particles and systems, connecting force balances, coordinate frames, free-body diagrams, and structural dynamics formulations.",
    title: "Newton's Second Law for a Particle & System — The Cornerstone Equation of Dynamics"
  },
  {
    path: "blog-articles/ai/drl-humanoid-robotics.html",
    publishedAt: "2026-05-10",
    summary: "A technical review of deep reinforcement learning for humanoid robotics, covering actor-critic methods, sim-to-real transfer, locomotion, manipulation, and emerging embodied AI paradigms.",
    title: "Deep Reinforcement Learning for Humanoid Robotics"
  },
  {
    path: "blog-articles/ai/causal_ai.html",
    publishedAt: "2026-05-10",
    summary: "A technical essay on causal AI, tracing the shift from correlational machine learning toward structural causal models, interventions, counterfactuals, and mechanism-aware intelligence.",
    title: "Causal AI: From Association to Mechanism"
  },
  {
    path: "blog-articles/security/side-channel/cache-timing-attacks.html",
    publishedAt: "2026-05-10",
    summary: "A technical deep dive into cache timing attacks, covering CPU cache architecture, Prime+Probe and Flush+Reload techniques, Spectre and Meltdown, and defense strategies across hardware and software.",
    title: "Cache Timing Attacks: A Technical Deep Dive"
  },
  {
    path: "blog-articles/veganism/hidden-animal-ingredients.html",
    publishedAt: "2026-05-10",
    summary: "A reference guide to hidden animal-derived ingredients in food, pharmaceuticals, cosmetics, and consumer goods, with labeling pitfalls and activist strategy implications.",
    title: "Animal Ingredients Hidden in Plain Sight"
  },
  {
    path: "blog-articles/ai/action-model-learning.html",
    publishedAt: "2026-05-08",
    summary: "A technical survey of action model learning in automated planning, covering STRIPS and PDDL model induction, observability constraints, symbolic and neural methods, and open research challenges.",
    title: "Action Model Learning in Automated Planning"
  },
  {
    path: "blog-articles/ai/explainable-ai-lime-shap.html",
    publishedAt: "2026-05-08",
    summary: "A technical deep dive into LIME and SHAP, covering local explanation methods, Shapley-value foundations, implementation trade-offs, failure modes, and regulated use cases.",
    title: "Explainable AI: LIME & SHAP — A Technical Deep Dive"
  },
  {
    path: "blog-articles/veganism/insects-and-small-animals.html",
    publishedAt: "2026-05-08",
    summary: "An ethics-focused examination of insect sentience, small-animal exploitation, pest control, and how vegan advocacy should reason about trillions of overlooked animals.",
    title: "The Overlooked Trillions: Insects, Small Animals, and the Frontiers of Vegan Ethics"
  },
  {
    path: "blog-articles/ai/automated-planning.html",
    publishedAt: "2026-05-07",
    summary: "A technical survey of classical AI planning and scheduling, covering state-space search, regression, partial-order planning, STRIPS, PDDL, and modern research directions.",
    title: "Automated Planning and Scheduling Algorithms"
  },
  {
    path: "blog-articles/privacy/digital-privacy-levels.html",
    publishedAt: "2026-05-07",
    summary: "An editorial guide to four practical privacy levels, from default exposure and basic hygiene to browser compartmentation and targeted-risk protection.",
    title: "The Four Levels of Digital Privacy"
  },
  {
    path: "blog-articles/privacy/digital-privacy-l4-l5.html",
    publishedAt: "2026-05-07",
    summary: "A long-form analysis of high-risk digital privacy practice, covering metadata exposure, hardened endpoints, adversarial environments, and the defensive lessons of Level 4 and Level 5 tradecraft.",
    title: "Hostile Terrain: Digital Privacy at Levels 4 and 5"
  },
  {
    path: "blog-articles/ai/grc-enterprise-ai-data-governance.html",
    publishedAt: "2026-05-06",
    summary: "A long-form analysis of how enterprise GRC models need to adapt for AI, with emphasis on data governance, model accountability, monitoring, and regulatory readiness.",
    title: "GRC for Enterprise AI: Rethinking Data Governance from the Ground Up"
  },
  {
    path: "blog-articles/networks/sdn-ibn-article.html",
    publishedAt: "2026-05-06",
    summary: "A long-form technical survey of software-defined networking and intent-based networking, from control-plane separation and OpenFlow to policy automation and programmable data planes.",
    title: "The Programmable Network: SDN and Intent-Based Networking"
  },
  {
    path: "blog-articles/veganism/market-based-vegan-activism.html",
    publishedAt: "2026-05-06",
    summary: "A strategy essay on venture capital, price parity, procurement, and market-shaping tactics as mechanisms for scaling vegan change beyond persuasion alone.",
    title: "The Market Is the Message: Market-Based Vegan Activism"
  },
  {
    path: "blog-articles/veganism/investigations-exposure-article.html",
    publishedAt: "2026-04-27",
    summary: "A long-form analysis of undercover investigations, whistleblowers, ag-gag laws, and exposure tactics as one of the movement's most effective tools against factory farming secrecy.",
    title: "Eyes Behind the Wall: Investigations and Exposure in Animal Activism"
  },
  {
    path: "blog-articles/veganism/vegan_cultural_change.html",
    publishedAt: "2026-04-26",
    summary: "An essay on narrative, documentary film, identity, norms, language, and religion as the slow but durable machinery of vegan cultural change.",
    title: "The Long Game: How Culture Becomes the Most Powerful Engine of Vegan Change"
  },
  {
    path: "blog-articles/networks/network-layered-models.html",
    publishedAt: "2026-04-26",
    summary: "A long-form history and comparison of the OSI and TCP/IP models, from ARPANET and standards politics to modern cloud and SDN abstractions.",
    title: "The Architecture of Everything: Network Layered Models Explained"
  },
  {
    path: "blog-articles/veganism/vegan-behavioral-interventions.html",
    publishedAt: "2026-04-26",
    summary: "A research synthesis on defaults, nudges, product placement, habits, commitment devices, and framing as behavioral levers for plant-based eating.",
    title: "The Architecture of Choice: Behavioral Science and Plant-Based Eating"
  },
  {
    path: "blog-articles/security/zero-trust-architecture.html",
    publishedAt: "2026-04-26",
    summary: "A long-form analysis of zero trust architecture, from the collapse of perimeter security to identity-centric access control and microsegmentation.",
    title: "The Death of the Moat: Zero Trust and the End of the Perimeter"
  },
  {
    path: "blog-articles/networks/edge-iot-networking.html",
    publishedAt: "2026-04-25",
    summary: "A technical survey of edge and IoT networking, from MQTT's origins and brokered messaging to device-gateway-cloud architecture and current design trade-offs.",
    title: "Edge & IoT Networking Models: The Architecture of the Always-On World"
  },
  {
    path: "blog-articles/veganism/vegan_business_models.html",
    publishedAt: "2026-04-24",
    summary: "A strategy essay on venture infrastructure, institutional defaults, subsidy reform, insurance, and investor pressure as business levers against factory farming.",
    title: "The Market for Mercy: How Business Is Ending Factory Farming"
  },
  {
    path: "blog-articles/society-civics/learning-modalities.html",
    publishedAt: "2026-04-24",
    summary: "A research-heavy comparison of lectures, webinars, video, print, digital reading, hands-on learning, and audio through cognitive load and retention evidence.",
    title: "How We Learn: A Scientific Reckoning with Every Major Learning Medium"
  },
  {
    path: "blog-articles/veganism/corporate-vegan-pressure.html",
    publishedAt: "2026-04-24",
    summary: "An evidence-driven look at corporate campaigns, shareholder activism, institutional defaults, and supply-chain pressure as scalable vegan advocacy tactics.",
    title: "The Corporate Lever: Vegan Activism Beyond the Individual"
  },
  {
    path: "blog-articles/security/critical-infrastructure/smart-grid-challenges.html",
    publishedAt: "2026-04-24",
    summary: "A systems-level survey of renewable integration, interoperability, cybersecurity, data management, aging infrastructure, and regulation in smart grid engineering.",
    title: "Powering the Future, Securing the Present: Smart Grid Engineering Challenges"
  },
  {
    path: "blog-articles/veganism/vegan-activism-incentives.html",
    publishedAt: "2026-04-23",
    summary: "A case for shifting vegan activism toward incentives, procurement, defaults, price signals, and market competition rather than moral persuasion alone.",
    title: "Don't Ask Nicely. Win the Market: A New Theory of Vegan Activism"
  },
  {
    path: "blog-articles/security/critical-infrastructure/industrial-protocol-design.html",
    publishedAt: "2026-04-22",
    summary: "A protocol-engineering essay on determinism, interoperability, security debt, TSN, OPC UA, MQTT, and the trade-offs behind industrial automation networks.",
    title: "The Wiring Problem: Industrial Protocol Design"
  },
  {
    path: "blog-articles/security/critical-infrastructure/medical_device_engineering_challenges.html",
    publishedAt: "2026-04-21",
    summary: "A systems-level tour of reliability, safety, power, software, cybersecurity, and regulatory constraints in electronic medical device engineering.",
    title: "Engineering Challenges in Electronic Medical Device Design"
  },
  {
    path: "blog-articles/society-civics/us-citizen-politics-guide.html",
    publishedAt: "2026-04-20",
    summary: "A practical guide to political leverage for U.S. citizens, from voting and constituent contact to local elections and legislative tracking.",
    title: "Your Voice, Your Government: A Citizen's Guide to Political Power"
  },
  {
    path: "blog-articles/veganism/vegan-legislative-activism.html",
    publishedAt: "2026-04-19",
    summary: "A long-game view of vegan legislative and political activism through ballot measures, lobbying, litigation, and regulatory engagement.",
    title: "The Long Game: Vegan Legislative and Political Activism"
  },
  {
    path: "blog-articles/veganism/suffering_humans_vs_animals.html",
    publishedAt: "2026-04-16",
    summary: "A scientific and philosophical inquiry into pain, consciousness, emotional depth, and moral scale across humans and other animals.",
    title: "Who Suffers More? Humans vs. Animals"
  },
  {
    path: "blog-articles/ai/fraud-and-ai.html",
    publishedAt: "2026-04-15",
    summary: "A history of fraud from ancient scams to AI-enabled deception, deepfakes, synthetic identities, and the future of trust.",
    title: "The Oldest Game: Fraud in the Age of AI"
  },
  {
    path: "blog-articles/philosophy/outages-are-inevitable.html",
    publishedAt: "2026-04-14",
    summary: "The physics, mathematics, and organizational science that make failure unavoidable in sufficiently complex systems.",
    title: "Outages Are Inevitable. Here's the Proof."
  },
  {
    path: "blog-articles/philosophy/limits-of-knowledge.html",
    publishedAt: "2026-04-13",
    summary: "A tour of the theorems, paradoxes, and epistemic boundaries that constrain human and machine intelligence.",
    title: "The Walls of Reason: On the Limits of Knowledge and Intelligence"
  },
  {
    path: "blog-articles/philosophy/biology-engineering-challenge.html",
    publishedAt: "2026-04-10",
    summary: "A comparison between human-made complexity and the microscopic machinery of living systems.",
    title: "Life's Impossible Machine: Biology as the Ultimate Engineering Challenge"
  },
  {
    path: "blog-articles/society-civics/know-your-rights.html",
    publishedAt: "2026-04-07",
    summary: "A civic reference guide to constitutional protections, police encounters, and the rights Americans carry with them.",
    title: "Know Your Rights: A Citizen's Field Guide"
  },
  {
    path: "blog-articles/society-civics/mental_health_blog.html",
    publishedAt: "2026-04-06",
    summary: "A long-form look at the human, economic, and moral costs of untreated mental health problems.",
    title: "The Elephant in the Room and the Trillion-Dollar Problem No One Is Trying to Solve"
  },
  {
    path: "blog-articles/security/information-security-for-everyone.html",
    publishedAt: "2026-03-14",
    summary: "A practical baseline for protecting your accounts, identity, money, and reputation.",
    title: "What Everyone Should Know About Information Security"
  },
  {
    path: "blog-articles/privacy/levels-of-digital-privacy.html",
    publishedAt: "2026-03-11",
    summary: "A threat-model view of privacy, from basic hygiene through high-effort operational security.",
    title: "Levels of Digital Privacy: From No Precautions to Maximum-Effort OPSEC"
  },
  {
    path: "blog-articles/privacy/why-digital-privacy-is-important.html",
    publishedAt: "2026-03-07",
    summary: "Why privacy matters in ordinary life, security, autonomy, and real-world decision-making.",
    title: "Why Digital Privacy Is Important"
  },
  {
    path: "blog-articles/networks/event-driven-networks.html",
    publishedAt: "2026-04-30",
    summary: "How event-driven and messaging networks rewrote the rules of distributed computing, from early pub/sub systems through Kafka-scale event streaming.",
    title: "The Architecture of Asynchrony"
  },
  {
    path: "blog-articles/networks/networks-performance-reliability.html",
    publishedAt: "2026-04-28",
    summary: "An examination of latency, throughput, caching, redundancy, failover, and the design patterns that make modern networks fast and resilient.",
    title: "Performance & Reliability Models in Computer Networks"
  },
  {
    path: "blog-articles/web-ui/ui-structure-concepts.html",
    publishedAt: "2026-05-04",
    summary: "A practitioner's guide to the structural concepts that determine how pages are organized, layered, and delivered across the modern web.",
    title: "The Architecture of the Visible Web"
  },
  {
    path: "blog-articles/veganism/vegan-activism-frmwrk.html",
    publishedAt: "2026-05-03",
    summary: "A cross-cutting strategy model for vegan activism that maps how legislation, markets, culture, and interpersonal persuasion reinforce one another.",
    title: "The Architecture of Change: A Cross-Cutting Framework for Vegan Activism"
  },
  {
    path: "blog-articles/veganism/vegan-education.html",
    publishedAt: "2026-05-02",
    summary: "Why education, research literacy, curriculum design, and myth-busting are foundational long-term levers for plant-based cultural change.",
    title: "The Knowledge Revolution: Education as the Engine of Vegan Change"
  },
  {
    path: "blog-articles/veganism/vegan-infrastructure.html",
    publishedAt: "2026-05-01",
    summary: "How apps, databases, certification systems, and product-discovery tools reduce friction and make vegan choices easier at scale.",
    title: "The Infrastructure of Choice"
  },
  {
    path: "blog-articles/veganism/making-animal-use-obsolete.html",
    publishedAt: "2026-04-17",
    summary: "A strategic survey of plant-based meat, cultivated meat, precision fermentation, and next-generation materials as technologies that can make animal exploitation obsolete.",
    title: "Making Animal Use Obsolete"
  },
  {
    path: "blog-articles/networks/network_topologies.html",
    publishedAt: "2026-04-29",
    summary: "The physical and logical frameworks that determine how data moves, from bus and ring networks to leaf-spine fabrics in modern data centers.",
    title: "Network Topologies: The Architecture of Connectivity"
  },
  {
    path: "blog-articles/cloud/cloud-microservices-networking.html",
    publishedAt: "2026-04-16",
    summary: "A technical survey of VPCs, subnet design, API gateways, service meshes, and the east-west and north-south flows of cloud-native systems.",
    title: "Cloud & Microservices Networking: Architecture, Patterns, and Frontiers"
  },
  {
    path: "blog-articles/veganism/mass-media-vegan-activism.html",
    publishedAt: "2026-04-22",
    summary: "An analysis of documentaries, advertising, influencers, investigative journalism, and other mass-media channels for vegan advocacy.",
    title: "Reaching Millions: The Promise and Limits of Mass Persuasion"
  },
  {
    path: "blog-articles/networks/protocol-oriented-design.html",
    publishedAt: "2026-04-27",
    summary: "From TCP handshakes to QUIC and HTTP/3, a long-form look at how protocol design decisions shape the internet's performance and behavior.",
    title: "Protocol-Oriented Design: How Communication Rules Shape the Internet"
  },
  {
    path: "blog-articles/veganism/vegan-advocacy-interpersonal.html",
    publishedAt: "2026-04-21",
    summary: "A research-grounded guide to one-on-one vegan advocacy, including street outreach, personal conversations, and the psychology of persuasion.",
    title: "The Art of the Conversation"
  },
  {
    path: "blog-articles/veganism/vegan-community.html",
    publishedAt: "2026-04-20",
    summary: "Why meetups, mentorship, online communities, and shared identity are central to helping people stay vegan over time.",
    title: "Together We Root: Making Veganism Socially Sustainable"
  },
  {
    path: "blog-articles/web-ui/ui-components-article.html",
    publishedAt: "2026-04-26",
    summary: "A practitioner's guide to component taxonomy, interaction patterns, and the design theory behind robust user interfaces.",
    title: "The Anatomy of a User Interface"
  },
  {
    path: "blog-articles/privacy/privacy.html",
    publishedAt: "2026-05-06",
    summary: "A practical guide to reducing browser tracking, mobile telemetry, identity correlation, and common forms of quiet data leakage.",
    title: "Practical Defenses Against Tracking and Data Leakage"
  },
  {
    path: "blog-articles/networks/distributed-systems-networks.html",
    publishedAt: "2026-05-06",
    summary: "A distributed-systems view of computer networks, covering coordination, failure, service discovery, CAP trade-offs, and the architecture of resilient communication.",
    title: "The Network as a System: A Distributed Computing Perspective"
  },
  {
    path: "blog-articles/swe/pl-philosophy.html",
    publishedAt: "2026-05-05",
    summary: "A long-form essay on how logic, ideology, abstraction, and language design shape the philosophy of programming languages.",
    title: "The Art of Language: Philosophy, Ideology, and the Design of Programming Languages"
  },
  {
    path: "blog-articles/networks/graph-theory-networks.html",
    publishedAt: "2026-05-05",
    summary: "An extended exploration of nodes, edges, paths, spanning structures, and why graph theory is the mathematical grammar of networking.",
    title: "The Graph Behind the Network: A Mathematical Anatomy of Routing"
  },
  {
    path: "blog-articles/networks/hierarchical-network-design.html",
    publishedAt: "2026-05-05",
    summary: "A history and analysis of hierarchical enterprise network design, from classic three-tier campus models to spine-leaf fabrics and SDN-era adaptations.",
    title: "Hierarchical Design Models in Enterprise Networking"
  },
  {
    path: "blog-articles/swe/halting-problem.html",
    publishedAt: "2026-06-19",
    summary: "A history of Turing's 1936 halting proof, explaining why no general procedure can decide for every program and input whether computation will ever stop.",
    title: "Halt, or Run Forever — Turing and the Halting Problem"
  },
  {
    path: "blog-articles/security/pentesting/authorized-adversary.html",
    publishedAt: "2026-06-19",
    summary: "An end-to-end field manual for network penetration testing, covering reconnaissance, enumeration, exploitation, lateral movement, segmentation testing, and engagement discipline.",
    title: "Authorized Adversary — A Field Manual for Network Penetration Testing"
  },
  {
    path: "blog-articles/security/pentesting/active-directory-pentesting.html",
    publishedAt: "2026-06-18",
    summary: "An expert field manual on Active Directory penetration testing, covering Kerberoasting, delegation abuse, AD CS attack paths, privilege escalation, and domain compromise.",
    title: "Active Directory Pentesting — A Field Manual for Enterprise Windows Environments"
  },
  {
    path: "blog-articles/philosophy/semmelweis-childbed-fever.html",
    publishedAt: "2026-06-18",
    summary: "A historical account of Ignaz Semmelweis, childbed fever, handwashing, and the institutional resistance that delayed one of medicine's most important breakthroughs.",
    title: "The Indigestible Truth — Semmelweis, Childbed Fever, and the Birth of Germ Theory"
  },
  {
    path: "blog-articles/networks/phasor-measurement-units.html",
    publishedAt: "2026-06-18",
    summary: "A technical briefing on phasor measurement units, synchrophasor protocols, deployment architecture, data quality, and the real-time grid dynamics PMUs make visible.",
    title: "Phasor Measurement Units — Deployment, Data Quality, and Real-Time Grid Dynamics"
  },
  {
    path: "blog-articles/security/critical-infrastructure/it-sector-security.html",
    publishedAt: "2026-06-17",
    summary: "An expert technical reference on cybersecurity in the U.S. Information Technology sector, covering sector dependencies, attack surfaces, mitigation frameworks, and systemic risk.",
    title: "The Load-Bearing Layer: Cyber and Information Security in the U.S. Information Technology Sector"
  },
  {
    path: "blog-articles/physics/aether.html",
    publishedAt: "2026-06-17",
    summary: "A physics history of the luminiferous aether, the Michelson-Morley experiment, and the null result that helped force a reconstruction of space and time.",
    title: "The Wind That Was Never There — Michelson, Morley, and the Death of the Aether"
  },
  {
    path: "blog-articles/security/critical-infrastructure/government-services-facilities-cybersecurity.html",
    publishedAt: "2026-06-17",
    summary: "An expert technical briefing on cybersecurity in U.S. government services and facilities, spanning the public-sector technology estate, threat landscape, and defensive priorities.",
    title: "Defending the State — Cyber and Information Security in U.S. Government Services and Facilities"
  },
  {
    path: "blog-articles/security/critical-infrastructure/critical-manufacturing-cybersecurity.html",
    publishedAt: "2026-06-16",
    summary: "An in-depth technical report on cyber and information security in U.S. critical manufacturing, including OT exposure, cascade risk, mitigation frameworks, and open challenges.",
    title: "The Sector That Builds the Others: Cyber and Information Security in U.S. Critical Manufacturing"
  },
  {
    path: "blog-articles/philosophy/commons.html",
    publishedAt: "2026-06-16",
    summary: "A field guide to tragedy-of-the-commons problems, collective-action failure, governance strategies, and the modern shared resources now under pressure.",
    title: "The Tragedy of the Commons — A Field Guide to Collective-Action Failure"
  },
  {
    path: "blog-articles/security/critical-infrastructure/emergency-services-cybersecurity.html",
    publishedAt: "2026-06-16",
    summary: "A technical briefing on cybersecurity in the U.S. Emergency Services Sector, including dispatch, radio, responder systems, sector interdependence, and resilience priorities.",
    title: "When the Call for Help Can't Get Through — Cybersecurity in the U.S. Emergency Services Sector"
  },
  {
    path: "blog-articles/security/critical-infrastructure/chemical-sector-cybersecurity.html",
    publishedAt: "2026-06-14",
    summary: "A technical study of cyber and information security in the U.S. chemical sector, with emphasis on industrial control, safety systems, cascade potential, and mitigation frameworks.",
    title: "The Last Line of Defense — Cyber and Information Security in the U.S. Chemical Sector"
  },
  {
    path: "blog-articles/physics/cutting-the-uncuttable-radioactivity-1896-1902.html",
    publishedAt: "2026-06-14",
    summary: "A scientific history of radioactivity from 1896 to 1902, showing how Becquerel and the Curies shattered the idea of the eternal, indivisible atom.",
    title: "Cutting the Uncuttable — Radioactivity and the End of the Eternal Atom (1896–1902)"
  },
  {
    path: "blog-articles/veganism/grassroots-vegan-activism.html",
    publishedAt: "2026-06-14",
    summary: "A research-driven study of grassroots vegan activism, covering movement structure, local tactics, coalition-building, strategic limits, and open questions.",
    title: "From the Roots Up — The Theory and Practice of Grassroots Vegan Activism"
  },
  {
    path: "blog-articles/cloud/multicloud/cloud-service-models.html",
    publishedAt: "2026-06-14",
    summary: "A technical breakdown of IaaS, PaaS, and SaaS, comparing control boundaries, operational responsibilities, security tradeoffs, and architecture implications.",
    title: "Cloud Service Models: IaaS, PaaS, and SaaS – A Deeper Look"
  }
];

const blogPostCategoriesByPath: Record<string, BlogCategory[]> = {
  "blog-articles/formal_methods/formal-methods-ai-verification.html": ["Formal Methods", "Artificial Intelligence"],
  "blog-articles/formal_methods/formal-methods-ml-verification.html": ["Formal Methods", "Machine Learning"],
  "blog-articles/formal_methods/formal-methods-llms-agents.html": ["Formal Methods", "AI Agents", "Generative AI"],
  "blog-articles/formal_methods/formal-methods-for-robotics.html": ["Formal Methods", "Robotics"],
  "blog-articles/formal_methods/formal-methods-automotive.html": ["Formal Methods", "Automotive Engineering"],
  "blog-articles/formal_methods/formal-methods-for-aerospace.html": ["Formal Methods", "Aerospace"],
  "blog-articles/engineering/aerospace/aircraft_engineering/aircraft-categories.html": ["Aircraft Engineering"],
  "blog-articles/engineering/aerospace/aircraft_engineering/aircraft-design-article.html": ["Aircraft Engineering"],
  "blog-articles/engineering/aerospace/aircraft_engineering/aircraft-operations-and-maintenance.html": ["Aircraft Engineering"],
  "blog-articles/engineering/aerospace/unmanned-aerial-systems.html": ["Aerospace"],
  "blog-articles/appliances/foundations_appliance_engineering/013-industrial-design-and-human-factors.html": ["Foundations of Appliance Engineering"],
  "blog-articles/appliances/foundations_appliance_engineering/012-acoustics-and-vibration.html": ["Foundations of Appliance Engineering"],
  "blog-articles/appliances/foundations_appliance_engineering/011-materials-science-for-appliances.html": ["Foundations of Appliance Engineering"],
  "blog-articles/appliances/foundations_appliance_engineering/010-embedded-systems-and-firmware.html": ["Foundations of Appliance Engineering"],
  "blog-articles/appliances/foundations_appliance_engineering/009-control-systems.html": ["Foundations of Appliance Engineering"],
  "blog-articles/appliances/foundations_appliance_engineering/008-sensors-and-instrumentation.html": ["Foundations of Appliance Engineering"],
  "blog-articles/appliances/foundations_appliance_engineering/007-refrigeration-and-heat-pump-systems.html": ["Foundations of Appliance Engineering"],
  "blog-articles/appliances/foundations_appliance_engineering/006-fluid-mechanics-and-fluid-machinery.html": ["Foundations of Appliance Engineering"],
  "blog-articles/appliances/foundations_appliance_engineering/005-thermodynamics-and-heat-transfer.html": ["Foundations of Appliance Engineering"],
  "blog-articles/appliances/foundations_appliance_engineering/004-electrical-systems-and-power-electronics.html": ["Foundations of Appliance Engineering"],
  "blog-articles/appliances/foundations_appliance_engineering/003-electric-motors-and-drives.html": ["Foundations of Appliance Engineering"],
  "blog-articles/appliances/foundations_appliance_engineering/002-mechanical-systems-and-machine-elements.html": ["Foundations of Appliance Engineering"],
  "blog-articles/appliances/foundations_appliance_engineering/001-introduction-to-home-appliance-engineering.html": ["Foundations of Appliance Engineering"],
  "blog-articles/algorithms/robotics_algorithms/computer-vision-perception-robotics.html": ["Robotics Algorithms", "Computer Vision"],
  "blog-articles/algorithms/robotics_algorithms/motion-planning-and-control.html": ["Robotics Algorithms", "Control Systems"],
  "blog-articles/algorithms/robotics_algorithms/robot-localization-and-mapping.html": ["Robotics Algorithms"],
  "blog-articles/algorithms/robotics_algorithms/robot-path-planning.html": ["Robotics Algorithms"],
  "blog-articles/veganism/philosophical-foundations-of-veganism.html": ["Veganism"],
  "blog-articles/veganism/agriculture-beyond-food-animal-farming-system.html": ["Veganism"],
  "blog-articles/veganism/clothing-skin-fur-wool-fibers.html": ["Veganism"],
  "blog-articles/veganism/beauty-cosmetics-personal-care.html": ["Veganism"],
  "blog-articles/veganism/labor-transport-working-animals.html": ["Veganism"],
  "blog-articles/veganism/index.html": ["Veganism"],
  "blog-articles/veganism/companion-animals-pet-industry.html": ["Veganism"],
  "blog-articles/veganism/food-animal-secretions-reproductive-products.html": ["Veganism"],
  "blog-articles/veganism/food-direct-consumption-animal-bodies.html": ["Veganism"],
  "blog-articles/veganism/animals-digital-media-representation.html": ["Veganism", "Communication", "Society & Technology"],
  "blog-articles/veganism/animals-in-emergencies-conflict-disasters.html": ["Veganism", "Society & Civics"],
  "blog-articles/veganism/animals-religion-tradition-ritual.html": ["Veganism", "Ethics", "Society & Civics"],
  "blog-articles/veganism/aquaculture-fishing-marine-exploitation.html": ["Veganism"],
  "blog-articles/veganism/climate-change-and-environmental-systems.html": ["Veganism", "Earth Sciences"],
  "blog-articles/veganism/economic-exploitation-systems.html": ["Veganism", "Business", "Society & Civics"],
  "blog-articles/veganism/habitat-destruction-indirect-animal-harm.html": ["Veganism"],
  "blog-articles/veganism/language-culture-ideology.html": ["Veganism", "Communication"],
  "blog-articles/veganism/legal-political-institutional-speciesism.html": ["Veganism", "Law", "Society & Civics"],
  "blog-articles/veganism/wild-animal-suffering.html": ["Veganism", "Ethics"],
  "blog-articles/veganism/wildlife-exploitation-and-captivity.html": ["Veganism", "Ethics"],
  "blog-articles/swe/Workflow-Orchestration.html": ["Software Design & Architecture", "Data Engineering", "Software Engineering"],
  "blog-articles/swe/intent-in-evidence-out.html": ["AI Agents", "SDLC", "Dev(Sec)Ops", "Software Engineering"],
  "blog-articles/swe/sdlc/what-must-a-human-still-read.html": ["AI Agents", "SDLC", "Software Engineering"],
  "blog-articles/cryptography/ai-and-cryptography.html": ["Cryptography", "Artificial Intelligence", "AI Security", "Cyber Security"],
  "blog-articles/privacy/what-does-the-signature-not-say.html": ["Privacy", "Cryptography", "Cyber Security", "Law"],
  "blog-articles/society-civics/risk-and-responsibility.html": ["Society & Technology", "Society & Civics", "Artificial Intelligence", "Business"],
  "blog-articles/appliances/appliance_design_manufacturing_optimization/077-appliance-systems-engineering.html": ["Appliance Design, Manufacturing and Optimization", "Appliances", "Engineering"],
  "blog-articles/appliances/appliance_design_manufacturing_optimization/078-computer-aided-design.html": ["Appliance Design, Manufacturing and Optimization", "Appliances", "Engineering"],
  "blog-articles/appliances/appliance_design_manufacturing_optimization/079-computational-fluid-dynamics.html": ["Appliance Design, Manufacturing and Optimization", "Appliances", "Engineering"],
  "blog-articles/appliances/appliance_design_manufacturing_optimization/080-finite-element-analysis.html": ["Appliance Design, Manufacturing and Optimization", "Appliances", "Engineering"],
  "blog-articles/appliances/appliance_design_manufacturing_optimization/081-thermal-management.html": ["Appliance Design, Manufacturing and Optimization", "Appliances", "Engineering"],
  "blog-articles/appliances/appliance_design_manufacturing_optimization/082-seals-gaskets-and-waterproofing.html": ["Appliance Design, Manufacturing and Optimization", "Appliances", "Engineering"],
  "blog-articles/appliances/appliance_design_manufacturing_optimization/083-design-for-manufacturing-and-assembly.html": ["Appliance Design, Manufacturing and Optimization", "Appliances", "Engineering"],
  "blog-articles/appliances/appliance_design_manufacturing_optimization/084-sheet-metal-manufacturing.html": ["Appliance Design, Manufacturing and Optimization", "Appliances", "Engineering"],
  "blog-articles/appliances/appliance_design_manufacturing_optimization/085-polymer-manufacturing.html": ["Appliance Design, Manufacturing and Optimization", "Appliances", "Engineering"],
  "blog-articles/appliances/appliance_design_manufacturing_optimization/086-surface-engineering.html": ["Appliance Design, Manufacturing and Optimization", "Appliances", "Engineering"],
  "blog-articles/appliances/appliance_design_manufacturing_optimization/087-electronics-manufacturing.html": ["Appliance Design, Manufacturing and Optimization", "Appliances", "Engineering"],
  "blog-articles/appliances/appliance_design_manufacturing_optimization/088-assembly-lines.html": ["Appliance Design, Manufacturing and Optimization", "Appliances", "Engineering"],
  "blog-articles/appliances/appliance_design_manufacturing_optimization/089-value-engineering.html": ["Appliance Design, Manufacturing and Optimization", "Appliances", "Engineering"],
  "blog-articles/appliances/appliance_design_manufacturing_optimization/090-reliability-engineering.html": ["Appliance Design, Manufacturing and Optimization", "Appliances", "Engineering"],
  "blog-articles/appliances/appliance_design_manufacturing_optimization/091-failure-analysis.html": ["Appliance Design, Manufacturing and Optimization", "Appliances", "Engineering"],
  "blog-articles/appliances/appliance_design_manufacturing_optimization/092-electrical-functional-safety.html": ["Appliance Design, Manufacturing and Optimization", "Appliances", "Engineering"],
  "blog-articles/appliances/appliance_design_manufacturing_optimization/093-electromagnetic-compatibility.html": ["Appliance Design, Manufacturing and Optimization", "Appliances", "Engineering"],
  "blog-articles/appliances/appliance_design_manufacturing_optimization/094-testing-certification.html": ["Appliance Design, Manufacturing and Optimization", "Appliances", "Engineering"],
  "blog-articles/appliances/appliance_design_manufacturing_optimization/095-energy-efficiency.html": ["Appliance Design, Manufacturing and Optimization", "Appliances", "Engineering"],
  "blog-articles/appliances/appliance_design_manufacturing_optimization/096-repairability-serviceability.html": ["Appliance Design, Manufacturing and Optimization", "Appliances", "Engineering"],
  "blog-articles/appliances/appliance_design_manufacturing_optimization/097-sustainability-lifecycle.html": ["Appliance Design, Manufacturing and Optimization", "Appliances", "Engineering"],
  "blog-articles/appliances/smart_appliances_emerging_tech/098-iot-architecture.html": ["Smart Appliances and Emerging Technologies", "Appliances", "Engineering"],
  "blog-articles/appliances/smart_appliances_emerging_tech/099-cybersecurity.html": ["Smart Appliances and Emerging Technologies", "Appliances", "Engineering"],
  "blog-articles/appliances/smart_appliances_emerging_tech/100-ai-in-appliances.html": ["Smart Appliances and Emerging Technologies", "Appliances", "Engineering"],
  "blog-articles/appliances/smart_appliances_emerging_tech/101-battery-powered-appliances.html": ["Smart Appliances and Emerging Technologies", "Appliances", "Engineering"],
  "blog-articles/appliances/smart_appliances_emerging_tech/102-advanced-motors-compressors.html": ["Smart Appliances and Emerging Technologies", "Appliances", "Engineering"],
  "blog-articles/appliances/smart_appliances_emerging_tech/103-advanced-refrigeration.html": ["Smart Appliances and Emerging Technologies", "Refrigeration and Food Preservation", "Appliances", "Engineering"],
  "blog-articles/appliances/smart_appliances_emerging_tech/104-smart-grid-demand-response.html": ["Smart Appliances and Emerging Technologies", "Appliances", "Engineering"],
  "blog-articles/appliances/smart_appliances_emerging_tech/105-digital-twins-simulation.html": ["Smart Appliances and Emerging Technologies", "Appliances", "Engineering"],
  "blog-articles/appliances/smart_appliances_emerging_tech/106-design-optimization.html": ["Smart Appliances and Emerging Technologies", "Appliance Design, Manufacturing and Optimization", "Appliances", "Engineering"],
  "blog-articles/hardware/gpu_programming/fundamentals-of-gpu-computing.html": ["GPU Programming"],
  "blog-articles/hardware/gpu_programming/gpu-programming-languages-and-models.html": ["GPU Programming"],
  "blog-articles/hardware/gpu_programming/gpu-parallel-programming-concepts.html": ["GPU Programming"],
  "blog-articles/hardware/gpu_programming/gpu-memory-management.html": ["GPU Programming"],
  "blog-articles/hardware/gpu_programming/gpu-execution-performance-optimization.html": ["GPU Programming"],
  "blog-articles/hardware/gpu_programming/gpu-apis-libraries-and-frameworks.html": ["GPU Programming"],
  "blog-articles/hardware/gpu_programming/graphics-and-shader-programming.html": ["GPU Programming"],
  "blog-articles/hardware/gpu_programming/multi-gpu-and-distributed-gpu-computing.html": ["GPU Programming"],
  "blog-articles/hardware/gpu_programming/gpu-programming-for-ai-and-ml.html": ["GPU Programming"],
  "blog-articles/hardware/gpu_programming/gpu-programming-tools-and-development-environment.html": ["GPU Programming"],
  "blog-articles/hardware/gpu_programming/gpu-programming-applications.html": ["GPU Programming"],
  "blog-articles/biotech/foundations-of-biotechnology.html": ["Biotechnology"],
  "blog-articles/biotech/molecular_cellular_biotech/molecular-biology-techniques.html": ["Biotechnology"],
  "blog-articles/biotech/molecular_cellular_biotech/genetic-engineering-techniques.html": ["Biotechnology"],
  "blog-articles/biotech/molecular_cellular_biotech/protein-engineering.html": ["Biotechnology"],
  "blog-articles/biotech/molecular_cellular_biotech/cell-engineering.html": ["Biotechnology"],
  "blog-articles/biotech/medical-biotechnology.html": ["Biotechnology"],
  "blog-articles/biotech/agricultural-biotechnology.html": ["Biotechnology"],
  "blog-articles/biotech/industrial-biotechnology.html": ["Biotechnology"],
  "blog-articles/biotech/environmental-biotechnology.html": ["Biotechnology"],
  "blog-articles/biotech/marine-biotechnology.html": ["Biotechnology"],
  "blog-articles/communication/interpersonal-communication.html": ["Communication"],
  "blog-articles/communication/group-communication.html": ["Communication"],
  "blog-articles/communication/public-communication.html": ["Communication"],
  "blog-articles/games/chess/chess-variants.html": ["Chess", "Games"],
  "blog-articles/games/chess/computational-chess-and-ai.html": ["Chess", "Games"],
  "blog-articles/communication/intercultural-international-communication.html": ["Communication"],
  "blog-articles/communication/verbal-communication.html": ["Communication"],
  "blog-articles/communication/nonverbal-communication.html": ["Communication"],
  "blog-articles/games/chess/chess-competition.html": ["Chess", "Games"],
  "blog-articles/games/chess/chess-composition.html": ["Chess", "Games"],
  "blog-articles/communication/foundations-of-communication.html": ["Communication"],
  "blog-articles/communication/communication-ethics-law-governance.html": ["Communication"],
  "blog-articles/communication/communication-security-privacy-trust.html": ["Communication"],
  "blog-articles/games/poker/hand-reading-and-range-analysis.html": ["Poker", "Games"],
  "blog-articles/games/chess/chess-psychology-and-decision-making.html": ["Chess", "Games"],
  "blog-articles/games/chess/chess-training-and-improvement.html": ["Chess", "Games"],
  "blog-articles/games/poker/preflop-strategy.html": ["Poker", "Games"],
  "blog-articles/games/chess/schools-of-chess-thought.html": ["Chess", "Games"],
  "blog-articles/games/chess/historical-players-and-contributions.html": ["Chess", "Games"],
  "blog-articles/games/poker/poker-game-theory.html": ["Poker", "Games"],
  "blog-articles/games/chess/endgame-theory.html": ["Chess", "Games"],
  "blog-articles/games/chess/calculation-and-visualization.html": ["Chess", "Games"],
  "blog-articles/games/poker/mathematics-of-poker.html": ["Poker", "Games"],
  "blog-articles/games/chess/opening-theory.html": ["Chess", "Games"],
  "blog-articles/games/chess/middlegame-theory.html": ["Chess", "Games"],
  "blog-articles/games/poker/texas-holdem.html": ["Poker", "Games"],
  "blog-articles/games/chess/chess-strategy-and-positional-play.html": ["Chess", "Games"],
  "blog-articles/games/chess/pawn-structures.html": ["Chess", "Games"],
  "blog-articles/games/poker/poker-variants.html": ["Poker", "Games"],
  "blog-articles/games/chess/chess-tactics.html": ["Chess", "Games"],
  "blog-articles/games/chess/checkmate-patterns.html": ["Chess", "Games"],
  "blog-articles/games/poker/poker-fundamentals.html": ["Poker", "Games"],
  "blog-articles/games/chess/foundations-of-chess.html": ["Chess", "Games"],
  "blog-articles/games/chess/fundamental-principles-of-chess.html": ["Chess", "Games"],
  "blog-articles/ai/genai/ai-agents/nondeterministic-inductive-model.html": ["AI Agents", "Machine Learning", "AI Security", "Statistics", "Philosophy", "Quantitative Finance", "Finance"],
  "blog-articles/ai/who-is-ai.html": ["Artificial Intelligence","AI Strategy","Machine Learning"],
  "blog-articles/bash/bash-cybersecurity-applications.html": ["Bash","Shells","Programming Languages","Software Engineering","Cyber Security","Software Security","Dev(Sec)Ops"],
  "blog-articles/bash/bash-security-best-practices.html": ["Bash","Shells","Programming Languages","Software Engineering","Cyber Security","Software Security","Dev(Sec)Ops"],
  "blog-articles/bash/bash-testing-and-qa.html": ["Bash","Shells","Programming Languages","Software Engineering","SDLC","Dev(Sec)Ops"],
  "blog-articles/compilers/compiler-assisted-ai-inference-optimization.html": ["Compilers","Programming Languages","Software Engineering","Machine Learning","High-Performance Computing"],
  "blog-articles/compilers/compiler-auto-tuning.html": ["Compilers","Programming Languages","Software Engineering","Algorithms","High-Performance Computing"],
  "blog-articles/compilers/compiler-tools-ecosystem.html": ["Compilers","Programming Languages","Software Engineering"],
  "blog-articles/compilers/differentiable-programming.html": ["Compilers","Programming Languages","Software Engineering","Machine Learning","High-Performance Computing"],
  "blog-articles/compilers/hardware-synthesis.html": ["Compilers","Programming Languages","Software Engineering","Hardware","Electronics","Engineering"],
  "blog-articles/compilers/high-level-synthesis.html": ["Compilers","Programming Languages","Software Engineering","Hardware","Electronics","Engineering"],
  "blog-articles/compilers/quantum-circuit-compilers.html": ["Compilers","Programming Languages","Software Engineering","Quantum Computing","Algorithms"],
  "blog-articles/compilers/tensor-compilers.html": ["Compilers","Programming Languages","Software Engineering","Machine Learning","High-Performance Computing"],
  "blog-articles/cryptography/classical-cryptography.html": ["Cryptography","Cyber Security","Software Security"],
  "blog-articles/cryptography/cryptanalysis.html": ["Cryptography","Cyber Security","Side-Channel Attacks","Math"],
  "blog-articles/cryptography/cryptographic-hash-functions.html": ["Cryptography","Cyber Security","Software Security"],
  "blog-articles/cryptography/cryptographic-protocols.html": ["Cryptography","Cyber Security","Networks","Software Security"],
  "blog-articles/cryptography/cryptographic-security-theory.html": ["Cryptography","Cyber Security","Software Security"],
  "blog-articles/cryptography/cryptography-fundamentals.html": ["Cryptography","Cyber Security","Software Security"],
  "blog-articles/cryptography/digital-signatures-and-pki.html": ["Cryptography","Cyber Security","Software Security"],
  "blog-articles/cryptography/homomorphic-encryption.html": ["Cryptography","Cyber Security","Privacy","Math"],
  "blog-articles/cryptography/key-management.html": ["Cryptography","Cyber Security","Software Security"],
  "blog-articles/cryptography/mathematical-foundations-of-cryptography.html": ["Cryptography","Cyber Security","Math","Algorithms"],
  "blog-articles/cryptography/message-authentication-and-key-derivation.html": ["Cryptography","Cyber Security","Software Security"],
  "blog-articles/cryptography/public-key-cryptography.html": ["Cryptography","Cyber Security","Software Security"],
  "blog-articles/cryptography/secure-multiparty-computation.html": ["Cryptography","Cyber Security","Privacy","Math"],
  "blog-articles/cryptography/symmetric-key-cryptography.html": ["Cryptography","Cyber Security","Software Security"],
  "blog-articles/cryptography/zero-knowledge-proofs.html": ["Cryptography","Cyber Security","Privacy","Math"],
  "blog-articles/electronics/quantum-semiconductor-devices.html": ["Electronics","Hardware","Physics","Engineering","Quantum Computing"],
  "blog-articles/electronics/wide-bandgap-semiconductors.html": ["Electronics","Hardware","Physics","Engineering"],
  "blog-articles/fluid-mechanics/electrohydrodynamics.html": ["Fluid Mechanics","Physics","Engineering"],
  "blog-articles/fluid-mechanics/fluid-structure-interaction.html": ["Fluid Mechanics","Physics","Engineering"],
  "blog-articles/fluid-mechanics/hydraulic-machinery-and-fluid-systems.html": ["Fluid Mechanics","Physics","Engineering"],
  "blog-articles/fluid-mechanics/magnetohydrodynamics.html": ["Fluid Mechanics","Physics","Engineering"],
  "blog-articles/fluid-mechanics/porous-media-flow.html": ["Fluid Mechanics","Physics","Engineering"],
  "blog-articles/iot/embedded-systems-firmware.html": ["IoT","Cyber-Physical Systems","Engineering","Hardware","Electronics","Software Engineering"],
  "blog-articles/iot/industrial-iot.html": ["IoT","Cyber-Physical Systems","Engineering","ICS/OT Security","Networks"],
  "blog-articles/iot/iot-application-domains.html": ["IoT","Cyber-Physical Systems","Engineering"],
  "blog-articles/iot/iot-backend-software-engineering.html": ["IoT","Cyber-Physical Systems","Engineering","Software Engineering","Data Engineering","Networks"],
  "blog-articles/iot/iot-cloud-platforms.html": ["IoT","Cyber-Physical Systems","Engineering","Cloud","Dev(Sec)Ops","Data Engineering"],
  "blog-articles/iot/iot-data-engineering-analytics.html": ["IoT","Cyber-Physical Systems","Engineering","Data Engineering","Machine Learning"],
  "blog-articles/iot/iot-device-fleet-management.html": ["IoT","Cyber-Physical Systems","Engineering"],
  "blog-articles/iot/iot-emerging-technologies.html": ["IoT","Cyber-Physical Systems","Engineering"],
  "blog-articles/iot/iot-fundamentals.html": ["IoT","Cyber-Physical Systems","Engineering"],
  "blog-articles/iot/iot-hardware-and-electronics.html": ["IoT","Cyber-Physical Systems","Engineering","Hardware","Electronics"],
  "blog-articles/iot/iot-networking-and-communication.html": ["IoT","Cyber-Physical Systems","Engineering","Networks"],
  "blog-articles/iot/iot-security.html": ["IoT","Cyber-Physical Systems","Engineering","Cyber Security","Network Security","Software Security"],
  "blog-articles/iot/iot-standards-governance.html": ["IoT","Cyber-Physical Systems","Engineering","Networks","Privacy","Law"],
  "blog-articles/iot/iot-system-architecture.html": ["IoT","Cyber-Physical Systems","Engineering"],
  "blog-articles/iot/iot-testing-reliability-operations.html": ["IoT","Cyber-Physical Systems","Engineering","Dev(Sec)Ops","SDLC"],
  "blog-articles/philosophy/concepts-everyone-should-know.html": ["Philosophy","Learning","Math","Society & Civics"],
  "blog-articles/physics/foundations_physics/01-nature-and-scope-of-physics.html": ["Foundations","Physics","Math","Learning"],
  "blog-articles/physics/foundations_physics/02-scientific-method-and-physical-reasoning.html": ["Foundations","Physics","Math","Learning"],
  "blog-articles/physics/foundations_physics/03-units-dimensions-measurement.html": ["Foundations","Physics","Math","Learning"],
  "blog-articles/physics/foundations_physics/04-mathematical-foundations.html": ["Foundations","Physics","Math","Learning"],
  "blog-articles/powershell/PowerShell-for-Cloud-and-DevOps.html": ["PowerShell","Shells","Programming Languages","Software Engineering","Cloud","Azure","Dev(Sec)Ops"],
  "blog-articles/powershell/PowerShell_Security.html": ["PowerShell","Shells","Programming Languages","Software Engineering","Cyber Security","Software Security"],
  "blog-articles/powershell/powershell-dotnet-advanced-programming.html": ["PowerShell","Shells","Programming Languages","Software Engineering","Software Design & Architecture"],
  "blog-articles/powershell/powershell-testing-debugging-quality.html": ["PowerShell","Shells","Programming Languages","Software Engineering","SDLC","Dev(Sec)Ops"],
  "blog-articles/privacy/privacy-in-the-age-of-mass-surveillance.html": ["Privacy","Cyber Security","Law","Society & Technology"],
  "blog-articles/web-ui/html/accessibility.html": ["HTML","Web & UI","Software Engineering"],
  "blog-articles/web-ui/html/browser-rendering-pipeline.html": ["HTML","Web & UI","Software Engineering"],
  "blog-articles/web-ui/html/critical-rendering-path.html": ["HTML","Web & UI","Software Engineering"],
  "blog-articles/web-ui/html/forms-and-user-input.html": ["HTML","Web & UI","Software Engineering","Software Security"],
  "blog-articles/web-ui/html/html-apis-and-browser-integration.html": ["HTML","Web & UI","Software Engineering"],
  "blog-articles/web-ui/html/html-dom-construction.html": ["HTML","Web & UI","Software Engineering"],
  "blog-articles/web-ui/html/html-integration.html": ["HTML","Web & UI","Software Engineering","React","Vue.js","Angular"],
  "blog-articles/web-ui/html/html-parsing-algorithms.html": ["HTML","Web & UI","Software Engineering"],
  "blog-articles/web-ui/html/html-security.html": ["HTML","Web & UI","Software Engineering","Cyber Security","Software Security"],
  "blog-articles/web-ui/html/images-audio-video.html": ["HTML","Web & UI","Software Engineering"],
  "blog-articles/web-ui/html/metadata-and-seo.html": ["HTML","Web & UI","Software Engineering"],
  "blog-articles/web-ui/html/resource-hints.html": ["HTML","Web & UI","Software Engineering"],
  "blog-articles/web-ui/html/semantic-html.html": ["HTML","Web & UI","Software Engineering"],
  "blog-articles/web-ui/html/tables.html": ["HTML","Web & UI","Software Engineering"],
  "blog-articles/web-ui/html/validation-testing-tooling.html": ["HTML","Web & UI","Software Engineering"],
  "blog-articles/web-ui/react/react-api-integration.html": ["React","Web & UI","Software Engineering","Networks","Software Design & Architecture"],
  "blog-articles/web-ui/react/react-deployment-production-infrastructure.html": ["React","Web & UI","Software Engineering","Dev(Sec)Ops","SDLC"],
  "blog-articles/web-ui/react/react-ecosystem.html": ["React","Web & UI","Software Engineering"],
  "blog-articles/web-ui/react/react-fundamentals.html": ["React","Web & UI","Software Engineering"],
  "blog-articles/web-ui/react/react-routing-and-navigation.html": ["React","Web & UI","Software Engineering","Software Design & Architecture"],
  "blog-articles/web-ui/react/react-security-article.html": ["React","Web & UI","Software Engineering","Cyber Security","Software Security"],
  "blog-articles/web-ui/react/react-state-management.html": ["React","Web & UI","Software Engineering","Software Design & Architecture"],
  "blog-articles/web-ui/vue/enterprise-vuejs-development.html": ["Vue.js","Web & UI","Software Engineering","Software Design & Architecture","SDLC"],
  "blog-articles/web-ui/vue/vue-application-architectures.html": ["Vue.js","Web & UI","Software Engineering","Software Design & Architecture","SDLC"],
  "blog-articles/web-ui/vue/vue-build-deployment-devops.html": ["Vue.js","Web & UI","Software Engineering","Dev(Sec)Ops","SDLC"],
  "blog-articles/web-ui/vue/vue-ecosystem-article.html": ["Vue.js","Web & UI","Software Engineering"],
  "blog-articles/web-ui/vue/vue-security-article.html": ["Vue.js","Web & UI","Software Engineering","Cyber Security","Software Security"],
  "blog-articles/computer-graphics/color-science-human-vision.html": ["Computer Graphics", "Human Biology", "Physics"],
  "blog-articles/swe/sdlc/ai-native-sdlc.html": ["SDLC", "Generative AI", "AI Agents", "AI Strategy", "Software Engineering"],
  "blog-articles/biology/human-biology/human-aging.html": ["Human Biology","Biology"],
  "blog-articles/biology/human-biology/nutrition-and-disease.html": ["Human Biology","Biology","Chemistry"],
  "blog-articles/programming-languages/python/django/django-async-background-jobs.html": ["Django","Python","Redis","Dev(Sec)Ops","Software Engineering"],
  "blog-articles/programming-languages/python/django/django-caching-performance.html": ["Django","Python","Redis","Dev(Sec)Ops","Software Engineering"],
  "blog-articles/programming-languages/python/django/django-in-production.html": ["Django","Python","Cloud","Dev(Sec)Ops","Cyber Security","Software Engineering"],
  "blog-articles/programming-languages/python/django/django-rest-framework-in-practice.html": ["Django","Python","Web & UI","Software Design & Architecture","Software Engineering"],
  "blog-articles/programming-languages/python/django/django-security.html": ["Django","Python","Software Security","Cyber Security","Software Engineering"],
  "blog-articles/programming-languages/python/django/django-testing-quality-assurance.html": ["Django","Python","SDLC","Software Engineering"],
  "blog-articles/programming-languages/python/python-ai.html": ["Python","Generative AI","AI Agents","Artificial Intelligence","Software Engineering"],
  "blog-articles/programming-languages/python/python-ast-module.html": ["Python","Programming Languages","Software Engineering"],
  "blog-articles/programming-languages/python/python-bytecode.html": ["Python","Programming Languages","Software Engineering"],
  "blog-articles/programming-languages/python/python-c-extensions.html": ["Python","High-Performance Computing","Programming Languages","Software Engineering"],
  "blog-articles/programming-languages/python/python-cloud-computing.html": ["Python","Cloud","AWS","Azure","GCP","Software Engineering"],
  "blog-articles/programming-languages/python/python-code-quality.html": ["Python","SDLC","Dev(Sec)Ops","Software Engineering"],
  "blog-articles/programming-languages/python/python-conditional-statements.html": ["Python","Programming Languages","Software Engineering"],
  "blog-articles/programming-languages/python/python-cybersecurity.html": ["Python","Cyber Security","Pentesting","Network Security","Software Engineering"],
  "blog-articles/programming-languages/python/python-cython.html": ["Python","High-Performance Computing","Programming Languages","Software Engineering"],
  "blog-articles/programming-languages/python/python-data-types.html": ["Python","Programming Languages","Software Engineering"],
  "blog-articles/programming-languages/python/python-decorators.html": ["Python","Programming Languages","Software Engineering"],
  "blog-articles/programming-languages/python/python-deployment.html": ["Python","Dev(Sec)Ops","Cloud","Software Engineering"],
  "blog-articles/programming-languages/python/python-descriptors.html": ["Python","Programming Languages","Software Engineering"],
  "blog-articles/programming-languages/python/python-design-patterns.html": ["Python","Software Design & Architecture","Programming Languages","Software Engineering"],
  "blog-articles/programming-languages/python/python-dynamic-imports.html": ["Python","Programming Languages","Software Engineering"],
  "blog-articles/programming-languages/python/python-introspection.html": ["Python","Programming Languages","Software Engineering"],
  "blog-articles/programming-languages/python/python-loops.html": ["Python","Programming Languages","Software Engineering"],
  "blog-articles/programming-languages/python/python-metaclasses.html": ["Python","Programming Languages","Software Engineering"],
  "blog-articles/programming-languages/python/python-monkey-patching.html": ["Python","Programming Languages","Software Engineering"],
  "blog-articles/programming-languages/python/python-operators.html": ["Python","Programming Languages","Software Engineering"],
  "blog-articles/programming-languages/python/python-reflection.html": ["Python","Programming Languages","Software Engineering"],
  "blog-articles/programming-languages/python/python-robotics-iot.html": ["Python","IoT","Robotics","Physical AI","Software Engineering"],
  "blog-articles/programming-languages/python/python-software-architecture.html": ["Python","Software Design & Architecture","Programming Languages","Software Engineering"],
  "blog-articles/programming-languages/python/python-syntax.html": ["Python","Programming Languages","Software Engineering"],
  "blog-articles/programming-languages/python/python-variables.html": ["Python","Programming Languages","Software Engineering"],
  "blog-articles/ai/evolutionary-computation.html": ["Artificial Intelligence","Machine Learning","Algorithms"],
  "blog-articles/ai/knowledge-representation-and-reasoning.html": ["Artificial Intelligence","Logic"],
  "blog-articles/ai/ml/supervised-learning.html": ["Machine Learning","Artificial Intelligence","Statistics"],
  "blog-articles/ai/probabilistic-ai-reasoning-under-uncertainty.html": ["Artificial Intelligence","Machine Learning","Statistics"],
  "blog-articles/ai/search-planning-problem-solving.html": ["Artificial Intelligence","Algorithms","Software Engineering"],
  "blog-articles/architecture/architectural-design-principles.html": ["Architecture","Construction","Engineering"],
  "blog-articles/architecture/architectural-practice.html": ["Architecture","Construction","Engineering"],
  "blog-articles/computer-graphics/computer-graphics-applications.html": ["Computer Graphics","High-Performance Computing","Hardware","Software Engineering"],
  "blog-articles/computer-graphics/graphics-systems.html": ["Computer Graphics","High-Performance Computing","Hardware","Software Engineering"],
  "blog-articles/computer-vision/camera-models-3d-geometry.html": ["Computer Vision","Machine Learning","Artificial Intelligence"],
  "blog-articles/computer-vision/classical-computer-vision.html": ["Computer Vision","Machine Learning","Artificial Intelligence"],
  "blog-articles/computer-vision/core-computer-vision-tasks.html": ["Computer Vision","Machine Learning","Artificial Intelligence"],
  "blog-articles/computer-vision/cv-application-domains.html": ["Computer Vision","Machine Learning","Artificial Intelligence"],
  "blog-articles/computer-vision/cv-evaluation-reliability.html": ["Computer Vision","Machine Learning","Artificial Intelligence"],
  "blog-articles/computer-vision/cv-production-engineering.html": ["Computer Vision","Machine Learning","Artificial Intelligence","Dev(Sec)Ops","Engineering"],
  "blog-articles/computer-vision/deep-learning-for-vision.html": ["Computer Vision","Machine Learning","Artificial Intelligence"],
  "blog-articles/computer-vision/generative-vision-language-models.html": ["Computer Vision","Generative AI","Machine Learning","Artificial Intelligence"],
  "blog-articles/computer-vision/image-processing.html": ["Computer Vision","Computer Graphics","Machine Learning","Artificial Intelligence"],
  "blog-articles/computer-vision/seeing-in-depth.html": ["Computer Vision","Machine Learning","Artificial Intelligence"],
  "blog-articles/computer-vision/video-understanding-tracking.html": ["Computer Vision","Machine Learning","Artificial Intelligence"],
  "blog-articles/engineering/power-engineering/electrical-power-generation.html": ["Power Engineering","Electronics","Cyber-Physical Systems","Engineering"],
  "blog-articles/engineering/power-engineering/power-transmission-systems.html": ["Power Engineering","Electronics","Cyber-Physical Systems","Engineering"],
  "blog-articles/mainframes/jcl.html": ["Mainframes","Operating Systems","Programming Languages","Software Engineering"],
  "blog-articles/mainframes/mainframe-databases.html": ["Mainframes","Data Engineering","Software Engineering"],
  "blog-articles/mainframes/mainframe-hardware-architecture.html": ["Mainframes","Hardware","Operating Systems","Engineering"],
  "blog-articles/mainframes/mainframe-operating-systems.html": ["Mainframes","Operating Systems","Hardware"],
  "blog-articles/mainframes/mainframe-programming-languages.html": ["Mainframes","Programming Languages","Software Engineering"],
  "blog-articles/mainframes/mainframe-storage-data-management.html": ["Mainframes","Data Engineering","Hardware","Operating Systems"],
  "blog-articles/mainframes/mainframe-transaction-processing.html": ["Mainframes","Data Engineering","Software Engineering"],
  "blog-articles/professions-occupations-roles/tech/IT-info-systems/enterprise-applications-careers.html": ["IT Roles","Business","Data Engineering","Software Engineering"],
  "blog-articles/professions-occupations-roles/tech/IT-info-systems/enterprise-infrastructure-careers.html": ["IT Roles","Cloud","Hardware","Networks","Dev(Sec)Ops"],
  "blog-articles/professions-occupations-roles/tech/IT-info-systems/it-governance-and-management-careers.html": ["IT Roles","Business","SDLC","Cyber Security"],
  "blog-articles/professions-occupations-roles/tech/IT-info-systems/it-support-and-service-management-careers.html": ["IT Roles","Dev(Sec)Ops","Learning","Software Engineering"],
  "blog-articles/professions-occupations-roles/tech/IT-info-systems/systems-administration-careers.html": ["IT Roles","Operating Systems","Networks","Dev(Sec)Ops"],
  "blog-articles/programming-languages/go/gin/gin-handlers-and-controllers.html": ["Gin","Go","Web & UI","Software Engineering"],
  "blog-articles/programming-languages/go/gin/gin-middleware.html": ["Gin","Go","Web & UI","Software Engineering"],
  "blog-articles/programming-languages/go/gin/gin-request-handling-and-data-binding.html": ["Gin","Go","Web & UI","Software Engineering"],
  "blog-articles/programming-languages/go/gin/gin-response-handling.html": ["Gin","Go","Web & UI","Software Engineering"],
  "blog-articles/programming-languages/go/gin/gin-routing-and-http-methods.html": ["Gin","Go","Web & UI","Software Engineering"],
  "blog-articles/programming-languages/go/go-architecture-design-patterns.html": ["Go","Software Design & Architecture","Programming Languages","Software Engineering"],
  "blog-articles/programming-languages/go/go-concurrency-and-parallelism.html": ["Go","High-Performance Computing","Programming Languages","Software Engineering"],
  "blog-articles/programming-languages/go/go-control-flow.html": ["Go","Programming Languages","Software Engineering"],
  "blog-articles/programming-languages/go/go-data-structures-and-collections.html": ["Go","Programming Languages","Software Engineering"],
  "blog-articles/programming-languages/go/go-error-handling-and-reliability.html": ["Go","Programming Languages","Software Engineering"],
  "blog-articles/programming-languages/go/go-functions-and-paradigms.html": ["Go","Programming Languages","Software Engineering"],
  "blog-articles/programming-languages/go/go-object-oriented-programming.html": ["Go","Programming Languages","Software Engineering"],
  "blog-articles/programming-languages/go/go-syntax-and-basic-types.html": ["Go","Programming Languages","Software Engineering"],
  "blog-articles/programming-languages/go/go-web-and-backend-development.html": ["Go","Web & UI","Networks","Programming Languages","Software Engineering"],
  "blog-articles/biology/human-biology/attention-executive-function.html": ["Human Biology", "Biology"],
  "blog-articles/biology/human-biology/bioinformatics-human-biology.html": ["Human Biology", "Biology", "Data Engineering", "Statistics"],
  "blog-articles/biology/human-biology/brain-organization.html": ["Human Biology", "Biology"],
  "blog-articles/biology/human-biology/emotion-motivation-reward.html": ["Human Biology", "Biology"],
  "blog-articles/biology/human-biology/language-social-cognition.html": ["Human Biology", "Biology"],
  "blog-articles/biology/human-biology/learning-and-memory.html": ["Human Biology", "Biology", "Learning"],
  "blog-articles/biology/human-biology/motor-control-and-coordination.html": ["Human Biology", "Biology"],
  "blog-articles/biology/human-biology/nervous-system.html": ["Human Biology", "Biology"],
  "blog-articles/biology/human-biology/neurological-psychiatric-disorders.html": ["Human Biology", "Biology"],
  "blog-articles/biology/human-biology/neuroplasticity.html": ["Human Biology", "Biology", "Learning"],
  "blog-articles/biology/human-biology/sensory-processing-and-perception.html": ["Human Biology", "Biology"],
  "blog-articles/biology/human-biology/sleep-and-circadian-rhythms.html": ["Human Biology", "Biology"],
  "blog-articles/statistics/descriptive-statistics.html": ["Statistics", "Math"],
  "blog-articles/statistics/probability-distributions.html": ["Statistics", "Math"],
  "blog-articles/statistics/sampling-and-central-limit-theorem.html": ["Statistics", "Math"],
  "blog-articles/statistics/estimation-and-confidence-intervals.html": ["Statistics", "Math"],
  "blog-articles/statistics/hypothesis-testing-and-power.html": ["Statistics", "Math"],
  "blog-articles/statistics/correlation-and-linear-regression.html": ["Statistics", "Math"],
  "blog-articles/math/statistics/conditional-probability-and-independence.html": ["Statistics", "Math"],
  "blog-articles/math/statistics/counting-and-combinatorics.html": ["Statistics", "Math"],
  "blog-articles/math/statistics/data-and-measurement.html": ["Statistics", "Math"],
  "blog-articles/math/statistics/data-organization-and-summarization.html": ["Statistics", "Math"],
  "blog-articles/math/statistics/distributional-characteristics.html": ["Statistics", "Math"],
  "blog-articles/math/statistics/exploratory-data-analysis.html": ["Statistics", "Math"],
  "blog-articles/math/statistics/measures-of-central-tendency.html": ["Statistics", "Math"],
  "blog-articles/math/statistics/measures-of-dispersion.html": ["Statistics", "Math"],
  "blog-articles/math/statistics/statistical-data-visualization.html": ["Statistics", "Math"],
  "blog-articles/math/statistics/stats-mathcl-fndtns.html": ["Statistics", "Math"],
  "blog-articles/game-theory/game-applications.html": ["Game Theory", "Math", "Business", "Artificial Intelligence"],
  "blog-articles/game-theory/game-classification.html": ["Game Theory", "Math"],
  "blog-articles/game-theory/game-limitations.html": ["Game Theory", "Math", "Philosophy", "Ethics"],
  "blog-articles/game-theory/game-math-tools.html": ["Game Theory", "Math"],
  "blog-articles/game-theory/game-representations.html": ["Game Theory", "Math"],
  "blog-articles/game-theory/game-theory-cs-ai.html": ["Game Theory", "Artificial Intelligence", "Software Engineering", "Math"],
  "blog-articles/hardware/computer-architecture-and-organization.html": ["Hardware", "Engineering", "High-Performance Computing"],
  "blog-articles/hardware/emerging-hardware-technologies.html": ["Hardware", "Engineering", "Futurism"],
  "blog-articles/hardware/enterprise-hardware-infrastructure.html": ["Hardware", "Engineering", "Dev(Sec)Ops"],
  "blog-articles/hardware/hardware-installation-maintenance-troubleshooting.html": ["Hardware", "Engineering"],
  "blog-articles/writing/research-sources-evidence.html": ["Writing", "Technical Writing", "Learning"],
  "blog-articles/writing/tools-technologies-writers.html": ["Writing", "Technical Writing", "Society & Technology"],
  "blog-articles/ew/electronic-attack-techniques.html": ["Electronic Warfare", "Electronics", "Physics", "Cyber Security"],
  "blog-articles/ew/electronic-protection-and-resilience.html": ["Electronic Warfare", "Electronics", "Network Security", "Cyber Security"],
  "blog-articles/ew/electronic-support-sigint.html": ["Electronic Warfare", "Electronics", "Networks", "Cyber Security"],
  "blog-articles/ew/emerging-ew-technologies.html": ["Electronic Warfare", "Electronics", "Artificial Intelligence", "Futurism"],
  "blog-articles/ew/ew-modeling-simulation-testing.html": ["Electronic Warfare", "Engineering", "Electronics"],
  "blog-articles/ew/ew-platforms-and-operational-environments.html": ["Electronic Warfare", "Engineering", "Cyber-Physical Systems"],
  "blog-articles/ew/ew-systems-engineering.html": ["Electronic Warfare", "Engineering", "Electronics"],
  "blog-articles/ew/radar-sensing-ew-interaction.html": ["Electronic Warfare", "Electronics", "Physics"],
  "blog-articles/ai/physical_ai/continual-and-lifelong-learning.html": ["Physical AI", "Machine Learning", "Robotics", "Artificial Intelligence"],
  "blog-articles/ai/physical_ai/multi-agent-physical-intelligence.html": ["Physical AI", "AI Agents", "Game Theory", "Robotics", "Artificial Intelligence"],
  "blog-articles/ai/physical_ai/neuro-symbolic-and-hybrid-systems.html": ["Physical AI", "Artificial Intelligence", "Robotics"],
  "blog-articles/ai/physical_ai/self-improving-physical-systems.html": ["Physical AI", "Machine Learning", "Robotics"],
  "blog-articles/ai/physical_ai/humanoid-intelligence.html": ["Physical AI", "Robotics", "Artificial Intelligence"],
  "blog-articles/ai/physical_ai/classical-and-modern-control.html": ["Physical AI", "Control Theory", "Dynamic Systems", "Robotics", "Engineering"],
  "blog-articles/ai/physical_ai/foundation-models-for-physical-ai.html": ["Physical AI", "Generative AI", "Robotics", "Artificial Intelligence"],
  "blog-articles/ai/physical_ai/generative-and-predictive-models.html": ["Physical AI", "Generative AI", "Machine Learning", "Robotics"],
  "blog-articles/ai/physical_ai/imitation-learning-and-demonstration.html": ["Physical AI", "Machine Learning", "Robotics"],
  "blog-articles/ai/physical_ai/motion-planning.html": ["Physical AI", "Robotics", "Artificial Intelligence"],
  "blog-articles/ai/physical_ai/reactive-behavior.html": ["Physical AI", "Intelligent Control", "Dynamic Systems", "Robotics"],
  "blog-articles/ai/physical_ai/reinforcement-learning.html": ["Physical AI", "Machine Learning", "Robotics", "Artificial Intelligence"],
  "blog-articles/ai/physical_ai/representations-of-the-physical-world.html": ["Physical AI", "Robotics", "Computer Vision"],
  "blog-articles/ai/physical_ai/robotics-hardware-and-mechatronics.html": ["Physical AI", "Robotics", "Hardware", "Engineering"],
  "blog-articles/ai/physical_ai/task-planning.html": ["Physical AI", "Artificial Intelligence", "Robotics"],
  "blog-articles/ai/physical_ai/traditional-ai-ml-physicalai.html": ["Physical AI", "Machine Learning", "Artificial Intelligence", "Robotics"],
  "blog-articles/ai/physical_ai/world-models.html": ["Physical AI", "Machine Learning", "Robotics"],
  "blog-articles/programming-languages/cpp/cpp-core-data-structures.html": ["C++", "Programming Languages", "Software Engineering", "Hardware"],
  "blog-articles/programming-languages/cpp/cpp-memory-management.html": ["C++", "Programming Languages", "Software Engineering", "Operating Systems", "Hardware"],
  "blog-articles/programming-languages/cpp/cpp-oop.html": ["C++", "Programming Languages", "Software Engineering", "Software Design & Architecture"],
  "blog-articles/ai/physical_ai/computer-vision-and-spatial-perception.html": ["Physical AI", "Computer Vision", "Robotics", "Artificial Intelligence"],
  "blog-articles/ai/physical_ai/physical-modeling.html": ["Physical AI", "Robotics", "Physics", "Engineering"],
  "blog-articles/ai/physical_ai/sensor-fusion-and-state-estimation.html": ["Physical AI", "Robotics", "Computer Vision"],
  "blog-articles/firearms/operating-mechanisms-firearms.html": ["Firearms Engineering", "Engineering", "Physics", "Hardware"],
  "blog-articles/ai/physical_ai/sensors-sensory-modalities.html": ["Physical AI", "Robotics", "Computer Vision", "Cyber-Physical Systems", "Engineering"],
  "blog-articles/kafka/kafka-in-microservices.html": ["Apache Kafka", "Software Design & Architecture", "Software Engineering", "Data Engineering", "Dev(Sec)Ops"],
  "blog-articles/kafka/kafka-java-spring.html": ["Apache Kafka", "Java", "Spring", "Software Engineering", "Data Engineering"],
  "blog-articles/redis/redis-architecture-patterns.html": ["Redis", "Software Design & Architecture", "Software Engineering", "Data Engineering", "Dev(Sec)Ops"],
  "blog-articles/futurism/computation-futurism.html": ["Futurism", "Society & Technology", "Engineering"],
  "blog-articles/git/git-branch-management.html": ["Git", "Dev(Sec)Ops", "Software Engineering", "SDLC"],
  "blog-articles/git/git-security.html": ["Git", "Software Security", "Cyber Security", "Dev(Sec)Ops", "Software Engineering"],
  "blog-articles/git/git-troubleshooting.html": ["Git", "Dev(Sec)Ops", "Software Engineering"],
  "blog-articles/logic/arguments-and-inference.html": ["Logic", "Math", "Philosophy"],
  "blog-articles/logic/classical-propositional-logic.html": ["Logic", "Math", "Philosophy"],
  "blog-articles/logic/first-order-logic.html": ["Logic", "Math", "Philosophy"],
  "blog-articles/logic/first-order-semantics.html": ["Logic", "Math", "Philosophy"],
  "blog-articles/logic/informal-logic.html": ["Logic", "Philosophy"],
  "blog-articles/logic/proof-systems-propositional-logic.html": ["Logic", "Math", "Philosophy"],
  "blog-articles/chemistry/atomic-theory-and-structure.html": ["Chemistry", "Physics"],
  "blog-articles/chemistry/chemical-bonding.html": ["Chemistry", "Physics"],
  "blog-articles/chemistry/intermolecular-forces.html": ["Chemistry", "Physics"],
  "blog-articles/chemistry/molecular-structure.html": ["Chemistry", "Physics"],
  "blog-articles/chemistry/periodic-table-and-periodic-trends.html": ["Chemistry", "Physics"],
  "blog-articles/chemistry/quantum-chemistry-and-electronic-structure.html": ["Chemistry", "Physics"],
  "blog-articles/industries/fintech/consumer-fintech.html": ["FinTech", "Finance", "Business", "Society & Technology"],
  "blog-articles/industries/fintech/emerging-fintech.html": ["FinTech", "Finance", "Business", "Society & Technology"],
  "blog-articles/industries/fintech/enterprise-fintech.html": ["FinTech", "Finance", "Business", "Society & Technology"],
  "blog-articles/industries/fintech/fintech-architecture.html": ["FinTech", "Finance", "Software Design & Architecture", "Data Engineering"],
  "blog-articles/industries/fintech/fintech-regulation.html": ["FinTech", "Finance", "Law", "Society & Civics"],
  "blog-articles/industries/fintech/fintech-stack-ledger.html": ["FinTech", "Finance", "Software Design & Architecture", "Data Engineering"],
  "blog-articles/appliances/refrigerator-freezer-engineering.html": ["Refrigeration and Food Preservation", "Appliances", "Engineering"],
  "blog-articles/appliances/dishwasher-engineering.html": ["Cleaning Appliances", "Appliances", "Engineering"],
  "blog-articles/kubernetes/kubernetes-architecture.html": ["Kubernetes", "Cloud", "Dev(Sec)Ops", "Software Engineering", "Software Design & Architecture"],
  "blog-articles/kubernetes/kubernetes-objects-and-manifests.html": ["Kubernetes", "Cloud", "Dev(Sec)Ops", "Software Engineering"],
  "blog-articles/kubernetes/kubernetes-scheduling.html": ["Kubernetes", "Cloud", "Dev(Sec)Ops", "Software Engineering"],
  "blog-articles/kubernetes/kubernetes-workload-resources.html": ["Kubernetes", "Cloud", "Dev(Sec)Ops", "Software Engineering", "Software Design & Architecture"],
  "blog-articles/web-ui/who-knows-what-changed.html": ["Web & UI", "JavaScript", "Angular", "Software Engineering", "Software Design & Architecture"],
  "blog-articles/swe/design_patterns/api-gateway-patterns.html": ["Software Design Patterns", "Software Design & Architecture", "Software Engineering", "Networks", "Cloud"],
  "blog-articles/swe/design_patterns/application-architecture-patterns.html": ["Software Design Patterns", "Software Design & Architecture", "Software Engineering", "Architecture"],
  "blog-articles/swe/design_patterns/behavioral-patterns.html": ["Software Design Patterns", "Software Design & Architecture", "Software Engineering"],
  "blog-articles/swe/design_patterns/creational-design-patterns.html": ["Software Design Patterns", "Software Design & Architecture", "Software Engineering"],
  "blog-articles/swe/design_patterns/data-patterns.html": ["Software Design Patterns", "Software Design & Architecture", "Software Engineering", "Data Engineering"],
  "blog-articles/swe/design_patterns/deployment-patterns.html": ["Software Design Patterns", "Software Design & Architecture", "Software Engineering", "Dev(Sec)Ops"],
  "blog-articles/swe/design_patterns/distributed-transaction-patterns.html": ["Software Design Patterns", "Software Design & Architecture", "Software Engineering", "Data Engineering"],
  "blog-articles/swe/design_patterns/messaging-event-driven-patterns.html": ["Software Design Patterns", "Software Design & Architecture", "Software Engineering", "Networks"],
  "blog-articles/swe/design_patterns/resilience_patterns.html": ["Software Design Patterns", "Software Design & Architecture", "Software Engineering", "Engineering"],
  "blog-articles/swe/design_patterns/structural-patterns.html": ["Software Design Patterns", "Software Design & Architecture", "Software Engineering"],
  "blog-articles/spring/spring-boot.html": ["Java", "Spring", "Software Engineering", "Cloud", "Dev(Sec)Ops"],
  "blog-articles/programming-languages/java/java-ai-ml.html": ["Java", "Machine Learning", "Artificial Intelligence", "Software Engineering"],
  "blog-articles/programming-languages/java/jvm-languages.html": ["Java", "Programming Languages", "Software Engineering"],
  "blog-articles/spring/spring-core-container.html": ["Java", "Spring", "Software Engineering", "Software Design & Architecture"],
  "blog-articles/spring/spring-ecosystem.html": ["Java", "Spring", "Software Engineering", "Software Design & Architecture"],
  "blog-articles/spring/spring-expression-language.html": ["Java", "Spring", "Software Engineering"],
  "blog-articles/programming-languages/java/cloud-native-java.html": ["Java", "Cloud", "Software Engineering", "Dev(Sec)Ops", "Docker", "Kubernetes"],
  "blog-articles/programming-languages/java/java-testing.html": ["Java", "Software Engineering", "SDLC"],
  "blog-articles/robotics/service-robotics.html": ["Physical AI", "Robotics", "Engineering", "Cyber-Physical Systems"],
  "blog-articles/math/linear_algebra/vectors.html": ["Linear Algebra", "Math"],
  "blog-articles/robotics/industrial-robotics.html": ["Robotics", "Engineering", "ICS/OT Security", "Cyber-Physical Systems", "Control Engineering Domains", "Dynamic Systems"],
  "blog-articles/firearms/external-and-terminal-ballistics.html": ["Firearms Engineering", "Engineering", "Physics"],
  "blog-articles/robotics/robot-mechanisms.html": ["Robotics", "Engineering", "Kinematics"],
  "blog-articles/firearms/internal-ballistics.html": ["Firearms Engineering", "Engineering", "Physics", "Hardware"],
  "blog-articles/construction/construction-emerging-trends.html": ["Construction", "Engineering", "Society & Technology"],
  "blog-articles/swe/software-ontology.html": ["Software Engineering", "Software Design & Architecture", "Engineering", "Philosophy"],
  "blog-articles/postgresql/postgresql_installation_administration.html": ["PostgreSQL", "Data Engineering", "Software Engineering"],
  "blog-articles/postgresql/postgresql_database_objects.html": ["PostgreSQL", "Data Engineering", "Software Engineering"],
  "blog-articles/postgresql/postgresql_data_types.html": ["PostgreSQL", "Data Engineering", "Software Engineering"],
  "blog-articles/postgresql/postgresql_schema_design_modeling.html": ["PostgreSQL", "Data Engineering", "Software Engineering"],
  "blog-articles/postgresql/postgresql_querying.html": ["PostgreSQL", "Data Engineering", "Software Engineering"],
  "blog-articles/postgresql/postgresql_query_processing.html": ["PostgreSQL", "Data Engineering", "Software Engineering"],
  "blog-articles/postgresql/postgresql_indexing.html": ["PostgreSQL", "Data Engineering", "Software Engineering"],
  "blog-articles/postgresql/postgresql_transactions_concurrency.html": ["PostgreSQL", "Data Engineering", "Software Engineering"],
  "blog-articles/postgresql/postgresql-internals-process-architecture-storage-layout.html": ["PostgreSQL", "Data Engineering", "Software Engineering"],
  "blog-articles/postgresql/postgresql-statistics-o10n.html": ["PostgreSQL", "Data Engineering", "Software Engineering"],
  "blog-articles/postgresql/postgresql_mvcc_vacuum_bloat.html": ["PostgreSQL", "Data Engineering", "Software Engineering"],
  "blog-articles/postgresql/postgresql_write_ahead_logging.html": ["PostgreSQL", "Data Engineering", "Software Engineering"],
  "blog-articles/postgresql/postgresql_backup_recovery.html": ["PostgreSQL", "Data Engineering", "Software Engineering"],
  "blog-articles/postgresql/postgresql_partitioning.html": ["PostgreSQL", "Data Engineering", "Software Engineering"],
  "blog-articles/postgresql/postgresql_performance_engineering.html": ["PostgreSQL", "Dev(Sec)Ops", "Data Engineering", "Software Engineering"],
  "blog-articles/postgresql/postgresql-m8g-o11y.html": ["PostgreSQL", "Dev(Sec)Ops", "Data Engineering", "Software Engineering"],
  "blog-articles/postgresql/postgresql-production.html": ["PostgreSQL", "Dev(Sec)Ops", "Data Engineering", "Software Engineering"],
  "blog-articles/postgresql/postgresql_replication_high_availability.html": ["PostgreSQL", "Data Engineering", "Software Engineering"],
  "blog-articles/postgresql/postgresql-scaling.html": ["PostgreSQL", "Data Engineering", "Software Engineering"],
  "blog-articles/postgresql/postgresql-cloud.html": ["PostgreSQL", "Cloud", "Data Engineering", "Software Engineering"],
  "blog-articles/postgresql/postgresql_security.html": ["PostgreSQL", "Cyber Security", "Data Engineering", "Software Engineering"],
  "blog-articles/postgresql/postgresql_extensions.html": ["PostgreSQL", "Data Engineering", "Software Engineering"],
  "blog-articles/postgresql/postgresql-functions-procedural.html": ["PostgreSQL", "Data Engineering", "Software Engineering"],
  "blog-articles/postgresql/postgresql_triggers.html": ["PostgreSQL", "Data Engineering", "Software Engineering"],
  "blog-articles/postgresql/postgresql_json_semi_structured_data.html": ["PostgreSQL", "Data Engineering", "Software Engineering"],
  "blog-articles/postgresql/postgresql-full-text-search.html": ["PostgreSQL", "Data Engineering", "Software Engineering"],
  "blog-articles/postgresql/postgresql-application-integration.html": ["PostgreSQL", "Software Engineering", "Data Engineering"],
  "blog-articles/postgresql/postgresql-internals-query-engine-runtime-extension-apis.html": ["PostgreSQL", "Data Engineering", "Software Engineering"],
  "blog-articles/firearms/functional-architecture-of-firearms.html": ["Firearms Engineering", "Engineering", "Hardware", "Physics"],
  "blog-articles/law/emerging-issues-in-law.html": ["Law", "Society & Civics", "Society & Technology", "Artificial Intelligence"],
  "blog-articles/operating-systems/how-do-you-know-thats-still-true.html": ["Operating Systems", "Networks", "Cyber Security"],
  "blog-articles/operating-systems/interprocess-communication.html": ["Operating Systems", "Software Engineering", "Networks"],
  "blog-articles/ai/genai/ai-agents/production-engineering-for-ai-agents.html": ["AI Agents", "Generative AI", "Dev(Sec)Ops", "Software Engineering"],
  "blog-articles/operating-systems/os-security-and-protection.html": ["Operating Systems", "Cyber Security", "Software Security"],
  "blog-articles/ai/genai/ai-agents/agent-observability.html": ["AI Agents", "Generative AI", "Dev(Sec)Ops", "Artificial Intelligence"],
  "blog-articles/ai/genai/ai-agents/agent-reliability-safety-engineering.html": ["AI Agents", "Generative AI", "AI Security", "Engineering", "Dev(Sec)Ops"],
  "blog-articles/ai/genai/ai-agents/cheaper-per-what.html": ["AI Agents", "Generative AI", "AI Strategy", "High-Performance Computing", "Dev(Sec)Ops"],
  "blog-articles/ai/genai/ai-agents/evaluating-ai-agents.html": ["AI Agents", "Generative AI", "Machine Learning", "Artificial Intelligence"],
  "blog-articles/engineering/philosophy-of-engineering.html": ["Engineering", "Philosophy"],
  "blog-articles/industries/tech-industry/technology-verticals.html": ["Business", "Society & Technology", "Engineering"],
  "blog-articles/web-ui/browser-web-platform-internals.html": ["Web & UI", "Software Engineering", "Operating Systems", "Networks"],
  "blog-articles/stylometry/levels-of-stylometric-analysis.html": ["Stylometry", "Machine Learning", "Technical Writing"],
  "blog-articles/ai/ai-security/ai-security-roles.html": ["AI Security", "Cyber Security", "Machine Learning", "AI Strategy"],
  "blog-articles/stylometry/characterising-writing-style.html": ["Stylometry", "Machine Learning", "Technical Writing", "Privacy"],
  "blog-articles/swe/koine-meta-model.html": ["Software Engineering", "Engineering", "Software Design & Architecture", "Philosophy"],
  "blog-articles/swe/privacy-by-design.html": ["Privacy", "Cyber Security", "Software Security", "Software Engineering", "Software Design & Architecture"],
  "blog-articles/web-ui/when-does-it-tell-you.html": ["Web & UI", "Software Engineering", "Programming Languages", "Software Design & Architecture"],
  "blog-articles/business/contemporary-business-issues.html": ["Business", "Society & Technology", "Society & Civics"],
  "blog-articles/swe/relational-database-engines.html": ["Data Engineering", "Software Engineering", "Software Design & Architecture"],
  "blog-articles/ai/ai-organisational-roles.html": ["Artificial Intelligence", "AI Strategy", "Business", "Machine Learning"],
  "blog-articles/ai/what-crosses-the-boundary.html": ["Artificial Intelligence", "AI Strategy", "Business", "Software Engineering"],
  "blog-articles/ai/which-term-do-you-own.html": ["Artificial Intelligence", "AI Strategy", "Machine Learning", "High-Performance Computing", "Dev(Sec)Ops"],
  "blog-articles/technical-writing/technical-descriptions-and-explanations.html": ["Technical Writing", "Learning", "Philosophy", "Engineering"],
  "blog-articles/programming-languages/who-pays-and-when.html": ["Programming Languages", "Software Engineering", "Business", "Engineering"],
  "blog-articles/philosophy/normative-institutional-theory-of-social-organization.html": ["Philosophy", "Society & Civics", "Law"],
  "blog-articles/philosophy/what-is-the-category-for.html": ["Philosophy", "Learning", "Society & Civics"],
  "blog-articles/philosophy/the-resistance-interval.html": ["Philosophy", "Learning", "Society & Civics"],
  "blog-articles/kinematics/kinematics-in-robotics.html": ["Kinematics", "Robotics", "Engineering", "Math"],
  "blog-articles/automotive-engineering/vehicle-architecture.html": ["Automotive Engineering", "Engineering", "Cyber-Physical Systems", "Hardware"],
  "blog-articles/stylometry/history-stylometry.html": ["Stylometry", "Machine Learning", "Generative AI", "Technical Writing", "Privacy"],
  "blog-articles/ai/genai/tool-use-function-calling.html": ["Generative AI", "AI Agents", "Software Engineering", "Cyber Security", "Artificial Intelligence"],
  "blog-articles/ai/genai/emerging-genai.html": ["Generative AI", "AI Strategy", "Machine Learning", "Artificial Intelligence"],
  "blog-articles/ai/genai/generative-ai-science-engineering.html": ["Generative AI", "Machine Learning", "Engineering", "Artificial Intelligence"],
  "blog-articles/hpc/hpc-aiml.html": ["High-Performance Computing", "Generative AI", "Machine Learning", "Hardware", "Networks"],
  "blog-articles/ai/agi/what-makes-it-true.html": ["AGI", "Machine Learning", "Philosophy", "AI Strategy"],
  "blog-articles/ai/agi/what-is-supposed-to-stay-the-same.html": ["AGI", "Machine Learning", "AI Strategy", "Engineering"],
  "blog-articles/ai/agi/what-changes-and-how-fast.html": ["AGI", "Machine Learning", "AI Strategy", "Software Design & Architecture"],
  "blog-articles/ai/agi/over-what-does-it-have-to-hold.html": ["AGI", "Machine Learning", "Philosophy", "AI Strategy"],
  "blog-articles/hpc/how-much-has-to-be-in-flight.html": ["High-Performance Computing", "Hardware", "Engineering", "Operating Systems"],
  "blog-articles/hpc/hpc-applications.html": ["High-Performance Computing", "Engineering"],
  "blog-articles/hpc/hpc-operations.html": ["High-Performance Computing", "Engineering", "Dev(Sec)Ops", "Cyber Security"],
  "blog-articles/engineering/knowledge-graphs-and-metaphysics.html": ["Engineering", "Philosophy", "Data Engineering", "Generative AI", "Machine Learning"],
  "blog-articles/ai/agi/general-over-what.html": ["AGI", "Machine Learning", "Philosophy", "AI Strategy"],
  "blog-articles/competitive-programming/backtracking.html": ["Competitive Programming", "Algorithms", "Math", "Software Engineering"],
  "blog-articles/competitive-programming/the-root-is-the-only-promise.html": ["Competitive Programming", "Algorithms", "Math", "Software Engineering"],
  "blog-articles/competitive-programming/tries.html": ["Competitive Programming", "Algorithms", "Math", "Software Engineering"],
  "blog-articles/engineering/metaphysics-of-engineering.html": ["Engineering", "Philosophy"],
  "blog-articles/fluid-mechanics/which-way-can-a-ripple-travel.html": ["Fluid Mechanics", "Physics", "Engineering"],
  "blog-articles/ai/agi/what-would-tell-them-apart.html": ["AGI", "Machine Learning", "AI Strategy", "Philosophy"],
  "blog-articles/ai/ai-security/ai-security-frameworks.html": ["AI Security", "Cyber Security", "Machine Learning", "AI Strategy", "Software Security"],
  "blog-articles/competitive-programming/trees.html": ["Competitive Programming", "Algorithms", "Math", "Software Engineering"],
  "blog-articles/fluid-mechanics/turbulence-and-the-closure-problem.html": ["Fluid Mechanics", "Differential Equations", "Calculus", "Physics", "Engineering"],
  "blog-articles/cloud/multicloud/multicloud-patterns.html": ["Cloud", "AWS", "Azure", "GCP", "Networks", "Dev(Sec)Ops", "Software Design & Architecture"],
  "blog-articles/swe/api-design.html": ["Software Engineering", "Engineering", "Software Design & Architecture", "Cyber Security", "SDLC"],
  "blog-articles/swe/configuration-management.html": ["Software Engineering", "Engineering", "Software Design & Architecture", "SDLC", "Dev(Sec)Ops", "Cyber Security"],
  "blog-articles/swe/concurrency.html": ["Software Engineering", "Engineering", "Operating Systems", "Software Design & Architecture"],
  "blog-articles/swe/data-modeling.html": ["Software Engineering", "Engineering", "Data Engineering", "Software Design & Architecture"],
  "blog-articles/swe/distributed-systems.html": ["Software Engineering", "Engineering", "Networks", "Software Design & Architecture", "Dev(Sec)Ops"],
  "blog-articles/swe/refactoring-in-swe.html": ["Software Engineering", "Engineering", "Software Design & Architecture", "SDLC"],
  "blog-articles/swe/requirements-engineering.html": ["Software Engineering", "Engineering", "Software Design & Architecture", "SDLC"],
  "blog-articles/swe/software-maintenance.html": ["Software Engineering", "Engineering", "Software Design & Architecture", "SDLC", "Dev(Sec)Ops"],
  "blog-articles/swe/software-quality.html": ["Software Engineering", "Engineering", "Software Design & Architecture", "SDLC"],
  "blog-articles/swe/software-design.html": ["Software Engineering", "Engineering", "Software Design & Architecture", "SDLC"],
  "blog-articles/swe/swe-collaboration.html": ["Software Engineering", "Engineering", "Software Design & Architecture", "SDLC"],
  "blog-articles/swe/testing-in-swe.html": ["Software Engineering", "Engineering", "Software Design & Architecture", "SDLC"],
  "blog-articles/angular/enterprise-angular.html": ["Web & UI", "Software Engineering", "Angular", "Software Design & Architecture", "SDLC"],
  "blog-articles/angular/angular-ecosystem.html": ["Web & UI", "Software Engineering", "Angular", "Dev(Sec)Ops"],
  "blog-articles/angular/angular-components.html": ["Web & UI", "Software Engineering", "Angular", "Software Design & Architecture"],
  "blog-articles/angular/angular-templates.html": ["Web & UI", "Software Engineering", "Angular"],
  "blog-articles/angular/angular-data-binding.html": ["Web & UI", "Software Engineering", "Angular"],
  "blog-articles/angular/angular-directives.html": ["Web & UI", "Software Engineering", "Angular"],
  "blog-articles/angular/angular-dependency-injection.html": ["Web & UI", "Software Engineering", "Angular", "Software Design & Architecture"],
  "blog-articles/angular/angular-services.html": ["Web & UI", "Software Engineering", "Angular", "Software Design & Architecture"],
  "blog-articles/angular/angular-routing.html": ["Web & UI", "Software Engineering", "Angular"],
  "blog-articles/angular/angular-forms.html": ["Web & UI", "Software Engineering", "Angular"],
  "blog-articles/angular/angular-http.html": ["Web & UI", "Software Engineering", "Angular", "Networks", "Cyber Security"],
  "blog-articles/angular/rxjs.html": ["Web & UI", "Software Engineering", "Angular"],
  "blog-articles/angular/angular-signals.html": ["Web & UI", "Software Engineering", "Angular"],
  "blog-articles/angular/angular-change-detection.html": ["Web & UI", "Software Engineering", "Angular"],
  "blog-articles/angular/angular-lifecycle-hooks.html": ["Web & UI", "Software Engineering", "Angular"],
  "blog-articles/angular/angular-pipes.html": ["Web & UI", "Software Engineering", "Angular"],
  "blog-articles/angular/angular-material.html": ["Web & UI", "Software Engineering", "Angular"],
  "blog-articles/spring/spring-aop.html": ["Java", "Software Engineering", "Spring", "Software Design & Architecture"],
  "blog-articles/swe/security-in-swe.html": ["Cyber Security", "Software Security", "Software Engineering", "SDLC"],
  "blog-articles/swe/software-architecture.html": ["Software Engineering", "Engineering", "Software Design & Architecture"],
  "blog-articles/swe/systems-thinking-software-engineering.html": ["Software Engineering", "Engineering", "Software Design & Architecture", "SDLC"],
  "blog-articles/cloud/aws/aws-networking-services.html": ["Cloud", "AWS", "Networks", "Dev(Sec)Ops", "Cyber Security"],
  "blog-articles/physics/chicxulub.html": ["Earth Sciences", "Physics", "Philosophy"],
  "blog-articles/security/critical-infrastructure/commercial-facilities-cybersecurity.html": ["ICS/OT Security", "Cyber Security", "Cyber-Physical Systems", "Networks", "Engineering"],
  "blog-articles/philosophy/the-self-in-question.html": ["Philosophy"],
  "blog-articles/security/critical-infrastructure/dams-cyber-security.html": ["ICS/OT Security", "Cyber Security", "Cyber-Physical Systems", "Networks", "Engineering"],
  "blog-articles/security/critical-infrastructure/food-agriculture-cybersecurity.html": ["ICS/OT Security", "Cyber Security", "Cyber-Physical Systems", "Networks", "Engineering"],
  "blog-articles/physics/chaos-theory-butterfly-effect.html": ["Math", "Physics", "Philosophy"],
  "blog-articles/security/critical-infrastructure/communications-sector-cybersecurity.html": ["Cyber Security", "Networks", "Engineering"],
  "blog-articles/physics/cosmology/black-hole-singularities.html": ["Physics", "Philosophy", "Cosmology"],
  "blog-articles/security/critical-infrastructure/defense-industrial-base-cybersecurity.html": ["Cyber Security", "Engineering", "Society & Civics"],
  "blog-articles/philosophy/libet-free-will.html": ["Philosophy"],
  "blog-articles/security/critical-infrastructure/nuclear-cyber-security.html": ["ICS/OT Security", "Cyber Security", "Cyber-Physical Systems", "Networks", "Engineering"],
  "blog-articles/physics/cosmology/dark-energy-accelerating-universe.html": ["Physics", "Cosmology"],
  "blog-articles/security/critical-infrastructure/hph-cybersecurity.html": ["Cyber Security", "Cyber-Physical Systems", "Networks", "Engineering"],
  "blog-articles/security/critical-infrastructure/financial-sector-cybersecurity.html": ["Cyber Security", "Cyber-Physical Systems", "Networks", "Engineering", "Finance"],
  "blog-articles/physics/many-worlds-interpretation.html": ["Physics", "Philosophy"],
  "blog-articles/security/critical-infrastructure/transportation-cyber-security.html": ["ICS/OT Security", "Cyber Security", "Cyber-Physical Systems", "Networks", "Engineering"],
  "blog-articles/security/critical-infrastructure/water-cyber.html": ["ICS/OT Security", "Cyber Security", "Cyber-Physical Systems", "Networks", "Engineering"],
  "blog-articles/security/critical-infrastructure/energy-sector-cybersecurity.html": ["ICS/OT Security", "Cyber Security", "Cyber-Physical Systems", "Networks", "Engineering"],
  "blog-articles/math/continuum-hypothesis.html": ["Math", "Philosophy"],
  "blog-articles/security/zero-click-attacks.html": ["Cyber Security", "Mobile App Development", "Operating Systems"],
  "blog-articles/philosophy/the-nature-of-the-crime.html": ["Philosophy", "Society & Civics"],
  "blog-articles/security/side-channel/timing-attacks.html": ["Cyber Security", "Software Engineering", "Side-Channel Attacks"],
  "blog-articles/security/side-channel/power-analysis-attacks.html": ["Cyber Security", "Engineering", "Side-Channel Attacks"],
  "blog-articles/mobile/android/mobile-device-vulnerabilities.html": ["Cyber Security", "Mobile App Development", "Android", "Operating Systems"],
  "blog-articles/security/pentesting/windows-legacy-security.html": ["ICS/OT Security", "Cyber Security", "Operating Systems", "Pentesting", "Cyber-Physical Systems"],
  "blog-articles/programming-languages/cobol.html": ["Software Engineering", "Programming Languages", "Engineering"],
  "blog-articles/competitive-programming/advanced-graph-problems.html": ["Competitive Programming", "Algorithms", "Math", "Software Engineering"],
  "blog-articles/swe/cache-invalidation.html": ["Software Engineering", "Engineering", "Dev(Sec)Ops"],
  "blog-articles/security/its-always-dns.html": ["Networks", "Cyber Security"],
  "blog-articles/operating-systems/printer-troubleshooting.html": ["Engineering", "Operating Systems"],
  "blog-articles/networks/ping.html": ["Networks"],
  "blog-articles/programming-languages/cpp.html": ["C++", "Programming Languages", "High-Performance Computing", "Operating Systems", "Software Engineering", "Engineering"],
  "blog-articles/competitive-programming/graph-problems.html": ["Competitive Programming", "Algorithms", "Math", "Software Engineering"],
  "blog-articles/security/supply-chain-vulnerabilities.html": ["Cyber Security", "Dev(Sec)Ops", "Software Engineering", "Engineering"],
  "blog-articles/physics/impossibility.html": ["Philosophy", "Math", "Physics", "Engineering"],
  "blog-articles/cloud/multicloud/cloud-vulnerabilities.html": ["Cloud", "AWS", "Azure", "GCP", "Cyber Security", "Networks", "Dev(Sec)Ops"],
  "blog-articles/cloud/aws/aws-compute-services.html": ["Cloud", "AWS", "Software Engineering", "Dev(Sec)Ops", "Kubernetes"],
  "blog-articles/security/app-vulns.html": ["Cyber Security", "Software Engineering", "Dev(Sec)Ops"],
  "blog-articles/networks/curl-reference.html": ["Software Engineering", "Networks"],
  "blog-articles/security/net_troubleshooting_tools.html": ["Networks", "Cyber Security"],
  "blog-articles/hardware/hardware-installation-best-practices.html": ["Engineering", "Hardware"],
  "blog-articles/hardware/storage-devices.html": ["Engineering", "Hardware", "Operating Systems"],
  "blog-articles/hardware/cpu-fundamentals.html": ["Engineering", "Hardware", "Operating Systems", "High-Performance Computing"],
  "blog-articles/hardware/ram.html": ["Engineering", "Hardware", "Operating Systems"],
  "blog-articles/spring/spring-cache.html": ["Redis", "Java", "Software Engineering", "Dev(Sec)Ops", "Spring"],
  "blog-articles/swe/complexity-classes.html": ["Math", "Software Engineering"],
  "blog-articles/security/memory-unsafe-c-cpp.html": ["Cyber Security", "Software Engineering", "Operating Systems"],
  "blog-articles/cyber-physical-systems/systems-engineering-methodologies.html": ["Engineering", "Cyber-Physical Systems"],
  "blog-articles/swe/system-reliability-patterns.html": ["Engineering", "Dev(Sec)Ops", "Software Engineering"],
  "blog-articles/spring/spring-cloud-devops.html": ["Java", "Cloud", "Software Engineering", "Dev(Sec)Ops", "Kubernetes", "Networks", "Spring"],
  "blog-articles/security/secure-architecture.html": ["Cyber Security", "Engineering", "Dev(Sec)Ops", "Software Design & Architecture"],
  "blog-articles/programming-languages/rust-programming-language.html": ["Software Engineering", "Programming Languages", "Operating Systems", "Cyber Security"],
  "blog-articles/physics/rlc-circuit-equation.html": ["Differential Equations", "Calculus", "Control Theory", "Dynamic Systems", "Physics", "Engineering"],
  "blog-articles/security/pentesting/ot-ics-scada-pentesting.html": ["ICS/OT Security", "Cyber Security", "Cyber-Physical Systems", "Networks", "Pentesting"],
  "blog-articles/competitive-programming/interval-problems-playbook.html": ["Competitive Programming", "Algorithms", "Math", "Software Engineering"],
  "blog-articles/competitive-programming/greedy-competitive-programming.html": ["Competitive Programming", "Algorithms", "Math", "Software Engineering"],
  "blog-articles/swe/django-architecture-scaling.html": ["Software Engineering", "Engineering", "Dev(Sec)Ops", "Django"],
  "blog-articles/cloud/devsecops-engineer.html": ["Dev(Sec)Ops", "Cyber Security", "Software Engineering", "Cloud"],
  "blog-articles/angular/angular-security-testing.html": ["Web & UI", "Software Engineering", "Angular", "Cyber Security"],
  "blog-articles/ai/ai-cannot-compensate-for-natural-stupidity.html": ["Machine Learning", "Philosophy", "Society & Civics"],
  "blog-articles/competitive-programming/2d-dynamic-programming.html": ["Competitive Programming", "Algorithms", "Math", "Software Engineering"],
  "blog-articles/security/critical-infrastructure/automotive-cybersecurity.html": ["Automotive Engineering", "Cyber Security", "Engineering", "Hardware", "Cyber-Physical Systems"],
  "blog-articles/security/the-map-is-not-the-territory.html": ["Philosophy", "Cyber Security", "Engineering"],
  "blog-articles/competitive-programming/stacks-in-competitive-programming.html": ["Competitive Programming", "Algorithms", "Math", "Software Engineering"],
  "blog-articles/security/privilege-separation.html": ["Operating Systems", "Cyber Security", "Software Engineering"],
  "blog-articles/physics/models-of-reality.html": ["Philosophy", "Machine Learning", "Math", "Physics"],
  "blog-articles/mobile/android/mobile-security-architecture.html": ["Cyber Security", "Mobile App Development", "Android", "Operating Systems"],
  "blog-articles/security/dc-infrastructure-security.html": ["Cyber Security", "Networks", "Dev(Sec)Ops", "Engineering"],
  "blog-articles/security/nmap/nmap-mainframe-pentesting.html": ["Cyber Security", "Networks", "Nmap", "Pentesting"],
  "blog-articles/cloud/multicloud/nmap-cloud-pentesting.html": ["Cloud", "AWS", "Azure", "GCP", "Cyber Security", "Networks", "Dev(Sec)Ops", "Nmap", "Pentesting"],
  "blog-articles/web-ui/css-methodologies.html": ["Web & UI", "Software Engineering"],
  "blog-articles/swe/code-review-best-practices.html": ["Software Engineering", "Engineering"],
  "blog-articles/swe/backend-performance.html": ["Software Engineering", "Engineering", "Dev(Sec)Ops"],
  "blog-articles/competitive-programming/arrays-and-hashing-cp.html": ["Competitive Programming", "Algorithms", "Math", "Software Engineering"],
  "blog-articles/competitive-programming/two-pointers.html": ["Competitive Programming", "Algorithms", "Math", "Software Engineering"],
  "blog-articles/security/trusted-hardware.html": ["Cyber Security", "Engineering", "Hardware", "Operating Systems"],
  "blog-articles/security/nmap/nmap-red-team.html": ["Cyber Security", "Networks", "Nmap", "Pentesting"],
  "blog-articles/competitive-programming/1d-dynamic-programming.html": ["Competitive Programming", "Algorithms", "Math", "Software Engineering"],
  "blog-articles/angular/angular-performance.html": ["Web & UI", "Software Engineering", "Angular"],
  "blog-articles/angular/animation-angular.html": ["Web & UI", "Software Engineering", "Angular"],
  "blog-articles/angular/internationalization-angular.html": ["Web & UI", "Software Engineering", "Angular"],
  "blog-articles/security/nmap/nmap-active-directory.html": ["Cyber Security", "Networks", "Nmap", "Pentesting"],
  "blog-articles/security/nmap/nmap-advanced.html": ["Cyber Security", "Networks", "Nmap", "Pentesting"],
  "blog-articles/security/nmap/nmap-fundamentals.html": ["Cyber Security", "Networks", "Nmap", "Pentesting"],
  "blog-articles/security/nmap/nmap-ics-ot-pentesting.html": ["ICS/OT Security", "Cyber Security", "Networks", "Cyber-Physical Systems", "Nmap", "Pentesting"],
  "blog-articles/security/nmap/nmap-reconnaissance-platform.html": ["Cyber Security", "Networks", "Nmap", "Pentesting"],
  "blog-articles/swe/version_control.html": ["Git", "Software Engineering"],
  "blog-articles/cyber-physical-systems/soft-robotics.html": ["Physical AI", "Kinematics", "Cyber-Physical Systems", "Engineering", "Robotics"],
  "blog-articles/security/sfi.html": ["Operating Systems", "Cyber Security", "Software Engineering"],
  "blog-articles/swe/rewriting_history_git.html": ["Git", "Software Engineering"],
  "blog-articles/swe/site-reliability-engineering.html": ["Engineering", "Dev(Sec)Ops", "Software Engineering", "SDLC"],
  "blog-articles/security/os-vm-isolation.html": ["Operating Systems", "Cyber Security", "Software Engineering"],
  "blog-articles/security/network-observability.html": ["Networks", "Cyber Security"],
  "blog-articles/ai/mlops.html": ["Machine Learning", "Engineering", "Software Engineering"],
  "blog-articles/security/messaging-security.html": ["Cyber Security", "Privacy", "Software Engineering"],
  "blog-articles/programming-languages/csharp.html": ["C#", "Programming Languages", "Software Engineering"],
  "blog-articles/programming-languages/python/concurrency_python.html": ["Python", "Software Engineering"],
  "blog-articles/dotnet/aspnet-orm.html": ["ASP.NET", "C#", "Software Engineering"],
  "blog-articles/dotnet/aspnet-core-testing.html": ["ASP.NET", "C#", "Software Engineering", "SDLC"],
  "blog-articles/privacy/anonymous_comm.html": ["Privacy", "Cyber Security", "Networks"],
  "blog-articles/dotnet/aspnet-dependency-injection.html": ["ASP.NET", "C#", "Software Engineering"],
  "blog-articles/mobile/android/android-app-components.html": ["Software Engineering", "Engineering", "Android", "Mobile App Development"],
  "blog-articles/networks/control_pyramid.html": ["ICS/OT Security", "Cyber-Physical Systems", "Engineering", "Networks", "Control Engineering Domains", "Dynamic Systems"],
  "blog-articles/devops/docker/docker-data-persistence.html": ["Software Engineering", "Engineering", "Docker", "Dev(Sec)Ops"],
  "blog-articles/devops/docker/docker-security.html": ["Docker", "Cyber Security", "Dev(Sec)Ops", "Software Engineering"],
  "blog-articles/devops/docker/dockerfile.html": ["Docker", "Software Engineering", "Dev(Sec)Ops"],
  "blog-articles/programming-languages/go-language.html": ["Software Engineering", "Programming Languages"],
  "blog-articles/cloud/multicloud/kubernetes-deployment-patterns.html": ["Cloud", "AWS", "Azure", "GCP", "Software Engineering", "Engineering", "Networks", "Kubernetes", "Dev(Sec)Ops"],
  "blog-articles/security/malware-analysis.html": ["Cyber Security"],
  "blog-articles/devops/docker/managing-docker-containers.html": ["Docker", "Software Engineering", "Dev(Sec)Ops"],
  "blog-articles/programming-languages/mojo.html": ["Software Engineering", "Programming Languages", "Machine Learning", "High-Performance Computing"],
  "blog-articles/ai/autonomous-vehicles.html": ["Physical AI", "Automotive Engineering", "Kinematics", "Machine Learning", "Cyber-Physical Systems", "Engineering", "Robotics", "Computer Vision"],
  "blog-articles/swe/building-developer-communities.html": ["Software Engineering", "Society & Civics"],
  "blog-articles/ai/data-quality.html": ["Machine Learning", "Data Engineering", "Engineering", "Software Engineering"],
  "blog-articles/devops/docker/container-orchestration-ecosystem.html": ["Docker", "Kubernetes", "Dev(Sec)Ops", "Software Engineering"],
  "blog-articles/cyber-physical-systems/digital-control-systems.html": ["Cyber-Physical Systems", "Engineering", "Control Systems", "Dynamic Systems", "IoT"],
  "blog-articles/ai/efficient-edge-ai.html": ["Machine Learning", "Cloud", "Cyber-Physical Systems", "Engineering"],
  "blog-articles/ai/vibe-coding-risk-framework.html": ["Machine Learning", "AI Strategy", "Software Engineering", "Cyber Security", "Dev(Sec)Ops"],
  "blog-articles/security/wireless-networking.html": ["Networks", "Cyber Security"],
  "blog-articles/security/api-authentication.html": ["Cyber Security", "Software Engineering", "Dev(Sec)Ops"],
  "blog-articles/competitive-programming/bit-manipulation.html": ["Competitive Programming", "Algorithms", "Math", "Software Engineering"],
  "blog-articles/engineering/error-prevention-high-stakes.html": ["Engineering"],
  "blog-articles/veganism/Farm_Bill_2026.html": ["Society & Civics", "Veganism"],
  "blog-articles/web-ui/frontend-performance.html": ["Web & UI", "Software Engineering"],
  "blog-articles/security/purple-teamer-role.html": ["Cyber Security"],
  "blog-articles/cloud/kubernetes/service-mesh.html": ["Cloud", "Networks", "Software Engineering", "Kubernetes", "Dev(Sec)Ops"],
  "blog-articles/swe/system-design-interview-prep.html": ["Software Engineering", "Engineering", "Software Design & Architecture"],
  "blog-articles/programming-languages/lua-programming-language.html": ["Software Engineering", "Programming Languages"],
  "blog-articles/security/cyber-defense-forensics-analyst.html": ["Cyber Security"],
  "blog-articles/veganism/vgn-pressure-campaigns.html": ["Veganism", "Society & Civics"],
  "blog-articles/security/threat-hunter-role.html": ["Cyber Security"],
  "blog-articles/programming-languages/swift-programming-language.html": ["Software Engineering", "Programming Languages", "Mobile App Development"],
  "blog-articles/swe/senior-engineer-thinking.html": ["Software Engineering", "Engineering"],
  "blog-articles/security/red-teamer-infosec.html": ["Cyber Security"],
  "blog-articles/ai/mcp.html": ["Machine Learning", "AI Agents", "AI Strategy", "Software Engineering", "Cyber Security"],
  "blog-articles/philosophy/info-access-debate.html": ["Society & Civics", "Philosophy"],
  "blog-articles/cyber-physical-systems/embedded-firmware-layer.html": ["Cyber-Physical Systems", "Engineering", "Software Engineering", "IoT"],
  "blog-articles/networks/edge-computing-layer.html": ["Cyber-Physical Systems", "Engineering", "Networks", "Software Engineering"],
  "blog-articles/networks/device-drivers-cps.html": ["Cyber-Physical Systems", "Engineering", "Software Engineering", "Networks"],
  "blog-articles/spring/spring-testing-article.html": ["Java", "Software Engineering", "Cyber Security", "Dev(Sec)Ops", "Docker", "Spring"],
  "blog-articles/cyber-physical-systems/signal-conditioning-hardware.html": ["Cyber-Physical Systems", "Engineering", "Control Engineering", "Dynamic Systems"],
  "blog-articles/ai/planning-reduction-sat-modelchecking.html": ["Machine Learning", "Software Engineering", "Math"],
  "blog-articles/competitive-programming/math-geometry-competitive-programming.html": ["Competitive Programming", "Algorithms", "Math", "Software Engineering"],
  "blog-articles/programming-languages/java/java-build-tools.html": ["Java", "Software Engineering", "Dev(Sec)Ops"],
  "blog-articles/veganism/entertainment-sport-spectacle.html": ["Veganism", "Society & Civics"],
  "blog-articles/cyber-physical-systems/embedded-compute-layer.html": ["ICS/OT Security", "Cyber-Physical Systems", "Engineering", "IoT"],
  "blog-articles/cyber-physical-systems/cps-physical-layer.html": ["Cyber-Physical Systems", "Engineering"],
  "blog-articles/ai/ai-model-vulnerabilities.html": ["Machine Learning", "Cyber Security", "Dev(Sec)Ops"],
  "blog-articles/veganism/animal-research-science-education.html": ["Veganism", "Society & Civics"],
  "blog-articles/veganism/humane-ethical-small-scale-animal-use.html": ["Veganism", "Society & Civics"],
  "blog-articles/security/api-security-best-practices.html": ["Cyber Security", "Software Engineering", "Dev(Sec)Ops"],
  "blog-articles/physics/newtons_second_law_dynamics.html": ["Differential Equations", "Calculus", "Physics", "Engineering"],
  "blog-articles/math/non-euclidean-geometry.html": ["Math", "Philosophy"],
  "blog-articles/ai/drl-humanoid-robotics.html": ["Physical AI", "Kinematics", "Machine Learning", "Cyber-Physical Systems", "Engineering", "Robotics"],
  "blog-articles/ai/causal_ai.html": ["Machine Learning"],
  "blog-articles/security/side-channel/cache-timing-attacks.html": ["Cyber Security", "Software Engineering", "Side-Channel Attacks"],
  "blog-articles/veganism/hidden-animal-ingredients.html": ["Veganism"],
  "blog-articles/ai/action-model-learning.html": ["Machine Learning", "Software Engineering"],
  "blog-articles/ai/explainable-ai-lime-shap.html": ["Machine Learning"],
  "blog-articles/veganism/insects-and-small-animals.html": ["Veganism", "Philosophy"],
  "blog-articles/ai/automated-planning.html": ["Machine Learning", "Software Engineering"],
  "blog-articles/privacy/digital-privacy-levels.html": ["Privacy", "Cyber Security"],
  "blog-articles/privacy/digital-privacy-l4-l5.html": ["Privacy", "Cyber Security"],
  "blog-articles/ai/grc-enterprise-ai-data-governance.html": ["Machine Learning", "AI Strategy", "Cyber Security", "Society & Civics"],
  "blog-articles/networks/sdn-ibn-article.html": ["Networks", "Software Engineering"],
  "blog-articles/veganism/market-based-vegan-activism.html": ["Business", "Veganism", "Society & Civics"],
  "blog-articles/veganism/investigations-exposure-article.html": ["Veganism", "Society & Civics"],
  "blog-articles/veganism/vegan_cultural_change.html": ["Veganism", "Society & Civics"],
  "blog-articles/networks/network-layered-models.html": ["Networks"],
  "blog-articles/veganism/vegan-behavioral-interventions.html": ["Veganism", "Society & Civics"],
  "blog-articles/security/zero-trust-architecture.html": ["Cyber Security", "Networks", "Dev(Sec)Ops"],
  "blog-articles/networks/edge-iot-networking.html": ["Networks", "Cyber-Physical Systems", "IoT"],
  "blog-articles/veganism/vegan_business_models.html": ["Business", "Veganism", "Society & Civics"],
  "blog-articles/society-civics/learning-modalities.html": ["Learning", "Society & Civics"],
  "blog-articles/veganism/corporate-vegan-pressure.html": ["Veganism", "Society & Civics"],
  "blog-articles/security/critical-infrastructure/smart-grid-challenges.html": ["ICS/OT Security", "Cyber-Physical Systems", "Engineering", "Cyber Security", "Control Engineering Domains", "Dynamic Systems"],
  "blog-articles/veganism/vegan-activism-incentives.html": ["Veganism", "Society & Civics"],
  "blog-articles/security/critical-infrastructure/industrial-protocol-design.html": ["ICS/OT Security", "Cyber-Physical Systems", "Networks", "Cyber Security"],
  "blog-articles/security/critical-infrastructure/medical_device_engineering_challenges.html": ["Cyber-Physical Systems", "Engineering", "Cyber Security", "IoT"],
  "blog-articles/society-civics/us-citizen-politics-guide.html": ["Society & Civics"],
  "blog-articles/veganism/vegan-legislative-activism.html": ["Veganism", "Society & Civics"],
  "blog-articles/veganism/suffering_humans_vs_animals.html": ["Veganism", "Philosophy"],
  "blog-articles/ai/fraud-and-ai.html": ["Machine Learning", "Cyber Security", "Society & Civics"],
  "blog-articles/philosophy/outages-are-inevitable.html": ["Engineering", "Philosophy"],
  "blog-articles/philosophy/limits-of-knowledge.html": ["Philosophy", "Machine Learning"],
  "blog-articles/philosophy/biology-engineering-challenge.html": ["Biology", "Engineering", "Philosophy"],
  "blog-articles/philosophy/what-is-reason.html": ["Philosophy"],
  "blog-articles/cyber-physical-systems/multi-agent-distributed-control.html": ["Intelligent Control", "Dynamic Systems", "Cyber-Physical Systems", "Engineering"],
  "blog-articles/networks/ecosystem-convergence.html": ["Cyber-Physical Systems", "Robotics", "IoT", "Networks"],
  "blog-articles/cyber-physical-systems/model-predictive-control.html": ["Automotive Engineering", "Control Theory", "Dynamic Systems", "Cyber-Physical Systems", "Engineering"],
  "blog-articles/swe/nonfunctional-requirements.html": ["Software Engineering", "Software Design & Architecture", "SDLC"],
  "blog-articles/programming-languages/rails-security.html": ["Cyber Security", "Software Security", "Software Engineering", "Programming Languages"],
  "blog-articles/spring/spring-framework-sec.html": ["Java", "Cyber Security", "Software Security", "Software Engineering", "Spring"],
  "blog-articles/spring/spring-asynchronous-programming.html": ["Java", "Software Engineering", "Spring", "Dev(Sec)Ops"],
  "blog-articles/spring/spring-bean-validation.html": ["Java", "Software Engineering", "Spring", "Software Security"],
  "blog-articles/spring/spring-best-practices.html": ["Java", "Software Engineering", "Spring", "Dev(Sec)Ops", "Software Security", "SDLC"],
  "blog-articles/spring/spring-cloud.html": ["Java", "Cloud", "Software Engineering", "Spring", "Dev(Sec)Ops", "Networks"],
  "blog-articles/spring/spring-core-annotations.html": ["Java", "Software Engineering", "Spring"],
  "blog-articles/spring/spring-data-jpa.html": ["Java", "Software Engineering", "Spring", "Data Engineering"],
  "blog-articles/spring/spring-data-modules.html": ["Java", "Software Engineering", "Spring", "Data Engineering"],
  "blog-articles/spring/spring-deployment.html": ["Java", "Cloud", "Software Engineering", "Spring", "Dev(Sec)Ops", "Docker", "Kubernetes"],
  "blog-articles/spring/spring-environment-and-profiles.html": ["Java", "Software Engineering", "Spring", "Dev(Sec)Ops"],
  "blog-articles/spring/spring-file-uploads.html": ["Java", "Software Engineering", "Spring", "Cyber Security"],
  "blog-articles/spring/spring-integration-patterns.html": ["Java", "Software Engineering", "Spring", "Networks", "Software Design & Architecture"],
  "blog-articles/spring/spring-internationalization.html": ["Java", "Software Engineering", "Spring", "Web & UI"],
  "blog-articles/spring/spring-jdbc.html": ["Java", "Software Engineering", "Spring", "Data Engineering"],
  "blog-articles/spring/spring-messaging.html": ["Apache Kafka", "Java", "Software Engineering", "Spring", "Networks"],
  "blog-articles/spring/spring-microservices.html": ["Java", "Cloud", "Software Engineering", "Spring", "Networks", "Software Design & Architecture"],
  "blog-articles/spring/spring-mvc.html": ["Java", "Software Engineering", "Spring", "Web & UI", "Software Design & Architecture"],
  "blog-articles/spring/spring-native-graalvm.html": ["Java", "Software Engineering", "Spring", "Dev(Sec)Ops"],
  "blog-articles/spring/spring-observability.html": ["Java", "Software Engineering", "Spring", "Dev(Sec)Ops"],
  "blog-articles/spring/spring-orm-integration.html": ["Java", "Software Engineering", "Spring", "Data Engineering"],
  "blog-articles/spring/spring-performance-optimization.html": ["Java", "Software Engineering", "Spring", "Dev(Sec)Ops"],
  "blog-articles/spring/spring-resource-management.html": ["Java", "Software Engineering", "Spring", "Cyber Security"],
  "blog-articles/spring/spring-rest-apis.html": ["Java", "Software Engineering", "Spring", "Web & UI", "Software Design & Architecture"],
  "blog-articles/spring/spring-scheduling.html": ["Java", "Software Engineering", "Spring", "Dev(Sec)Ops"],
  "blog-articles/spring/spring-transactions.html": ["Java", "Software Engineering", "Spring", "Data Engineering"],
  "blog-articles/spring/reactive-spring.html": ["Java", "Software Engineering", "Spring", "Web & UI", "Networks"],
  "blog-articles/ai/ai-security/ai-threat-landscape.html": ["AI Security", "Cyber Security", "Machine Learning"],
  "blog-articles/programming-languages/ruby.html": ["Software Engineering", "Programming Languages"],
  "blog-articles/security/software-security/software-assurance.html": ["Cyber Security", "Software Security", "SDLC"],
  "blog-articles/security/software-security/product-security.html": ["Cyber Security", "Software Security", "SDLC"],
  "blog-articles/security/software-security/sse.html": ["Cyber Security", "Software Security", "SDLC"],
  "blog-articles/security/software-security/appsec.html": ["Cyber Security", "Software Security", "Dev(Sec)Ops"],
  "blog-articles/programming-languages/java/java.html": ["Java", "Software Engineering", "Programming Languages"],
  "blog-articles/programming-languages/java/java-advanced-language-features.html": ["Java", "Software Engineering", "Programming Languages"],
  "blog-articles/programming-languages/java/java-collections-framework.html": ["Java", "Software Engineering"],
  "blog-articles/programming-languages/java/java-exception-handling.html": ["Java", "Software Engineering"],
  "blog-articles/programming-languages/java/java-functional-programming.html": ["Java", "Software Engineering", "Programming Languages"],
  "blog-articles/programming-languages/java/java-language-basics.html": ["Java", "Software Engineering", "Programming Languages"],
  "blog-articles/programming-languages/java/java-oop.html": ["Java", "Software Engineering", "Programming Languages"],
  "blog-articles/programming-languages/java/java-stream-api.html": ["Java", "Software Engineering"],
  "blog-articles/programming-languages/java/java-strings.html": ["Java", "Software Engineering"],
  "blog-articles/programming-languages/java/jakarta-ee.html": ["Java", "Software Engineering", "Software Design & Architecture"],
  "blog-articles/programming-languages/java/java-application-domains.html": ["Java", "Software Engineering", "Engineering", "Cloud"],
  "blog-articles/programming-languages/java/java-best-practices.html": ["Java", "Software Engineering", "Engineering", "SDLC", "Software Security"],
  "blog-articles/programming-languages/java/java-build-dependency-management.html": ["Java", "Software Engineering", "Dev(Sec)Ops"],
  "blog-articles/programming-languages/java/java-build-quality.html": ["Java", "Software Engineering", "Dev(Sec)Ops", "SDLC"],
  "blog-articles/programming-languages/java/java-concurrency.html": ["Java", "Software Engineering"],
  "blog-articles/programming-languages/java/java-database-programming.html": ["Java", "Software Engineering", "Data Engineering"],
  "blog-articles/programming-languages/java/java-date-time-api.html": ["Java", "Software Engineering"],
  "blog-articles/programming-languages/java/java-design-patterns.html": ["Java", "Software Engineering", "Software Design & Architecture"],
  "blog-articles/programming-languages/java/java-distributed-systems.html": ["Java", "Software Engineering", "Networks", "Software Design & Architecture"],
  "blog-articles/programming-languages/java/java-input-output.html": ["Java", "Software Engineering", "Operating Systems"],
  "blog-articles/programming-languages/java/java-jvm-internals.html": ["Java", "Software Engineering", "Operating Systems"],
  "blog-articles/programming-languages/java/java-logging.html": ["Java", "Software Engineering", "Dev(Sec)Ops"],
  "blog-articles/programming-languages/java/java-monitoring-observability.html": ["Java", "Software Engineering", "Dev(Sec)Ops"],
  "blog-articles/programming-languages/java/java-networking.html": ["Java", "Software Engineering", "Networks"],
  "blog-articles/programming-languages/java/java-performance.html": ["Java", "Software Engineering", "Dev(Sec)Ops"],
  "blog-articles/programming-languages/java/java-security.html": ["Java", "Software Engineering", "Cyber Security", "Software Security"],
  "blog-articles/programming-languages/java/modern-java-features-java-8-to-25.html": ["Java", "Software Engineering", "Programming Languages"],
  "blog-articles/programming-languages/java/native-java-graalvm-native-image-aot.html": ["Java", "Software Engineering", "Dev(Sec)Ops"],
  "blog-articles/veganism/veganism-and-mental-health.html": ["Veganism", "Society & Civics"],
  "blog-articles/data-engineering/data-architecture-patterns.html": ["Data Engineering", "Software Engineering", "Software Design & Architecture", "Engineering"],
  "blog-articles/data-engineering/data-engineering-lifecycle.html": ["Data Engineering", "Software Engineering", "Engineering"],
  "blog-articles/data-engineering/data-engineering-tools-and-technologies.html": ["Data Engineering", "Software Engineering", "Engineering"],
  "blog-articles/data-engineering/data-governance-quality-observability.html": ["Data Engineering", "Software Engineering", "Engineering", "Cyber Security"],
  "blog-articles/data-engineering/critical-data-engineering-practices.html": ["Data Engineering", "Software Engineering", "Engineering"],
  "blog-articles/data-engineering/declarative-pipelines.html": ["Data Engineering", "Software Engineering", "Engineering", "Software Design & Architecture"],
  "blog-articles/ai/data-engineering-rag.html": ["Machine Learning", "Generative AI", "Data Engineering", "Software Engineering", "Engineering"],
  "blog-articles/philosophy/metaethics.html": ["Philosophy", "Ethics"],
  "blog-articles/ai/machine-learning-lifecycle.html": ["Machine Learning", "Engineering"],
  "blog-articles/ai/genai/ai-agents/ai-coding-agent-failures.html": ["AI Agents", "Generative AI", "Software Engineering"],
  "blog-articles/robotics/ai-in-robotics.html": ["Physical AI", "Kinematics", "Robotics", "Machine Learning", "Computer Vision"],
  "blog-articles/security/vulnerability-scanning.html": ["Cyber Security", "Dev(Sec)Ops"],
  "blog-articles/math/bayesian-statistics.html": ["Statistics", "Math", "Machine Learning"],
  "blog-articles/programming-languages/javascript/javascript.html": ["JavaScript", "Software Engineering", "Programming Languages", "Web & UI"],
  "blog-articles/security/pentesting/breach_attack_simulation.html": ["Cyber Security", "Pentesting"],
  "blog-articles/networks/the-language-of-things.html": ["IoT", "Networks", "Engineering"],
  "blog-articles/robotics/cognitive-layer-robotics.html": ["Physical AI", "Kinematics", "Robotics", "Machine Learning", "Computer Vision"],
  "blog-articles/robotics/robotics-perception.html": ["Physical AI", "Kinematics", "Robotics", "Engineering", "Computer Vision"],
  "blog-articles/robotics/three-walls-robotics.html": ["Kinematics", "Robotics", "Engineering"],
  "blog-articles/swe/why-projects-run-late-and-over-budget.html": ["Business", "Engineering", "SDLC"],
  "blog-articles/philosophy/engineering_is_philosophy.html": ["Engineering", "Philosophy"],
  "blog-articles/security/sast-technical-field-guide.html": ["Cyber Security", "Dev(Sec)Ops"],
  "blog-articles/society-civics/know-your-rights.html": ["Society & Civics"],
  "blog-articles/society-civics/mental_health_blog.html": ["Society & Civics"],
  "blog-articles/security/information-security-for-everyone.html": ["Cyber Security", "Privacy"],
  "blog-articles/privacy/levels-of-digital-privacy.html": ["Privacy", "Cyber Security"],
  "blog-articles/privacy/why-digital-privacy-is-important.html": ["Privacy", "Cyber Security"],
  "blog-articles/networks/event-driven-networks.html": ["Networks", "Software Engineering"],
  "blog-articles/networks/networks-performance-reliability.html": ["Networks", "Engineering"],
  "blog-articles/web-ui/ui-structure-concepts.html": ["Web & UI", "Software Engineering", "Software Design & Architecture"],
  "blog-articles/veganism/vegan-activism-frmwrk.html": ["Veganism", "Society & Civics"],
  "blog-articles/veganism/vegan-education.html": ["Veganism", "Learning", "Society & Civics"],
  "blog-articles/veganism/vegan-infrastructure.html": ["Veganism", "Software Engineering", "Society & Civics"],
  "blog-articles/veganism/making-animal-use-obsolete.html": ["Veganism", "Engineering"],
  "blog-articles/networks/network_topologies.html": ["Networks"],
  "blog-articles/cloud/cloud-microservices-networking.html": ["Cloud", "Networks", "Software Engineering"],
  "blog-articles/veganism/mass-media-vegan-activism.html": ["Veganism", "Society & Civics"],
  "blog-articles/networks/protocol-oriented-design.html": ["Networks", "Software Engineering", "Software Design & Architecture"],
  "blog-articles/veganism/vegan-advocacy-interpersonal.html": ["Veganism", "Society & Civics"],
  "blog-articles/veganism/vegan-community.html": ["Veganism", "Society & Civics"],
  "blog-articles/web-ui/ui-components-article.html": ["Web & UI", "Software Engineering", "Software Design & Architecture"],
  "blog-articles/privacy/privacy.html": ["Privacy", "Cyber Security"],
  "blog-articles/networks/distributed-systems-networks.html": ["Networks", "Software Engineering"],
  "blog-articles/swe/pl-philosophy.html": ["Software Engineering", "Philosophy"],
  "blog-articles/networks/graph-theory-networks.html": ["Networks", "Math"],
  "blog-articles/networks/hierarchical-network-design.html": ["Networks"],
  "blog-articles/swe/halting-problem.html": ["Software Engineering", "Math", "Philosophy"],
  "blog-articles/security/pentesting/authorized-adversary.html": ["Cyber Security", "Networks", "Pentesting"],
  "blog-articles/security/pentesting/active-directory-pentesting.html": ["Cyber Security", "Networks", "Pentesting", "Operating Systems"],
  "blog-articles/philosophy/semmelweis-childbed-fever.html": ["Philosophy", "Society & Civics"],
  "blog-articles/networks/phasor-measurement-units.html": ["ICS/OT Security", "Cyber-Physical Systems", "Engineering", "Networks", "Control Engineering Domains", "Dynamic Systems"],
  "blog-articles/security/critical-infrastructure/it-sector-security.html": ["Cyber Security", "Networks", "Engineering", "Society & Civics"],
  "blog-articles/physics/aether.html": ["Physics", "Philosophy"],
  "blog-articles/security/critical-infrastructure/government-services-facilities-cybersecurity.html": ["Cyber Security", "Networks", "Engineering", "Society & Civics"],
  "blog-articles/security/critical-infrastructure/critical-manufacturing-cybersecurity.html": ["ICS/OT Security", "Cyber Security", "Cyber-Physical Systems", "Networks", "Engineering"],
  "blog-articles/philosophy/commons.html": ["Society & Civics", "Philosophy"],
  "blog-articles/security/critical-infrastructure/emergency-services-cybersecurity.html": ["Cyber Security", "Networks", "Engineering", "Society & Civics"],
  "blog-articles/security/critical-infrastructure/chemical-sector-cybersecurity.html": ["ICS/OT Security", "Cyber Security", "Cyber-Physical Systems", "Engineering"],
  "blog-articles/physics/cutting-the-uncuttable-radioactivity-1896-1902.html": ["Physics", "Philosophy"],
  "blog-articles/earth-sciences/especes_perdues.html": ["Earth Sciences", "Philosophy"],
  "blog-articles/veganism/grassroots-vegan-activism.html": ["Veganism", "Society & Civics"],
  "blog-articles/cloud/multicloud/cloud-service-models.html": ["Cloud", "AWS", "Azure", "GCP", "Software Engineering", "Networks", "Dev(Sec)Ops"],
  "blog-articles/physics/heliocentrism-copernican-revolution.html": ["Physics", "Philosophy"],
  "blog-articles/swe/phase-0-planning-feasibility.html": ["Software Engineering", "Engineering", "SDLC"],
  "blog-articles/programming-languages/python/python.html": ["Python", "Software Engineering", "Programming Languages"],
  "blog-articles/swe/software-by-market-segment.html": ["Business", "Software Engineering", "Engineering"],
  "blog-articles/physics/cosmology/the-big-bang.html": ["Physics", "Philosophy", "Cosmology"],
  "blog-articles/devops/docker/the-path-to-production.html": ["Cloud", "Software Engineering", "Dev(Sec)Ops", "Networks", "Docker", "SDLC"],
  "blog-articles/philosophy/the-replication-crisis.html": ["Learning", "Philosophy", "Society & Civics"],
  "blog-articles/earth-sciences/anthropogenic-climate-change.html": ["Earth Sciences", "Society & Civics"],
  "blog-articles/physics/nonlocality.html": ["Physics", "Philosophy"],
  "blog-articles/earth-sciences/continental-drift-wegener.html": ["Earth Sciences", "Philosophy"],
  "blog-articles/math/banach-tarski-paradox.html": ["Math", "Philosophy"],
  "blog-articles/math/godel-incompleteness.html": ["Math", "Philosophy"],
  "blog-articles/ai/the-integration-imperative.html": ["Machine Learning", "Generative AI", "AI Agents", "AI Strategy", "Software Engineering", "Dev(Sec)Ops"],
  "blog-articles/security/pentesting/webapp_pentesting.html": ["Cyber Security", "Web & UI", "Pentesting"],
  "blog-articles/security/pentesting/api-security-testing.html": ["Cyber Security", "Software Engineering", "Dev(Sec)Ops", "Pentesting"],
  "blog-articles/cloud/multicloud/cloud-penetration-testing.html": ["Cloud", "AWS", "Azure", "GCP", "Cyber Security", "Networks", "Dev(Sec)Ops", "Pentesting"],
  "blog-articles/security/pentesting/wireless-penetration-testing.html": ["Cyber Security", "Networks", "Pentesting"],
  "blog-articles/mobile/android/mobile-app-penetration-testing.html": ["Cyber Security", "Mobile App Development", "Android", "Pentesting"],
  "blog-articles/security/pentesting/thick-client-testing.html": ["Cyber Security", "Software Engineering", "Pentesting", "Operating Systems"],
  "blog-articles/security/pentesting/social-engineering-assessments.html": ["Cyber Security", "Pentesting", "Society & Civics"],
  "blog-articles/security/pentesting/hardware-embedded-pentesting.html": ["ICS/OT Security", "Cyber Security", "Engineering", "Cyber-Physical Systems", "Pentesting"],
  "blog-articles/ai/agno-framework.html": ["Machine Learning", "Generative AI", "AI Agents", "AI Strategy", "Software Engineering"],
  "blog-articles/math/Cantors-Paradise.html": ["Math", "Philosophy"],
  "blog-articles/ai/chainlit.html": ["Machine Learning", "Generative AI", "AI Agents", "Software Engineering", "Python"],
  "blog-articles/cyber-physical-systems/control-engineering-implementation.html": ["ICS/OT Security", "Cyber-Physical Systems", "Engineering", "Control Engineering", "Dynamic Systems"],
  "blog-articles/security/critical-infrastructure/cybersecurity-civic-responsibility.html": ["Cyber Security", "Society & Civics"],
  "blog-articles/earth-sciences/deep-time.html": ["Earth Sciences", "Philosophy"],
  "blog-articles/philosophy/descent-with-modification.html": ["Biology", "Philosophy", "Learning"],
  "blog-articles/ai/enterprise-ai-agent-roadmap.html": ["Machine Learning", "Generative AI", "AI Agents", "AI Strategy", "Software Engineering", "Dev(Sec)Ops"],
  "blog-articles/hardware/hardware-troubleshooting.html": ["Engineering", "Hardware", "Operating Systems"],
  "blog-articles/physics/cosmology/heat-death-of-the-universe.html": ["Physics", "Philosophy", "Cosmology"],
  "blog-articles/security/public-key-infrastructure.html": ["Cyber Security", "Networks", "Software Engineering"],
  "blog-articles/swe/software-architecture-frameworks.html": ["Software Engineering", "Engineering", "Software Design & Architecture"],
  "blog-articles/swe/software-requirements-specification.html": ["Software Engineering", "Engineering", "Software Design & Architecture", "SDLC"],
  "blog-articles/security/telecommunications-attacks.html": ["Cyber Security", "Networks"],
  "blog-articles/math/the-irrationality-of-sqrt2.html": ["Math", "Philosophy"],
  "blog-articles/physics/uncertainty-principle.html": ["Physics", "Philosophy"],
  "blog-articles/swe/unified-modeling-language.html": ["Software Engineering", "Engineering", "Software Design & Architecture"],
  "blog-articles/philosophy/where-new-things-come-from.html": ["Engineering", "Philosophy"]
};

function formatBlogDate(dateString: string): string {
  return new Intl.DateTimeFormat("en-US", {
    day: "numeric",
    month: "long",
    year: "numeric"
  }).format(new Date(`${dateString}T00:00:00`));
}

function getSortedBlogPosts(): BlogDirectoryPost[] {
  return blogPosts
    .map((post, index) => ({ index, post }))
    .sort((left, right) => {
      const leftTime = left.post.publishedAt ? new Date(`${left.post.publishedAt}T00:00:00`).getTime() : Number.NEGATIVE_INFINITY;
      const rightTime = right.post.publishedAt ? new Date(`${right.post.publishedAt}T00:00:00`).getTime() : Number.NEGATIVE_INFINITY;
      const dateDelta = rightTime - leftTime;
      if (dateDelta !== 0) {
        return dateDelta;
      }

      return left.index - right.index;
    })
    .map(({ post }) => post);
}

function getPublishedLabel(post: BlogDirectoryPost): string {
  if (post.publishedLabel) {
    return post.publishedLabel;
  }

  if (post.publishedAt) {
    return formatBlogDate(post.publishedAt);
  }

  return "Undated";
}

function getFilenameLabel(post: BlogDirectoryPost): string {
  const segments = post.path.split("/");
  return segments[segments.length - 1] || post.path;
}

function getBlogCategorySpecificityRank(category: BlogCategory): number {
  const rank = blogCategorySpecificityRanks[category];
  return typeof rank === "number" ? rank : BLOG_SPECIFIC_CATEGORY_RANK;
}

function getBlogCategoriesMostSpecificFirst(categories: BlogCategory[]): BlogCategory[] {
  return categories
    .map((category, index) => ({ category, index }))
    .sort((left, right) => {
      const rankDelta =
        getBlogCategorySpecificityRank(left.category) - getBlogCategorySpecificityRank(right.category);

      if (rankDelta !== 0) {
        return rankDelta;
      }

      return left.index - right.index;
    })
    .map(({ category }) => category);
}

function normalizeBlogFolderName(name: string): string {
  return name.toLowerCase().replace(/[\s,_&-]+/g, "-");
}

// Some established article folders use shorter names than their dropdown labels.
const blogFolderCategories = new Map<string, BlogCategory>([
  ["ai", "Artificial Intelligence"],
  ["appliance-design-manufacturing-optimization", "Appliance Design, Manufacturing and Optimization"],
  ["biotech", "Biotechnology"],
  ["cpp", "C++"],
  ["design-patterns", "Software Design Patterns"],
  ["devops", "Dev(Sec)Ops"],
  ["ew", "Electronic Warfare"],
  ["firearms", "Firearms Engineering"],
  ["foundations-physics", "Foundations"],
  ["genai", "Generative AI"],
  ["hpc", "High-Performance Computing"],
  ["it-info-systems", "IT Roles"],
  ["kafka", "Apache Kafka"],
  ["ml", "Machine Learning"],
  ["mobile", "Mobile App Development"],
  ["security", "Cyber Security"],
  ["side-channel", "Side-Channel Attacks"],
  ["smart-appliances-emerging-tech", "Smart Appliances and Emerging Technologies"],
  ["swe", "Software Engineering"],
  ["vue", "Vue.js"]
]);
for (const label of blogCategoryLabels) {
  blogFolderCategories.set(normalizeBlogFolderName(label), label);
}

const blogCategoryParents = new Map<BlogCategory, BlogCategory[]>();
for (const { parent, children } of blogCategoryGroups) {
  for (const child of children) {
    const parents = blogCategoryParents.get(child) || [];
    parents.push(parent);
    blogCategoryParents.set(child, parents);
  }
}

function getBlogPostCategories(post: BlogDirectoryPost): BlogCategory[] {
  const categories = new Set(blogPostCategoriesByPath[post.path]);
  for (const folder of post.path.split("/").slice(1, -1).reverse()) {
    if (folder === "robotics_algorithms") continue;
    const label = blogFolderCategories.get(normalizeBlogFolderName(folder));
    if (label) categories.add(label);
  }
  // Set iteration also visits newly added parents, including their ancestors.
  for (const category of categories) {
    for (const parent of blogCategoryParents.get(category) || []) {
      categories.add(parent);
    }
  }
  return getBlogCategoriesMostSpecificFirst([...categories]);
}

function isBlogCategory(value: string): value is BlogCategory {
  return blogCategoryLabels.indexOf(value as BlogCategory) !== -1;
}

function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (character) => {
    switch (character) {
      case "&":
        return "&amp;";
      case "<":
        return "&lt;";
      case ">":
        return "&gt;";
      case "\"":
        return "&quot;";
      default:
        return "&#39;";
    }
  });
}

function normalizeBlogSearchTerm(value: string): string {
  return value
    .replace(/[\u0000-\u001F\u007F]/g, " ")
    .slice(0, 120);
}

function getNormalizedBlogSearchQuery(value: string): string {
  return normalizeBlogSearchTerm(value).trim().toLowerCase();
}

function normalizeBlogDirectoryVisibleCount(value: unknown): number {
  if (typeof value !== "number" || !Number.isFinite(value)) {
    return BLOG_PAGE_SIZE;
  }

  const normalizedValue = Math.floor(value);
  return normalizedValue >= BLOG_PAGE_SIZE ? normalizedValue : BLOG_PAGE_SIZE;
}

function getBlogCategoryPostCount(category: BlogCategory): number {
  return blogCategoryPostCounts[category] || 0;
}

function normalizeBlogCategories(value: unknown): BlogCategory[] {
  if (!Array.isArray(value)) {
    return [];
  }

  // Older browser history entries can contain the previous category names.
  const selected = new Set(value.map((category) => {
    if (category === "Programming & Software") return "Software Engineering";
    if (category === "Security") return "Cyber Security";
    return category;
  }));
  return blogCategoryLabels.filter((category) => selected.has(category));
}

function getNormalizedBlogDirectoryViewState(
  searchTerm: unknown,
  includedCategories: unknown,
  excludedCategories: unknown,
  visibleCount: unknown
): BlogDirectoryViewState {
  const normalizedExcludedCategories = normalizeBlogCategories(excludedCategories);
  const excludedCategorySet = new Set(normalizedExcludedCategories);

  return {
    excludedCategories: normalizedExcludedCategories,
    includedCategories: normalizeBlogCategories(includedCategories).filter(
      (category) => !excludedCategorySet.has(category)
    ),
    searchTerm: normalizeBlogSearchTerm(typeof searchTerm === "string" ? searchTerm : ""),
    visibleCount: normalizeBlogDirectoryVisibleCount(visibleCount)
  };
}

function getBlogDirectoryStateFromHistory(state: unknown): BlogDirectoryViewState | null {
  if (!state || typeof state !== "object") {
    return null;
  }

  const viewState = (state as Record<string, unknown>)[BLOG_DIRECTORY_HISTORY_STATE_KEY];
  if (!viewState || typeof viewState !== "object") {
    return null;
  }

  const record = viewState as Record<string, unknown>;
  const includedCategories = Array.isArray(record.includedCategories)
    ? record.includedCategories
    : Array.isArray(record.selectedCategories)
      ? record.selectedCategories
      : typeof record.categoryValue === "string" && record.categoryValue
        ? [record.categoryValue]
        : [];
  return getNormalizedBlogDirectoryViewState(
    record.searchTerm,
    includedCategories,
    record.excludedCategories,
    record.visibleCount
  );
}

function updateBlogDirectoryHistoryState(
  searchTerm: string,
  includedCategories: BlogCategory[],
  excludedCategories: BlogCategory[],
  visibleCount: number
): void {
  const nextViewState = getNormalizedBlogDirectoryViewState(
    searchTerm,
    includedCategories,
    excludedCategories,
    visibleCount
  );
  const currentState = window.history.state;
  const stateRecord =
    currentState && typeof currentState === "object"
      ? { ...(currentState as Record<string, unknown>) }
      : {};

  stateRecord[BLOG_DIRECTORY_HISTORY_STATE_KEY] = nextViewState;

  window.history.replaceState(stateRecord, document.title, window.location.href);
}

function renderBlogCategoryCheckbox(category: BlogCategory, inputId: string, displayLabel: string): string {
  const count = getBlogCategoryPostCount(category);
  return `
    <label class="blog-category-option" for="${inputId}">
      <input id="${inputId}" type="checkbox" value="${escapeHtml(category)}">
      <span>${escapeHtml(displayLabel)}</span>
      <span class="blog-category-option__count">${count}</span>
    </label>
  `;
}

function renderBlogCategoryBranch(
  category: BlogCategory,
  inputPrefix: string,
  ancestorCategories: ReadonlySet<BlogCategory> = new Set<BlogCategory>(),
  displayLabel: string = category
): string {
  const inputId = `${inputPrefix}-${blogCategoryLabels.indexOf(category)}`;
  const group = blogCategoryGroups.find((candidate) => candidate.parent === category);
  if (!group || ancestorCategories.has(category)) {
    return renderBlogCategoryCheckbox(category, inputId, displayLabel);
  }

  const nextAncestorCategories = new Set(ancestorCategories);
  nextAncestorCategories.add(category);
  const nestedOptions = group.children
    .map((child) => renderBlogCategoryBranch(child, inputId, nextAncestorCategories, group.childLabels?.[child]))
    .join("");
  const groupLabel = escapeHtml(displayLabel);

  return `
    <div class="blog-category-option-group" role="group" aria-label="${groupLabel}">
      ${renderBlogCategoryCheckbox(category, inputId, displayLabel)}
      <details class="blog-category-subtopics">
        <summary aria-label="${groupLabel} subtopics" title="${groupLabel} subtopics"></summary>
        <div class="blog-category-subtopics__options">${nestedOptions}</div>
      </details>
    </div>
  `;
}

function renderBlogCategoryOptions(optionsElement: HTMLElement, inputPrefix: string): void {
  const groupedChildren = new Set<BlogCategory>();
  blogCategoryGroups.forEach((group) => {
    group.children.forEach((category) => groupedChildren.add(category));
  });

  const categoryOptions = blogCategoryLabels
    .filter((category) => !groupedChildren.has(category))
    .map((category) => renderBlogCategoryBranch(category, inputPrefix))
    .join("");

  optionsElement.innerHTML = categoryOptions;
}

function getSelectedBlogCategories(optionsElement: HTMLElement): BlogCategory[] {
  const selectedValues = Array.from(
    optionsElement.querySelectorAll<HTMLInputElement>('input[type="checkbox"]:checked')
  ).map((input) => input.value);
  return normalizeBlogCategories(selectedValues);
}

function applySelectedBlogCategories(optionsElement: HTMLElement, categories: BlogCategory[]): void {
  const selected = new Set(categories);
  optionsElement.querySelectorAll<HTMLInputElement>('input[type="checkbox"]').forEach((input) => {
    input.checked = isBlogCategory(input.value) && selected.has(input.value);
  });
  optionsElement.querySelectorAll<HTMLDetailsElement>("details.blog-category-subtopics").forEach((branch) => {
    branch.open = branch.querySelector('input[type="checkbox"]:checked') !== null;
  });
}

function updateBlogCategorySummary(
  summaryElement: HTMLElement,
  categories: BlogCategory[],
  emptyLabel: string
): void {
  if (categories.length === 0) {
    summaryElement.textContent = emptyLabel;
    return;
  }

  if (categories.length <= 2) {
    summaryElement.textContent = categories.join(" + ");
    return;
  }

  summaryElement.textContent = `${categories.length} labels selected`;
}

function renderBlogCategoryChips(categories: BlogCategory[]): string {
  if (categories.length === 0) {
    return "";
  }

  const chips = categories
    .map((category) => `<span class="blog-category-chip">${escapeHtml(category)}</span>`)
    .join("");

  return `<div class="blog-category-chips" aria-label="Categories">${chips}</div>`;
}

const sortedBlogPosts = getSortedBlogPosts();
const preparedBlogPosts: PreparedBlogDirectoryPost[] = sortedBlogPosts.map((post) => {
  const filenameLabel = getFilenameLabel(post);
  const categories = getBlogPostCategories(post);

  return {
    categories,
    filenameLabel,
    post,
    publishedLabel: getPublishedLabel(post),
    searchHaystack: `${post.title} ${filenameLabel}`.toLowerCase()
  };
});
const blogCategoryPostCounts = blogCategoryLabels.reduce((counts, category) => {
  counts[category] = 0;
  return counts;
}, {} as Record<BlogCategory, number>);

preparedBlogPosts.forEach((preparedPost) => {
  preparedPost.categories.forEach((category) => {
    blogCategoryPostCounts[category] += 1;
  });
});

function blogCategoriesMatchSelection(
  postCategories: readonly BlogCategory[],
  includedCategories: readonly BlogCategory[],
  excludedCategories: readonly BlogCategory[]
): boolean {
  const includesEverySelectedCategory = includedCategories.every(
    (category) => postCategories.indexOf(category) !== -1
  );
  const includesNoExcludedCategory = excludedCategories.every(
    (category) => postCategories.indexOf(category) === -1
  );
  return includesEverySelectedCategory && includesNoExcludedCategory;
}

function getFilteredBlogPosts(
  searchTerm: string,
  includedCategories: BlogCategory[],
  excludedCategories: BlogCategory[]
): PreparedBlogDirectoryPost[] {
  const normalizedSearchTerm = getNormalizedBlogSearchQuery(searchTerm);

  return preparedBlogPosts.filter((preparedPost) => {
    const matchesSearch = preparedPost.searchHaystack.includes(normalizedSearchTerm);
    const matchesCategories = blogCategoriesMatchSelection(
      preparedPost.categories,
      includedCategories,
      excludedCategories
    );
    return matchesSearch && matchesCategories;
  });
}

function renderBlogDirectoryActions(totalCount: number, visibleCount: number): string {
  if (totalCount <= visibleCount) {
    return "";
  }

  const remainingCount = totalCount - visibleCount;
  const buttonLabel =
    remainingCount > BLOG_PAGE_SIZE
      ? `Load ${BLOG_PAGE_SIZE} more articles`
      : `Load final ${remainingCount} article${remainingCount === 1 ? "" : "s"}`;

  return `
    <div class="blog-directory-actions">
      <button id="blogLoadMoreButton" type="button" aria-controls="blog-articles">${buttonLabel}</button>
    </div>
  `;
}

function renderBlogArticles(
  searchTerm: string,
  includedCategories: BlogCategory[],
  excludedCategories: BlogCategory[],
  visibleCount: number,
  onLoadMore: () => void
): void {
  const target = document.getElementById("blog-articles");
  const statusElement = document.getElementById("blogResultsStatus");

  if (!target || !statusElement) {
    return;
  }

  const filteredPosts = getFilteredBlogPosts(searchTerm, includedCategories, excludedCategories);

  if (filteredPosts.length === 0) {
    target.innerHTML = `
      <section class="privacy-section blog-empty-state">
        <h2>No matching articles</h2>
        <p>Try a different title search or adjust the included and excluded labels.</p>
      </section>
    `;
    statusElement.textContent = "0 articles shown.";
    return;
  }

  const visiblePosts = filteredPosts.slice(0, visibleCount);

  target.innerHTML =
    visiblePosts
    .map((post) => {
      const { categories, post: blogPost, publishedLabel } = post;

      return `
        <article class="privacy-section blog-directory-card">
          <p class="blog-directory-card__date">${publishedLabel}</p>
          ${renderBlogCategoryChips(categories)}
          <h2><a href="${escapeHtml(blogPost.path)}">${escapeHtml(blogPost.title)}</a></h2>
          <p>${escapeHtml(blogPost.summary)}</p>
          <a class="blog-directory-card__link" href="${escapeHtml(blogPost.path)}">Read article</a>
        </article>
      `;
    })
    .join("") +
    renderBlogDirectoryActions(filteredPosts.length, visiblePosts.length);

  const includedStatus = includedCategories.length > 0
    ? ` matching ${includedCategories.join(" + ")}`
    : "";
  const excludedStatus = excludedCategories.length > 0
    ? `, excluding ${excludedCategories.join(" + ")}`
    : "";
  statusElement.textContent =
    `${visiblePosts.length} of ${filteredPosts.length} article${filteredPosts.length === 1 ? "" : "s"} shown${includedStatus}${excludedStatus}. ` +
    `Sorted newest first.`;

  const loadMoreButton = document.getElementById("blogLoadMoreButton");
  if (loadMoreButton instanceof HTMLButtonElement) {
    loadMoreButton.addEventListener("click", onLoadMore, { once: true });
  }
}

function initializeBlogDirectory(): void {
  const searchInput = document.getElementById("blogSearchInput") as HTMLInputElement | null;
  const includedCategoryPicker = document.getElementById("blogIncludedCategoryPicker") as HTMLDetailsElement | null;
  const includedCategoryOptions = document.getElementById("blogIncludedCategoryOptions");
  const includedCategorySummary = document.getElementById("blogIncludedCategorySummary");
  const excludedCategoryPicker = document.getElementById("blogExcludedCategoryPicker") as HTMLDetailsElement | null;
  const excludedCategoryOptions = document.getElementById("blogExcludedCategoryOptions");
  const excludedCategorySummary = document.getElementById("blogExcludedCategorySummary");
  if (
    !searchInput ||
    !includedCategoryOptions ||
    !includedCategorySummary ||
    !excludedCategoryOptions ||
    !excludedCategorySummary
  ) {
    return;
  }

  const initialSearchValue = searchInput.value;
  renderBlogCategoryOptions(includedCategoryOptions, "blogIncludedCategory");
  renderBlogCategoryOptions(excludedCategoryOptions, "blogExcludedCategory");

  searchInput.maxLength = 120;
  let visibleCount = BLOG_PAGE_SIZE;

  const applyBlogDirectoryState = (state: BlogDirectoryViewState): void => {
    searchInput.value = state.searchTerm;
    visibleCount = state.visibleCount;
    applySelectedBlogCategories(includedCategoryOptions, state.includedCategories);
    applySelectedBlogCategories(excludedCategoryOptions, state.excludedCategories);
    updateBlogCategorySummary(includedCategorySummary, state.includedCategories, "Any label");
    updateBlogCategorySummary(excludedCategorySummary, state.excludedCategories, "No excluded labels");
  };

  const restoreBlogDirectoryState = (): void => {
    const historyState = getBlogDirectoryStateFromHistory(window.history.state);
    const fallbackState = getNormalizedBlogDirectoryViewState(initialSearchValue, [], [], visibleCount);
    applyBlogDirectoryState(historyState || fallbackState);
  };

  const renderCurrentBlogDirectory = (): void => {
    const nextViewState = getNormalizedBlogDirectoryViewState(
      searchInput.value,
      getSelectedBlogCategories(includedCategoryOptions),
      getSelectedBlogCategories(excludedCategoryOptions),
      visibleCount
    );

    applyBlogDirectoryState(nextViewState);
    updateBlogDirectoryHistoryState(
      nextViewState.searchTerm,
      nextViewState.includedCategories,
      nextViewState.excludedCategories,
      nextViewState.visibleCount
    );

    renderBlogArticles(
      nextViewState.searchTerm,
      nextViewState.includedCategories,
      nextViewState.excludedCategories,
      nextViewState.visibleCount,
      () => {
        visibleCount += BLOG_PAGE_SIZE;
        renderCurrentBlogDirectory();
      }
    );
  };

  const resetAndRenderBlogDirectory = (): void => {
    visibleCount = BLOG_PAGE_SIZE;
    renderCurrentBlogDirectory();
  };

  restoreBlogDirectoryState();
  renderCurrentBlogDirectory();
  searchInput.addEventListener("input", () => {
    resetAndRenderBlogDirectory();
  });

  const onCategoryChange = (event: Event): void => {
    const changedInput = event.target;
    if (!(changedInput instanceof HTMLInputElement) || changedInput.type !== "checkbox") return;

    const selector = `input[type="checkbox"][value="${CSS.escape(changedInput.value)}"]`;
    for (const options of [includedCategoryOptions, excludedCategoryOptions]) {
      const samePicker = options === event.currentTarget;
      if (samePicker || changedInput.checked) {
        options.querySelectorAll<HTMLInputElement>(selector).forEach((input) => {
          input.checked = samePicker && changedInput.checked;
        });
      }
    }
    resetAndRenderBlogDirectory();
  };
  includedCategoryOptions.addEventListener("change", onCategoryChange);
  excludedCategoryOptions.addEventListener("change", onCategoryChange);

  document.addEventListener("click", (event) => {
    if (includedCategoryPicker?.open && event.target instanceof Node && !includedCategoryPicker.contains(event.target)) {
      includedCategoryPicker.open = false;
    }
    if (excludedCategoryPicker?.open && event.target instanceof Node && !excludedCategoryPicker.contains(event.target)) {
      excludedCategoryPicker.open = false;
    }
  });

  window.addEventListener("pageshow", () => {
    restoreBlogDirectoryState();
    renderCurrentBlogDirectory();
  });
}

document.addEventListener("DOMContentLoaded", initializeBlogDirectory);
