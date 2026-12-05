export const portfolioData = {
  personal: {
    name: "Alfin Sebastian",
    title: "AI-Native Full-Stack Developer",
    subtitle: "MERN Stack • PHP/MySQL • Vibe Coding & AI Workflows",
    tagline: "Rapidly turning ideas into functional web apps using modern web frameworks and AI-augmented development.",
    location: "Kottayam, Kerala, India",
    pincode: "686105",
    phone: "+91 80784 41117",
    email: "alfinsebastian111@gmail.com",
    github: "https://github.com/Alfin-Sebastian",
    linkedin: "https://linkedin.com/in/alfin-sebastian-049390300",
    availability: "Available for Junior Full-Stack & Frontend Developer Roles",
    bio: "BCA graduate (2026) passionate about building practical, user-friendly web applications. Specializing in AI-assisted full-stack development (vibe coding with Claude & modern dev tools), combining foundational web technologies (React, Node, PHP, MySQL, MongoDB) with rapid AI-accelerated workflows to ship clean digital solutions.",
    stats: [
      { label: "Web Applications", value: "2+", detail: "SwipeRide & UrbanServe" },
      { label: "Core Web Stacks", value: "2", detail: "MERN Stack & PHP/MySQL" },
      { label: "Verified Credentials", value: "7", detail: "Anthropic, Forage, EF SET" },
      { label: "English Proficiency", value: "C2", detail: "EF SET Highest CEFR Tier" }
    ]
  },

  projects: [
    {
      id: "swiperide",
      title: "SwipeRide – Hybrid Ride-Matching System",
      category: "Full-Stack MERN",
      featured: true,
      tagline: "BCA Major Project (April 2026 · ~16 Weeks) — A MERN + Socket.io hybrid ride-matching platform combining Quick, Swipe, and Smart matching modes with live Leaflet.js tracking, Cash/UPI payments, peer-to-peer chat, and AWS S3 SOS emergency audio recording.",
      github: "https://github.com/Alfin-Sebastian/swiperide",
      liveUrl: "",
      type: "Major Project · Apr 2026 (16 Weeks)",
      technologies: [
        "React.js",
        "Node.js",
        "Express.js",
        "MongoDB",
        "Socket.io",
        "AWS S3",
        "Leaflet.js",
        "JWT",
        "Bcrypt.js",
        "Mongoose",
        "Framer Motion",
        "Chart.js"
      ],
      highlights: [
        "Engineered a 3-mode hybrid ride-matching system — Quick Match (instant nearest assignment), Swipe Match (passenger swipes driver cards with per-ride rejectionList exclusion), and Smart Match (filtered by rating, distance, and vehicle type).",
        "Built role-based workflows for Passenger, Driver, and Admin using JWT authentication, Bcrypt password hashing, and protected routes, plus public guest ride tracking (/tracking/:rideId).",
        "Implemented real-time Leaflet.js GPS tracking, instant notifications, and direct peer-to-peer messaging (Conversations & ChatRequests collections) powered by Socket.io WebSockets.",
        "Developed an SOS emergency audio engine that captures device microphone recordings, uploads them to a private AWS S3 bucket (IAM + pre-signed URLs), and dispatches live coordinates & audio playback to the Admin SOS console.",
        "Supported Cash & UPI payment workflows, driver license verification stored in private AWS S3, user complaint/report management, configurable base fares (SystemSettings), and Chart.js admin analytics."
      ],
      metrics: {
        architecture: "MERN + Socket.io + AWS S3",
        matchingModes: "Quick / Swipe / Smart",
        userRoles: "Passenger · Driver · Admin",
        safetyFeature: "SOS Audio → Private AWS S3"
      },
      rideStages: [
        {
          stage: 1,
          name: "Mode & Payment",
          status: "Choosing Match & Billing",
          badgeColor: "bg-amber-500/20 text-amber-300 border-amber-500/30",
          riderPrompt: "Origin: MG University Campus → Destination: Kottayam Railway Station. Pick mode (Quick / Swipe / Smart) & billing (Cash / UPI).",
          driverPrompt: "Driver availability toggled ON. Verified via AWS S3 license check. Socket.io listener ready for ride pings.",
          techDetail: "Ride document created in MongoDB with matchingMode, paymentMethod (Cash/UPI), and rejectionList[]; fare computed via SystemSettings",
          mode: "quick"
        },
        {
          stage: 2,
          name: "Swipe & Match",
          status: "Swipe Match Active",
          badgeColor: "bg-sky-500/20 text-sky-300 border-sky-500/30",
          riderPrompt: "Swipe RIGHT to request Rahul V. (★ 4.8 · White Swift · ₹12/km) or LEFT to skip; share /tracking/:rideId with family.",
          driverPrompt: "Incoming ride ping! Accept or Reject — rejected drivers are appended to Rides.rejectionList (ObjectId[]).",
          techDetail: "Rides.rejectionList tracks declined Driver ObjectIds; Socket.io dispatches updates across Passenger and Driver rooms",
          mode: "swipe"
        },
        {
          stage: 3,
          name: "Transit, Chat & SOS",
          status: "Trip in Progress",
          badgeColor: "bg-emerald-500/20 text-emerald-300 border-emerald-500/30",
          riderPrompt: "Live Leaflet.js map tracking active · Peer-to-peer ChatRequests & Messages open · SOS microphone recorder armed.",
          driverPrompt: "Active trip broadcasting currentLocation via Socket.io; real-time in-ride messaging and route navigation active.",
          techDetail: "currentLocation coordinates stream over Socket.io; SOS triggers audio capture → private AWS S3 pre-signed URL → Admin alert",
          mode: "smart"
        },
        {
          stage: 4,
          name: "Complete & Review",
          status: "Arrived & Settled",
          badgeColor: "bg-purple-500/20 text-purple-300 border-purple-500/30",
          riderPrompt: "Arrived! Final fare ₹185.00 settled via UPI QR / Cash. Submit 1–5★ driver rating or file a ride report if needed.",
          driverPrompt: "Trip completed & logged in MongoDB. Driver status reset and Chart.js admin analytics updated.",
          techDetail: "Ride status marked COMPLETED with timestamps.completedAt, passengerRating, review, and optional Reports document",
          mode: "quick"
        }
      ]
    },
    {
      id: "urbanserve",
      title: "UrbanServe — Local Service Management System",
      category: "PHP & MySQL",
      featured: true,
      tagline: "Academic Mini-Project (November 2025) — A PHP & 11-table 3NF-normalized MySQL local service marketplace with multi-filter search & pagination, multi-image galleries, custom provider pricing, favourites, star reviews, and admin message reply threads.",
      github: "https://github.com/Alfin-Sebastian/UrbanServe",
      liveUrl: "",
      type: "Mini-Project · Nov 2025",
      technologies: [
        "PHP",
        "MySQL (11-Table 3NF)",
        "HTML5",
        "CSS3",
        "JavaScript",
        "Bcrypt (password_hash)",
        "MySQLi Prepared Statements",
        "XAMPP"
      ],
      highlights: [
        "Designed an 11-table, 3NF-normalized MySQL database schema (urbanserve): users, providers, provider_services, service_categories, services, service_images, bookings, reviews, favourites, contact_messages, and message_replies.",
        "Implemented multi-filter service discovery and pagination across keyword, category, city, and minimum star rating filters in services.php, plus detailed service pages (service_detail.php).",
        "Built multi-image service galleries (service_images), custom per-provider service pricing (provider_services), customer saved favourites (favourites), and verified star ratings & reviews (reviews).",
        "Developed full booking management, role-guarded PHP sessions for Customers, Providers, and Admins, contact submissions with admin reply threads (contact_messages & message_replies), and password_hash() bcrypt security."
      ],
      schemaTables: [
        "users",
        "providers",
        "provider_services",
        "service_categories",
        "services",
        "service_images",
        "bookings",
        "reviews",
        "favourites",
        "contact_messages",
        "message_replies"
      ],
      roles: [
        {
          role: "Customer",
          color: "text-cyan-400 border-cyan-500/30 bg-cyan-950/40",
          file: "services.php / service_detail.php",
          description: "Search & filter local services by keyword, category, city, and minimum rating; inspect multi-image galleries, compare custom provider pricing, save favourites, book slots, and post star reviews.",
          features: [
            "Multi-filter search & pagination (keyword, category, city, min rating)",
            "Multi-image service galleries & custom provider rates",
            "Save services to Favourites & track bookings",
            "Post star reviews & send contact inquiries"
          ]
        },
        {
          role: "Provider",
          color: "text-emerald-400 border-emerald-500/30 bg-emerald-950/40",
          file: "provider/services.php / bookings.php",
          description: "Configure custom pricing per service in provider_services, manage service image galleries, review incoming booking requests, and respond to scheduled tasks.",
          features: [
            "Set custom pricing via provider_services mapping",
            "Upload & manage multi-image service galleries",
            "Accept, schedule, or complete booking requests",
            "Monitor customer star reviews & ratings"
          ]
        },
        {
          role: "Admin",
          color: "text-purple-400 border-purple-500/30 bg-purple-950/40",
          file: "admin/index.php / messages.php",
          description: "Govern the 11-table MySQL marketplace: verify service providers, organize service_categories & services, oversee bookings, and respond to inquiries via threaded message_replies.",
          features: [
            "Verify provider accounts & moderate service listings",
            "Manage service_categories & global service catalog",
            "Reply to contact_messages via threaded message_replies",
            "Audit bookings, reviews & relational 3NF integrity"
          ]
        }
      ]
    }
  ],

  skills: {
    categories: [
      {
        id: "web",
        name: "Web Development",
        icon: "Globe",
        skills: [
          { name: "React.js", level: 85, tag: "Frontend Library", detail: "Components, state, hooks, responsive user interfaces" },
          { name: "Node.js & Express", level: 80, tag: "Backend", detail: "REST APIs, routing, server-side logic, JSON handling" },
          { name: "PHP", level: 82, tag: "Server-side", detail: "Form processing, session handling, MySQL database integration" },
          { name: "HTML5 & CSS3", level: 90, tag: "Markup & Styling", detail: "Responsive design, modern CSS, Tailwind styling" },
          { name: "JavaScript", level: 84, tag: "Core Language", detail: "DOM events, fetch/async calls, client-side interactivity" }
        ]
      },
      {
        id: "ai-workflows",
        name: "AI & Vibe Coding Tools",
        icon: "Cpu",
        skills: [
          { name: "Claude (Anthropic)", level: 92, tag: "AI Assistant", detail: "Prompt engineering, rapid full-stack scaffolding, code iteration" },
          { name: "AI-Assisted Prototyping", level: 90, tag: "Vibe Coding", detail: "Turning concept prompts into working web applications fast" },
          { name: "Claude 101 Certified", level: 95, tag: "Certification", detail: "Anthropic-verified foundations in Claude prompting and workflows" },
          { name: "AI Problem Solving", level: 88, tag: "Workflow", detail: "Debugging, refactoring, and exploring documentation with LLMs" }
        ]
      },
      {
        id: "database",
        name: "Databases & Storage",
        icon: "Database",
        skills: [
          { name: "MySQL", level: 82, tag: "Relational DB", detail: "11-table 3NF schema design, foreign keys, phpMyAdmin" },
          { name: "MongoDB", level: 80, tag: "NoSQL DB", detail: "Collections, documents, Mongoose schema setup" },
          { name: "SQL Basics", level: 82, tag: "Queries", detail: "SELECT, JOINs, prepared statements, relational queries" }
        ]
      },
      {
        id: "languages",
        name: "Programming Fundamentals",
        icon: "Code2",
        skills: [
          { name: "JavaScript", level: 85, tag: "Web Scripting", detail: "ES6 syntax, functions, arrays, objects, async logic" },
          { name: "PHP", level: 82, tag: "Backend Scripting", detail: "Server scripting, password_hash(), database CRUD operations" },
          { name: "Java", level: 75, tag: "Academic", detail: "Object-oriented programming concepts, classes, methods" },
          { name: "C & C++", level: 78, tag: "Foundational", detail: "Structured programming, loops, functions, basic data structures" }
        ]
      },
      {
        id: "tools",
        name: "Tools & Soft Skills",
        icon: "Layers",
        skills: [
          { name: "XAMPP & phpMyAdmin", level: 88, tag: "Dev Environment", detail: "Local Apache & MySQL testing setup" },
          { name: "GitHub Basics", level: 78, tag: "Code Sharing", detail: "Repositories, project hosting, code sharing" },
          { name: "Fast Learner & Adaptability", level: 95, tag: "Personal", detail: "Rapidly picking up new tools, frameworks, and AI workflows" },
          { name: "English Communication", level: 96, tag: "CEFR C2", detail: "Fluent international English comprehension and speaking" }
        ]
      }
    ]
  },

  certifications: [
    {
      id: "claude-code-101-1796016538849",
      title: "Claude Code 101",
      issuer: "Anthropic",
      date: "2026",
      highlight: "Verified Credential",
      credentialUrl: "https://academy.claude.com/verify/cbe8f927e5c74787c5cb1a88ff670b26",
      description: "Completed Anthropic's Claude Code 101 certification, gaining hands-on skills in agentic coding workflows, context management, and Model Context Protocol (MCP) integrations.",
      badge: "Industry Certified",
      color: "from-cyan-500/20 via-blue-500/10 to-transparent",
      icon: "Award",
      tags: ["Anthropic", "Claude Code", "Agentic Coding", "MCP"]
    },
    {
      id: "claude-101",
      title: "Claude 101 Certification",
      issuer: "Anthropic",
      date: "2026",
      highlight: "Completed & Verified",
      credentialUrl: "https://academy.claude.com/verify/94255e016aba01ebfb02ee863af228d2",
      description: "Official Anthropic certification covering Claude's core capabilities, effective prompting techniques, system prompts, and AI-assisted developer productivity.",
      badge: "Anthropic Verified",
      color: "from-amber-500/20 via-orange-500/10 to-transparent",
      icon: "Sparkles",
      tags: ["Anthropic", "Claude AI", "Prompting", "AI Workflows"]
    },
    {
      id: "ai-fluency",
      title: "AI Fluency: Framework & Foundations",
      issuer: "Anthropic",
      date: "2026",
      highlight: "AI Foundations Verified",
      credentialUrl: "https://academy.claude.com/verify/692c308e7bccae70c48e5d6990a2026f",
      description: "Explores foundational Large Language Model concepts, prompting best practices, and effective ways to leverage AI tools responsibly.",
      badge: "Anthropic Verified",
      color: "from-purple-500/20 via-indigo-500/10 to-transparent",
      icon: "Cpu",
      tags: ["LLM Fundamentals", "AI Prompting", "Anthropic"]
    },
    {
      id: "tata-genai",
      title: "Tata - GenAI Powered Data Analytics Job Simulation",
      issuer: "TATA (Forage)",
      date: "2025",
      highlight: "Industry Job Simulation",
      credentialUrl: "https://forage-uploads-prod.s3.amazonaws.com/completion-certificates/ifobHAoMjQs9s6bKS/gMTdCXwDdLYoXZ3wG_ifobHAoMjQs9s6bKS_68bbde87e2c4c92d313894c8_1757781987700_completion_certificate.pdf",
      description: "Applied generative AI to analyze commercial data samples, summarize business trends, and generate actionable insights for enterprise decisions.",
      badge: "TATA Verified",
      color: "from-emerald-500/20 via-teal-500/10 to-transparent",
      icon: "BarChart3",
      tags: ["Data Analytics", "GenAI", "Business Insights", "TATA"]
    },
    {
      id: "deloitte-tech",
      title: "Deloitte Australia - Technology Job Simulation",
      issuer: "Deloitte Australia (Forage)",
      date: "2025",
      highlight: "Industry Job Simulation",
      credentialUrl: "https://forage-uploads-prod.s3.amazonaws.com/completion-certificates/9PBTqmSxAf6zZTseP/udmxiyHeqYQLkTPvf_9PBTqmSxAf6zZTseP_68bbde87e2c4c92d313894c8_1757164765254_completion_certificate.pdf",
      description: "Practical immersion in technology consulting, development lifecycles, problem analysis, and digital transformation scenarios.",
      badge: "Deloitte Verified",
      color: "from-blue-500/20 via-slate-500/10 to-transparent",
      icon: "ShieldCheck",
      tags: ["Technology", "Deloitte", "Consulting", "Software Lifecycle"]
    },
    {
      id: "deloitte-cyber",
      title: "Deloitte Australia - Cyber Job Simulation",
      issuer: "Deloitte Australia (Forage)",
      date: "2025",
      highlight: "Industry Job Simulation",
      credentialUrl: "https://forage-uploads-prod.s3.amazonaws.com/completion-certificates/9PBTqmSxAf6zZTseP/E9pA6qsdbeyEkp3ti_9PBTqmSxAf6zZTseP_68bbde87e2c4c92d313894c8_1757165555743_completion_certificate.pdf",
      description: "Hands-on exploration of cybersecurity fundamentals, access control principles, and threat awareness in enterprise systems.",
      badge: "Deloitte Verified",
      color: "from-indigo-500/20 via-purple-500/10 to-transparent",
      icon: "ShieldCheck",
      tags: ["Cyber Security", "Access Control", "Deloitte", "Safety"]
    },
    {
      id: "efset-c2",
      title: "EF SET English Certificate — C2 Proficient",
      issuer: "EF Standard English Test",
      date: "2024",
      highlight: "Highest CEFR Proficiency",
      credentialUrl: "https://cert.efset.org/uUjG6n",
      description: "Achieved the highest C2 level on the EF Standard English Test, certifying fluent professional English comprehension, writing, and communication.",
      badge: "C2 Proficient",
      color: "from-cyan-500/20 via-blue-500/10 to-transparent",
      icon: "Award",
      tags: ["C2 English", "Fluent Communication", "CEFR Standard"]
    }
  ],

  experience: [],

  education: [
    {
      degree: "Bachelor of Computer Applications (BCA)",
      institution: "Kristu Jyothi College of Management & Technology",
      university: "Mahatma Gandhi (MG) University",
      period: "2023 – 2026",
      status: "Graduating 2026",
      location: "Changanacherry / Kottayam, Kerala",
      coursework: ["Web Technologies", "Database Management", "Data Structures", "Programming in Java/C++", "Software Engineering Fundamentals"]
    },
    {
      degree: "Higher Secondary Education (Computer Science)",
      institution: "St. Berchmans Higher Secondary School (SB HSS)",
      period: "2021 – 2023",
      status: "Completed",
      location: "Changanacherry, Kerala",
      coursework: ["Computer Science Fundamentals", "Mathematics", "Physics", "Chemistry"]
    },
    {
      degree: "Secondary Education (10th Standard)",
      institution: "St. Berchmans HSS",
      period: "2020 – 2021",
      status: "Completed",
      location: "Changanacherry, Kerala",
      coursework: ["General Sciences", "Mathematics", "English", "Information Technology"]
    }
  ],

  events: [
    {
      title: "Authentic TECH Masters",
      type: "State-Level Hackathon",
      description: "Participated in a state-level No-Code/Low-Code and rapid prototyping Hackathon, collaborating on fast application building.",
      tag: "Hackathon Participant"
    },
    {
      title: "Web Designing Workshop",
      type: "Institutional Workshop",
      description: "Participated in the web design workshop organized by the Institution's Innovation Council (IIC) at Kristu Jyothi College.",
      tag: "IIC Participant"
    }
  ],

  interests: [
    {
      category: "Manga & Manhwas",
      icon: "BookOpen",
      description: "Enjoys reading popular manhwas like Solo Leveling and Omniscient Reader's Viewpoint, appreciating engaging character leveling and progression.",
      vibe: "Continuous leveling up & determination"
    },
    {
      category: "Anime & Storytelling",
      icon: "Film",
      description: "Loves watching anime and movies with strong narrative arcs, visual creativity, and memorable animation style.",
      vibe: "Creative visual imagination"
    },
    {
      category: "Football",
      icon: "Activity",
      description: "Enjoys playing and following football. Appreciates teamwork, good positioning, and swift tactical passes.",
      vibe: "Active team player & energy"
    },
    {
      category: "AI & Emerging Tools",
      icon: "Cpu",
      description: "Passionate about testing new AI developer tools, modern prompting workflows, and building cool web experiments.",
      vibe: "Curiosity & fast prototyping"
    }
  ],

  languages: [
    {
      name: "English",
      level: "Professional & Technical Working Proficiency",
      proficiency: "Fluent (EF SET C2 Proficient)",
      badge: "C2 Top Tier",
      flag: "🌐"
    },
    {
      name: "Malayalam",
      level: "Mother Tongue",
      proficiency: "Native Speaker",
      badge: "Native",
      flag: "🌴"
    }
  ]
};
