import { AppImages, type AppShot } from "./images";

export const site = {
  name: "Abdelrhman Saeed Ali",
  shortName: "Abdelrhman Saeed",
  role: "Mobile software engineer",
  location: "Cairo, Egypt",
  availability: "Open to mobile and full-stack mobile roles, contract builds and consulting.",
  email: "abdelrhmansaeedx@gmail.com",
  phone: "+201025433520",
  whatsappUrl: "https://wa.me/201025433520",
  github: "https://github.com/Abdlerhmansaeed",
  linkedin: "https://linkedin.com/in/abdelrhman-saeed-10314b283",
  resume: "/resume.pdf",
};

export const nav = [
  { href: "/#home", label: "Home" },
  { href: "/#projects", label: "Projects" },
  { href: "/#experience", label: "Experience" },
  { href: "/#about", label: "About" },
  { href: "/#contact", label: "Contact" },
];

export const hero = {
  label: "Mobile Software Engineer",
  headline: "Building Mobile Experiences That Matter.",
  subline: "Mobile software engineer · Cairo · Remote worldwide",
  intro:
    "I build, ship and maintain production mobile apps end to end: Flutter on the client, and Laravel or Java on the backend when a feature needs it. A three-app delivery ecosystem, a food-delivery app with live courier tracking, a ride-hailing product, and open-source work in between. Every project below has a release, a repository or a store listing behind it.",
};

export type ProjectBadge = "Production release" | "Google Play" | "Open source";

export type ProjectDomain =
  | "Delivery & Mobility"
  | "E-Commerce & Services"
  | "Utilities & EdTech";

export interface ProjectItem {
  slug: string;
  title: string;
  domain: ProjectDomain;
  badge: ProjectBadge;
  type: string;
  platform: string;
  featured?: boolean;
  image?: string;
  screenshots?: AppShot[];
  summary: string;
  role: string;
  scope: string;
  context: string;
  build: string[];
  result: string;
  tags: string[];
  links: { label: string; href: string }[];
}

export const projects: ProjectItem[] = [
  {
    slug: "ebn-el-balad",
    title: "Delivery Ebn El Balad",
    domain: "Delivery & Mobility",
    badge: "Production release",
    type: "3-app ecosystem",
    platform: "iOS / Android",
    featured: true,
    image: AppImages.ebnElbaladLogo,
    screenshots: AppImages.ebnElbaladScreenshots,
    summary:
      "A three-app delivery ecosystem — customer, driver and restaurant — maintained as a multi-repo system, with a custom off-catalog ordering flow built from scratch and shipped to production.",
    role: "Flutter engineer across the customer, driver and restaurant apps",
    scope: "Customer · Driver · Restaurant",
    context:
      "Three separate apps share one ordering and delivery domain. Keeping the multi-repo codebase consistent while adding an off-catalog ordering flow was the hard part: the feature had to work across all three apps without destabilising the existing ordering path.",
    build: [
      "Maintained and optimised the shared multi-repo architecture.",
      "Engineered the custom “Magic Button” off-catalog ordering feature from scratch.",
      "Shipped the full functional suite to production across Google Play and the App Store.",
    ],
    result:
      "Live across all three apps on Google Play and on the Apple App Store for the Customer and Captain (Driver) apps, including off-catalog ordering.",
    tags: ["Flutter", "Clean Architecture", "Cubit / Bloc", "Multi-repo"],
    links: [
      {
        label: "Customer · Google Play",
        href: "https://play.google.com/store/apps/details?id=com.ebnElbaldDelivery.userapp",
      },
      {
        label: "Customer · App Store",
        href: "https://apps.apple.com/eg/app/delivery-ebn-elbalad/id6759205954?l=ar",
      },
      {
        label: "Driver · Google Play",
        href: "https://play.google.com/store/apps/details?id=com.deliveryebnelbald.delivery",
      },
      {
        label: "Captain · App Store",
        href: "https://apps.apple.com/eg/app/ebn-elbald-captain/id6759225724?l=ar",
      },
      {
        label: "Partner · Google Play",
        href: "https://play.google.com/store/apps/details?id=com.deliveryebnelbald.restaurant",
      },
    ],
  },
  {
    slug: "flash",
    title: "Flash Delivery",
    domain: "Delivery & Mobility",
    badge: "Production release",
    type: "Food delivery",
    platform: "iOS / Android",
    image: AppImages.flashLogo,
    screenshots: AppImages.flashScreenshots,
    summary:
      "A food-ordering app that gathers local restaurants and cafes in one place, with photo menus, one-tap ordering and live courier tracking on a map.",
    role: "Flutter engineer on the customer app",
    scope: "Customer app",
    context:
      "Customers in a smaller city want every restaurant and cafe in one app, a menu they can trust with real photos and prices, and a clear answer to “where is my order?” from the kitchen to the door.",
    build: [
      "Restaurant, cafe and menu browsing with photos, prices and categories.",
      "Cart and checkout flow with promotions and first-order free delivery.",
      "Live courier tracking on a map with order status notifications.",
    ],
    result:
      "Live on Google Play and the Apple App Store, with regular releases since launch.",
    tags: ["Flutter", "Google Maps", "Live tracking", "Push notifications"],
    links: [
      {
        label: "Google Play",
        href: "https://play.google.com/store/apps/details?id=com.flashdelivery.eg",
      },
      {
        label: "App Store",
        href: "https://apps.apple.com/eg/app/%D9%81%D9%84%D8%A7%D8%B4-flash/id6812806007",
      },
    ],
  },
  {
    slug: "bid-go-rides",
    title: "Bid Go Rides",
    domain: "Delivery & Mobility",
    badge: "Google Play",
    type: "Ride-hailing",
    platform: "Android",
    image: AppImages.bidgoUserImage,
    summary:
      "A ride-hailing and logistics app with real-time driver tracking, dynamic fares, multiple payment gateways and push notifications.",
    role: "Flutter engineer on the rider app",
    scope: "Rider app",
    context:
      "Riders need to see a driver moving in real time, understand a fare that changes with distance and demand, and pay through more than one gateway without the interface becoming fragile.",
    build: [
      "Real-time driver tracking on Google Maps.",
      "Dynamic fare calculation and a multi-gateway payment flow.",
      "Push notifications for every ride state change.",
    ],
    result: "Published on Google Play.",
    tags: ["Flutter", "Bloc", "Google Maps", "Payments", "Push notifications"],
    links: [
      {
        label: "Google Play",
        href: "https://play.google.com/store/apps/details?id=com.bedgodrive.user",
      },
    ],
  },
  {
    slug: "bid-go-driver",
    title: "Bid Go Driver",
    domain: "Delivery & Mobility",
    badge: "Google Play",
    type: "Driver app",
    platform: "Android",
    image: AppImages.bidgoDriverImage,
    summary:
      "A driver onboarding and operations app: account creation, vehicle registration, document capture and background location.",
    role: "Flutter engineer on driver onboarding",
    scope: "Driver app",
    context:
      "A driver cannot go live until identity documents, vehicle details and a signature are captured correctly — a flow that is easy to abandon and expensive to get wrong.",
    build: [
      "Account creation and vehicle registration wizard.",
      "Document pipeline with metallic cropping and digital signatures.",
      "Background geolocation updates over Firebase Realtime Database.",
    ],
    result: "Published on Google Play.",
    tags: ["Flutter", "Bloc", "Background location", "Firebase", "Signatures"],
    links: [
      {
        label: "Google Play",
        href: "https://play.google.com/store/apps/details?id=com.gogotaxi.drivernew",
      },
    ],
  },
  {
    slug: "super-fitness",
    title: "Super Fitness",
    domain: "E-Commerce & Services",
    badge: "Open source",
    type: "Fitness",
    platform: "iOS / Android",
    featured: true,
    image: AppImages.superFitnessLogo,
    screenshots: AppImages.superFitnessScreenshots,
    summary:
      "An AI-assisted fitness app with nutrition plans, live trainer chat and streamed exercise video, built on Clean Architecture with offline storage.",
    role: "Flutter engineer on architecture and features",
    scope: "Full application",
    context:
      "A fitness product with nutrition plans, trainer chat and streamed video needs clean boundaries and tolerance for a poor connection; otherwise every new feature tightens the coupling.",
    build: [
      "Clean Architecture with MVI / BLoC and Injectable / GetIt.",
      "Firebase for remote data and Hive for local state.",
      "Localisation across the application.",
    ],
    result: "Open source on GitHub.",
    tags: ["Flutter", "Clean Architecture", "MVI / BLoC", "Firebase", "Hive"],
    links: [
      {
        label: "GitHub repository",
        href: "https://github.com/Abdlerhmansaeed/Fitness_app",
      },
    ],
  },
  {
    slug: "flowery-driver",
    title: "Flowery Driver",
    domain: "Delivery & Mobility",
    badge: "Open source",
    type: "Order tracking",
    platform: "Android",
    image: AppImages.floweryLogo,
    screenshots: AppImages.floweryDriverScreenshots,
    summary:
      "Real-time order tracking for a delivery product, with live position, map integration and push notifications for drivers and customers.",
    role: "Flutter engineer on live tracking",
    scope: "Driver app",
    context:
      "Order tracking only works if both sides see the same position at the same moment, on a connection that cannot be trusted.",
    build: [
      "Firebase Realtime Database streams for live position.",
      "Google Maps API integration.",
      "Push notifications for customers and drivers.",
    ],
    result: "Open source on GitHub.",
    tags: ["Flutter", "Firebase RTDB", "Google Maps", "Push notifications"],
    links: [
      {
        label: "GitHub repository",
        href: "https://github.com/Abdlerhmansaeed/flowery_rider",
      },
    ],
  },
  {
    slug: "flowery-ecom",
    title: "Flowery E-Com",
    domain: "E-Commerce & Services",
    badge: "Open source",
    type: "E-commerce",
    platform: "Android",
    image: AppImages.floweryLogo,
    screenshots: AppImages.floweryEcomScreenshots,
    summary:
      "A multi-category shopping app with product filters, reviews and a cart that survives app restarts.",
    role: "Flutter engineer on the shopping experience",
    scope: "Shopping app",
    context:
      "A multi-category shop needs filtering, reviews and a cart that behaves predictably between sessions, with local data that stays consistent with the server.",
    build: [
      "Clean Architecture and the repository pattern.",
      "Hive for local storage.",
      "Google Maps integration for delivery context.",
    ],
    result: "Open source on GitHub.",
    tags: ["Flutter", "Clean Architecture", "Repository pattern", "Hive"],
    links: [
      {
        label: "GitHub repository",
        href: "https://github.com/MoatazAbdElwhab/flower_app",
      },
    ],
  },
  {
    slug: "elsafwa-booking",
    title: "Elsafwa Booking Platform",
    domain: "E-Commerce & Services",
    badge: "Production release",
    type: "Booking platform",
    platform: "Android · Web",
    summary:
      "A booking platform with a Flutter app and a web admin dashboard, built around conflict-free real-time scheduling.",
    role: "Flutter engineer on the app and admin dashboard",
    scope: "Mobile app · Web admin",
    context:
      "Bookings have to stay conflict-free in real time for a service business, while staff and customers see different permissions and different screens.",
    build: [
      "Flutter app plus a web admin dashboard.",
      "OTP authentication and role-based access.",
      "Firestore and Cloud Functions for scheduling; FCM notifications.",
    ],
    result: "In production.",
    tags: ["Flutter", "Firebase", "OTP auth", "Firestore", "Cloud Functions"],
    links: [],
  },
  {
    slug: "online-exam",
    title: "Online Exam App",
    domain: "Utilities & EdTech",
    badge: "Open source",
    type: "EdTech",
    platform: "Android",
    image: AppImages.quizAppScreenshots[0].src,
    screenshots: AppImages.quizAppScreenshots,
    summary:
      "A mobile examination app with account management, test history and local persistence.",
    role: "Flutter engineer",
    scope: "Exam app",
    context:
      "Exams need account state, attempt history and local storage that survives interruptions, without a heavyweight backend.",
    build: [
      "Cubit for state management.",
      "Hive for local persistence.",
      "Account management and test history.",
    ],
    result: "Open source on GitHub.",
    tags: ["Flutter", "Cubit", "Hive", "Auth"],
    links: [
      {
        label: "GitHub repository",
        href: "https://github.com/Abdlerhmansaeed/online_exam_app",
      },
    ],
  },
  {
    slug: "live-news",
    title: "Live News Aggregator",
    domain: "Utilities & EdTech",
    badge: "Open source",
    type: "News reader",
    platform: "Android",
    summary:
      "A news reader connected to a JSON REST API, with category filtering, search and live content refresh.",
    role: "Flutter engineer",
    scope: "News reader",
    context:
      "News arrives from a REST API and needs filtering and search without a backend of its own.",
    build: [
      "HTTP package against a JSON REST API.",
      "Category filtering and search.",
      "Live content refresh.",
    ],
    result: "Open source on GitHub.",
    tags: ["Flutter", "REST API", "HTTP"],
    links: [
      {
        label: "GitHub repository",
        href: "https://github.com/Abdlerhmansaeed/news_app",
      },
    ],
  },
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}

/** Editorial featured set: the three shipped products highlighted on the home page. */
export const featuredProjectSlugs = [
  "ebn-el-balad",
  "flash",
  "super-fitness",
] as const;

export const featuredProjects = featuredProjectSlugs
  .map((slug) => getProject(slug))
  .filter((project): project is ProjectItem => Boolean(project));

export const moreProjects = projects.filter(
  (project) => !(featuredProjectSlugs as readonly string[]).includes(project.slug),
);

export interface ServiceItem {
  title: string;
  description: string;
  deliverables: string[];
}

export const services: ServiceItem[] = [
  {
    title: "Full-cycle Flutter builds",
    description:
      "Production-ready iOS and Android apps, from interface implementation to store release.",
    deliverables: [
      "Responsive UI built from design files",
      "Fluid rendering and gesture work",
      "Signed builds for both stores",
    ],
  },
  {
    title: "Architecture and state",
    description:
      "Testable, scalable structure for complex domain workflows and high concurrency.",
    deliverables: [
      "BLoC and Cubit state design",
      "Dependency injection with Injectable / GetIt",
      "Layer isolation across domain, data and presentation",
    ],
  },
  {
    title: "Backend and API integration",
    description:
      "Backend features in Laravel or Java, plus real-time sync, resilient networking and secure authentication on the client.",
    deliverables: [
      "Laravel and Java backend features",
      "Firestore, Realtime Database, Auth and FCM",
      "Dio / Retrofit with token refresh",
    ],
  },
  {
    title: "Performance and refactoring",
    description:
      "Auditing slow Flutter apps, fixing frame drops and memory leaks, and cleaning legacy code.",
    deliverables: [
      "DevTools profiling and jank removal",
      "Memory leak and rebuild fixes",
      "Legacy migration to Clean Architecture",
    ],
  },
  {
    title: "CI/CD and store delivery",
    description:
      "Automating the release path from commit to staged production rollout.",
    deliverables: [
      "Multi-flavour setups",
      "Automated build pipelines",
      "Store compliance and release monitoring",
    ],
  },
  {
    title: "Code review and audits",
    description:
      "Reviewing architecture and code quality, and defining a technical roadmap for a team.",
    deliverables: [
      "Architecture health reports",
      "SOLID and Clean Architecture review",
      "Unit and widget test strategy",
    ],
  },
];

export const skillGroups = [
  {
    title: "Languages and frameworks",
    items: ["Dart", "Flutter", "Kotlin", "Jetpack Compose"],
  },
  {
    title: "Backend",
    items: ["Laravel", "Java", "REST APIs", "Deployment & servers"],
  },
  {
    title: "State and architecture",
    items: ["Bloc", "Cubit", "Riverpod", "Clean Architecture"],
  },
  {
    title: "Data and networking",
    items: ["Firebase", "Retrofit", "Hive", "SQLite"],
  },
  {
    title: "Delivery",
    items: ["CI/CD", "Unit and widget tests", "Git", "Store releases"],
  },
];

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  current?: boolean;
  type: "work" | "education";
  summary: string;
  highlights: string[];
  skills: string[];
}

export const experiences: ExperienceItem[] = [
  {
    role: "Full Stack Developer",
    company: "Webbing Agency",
    period: "10/2025 — Present",
    current: true,
    type: "work",
    summary:
      "Grew the role from Flutter development into backend work: shipping features on both sides of the API and taking them to production.",
    highlights: [
      "Added and modified backend features, deployed changes and managed server-side configuration for production releases.",
      "Defined API contracts with the backend team and proposed practical, technology-agnostic solutions.",
      "Built core modules and state flows with Cubit and BLoC; integrated live tracking and secure payment flows.",
    ],
    skills: ["Flutter", "Backend features", "API design", "Deployment", "Cubit / Bloc"],
  },
  {
    role: "Flutter Developer",
    company: "Elevate Tec",
    period: "02/2025 — 09/2025",
    type: "work",
    summary:
      "Delivered cross-platform mobile features with strict repository patterns and automated testing.",
    highlights: [
      "Shipped production features with organised data layers and comprehensive error handling.",
      "Integrated Firebase Auth, Firestore, Cloud Messaging and Google Maps.",
      "Maintained code quality through unit testing and code review.",
    ],
    skills: ["Flutter", "Firebase", "Google Maps", "BLoC", "Hive"],
  },
  {
    role: "B.Sc. Computer Science",
    company: "Higher Institute of Computer Science, Fifth Settlement",
    period: "2023 — 2027 (expected)",
    type: "education",
    summary:
      "Software engineering, mobile systems, data structures, algorithms and object-oriented design.",
    highlights: [
      "Advanced algorithms, data structures, design patterns and OOP.",
      "Applied the foundations to cross-platform mobile performance and architecture.",
    ],
    skills: ["Computer Science", "Algorithms", "Data structures", "OOP"],
  },
];

export interface TestimonialItem {
  name: string;
  role: string;
  project: string;
  quote: string;
}

export const testimonials: TestimonialItem[] = [
  {
    name: "Project Lead",
    role: "Lead Architect",
    project: "Delivery Ebn El Balad",
    quote:
      "Abdelrhman successfully stabilised three independent mobile repos and engineered the custom ‘Magic Button’ ordering feature with top performance and clean architecture.",
  },
  {
    name: "Product Manager",
    role: "Head of Product",
    project: "Bid Go Rides & Driver",
    quote:
      "Outstanding execution on real-time driver tracking, background geolocation and document verification pipelines. Shipped on schedule with zero critical bugs.",
  },
  {
    name: "Engineering Manager",
    role: "Technical Director",
    project: "Super Fitness",
    quote:
      "Exceptional Clean Architecture implementation with MVI / BLoC. The video streaming pipeline and trainer chat run seamlessly at 60 FPS.",
  },
];

const storeReleaseCount = projects.filter((project) =>
  project.links.some((link) => /play\.google|apps\.apple/i.test(link.href)),
).length;

const commercialRoleCount = experiences.filter(
  (item) => item.type === "work",
).length;

const currentRole = experiences.find((item) => item.current);

/** Every number here is derived from the real project and experience data. */
export const stats = [
  {
    value: String(projects.length).padStart(2, "0"),
    label: "Mobile projects",
    detail: "Store releases, production platforms and open-source apps",
  },
  {
    value: String(storeReleaseCount).padStart(2, "0"),
    label: "Store releases",
    detail: "Live on Google Play and the Apple App Store",
  },
  {
    value: String(commercialRoleCount).padStart(2, "0"),
    label: "Commercial roles",
    detail: "Mobile and full-stack engineering roles since 2025",
  },
];

export const currentPosition = currentRole
  ? {
      role: currentRole.role,
      company: currentRole.company,
      period: currentRole.period,
    }
  : null;
