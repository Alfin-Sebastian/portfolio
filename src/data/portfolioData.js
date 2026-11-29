export const portfolioData = {
  personal: {
    name: "Alfin Sebastian",
    title: "AI-Native Full-Stack Developer",
    subtitle: "MERN Stack â€¢ PHP/MySQL â€¢ Vibe Coding & AI Workflows",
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
      { label: "Verified Credentials", value: "6", detail: "Anthropic, Forage, EF SET" },
      { label: "English Proficiency", value: "C2", detail: "EF SET Highest CEFR Tier" }
    ]
  },

  projects: [
    {
      id: "swiperide",
      title: "SwipeRide \u2013 Hybrid Ride-Matching System",
      category: "Full-Stack MERN",
      featured: true,
      tagline: "BCA Major Project \u2014 A web-based hybrid ride-matching platform supporting Quick, Swipe & Smart matching modes with real-time tracking, AWS S3 cloud storage, and SOS emergency audio recording.",
      github: "https://github.com/Alfin-Sebastian/swiperide",
      type: "Major Project",
      technologies: ["React.js", "Node.js", "Express.js", "MongoDB", "Socket.io", "AWS S3", "Leaflet.js", "JWT", "Bcrypt.js", "Mongoose", "Framer Motion"],
      highlights: [
        "Engineered a 3-mode hybrid matching system \u2014 Quick Match (auto-assign nearest), Swipe Match (passenger browses & picks driver cards), and Smart Match (filtered by rating, distance & vehicle type).",
        "Built role-based access for 3 user types (Passenger, Driver, Admin) with JWT authentication, Bcrypt password hashing, and protected route middleware.",
        "Implemented real-time GPS tracking, in-ride peer-to-peer chat, and push notifications using Socket.io WebSockets; Leaflet.js for live map visualization.",
        "Developed an SOS emergency system that records audio via device microphone, uploads to AWS S3, and instantly alerts the Admin dashboard with location coordinates.",
        "Integrated AWS S3 for secure driver document uploads (license, vehicle registration) controlled via IAM policies and pre-signed URLs.",
        "Built a full Admin dashboard: driver verification, SOS audio playback monitoring, ride analytics, complaint management, and dynamic fare configuration."
      ],
      metrics: {
        architecture: "MERN + Socket.io + AWS S3",
        matchingModes: "Quick / Swipe / Smart",
        userRoles: "Passenger \u00b7 Driver \u00b7 Admin",
        safetyFeature: "SOS Audio \u2192 AWS S3 Cloud"
      },
      rideStages: [
        {
          stage: 1,
          name: "Select Mode",
          status: "Choosing Match Mode",
          badgeColor: "bg-amber-500/20 text-amber-300 border-amber-500/30",
          riderPrompt: "Origin: MG University Campus \u2192 Destination: Kottayam Railway Station. Select matching mode: Quick / Swipe / Smart",
          driverPrompt: "Driver availability toggled ON. Socket.io listener active for incoming ride pings.",
          techDetail: "Ride document created in MongoDB with matchingMode field; Socket.io room joined for real-time dispatch",
          mode: "quick"
        },
        {
          stage: 2,
          name: "Swipe & Match",
          status: "Swipe Match Active",
          badgeColor: "bg-sky-500/20 text-sky-300 border-sky-500/30",
          riderPrompt: "Browse driver profiles. Swipe RIGHT to request, LEFT to skip. Rahul V. \u2605 4.8 \u00b7 White Swift \u00b7 \u20b912/km",
          driverPrompt: "Incoming ride ping! Accept or Reject. Rejection adds driver to ride\u2019s rejectionList array.",
          techDetail: "Rejection list (Array of Driver ObjectIds) maintained in Rides collection; Socket.io pushes next candidate",
          mode: "swipe"
        },
        {
          stage: 3,
          name: "Ride in Transit",
          status: "Trip in Progress",
          badgeColor: "bg-emerald-500/20 text-emerald-300 border-emerald-500/30",
          riderPrompt: "Ride in progress \u00b7 Live GPS via Leaflet.js \u00b7 In-ride chat open \u00b7 SOS emergency button armed.",
          driverPrompt: "Active trip. Location broadcast every 2s via Socket.io. Chat channel open with passenger.",
          techDetail: "currentLocation array updated via Socket.io; status = IN_PROGRESS; SOS listener armed for emergency",
          mode: "smart"
        },
        {
          stage: 4,
          name: "Complete & Pay",
          status: "Arrived & Completed",
          badgeColor: "bg-purple-500/20 text-purple-300 border-purple-500/30",
          riderPrompt: "Arrived! Fare: \u20b9185.00. Payment: Cash or UPI QR code. Rate your driver (1\u20135 \u2605) and leave a review.",
          driverPrompt: "Trip concluded. Fare recorded. Rating received. Status reset \u2014 ready for next ride.",
          techDetail: "Ride marked COMPLETED; passengerRating + review stored; timestamps.completedAt set in MongoDB",
          mode: "quick"
        }
      ]
    },
    {
      id: "urbanserve",
      title: "Local Service Management System",
      category: "PHP & MySQL",
      featured: true,
      tagline: "A localized service platform connecting residents with neighborhood technicians and home service providers.",
      github: "https://github.com/Alfin-Sebastian/UrbanServe",
      type: "Academic Web Project",
      technologies: ["PHP", "MySQL", "HTML5", "CSS3", "JavaScript", "XAMPP"],
      highlights: [
        "Developed a community platform to discover and book local services such as electrical, plumbing, and repairs.",
        "Created secure login and distinct portal views for Customers, Service Providers, and Administrators.",
        "Designed database tables in MySQL to organize user accounts, service listings, and booking appointments.",
        "Implemented basic input validation and session handling for a smooth, reliable user experience."
      ],
      roles: [
        {
          role: "Customer",
          color: "text-cyan-400 border-cyan-500/30 bg-cyan-950/40",
          description: "Browse local service categories, book appointments with technicians, and view booking history.",
          features: ["Explore service categories", "Book service appointments", "View technician details", "Check service status"]
        },
        {
          role: "Provider",
          color: "text-emerald-400 border-emerald-500/30 bg-emerald-950/40",
          description: "Receive service requests, manage appointment schedule, and update availability status.",
          features: ["Review incoming service jobs", "Accept or decline bookings", "Manage service profile", "Track completed tasks"]
        },
        {
          role: "Admin",
          color: "text-purple-400 border-purple-500/30 bg-purple-950/40",
          description: "Oversee platform activity, manage service categories, and verify registered provider profiles.",
          features: ["Review provider registrations", "Manage service categories", "View overall bookings", "System status overview"]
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
          { name: "MySQL", level: 82, tag: "Relational DB", detail: "Tables, primary keys, relationships, phpMyAdmin management" },
          { name: "MongoDB", level: 80, tag: "NoSQL DB", detail: "Collections, documents, Mongoose schema setup" },
          { name: "SQL Basics", level: 82, tag: "Queries", detail: "SELECT, INSERT, UPDATE, DELETE, relational queries" }
        ]
      },
      {
        id: "languages",
        name: "Programming Fundamentals",
        icon: "Code2",
        skills: [
          { name: "JavaScript", level: 85, tag: "Web Scripting", detail: "ES6 syntax, functions, arrays, objects, async logic" },
          { name: "PHP", level: 82, tag: "Backend Scripting", detail: "Server scripting, database CRUD operations" },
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
      id: "claude-101",
      title: "Claude 101 Certification",
      issuer: "Anthropic",
      date: "2024",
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
      date: "2024",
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
      date: "2024",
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
      date: "2024",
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
      date: "2024",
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
      title: "EF SET English Certificate â€” C2 Proficient",
      issuer: "EF Standard English Test",
      date: "2024",
      highlight: "Highest CEFR Proficiency",
      credentialUrl: "",
      description: "Achieved the highest C2 level on the EF Standard English Test, certifying fluent professional English comprehension, writing, and communication.",
      badge: "C2 Proficient",
      color: "from-cyan-500/20 via-blue-500/10 to-transparent",
      icon: "Award",
      tags: ["C2 English", "Fluent Communication", "CEFR Standard"]
    }
  ],

  experience: [
    {
      id: "freelance-fullstack",
      role: "Full-Stack Web Developer (Freelance / Practice)",
      company: "Independent Projects",
      period: "2024 â€“ Present",
      status: "Active",
      location: "Kottayam, Kerala / Remote",
      description: "Designing and developing full-stack web applications with MERN Stack and PHP/MySQL, focusing on modern UI design, database integrations, and rapid AI-assisted development.",
      technologies: ["React.js", "Node.js", "Express.js", "MongoDB", "PHP", "MySQL", "Tailwind CSS"]
    }
  ],

  education: [
    {
      degree: "Bachelor of Computer Applications (BCA)",
      institution: "Kristu Jyothi College of Management & Technology",
      university: "Mahatma Gandhi (MG) University",
      period: "2023 â€“ 2026",
      status: "Graduating 2026",
      location: "Changanacherry / Kottayam, Kerala",
      coursework: ["Web Technologies", "Database Management", "Data Structures", "Programming in Java/C++", "Software Engineering Fundamentals"]
    },
    {
      degree: "Higher Secondary Education (Computer Science)",
      institution: "St. Berchmans Higher Secondary School (SB HSS)",
      period: "2021 â€“ 2023",
      status: "Completed",
      location: "Changanacherry, Kerala",
      coursework: ["Computer Science Fundamentals", "Mathematics", "Physics", "Chemistry"]
    },
    {
      degree: "Secondary Education (10th Standard)",
      institution: "St. Berchmans HSS",
      period: "2020 â€“ 2021",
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
      flag: "ðŸŒ"
    },
    {
      name: "Malayalam",
      level: "Mother Tongue",
      proficiency: "Native Speaker",
      badge: "Native",
      flag: "ðŸŒ´"
    }
  ]
};
