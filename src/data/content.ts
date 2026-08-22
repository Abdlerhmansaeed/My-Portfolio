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
    "Flutter developer with 2.5 years of hands-on experience building robust, scalable mobile apps using Flutter, Dart, and Clean Architecture. Proficient in state management (Cubit, Bloc, Riverpod, Provider), RESTful APIs, Firebase, and CI/CD pipelines. Passionate about delivering maintainable solutions aligned with Agile and Scrum practices.",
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

export type ProjectCategory = "Mobile Apps" | "Web Apps" | "UI/UX Design";

export const projects = [
  {
    title: "Delivery Ebn El Balad Apps",
    category: "Mobile Apps" as ProjectCategory,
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
    category: "Mobile Apps" as ProjectCategory,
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
    category: "Mobile Apps" as ProjectCategory,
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
    category: "Mobile Apps" as ProjectCategory,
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
    category: "Mobile Apps" as ProjectCategory,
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
    category: "Mobile Apps" as ProjectCategory,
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
    category: "Mobile Apps" as ProjectCategory,
    description:
      "Flutter/Firebase booking platform (mobile app + web admin dashboard) with OTP auth, role-based access, and real-time conflict-free scheduling using Firestore & Cloud Functions. Built admin management panel with Cubit and FCM push notifications.",
    tags: ["Flutter", "Firebase", "OTP Auth", "Firestore", "Cloud Functions", "Cubit", "FCM"],
    link: "#",
  },
  {
    title: "Online Exam App",
    category: "Mobile Apps" as ProjectCategory,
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
    category: "Mobile Apps" as ProjectCategory,
    description:
      "Connected Flutter UI with a JSON-based REST API using the HTTP package. Implemented category-based news filtering, search capabilities, and dynamic real-time content updates.",
    tags: ["Flutter", "REST API", "HTTP Package", "News Aggregator", "Category Filter"],
    link: "https://github.com/Abdlerhmansaeed/news_app",
    links: [
      { label: "GitHub Repo", href: "https://github.com/Abdlerhmansaeed/news_app" },
    ],
  },
];

export const services = [
  {
    title: "Flutter App Development",
    icon: "Smartphone",
    description: "Cross-platform mobile apps for iOS and Android with Clean Architecture, high performance, and responsive UI.",
  },
  {
    title: "State Management Architecture",
    icon: "Layers",
    description: "Robust Cubit, BLoC, and Riverpod setups with modular layers, clean separation of concerns, and testability.",
  },
  {
    title: "Firebase & API Integration",
    icon: "Zap",
    description: "Realtime Databases, Firestore, Cloud Messaging, Auth, and RESTful API integrations with Retrofit.",
  },
  {
    title: "App Optimization & Refactoring",
    icon: "Gauge",
    description: "Stabilizing existing codebases, refactoring legacy auth into wizard flows, and optimizing release builds.",
  },
  {
    title: "CI/CD & App Distribution",
    icon: "Rocket",
    description: "Automating build pipelines, Flutter flavors, Firebase App Distribution, and store deployments.",
  },
  {
    title: "Clean Architecture Consulting",
    icon: "Blocks",
    description: "Mentoring teams on SOLID principles, OOP practices, repository patterns, and scalable project structures.",
  },
];

export const experiences = [
  {
    role: "Flutter Developer",
    company: "Webbing Agency",
    period: "10/2025 — Present | Cairo (Hybrid)",
    summary: "Building and enhancing mobile apps, optimizing features, and scaling cross-platform Flutter solutions.",
  },
  {
    role: "Flutter Developer",
    company: "Elevate Tec",
    period: "02/2025 — 09/2025 | Cairo",
    summary: "Shipped Flutter apps with Cubit and organized data layers; focused on Clean Architecture, code maintainability, and release readiness.",
  },
  {
    role: "B.Sc. Computer Science",
    company: "Higher Institute of Computer Science, Fifth Settlement",
    period: "2023 — 2027 (expected)",
    summary: "Studying Computer Science focusing on mobile engineering, algorithms, and modern software design practices.",
  },
];

export const testimonials = [
  {
    name: "Project Lead",
    title: "Delivery Ebn El Balad Apps",
    quote: "Successfully stabilized 3 independent repos and engineered the custom ordering feature with top performance.",
  },
  {
    name: "Product Manager",
    title: "Bid Go Rides & Driver",
    quote: "Excellent work on real-time tracking, background geolocation, and document verification pipelines.",
  },
  {
    name: "Engineering Manager",
    title: "Super Fitness",
    quote: "Clean architecture implementation with MVI/BLoC and seamless AI chat and video streaming integration.",
  },
];

export const blogPosts = [
  {
    title: "Applying Clean Architecture in Flutter",
    date: "Oct 2025",
    readTime: "5 min read",
    excerpt: "Layering features with repositories, use cases, and presentation for maintainable cross-platform apps.",
  },
  {
    title: "State Management: Cubit vs BLoC vs Riverpod",
    date: "Aug 2025",
    readTime: "4 min read",
    excerpt: "Comparing state management choices in Flutter and how to structure testable application logic.",
  },
  {
    title: "Building Real-Time Ride Hailing Apps in Flutter",
    date: "Jun 2025",
    readTime: "6 min read",
    excerpt: "Integrating Google Maps APIs, background geolocation, and Firebase Realtime Database.",
  },
];

export const contactInfo = {
  email: "abdelrhmansaeedx@gmail.com",
  phone: "+201025433520",
  location: "Cairo, Egypt",
  availability: "Open to Flutter roles and freelance work",
};

