/**
 * Portfolio Data Configuration for Y Nandish
 * Extracted and enhanced from https://nandish-8rj.pages.dev/
 */

export const portfolioData = {
  // Personal Details
  personal: {
    name: "Y Nandish",
    role: "Web Developer at Monolith Agency & AI Engineer",
    subtitle: "Building modern, smart and unforgettable web experiences with AI",
    bio: "Web Developer at Monolith Agency (getmonolith.in) and B.Tech student in Artificial Intelligence. Passionate about AI-assisted engineering, 3D web experiences, and turning ambitious ideas into clean, fast, and visually stunning web systems.",
    location: "India / Global Remote",
    availability: "Available for freelance & full-time roles",
    email: "ynandish87@gmail.com",
    phone: "+91 8143102696",
    github: "https://github.com/nandish87",
    linkedin: "https://www.linkedin.com/in/nandish-y-238987357",
    instagram: "https://www.instagram.com/nandish_yalapala/",
    monolithUrl: "https://getmonolith.in",
    resumeUrl: "#",
  },

  // Interactive Floating Hero Photo Settings
  // Exactly matching your animated portrait and real photo!
  photoSettings: {
    aiImage: "/images/portrait.png",        // Extracted animated portrait from nandish-8rj.pages.dev
    realImage: "/images/nandish-real.jpg",  // Your uploaded original photo
    aiLabel: "AI Persona",
    realLabel: "Real Nandish",
    autoSwitchSeconds: 5,                  // Switches to real photo after 5 seconds if not hovered
    tooltipText: "Click the photo",
    swappedTooltipText: "Click to toggle AI Persona!",
  },

  // Key Highlights / Stats
  stats: [
    { label: "Agency Developer", value: "Monolith", icon: "Briefcase" },
    { label: "B.Tech Specialization", value: "AI Eng", icon: "Sparkles" },
    { label: "Production Platforms", value: "4+", icon: "Layers" },
    { label: "Client Satisfaction", value: "100%", icon: "Heart" },
  ],

  // Skills organized by domain (matching your exact stack)
  skills: [
    {
      category: "Frontend & 3D Web",
      items: [
        { name: "Next.js", level: 95, icon: "Code2", description: "Enterprise Full-Stack Platforms" },
        { name: "Three.js", level: 88, icon: "Boxes", description: "3D WebGL Worlds & Math" },
        { name: "React & TypeScript", level: 94, icon: "FileCode", description: "Modern Reactive Web Applications" },
        { name: "Tailwind CSS", level: 96, icon: "Palette", description: "High-Fidelity Modern Styling" },
        { name: "Framer Motion", level: 92, icon: "Flame", description: "Fluid Choreographed Animations" },
      ]
    },
    {
      category: "AI & Agentic Tooling",
      items: [
        { name: "Google Antigravity", level: 95, icon: "Zap", description: "Advanced Agentic AI Coding & Systems" },
        { name: "Claude Code", level: 94, icon: "Cpu", description: "Autonomous AI Systems Engineering" },
        { name: "Cursor AI", level: 95, icon: "Terminal", description: "AI Pair Programming & Architecture" },
        { name: "Python", level: 88, icon: "Server", description: "AI Agents, Automation & Reverse Engineering" },
        { name: "AI Chatbots & Agents", level: 90, icon: "Sparkles", description: "Intelligent Workflows & Autonomous Bots" },
      ]
    },
    {
      category: "Backend & Product Design",
      items: [
        { name: "Node.js", level: 88, icon: "Server", description: "High-Throughput APIs & Services" },
        { name: "Figma", level: 90, icon: "PenTool", description: "Product & Modern Interface Design" },
        { name: "Git & GitHub", level: 92, icon: "GitBranch", description: "Version Control & Team Collaboration" },
        { name: "Cloudflare & Vercel", level: 92, icon: "Cloud", description: "Edge Deployments & Production CI/CD" },
        { name: "Performance Optimization", level: 94, icon: "Zap", description: "Sub-Second Load Times & 60 FPS" },
      ]
    }
  ],

  // Services offered by Nandish
  services: [
    {
      number: "01",
      name: "Web Development",
      description: "Building fast, responsive and accessible websites and web apps with React, Next.js, TypeScript and Tailwind CSS.",
    },
    {
      number: "02",
      name: "AI-Assisted Development",
      description: "Using agentic AI tools and Antigravity to prototype, architect, and ship production projects faster without compromising on code quality.",
    },
    {
      number: "03",
      name: "UI / UX Design",
      description: "Designing clean, modern interfaces in Figma with obsessive attention to layout, typography, animations and user experience.",
    },
    {
      number: "04",
      name: "Landing Pages & Agency Platforms",
      description: "Crafting eye-catching, conversion-focused landing pages, high-converting agency portals and personal portfolios.",
    },
    {
      number: "05",
      name: "AI Integration & Chatbots",
      description: "Adding intelligent features, 24/7 autonomous receptionists, and AI-powered workflows to client and enterprise platforms.",
    }
  ],

  // Real Projects Showcase
  projects: [
    {
      id: "project-1",
      number: "01",
      title: "Monolith Agency",
      tagline: "AI-First Digital Agency Platform",
      description: "Production agency platform for Monolith (getmonolith.in) building modern, smart, and unforgettable web experiences with AI.",
      highlights: ["AI-Powered Workflows", "High-Converting Landing Experience", "Edge-Deployed Architecture"],
      category: "Agency",
      tags: ["Next.js", "AI Workflows", "Tailwind CSS", "Production"],
      demoUrl: "https://getmonolith.in",
      githubUrl: "https://github.com/nandish87",
      featured: true,
      image: "/images/p1-1.jpg",
      accent: "from-sky-500 via-indigo-500 to-cyan-500",
    },
    {
      id: "project-2",
      number: "02",
      title: "Glocal Research Hub",
      tagline: "Global Academic & Publishing Portal",
      description: "Global research organization portal (glocalresearchub.com) with interactive content, publishing pipelines, and international collaboration.",
      highlights: ["International Collaboration Portal", "Interactive Publishing Pipelines", "Responsive Multi-Device UI"],
      category: "Client",
      tags: ["Web Platform", "Responsive UI", "Client Portal", "Next.js"],
      demoUrl: "https://grh-website.pages.dev",
      githubUrl: "https://github.com/nandish87",
      featured: true,
      image: "/images/p3-1.jpg",
      accent: "from-violet-500 via-fuchsia-500 to-indigo-500",
    },
    {
      id: "project-3",
      number: "03",
      title: "Y. Jayaram Silks",
      tagline: "Heritage Luxury Brand Showcase",
      description: "Elegant client showcase for Y. Jayaram Silks highlighting rich cultural heritage, premium collections, and catalog displays.",
      highlights: ["Curated Silk Collections", "Cultural Heritage Storytelling", "Fast Visual Catalog"],
      category: "Client",
      tags: ["Client Showcase", "Tailwind CSS", "Modern UI", "Brand Experience"],
      demoUrl: "https://jayaram-silks.pages.dev/",
      githubUrl: "https://github.com/nandish87",
      featured: true,
      image: "/images/p4-1.jpg",
      accent: "from-amber-500 via-rose-500 to-pink-500",
    }
  ],

  // Career / Journey Timeline
  timeline: [
    {
      period: "Present",
      role: "Web Developer",
      company: "Monolith Agency (getmonolith.in)",
      description: "Building production platforms, modern landing pages, and AI-powered client solutions at Monolith Agency.",
      skills: ["React", "Next.js", "Tailwind CSS", "AI Integration", "Agentic Systems"],
    },
    {
      period: "Current",
      role: "B.Tech in Artificial Intelligence",
      company: "Engineering University",
      description: "Specializing in Machine Learning, Autonomous AI Agents, System Architecture, and Software Engineering.",
      skills: ["Python", "AI Agents", "Algorithms", "Data Systems"],
    },
    {
      period: "Production Contributor",
      role: "Web Engineer",
      company: "Glocal Research Hub & Y. Jayaram Silks",
      description: "Designed, engineered, and deployed live web systems for global research and commercial client platforms.",
      skills: ["React", "UI/UX", "Deployment", "Cloudflare Pages"],
    }
  ]
};
