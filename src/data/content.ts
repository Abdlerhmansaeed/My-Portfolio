import { AppImages } from "./images";

export const heroContent = {
  name: "Abdelrhman Saeed Ali",
  role: "Flutter Developer",
  tagline: "Building robust, scalable mobile apps using Flutter, Dart, and Clean Architecture.",
  typed: [
    "Flutter Developer",
    "Clean Architecture Expert",
    "Cubit, Bloc & Riverpod",
    "Firebase & RESTful APIs",
    "Cross-Platform Specialist",
  ],
  intro:
    "Engineering high-performance, expressive cross-platform mobile apps with Flutter, Dart, and Clean Architecture. Dedicated to fluid 60 FPS interfaces, reactive state management (BLoC/Cubit), and scalable production releases.",
  socials: [
    { label: "GitHub", href: "https://github.com/Abdlerhmansaeed" },
    { label: "LinkedIn", href: "https://linkedin.com/in/abdelrhman-saeed-10314b283" },
    { label: "Email", href: "mailto:abdelrhmansaeedx@gmail.com" },
    { label: "Phone", href: "tel:+201025433520" },
  ],
  ctas: [
    { label: "View My Work", href: "#projects", primary: true },
    { label: "Download Resume", href: "/resume.pdf", primary: false },
    { label: "Contact Me", href: "#contact", primary: false },
  ],
};

export const stats = [
  { label: "Years Experience", value: "2.5+" },
  { label: "Projects Delivered", value: "10+" },
  { label: "Apps Deployed", value: "7" },
  { label: "Tec", value: "15+" },
];

export const highlights = [
  {
    title: "Languages & Frameworks",
    items: ["Dart", "Flutter", "Kotlin", "Jetpack Compose"],
    level: "Advanced",
  },
  {
    title: "State Management",
    items: ["Cubit", "Bloc", "Riverpod", "Provider"],
    level: "Advanced",
  },
  {
    title: "APIs & Databases",
    items: ["Retrofit", "RESTful APIs", "Firebase", "Hive & SQLite"],
    level: "Strong",
  },
  {
    title: "Tools & Testing",
    items: ["Unit & Widget Tests", "CI/CD", "Git", "Agile/Scrum"],
    level: "Confident",
  },
];

export const skills = [
  {
    category: "Languages & Frameworks",
    items: [
      { name: "Flutter", level: 92 },
      { name: "Dart", level: 90 },
      { name: "Kotlin & Jetpack Compose", level: 75 },
    ],
  },
  {
    category: "State Management",
    items: [
      { name: "Cubit", level: 92 },
      { name: "Bloc", level: 90 },
      { name: "Riverpod & Provider", level: 85 },
    ],
  },
  {
    category: "Databases & Networking",
    items: [
      { name: "RESTful APIs & Retrofit", level: 88 },
      { name: "Firebase (Firestore, RTDB, Auth)", level: 88 },
      { name: "Hive, SQLite & Shared Prefs", level: 84 },
    ],
  },
  {
    category: "Tools & Methodologies",
    items: [
      { name: "Git, Flavors & CI/CD", level: 85 },
      { name: "Unit & Widget Testing", level: 82 },
      { name: "SOLID, OOP & Clean Arch", level: 90 },
    ],
  },
];

export type ProjectCategory =
  | "All"
  | "Featured"
  | "Delivery & Mobility"
  | "E-Commerce & Services"
  | "Utilities & EdTech";

export const projectCategories: ProjectCategory[] = [
  "All",
  "Featured",
  "Delivery & Mobility",
  "E-Commerce & Services",
  "Utilities & EdTech",
];

export interface ProjectItem {
  title: string;
  category: "Mobile Apps";
  domain: "Delivery & Mobility" | "E-Commerce & Services" | "Utilities & EdTech";
  featured?: boolean;
  badge: "Production Release" | "Google Play" | "Open Source";
  image?: string;
  screenshots?: string[];
  description: string;
  tags: string[];
  link?: string;
  links?: { label: string; href: string }[];
}

export const projects: ProjectItem[] = [
  {
    title: "Delivery Ebn El Balad Apps",
    category: "Mobile Apps",
    domain: "Delivery & Mobility",
    featured: true,
    badge: "Production Release",
    image: AppImages.ebnElbaladLogo,
    screenshots: [AppImages.ebnElbaladLogo],
    description:
      "3-in-1 delivery ecosystem (Customer, Driver, Restaurant). Maintained & optimized multi-repo architecture, engineered custom 'Magic Button' off-catalog ordering feature from scratch, and deployed full functional suite to production.",
    tags: ["Flutter", "Clean Arch", "Cubit/Bloc", "Multi-Repo", "Production Release"],
    link: "https://play.google.com/store/apps/details?id=com.ebnElbaldDelivery.userapp",
    links: [
      { label: "Customer App", href: "https://play.google.com/store/apps/details?id=com.ebnElbaldDelivery.userapp" },
      { label: "Driver App", href: "https://play.google.com/store/apps/details?id=com.deliveryebnelbald.delivery" },
      { label: "Restaurant App", href: "https://play.google.com/store/apps/details?id=com.deliveryebnelbald.restaurant" },
    ],
  },
  {
    title: "Bid Go Rides",
    category: "Mobile Apps",
    domain: "Delivery & Mobility",
    featured: true,
    badge: "Google Play",
    image: AppImages.bidgoUserImage,
    screenshots: [AppImages.bidgoUserImage],
    description:
      "Ride-hailing & logistics mobile application featuring real-time driver tracking, dynamic fare calculation, multi-gateway payment processing, and real-time push notifications built with Flutter, Dart, BLoC, and Google Maps APIs.",
    tags: ["Flutter", "Clean Arch", "BLoC", "Google Maps", "Push Notifications", "Payments"],
    link: "https://play.google.com/store/apps/details?id=com.bedgodrive.user",
    links: [
      { label: "Google Play", href: "https://play.google.com/store/apps/details?id=com.bedgodrive.user" },
    ],
  },
  {
    title: "Bid Go Driver",
    category: "Mobile Apps",
    domain: "Delivery & Mobility",
    featured: true,
    badge: "Google Play",
    image: AppImages.bidgoDriverImage,
    screenshots: [AppImages.bidgoDriverImage],
    description:
      "Streamlined Flutter onboarding wizard with account creation & vehicle registration. Engineered document pipeline with metallic cropping, digital signatures, background geolocation, and production deployment.",
    tags: ["Flutter", "Clean Arch", "BLoC", "Background Geolocation", "Firebase RTDB", "Digital Signatures"],
    link: "https://play.google.com/store/apps/details?id=com.gogotaxi.drivernew",
    links: [
      { label: "Google Play", href: "https://play.google.com/store/apps/details?id=com.gogotaxi.drivernew" },
    ],
  },
  {
    title: "Super Fitness",
    category: "Mobile Apps",
    domain: "E-Commerce & Services",
    featured: true,
    badge: "Open Source",
    image: AppImages.superFitnessScreenshots[0],
    screenshots: AppImages.superFitnessScreenshots,
    description:
      "AI-powered fitness app with personalized nutrition plans, live virtual-trainer chat, and exercise-video streaming. Architected with Clean Architecture (MVI/BLoC), Injectable/GetIt DI, Firebase, Hive, and localization.",
    tags: ["Flutter", "Clean Arch (MVI/BLoC)", "Injectable/GetIt", "Firebase", "Hive DB", "Localization"],
    link: "https://github.com/Abdlerhmansaeed/Fitness_app",
    links: [
      { label: "GitHub Repo", href: "https://github.com/Abdlerhmansaeed/Fitness_app" },
    ],
  },
  {
    title: "Flowery Driver",
    category: "Mobile Apps",
    domain: "Delivery & Mobility",
    badge: "Open Source",
    description:
      "Implemented a real-time order tracking system for Flowery E-Commerce. Developed live tracking using Firebase Realtime Database & Google Maps API with push notifications for users and drivers using Clean Architecture.",
    tags: ["Flutter", "Firebase RTDB", "Google Maps API", "Push Notifications", "Clean Architecture"],
    link: "https://github.com/Abdlerhmansaeed/flowery_rider",
    links: [
      { label: "GitHub Repo", href: "https://github.com/Abdlerhmansaeed/flowery_rider" },
    ],
  },
  {
    title: "Flowery E-Com",
    category: "Mobile Apps",
    domain: "E-Commerce & Services",
    badge: "Open Source",
    image: AppImages.flawaryImages[0],
    screenshots: AppImages.flawaryImages,
    description:
      "Multi-category shopping application featuring product filters, reviews, and a interactive shopping cart. Built with Clean Architecture, Repository Pattern, Hive local storage, and Google Maps integration.",
    tags: ["Flutter", "Clean Architecture", "Repository Pattern", "Hive DB", "Google Maps"],
    link: "https://github.com/MoatazAbdElwhab/flower_app",
    links: [
      { label: "GitHub Repo", href: "https://github.com/MoatazAbdElwhab/flower_app" },
    ],
  },
  {
    title: "Elsafwa Booking Platform",
    category: "Mobile Apps",
    domain: "E-Commerce & Services",
    badge: "Production Release",
    description:
      "Flutter/Firebase booking platform (mobile app + web admin dashboard) with OTP auth, role-based access, and real-time conflict-free scheduling using Firestore & Cloud Functions. Built admin management panel with Cubit and FCM push notifications.",
    tags: ["Flutter", "Firebase", "OTP Auth", "Firestore", "Cloud Functions", "Cubit", "FCM"],
    link: "#",
  },
  {
    title: "Online Exam App",
    category: "Mobile Apps",
    domain: "Utilities & EdTech",
    badge: "Open Source",
    image: AppImages.quizAppScreenshots[0],
    screenshots: AppImages.quizAppScreenshots,
    description:
      "Mobile examination platform featuring account management and test history tracking. Integrated Cubit for state management and Hive for local storage.",
    tags: ["Flutter", "Cubit", "Hive DB", "Account Management", "Exam System"],
    link: "https://github.com/Abdlerhmansaeed/online_exam_app",
    links: [
      { label: "GitHub Repo", href: "https://github.com/Abdlerhmansaeed/online_exam_app" },
    ],
  },
  {
    title: "Live News Aggregator",
    category: "Mobile Apps",
    domain: "Utilities & EdTech",
    badge: "Open Source",
    description:
      "Connected Flutter UI with a JSON-based REST API using the HTTP package. Implemented category-based news filtering, search capabilities, and dynamic real-time content updates.",
    tags: ["Flutter", "REST API", "HTTP Package", "News Aggregator", "Category Filter"],
    link: "https://github.com/Abdlerhmansaeed/news_app",
    links: [
      { label: "GitHub Repo", href: "https://github.com/Abdlerhmansaeed/news_app" },
    ],
  },
];

export interface ServiceItem {
  title: string;
  icon: string;
  badge: string;
  description: string;
  deliverables: string[];
}

export const services: ServiceItem[] = [
  {
    title: "Full-Cycle Flutter App Builds",
    icon: "Smartphone",
    badge: "Core Service",
    description: "Production-ready cross-platform mobile apps for iOS and Android with custom design systems and fluid animations.",
    deliverables: [
      "Pixel-perfect responsive UI from Figma",
      "60 FPS fluid rendering & micro-interactions",
      "Store-ready production APK & iOS bundles",
    ],
  },
  {
    title: "State Management Architecture",
    icon: "Layers",
    badge: "Architecture",
    description: "Robust, testable, and scalable state architectures designed for complex domain workflows and high concurrency.",
    deliverables: [
      "Event-driven BLoC & reactive Cubit patterns",
      "Dependency Injection via Injectable & GetIt",
      "100% layer isolation (Domain / Data / Presentation)",
    ],
  },
  {
    title: "Backend, Cloud & API Sync",
    icon: "Zap",
    badge: "Integration",
    description: "Real-time database synchronizations, resilient RESTful API layers, push notifications, and secure authentication.",
    deliverables: [
      "Firebase suite (Firestore, RTDB, Auth, FCM)",
      "Dio/Retrofit networking with auto-token refresh",
      "Offline-first sync via encrypted Hive boxes",
    ],
  },
  {
    title: "Performance & Code Refactoring",
    icon: "Gauge",
    badge: "Optimization",
    description: "Auditing sluggish Flutter apps, diagnosing frame drops, fixing memory leaks, and cleaning legacy codebases.",
    deliverables: [
      "DevTools profiling & Jank elimination",
      "Memory leak fixes & tree rebuild optimization",
      "Legacy codebase migration to Clean Architecture",
    ],
  },
  {
    title: "CI/CD & App Store Delivery",
    icon: "Rocket",
    badge: "DevOps",
    description: "Automating the release lifecycle from git commit to staged production rollouts on Google Play and Apple App Store.",
    deliverables: [
      "Multi-flavor setups (Dev, Staging, Production)",
      "Automated GitHub Actions build pipelines",
      "Store compliance, signing, & release monitoring",
    ],
  },
  {
    title: "Consulting & Codebase Audits",
    icon: "Blocks",
    badge: "Advisory",
    description: "Mentoring engineering teams, reviewing code quality, enforcing SOLID principles, and defining technical roadmaps.",
    deliverables: [
      "In-depth architectural health audit reports",
      "Best practices review (SOLID, OOP, Clean Arch)",
      "Automated Unit & Widget test suite design",
    ],
  },
];

export interface ExperienceItem {
  role: string;
  company: string;
  type: "work" | "education";
  badge: string;
  badgeColor: string;
  period: string;
  summary: string;
  highlights: string[];
  skills: string[];
}

export const experiences: ExperienceItem[] = [
  {
    role: "Flutter Developer",
    company: "Webbing Agency",
    type: "work",
    badge: "Current Role",
    badgeColor: "border-emerald-500/30 bg-emerald-500/10 text-emerald-300",
    period: "10/2025 — Present | Cairo (Hybrid)",
    summary: "Building and enhancing high-traffic commercial mobile applications with Clean Architecture and optimized state management.",
    highlights: [
      "Engineered core modules and state flows using Cubit and BLoC for multi-tenant apps.",
      "Optimized app startup time and reduced memory footprint across multiple active client releases.",
      "Collaborated with product and backend teams to integrate live tracking and secure payment flows.",
    ],
    skills: ["Flutter", "Dart", "Clean Arch", "Cubit/BLoC", "Multi-Repo", "REST APIs", "CI/CD"],
  },
  {
    role: "Flutter Developer",
    company: "Elevate Tec",
    type: "work",
    badge: "Production Role",
    badgeColor: "border-blue-500/30 bg-blue-500/10 text-blue-300",
    period: "02/2025 — 09/2025 | Cairo",
    summary: "Delivered scalable cross-platform mobile solutions with strict repository patterns and automated testing pipelines.",
    highlights: [
      "Shipped production-grade features with organized data layers and comprehensive error handling.",
      "Integrated Firebase services (Auth, Firestore, Cloud Messaging) and Google Maps APIs.",
      "Maintained high code maintainability through unit testing and strict code reviews.",
    ],
    skills: ["Flutter", "Firebase", "Google Maps", "BLoC", "Hive DB", "Unit Testing"],
  },
  {
    role: "B.Sc. in Computer Science",
    company: "Higher Institute of Computer Science, Fifth Settlement",
    type: "education",
    badge: "Degree / Major",
    badgeColor: "border-purple-500/30 bg-purple-500/10 text-purple-300",
    period: "2023 — 2027 (Expected)",
    summary: "Specializing in software engineering, mobile systems, data structures, algorithms, and object-oriented design.",
    highlights: [
      "Focused on advanced algorithms, data structures, software design patterns, and OOP principles.",
      "Applied computer science foundations to cross-platform mobile app performance and architecture.",
    ],
    skills: ["Computer Science", "Algorithms", "Data Structures", "OOP & SOLID", "Software Engineering"],
  },
];

export interface TestimonialItem {
  name: string;
  role: string;
  project: string;
  projectEmoji: string;
  rating: number;
  quote: string;
  badge: string;
}

export const testimonials: TestimonialItem[] = [
  {
    name: "Project Lead",
    role: "Lead Architect",
    project: "Delivery Ebn El Balad Apps",
    projectEmoji: "🛵",
    rating: 5,
    quote: "Abdelrhman successfully stabilized 3 independent mobile repos and engineered the custom 'Magic Button' ordering feature with top performance and clean architecture.",
    badge: "Verified Release",
  },
  {
    name: "Product Manager",
    role: "Head of Product",
    project: "Bid Go Rides & Driver",
    projectEmoji: "🚗",
    rating: 5,
    quote: "Outstanding execution on real-time driver tracking, background geolocation, and document verification pipelines. Shipped on schedule with zero critical bugs.",
    badge: "Verified Partner",
  },
  {
    name: "Engineering Manager",
    role: "Technical Director",
    project: "Super Fitness Mobile",
    projectEmoji: "🏋️",
    rating: 5,
    quote: "Exceptional Clean Architecture implementation with MVI/BLoC. The video streaming pipeline and AI virtual-trainer chat run seamlessly at 60 FPS.",
    badge: "Verified Client",
  },
];

export interface BlogPostItem {
  title: string;
  category: string;
  categoryColor: string;
  date: string;
  readTime: string;
  excerpt: string;
  slug?: string;
}

export const blogPosts: BlogPostItem[] = [
  {
    title: "Applying Clean Architecture in Flutter: Domain, Data & Presentation",
    category: "Architecture",
    categoryColor: "border-blue-500/30 bg-blue-500/10 text-blue-300",
    date: "Oct 2025",
    readTime: "5 min read",
    excerpt: "A practical guide to structuring enterprise Flutter apps with strict layer boundaries, repository patterns, and dependency injection.",
  },
  {
    title: "State Management at Scale: Cubit vs BLoC vs Riverpod",
    category: "State Management",
    categoryColor: "border-emerald-500/30 bg-emerald-500/10 text-emerald-300",
    date: "Aug 2025",
    readTime: "4 min read",
    excerpt: "Deep comparison of Flutter state management patterns, event-driven state machines, and testing asynchronous UI state transitions.",
  },
  {
    title: "Building Real-Time Ride Hailing & Geolocation Apps in Flutter",
    category: "Real-Time & Maps",
    categoryColor: "border-amber-500/30 bg-amber-500/10 text-amber-300",
    date: "Jun 2025",
    readTime: "6 min read",
    excerpt: "Integrating Google Maps SDK, custom map markers, background location tracking, and Firebase Realtime Database streams.",
  },
];

export const contactInfo = {
  email: "abdelrhmansaeedx@gmail.com",
  phone: "+201025433520",
  whatsappUrl: "https://wa.me/201025433520",
  location: "Cairo, Egypt",
  availability: "Open to Flutter roles, consulting & freelance builds",
};

