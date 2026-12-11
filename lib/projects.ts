export type Project = {
  slug: string;
  name: string;
  eyebrow: string;
  summary: string;
  description: string;
  image: string;
  stack: string[];
  live: string;
  github: string;
  githubServer?: string;
  accent: string;
  number: string;
  features: string[];
  challenges: string[];
  future: string[];
};

export const projects: Project[] = [
  {
    slug: "pizzahub",
    name: "PizzaHub",
    eyebrow: "E-Commerce · Multi-Vendor Ordering Platform",
    summary:
      "A full-stack pizza ordering and delivery platform connecting customers, restaurant vendors, and administrators.",
    description:
      "PizzaHub is a role-based multi-vendor food ordering platform supporting customers, restaurant vendors, and platform administrators. It features menu browsing, order tracking, wishlists, vendor subscription billing via Stripe Checkout, and secure role-based access control using Better Auth and JWT.",
    image: "/images/pizzahub.png",
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Better Auth",
      "Stripe",
    ],
    live: "https://pizzahub-client-2wd4.vercel.app/",
    github: "https://github.com/mahim157/pizzahub-client",
    githubServer: "https://github.com/mahim157/pizzahub-server",
    accent: "orange",
    number: "01",
    features: [
      "Customers can browse menus, place orders, track them and save favorites to a wishlist",
      "Vendors can manage menus, process orders and subscribe to premium plans via secure Stripe Checkout",
      "Admins can manage users, moderate menus and monitor transactions",
      "Role-based authentication and route protection with Better Auth and JWT",
      "End-to-end multi-vendor order lifecycle management",
    ],
    challenges: [
      "Implementing multi-role authorization across Customer, Vendor, and Admin dashboards",
      "Integrating Stripe Checkout webhooks and subscription plan validation",
      "Managing complex order status transitions and multi-vendor cart state",
    ],
    future: [
      "Add real-time delivery rider tracking and live order notifications",
      "Introduce dynamic coupon codes and vendor sales analytics charts",
      "Add customer reviews and automated invoice generation",
    ],
  },
  {
    slug: "kindora",
    name: "Kindora",
    eyebrow: "Community · Social Development Platform",
    summary:
      "A full-stack platform where people can find social development events and join them as volunteers.",
    description:
      "Kindora is a full-stack community engagement web application built to connect volunteers with social development initiatives. Users can discover local events, register as volunteers, and organizers can create, update, and manage their event listings seamlessly.",
    image: "/images/kindora.png",
    stack: [
      "Next.js",
      "React",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "MongoDB",
    ],
    live: "https://kindora-client-qvje.vercel.app/",
    github: "https://github.com/mahim157/kindora-client",
    githubServer: "https://github.com/mahim157/kindora-server",
    accent: "emerald",
    number: "02",
    features: [
      "Volunteers can discover and browse community events in one place",
      "Users can create an account, log in and manage their own profile",
      "Organizers can create, update and manage events",
      "Volunteers can join each event directly with real-time tracking",
      "Responsive full-stack architecture with RESTful APIs",
    ],
    challenges: [
      "Designing clean event filtering and participation workflows",
      "Synchronizing volunteer registrations between client state and MongoDB",
      "Ensuring protected routes for event creation and profile management",
    ],
    future: [
      "Add event location maps and volunteer hour certificates",
      "Implement automated email reminders for upcoming events",
      "Add organizer analytics and volunteer feedback ratings",
    ],
  },
  {
    slug: "bazar-dor",
    name: "Bazar Dor",
    eyebrow: "Market intelligence · Web app",
    summary:
      "A market price discovery experience for everyday products, built to make price comparison easier.",
    description:
      "Bazar Dor is a responsive market information web app focused on helping people explore everyday product prices and compare market ranges. It includes category browsing, search and sorting, price summaries, and account-related UI.",
    image: "/bazar-dor.png",
    stack: [
      "Next.js",
      "TypeScript",
      "React",
      "Tailwind CSS",
      "Better Auth",
      "API integration",
    ],
    live: "https://bazar-dor-lemon.vercel.app",
    github: "https://github.com/mahim157/BazarDor",
    accent: "blue",
    number: "03",
    features: [
      "Browse everyday product categories",
      "Search and sort products",
      "Compare minimum, maximum and average prices",
      "Responsive layouts for mobile and desktop",
      "Authentication interface and profile features",
    ],
    challenges: [
      "Keeping product information easy to scan across screen sizes",
      "Handling asynchronous API data and loading or error states",
      "Connecting authentication flows with the user experience",
    ],
    future: [
      "Add historical price charts and saved items",
      "Improve validation and automated tests",
      "Expand verified market data sources and forecasting insights",
    ],
  },
  {
    slug: "fitlog",
    name: "Fitlog",
    eyebrow: "Fitness · Workout tracker",
    summary:
      "A lightweight workout planner that helps users organize training sessions and track their routines.",
    description:
      "Fitlog is a workout planning interface built with the Next.js App Router. It focuses on a clean training workflow, reusable UI components, and browser-based persistence so users can manage a routine without creating an account.",
    image: "/images/fitlog.png",
    stack: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Context API",
      "LocalStorage",
      "Lucide",
    ],
    live: "https://fitlog-workout-tracker-pied.vercel.app",
    github: "https://github.com/mahim157/Fitlog",
    accent: "green",
    number: "04",
    features: [
      "Plan and organize workout sessions",
      "Set a five-lift cap for a workout",
      "Persist routine data in the browser",
      "Toast feedback for user actions",
      "Responsive, focused workout UI",
    ],
    challenges: [
      "Managing shared state across interactive components",
      "Keeping browser storage in sync with UI state",
      "Designing a useful workflow without a backend",
    ],
    future: [
      "Add progress history and personal records",
      "Support export and import of routines",
      "Add accessible keyboard flows and more tests",
    ],
  },
  {
    slug: "dev-stack-builder",
    name: "Dev Stack Builder",
    eyebrow: "Developer tools · Interactive app",
    summary:
      "An interactive tool concept for assembling and exploring a practical development stack.",
    description:
      "Dev Stack Builder presents a simple way to explore a web development stack and make technology choices. The project emphasizes clear information hierarchy, component-driven UI, and a smooth interactive experience.",
    image: "/dev-stack.png",
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    live: "https://dev-stack-builder-app-eight.vercel.app",
    github: "https://github.com/mahim157/dev-stack-builder",
    accent: "purple",
    number: "05",
    features: [
      "Explore development stack options",
      "Organize technologies into a readable view",
      "Simple, responsive interface",
      "Reusable UI patterns",
    ],
    challenges: [
      "Presenting multiple technology choices without visual clutter",
      "Structuring reusable components for future additions",
      "Maintaining a consistent experience across devices",
    ],
    future: [
      "Add stack presets for common project types",
      "Enable shareable stack configurations",
      "Include compatibility notes and documentation links",
    ],
  },
];