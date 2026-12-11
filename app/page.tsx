import Link from "next/link";
import Image from "next/image";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  Phone,
  Facebook,
  Code2,
  Database,
  Globe,
  Layers,
  Terminal,
  Workflow,
  MonitorSmartphone,
  CheckCircle2,
  MapPin,
  BrainCircuit,
  Target,
  AlertCircle,
  Sparkles,
  Wrench,
  Award,
  UtensilsCrossed,
  HeartHandshake,
} from "lucide-react";

import { projects } from "@/lib/projects";

const skills = [
  {
    number: "01",
    title: "Frontend Development",
    description:
      "Building responsive interfaces and interactive web applications using modern frontend technologies.",
    icon: MonitorSmartphone,
    items: [
      "HTML5",
      "CSS3",
      "JavaScript (ES6+)",
      "TypeScript",
      "React",
      "Next.js",
      "Tailwind CSS",
      "Responsive Design",
      "shadcn/ui",
    ],
  },
  {
    number: "02",
    title: "Backend Development",
    description:
      "Developing server-side functionality, REST APIs, authentication, and database operations.",
    icon: Terminal,
    items: [
      "Node.js",
      "Express.js",
      "REST APIs",
      "API Integration",
      "MongoDB",
      "Better Auth",
      "JWT Authentication",
      "Middleware",
    ],
  },
  {
    number: "03",
    title: "Tools & Platforms",
    description:
      "Using development tools for version control, testing, deployment, and application management.",
    icon: Workflow,
    items: [
      "Git",
      "GitHub",
      "VS Code",
      "Vercel",
      "Render",
      "Postman",
      "npm",
      "ImgBB",
    ],
  },
  {
    number: "04",
    title: "Programming Fundamentals",
    description:
      "Academic knowledge and practical learning in programming and computer science fundamentals.",
    icon: Code2,
    items: [
      "Python",
      "C++",
      "OOP",
      "Data Structures & Algorithms",
      "Problem Solving",
    ],
  },
  {
    number: "05",
    title: "Integrations",
    description:
      "Connecting external services with web applications to extend application functionality.",
    icon: Layers,
    items: [
      "Stripe",
      "Google Sign-In",
      "Authentication",
      "Image Upload",
    ],
  },
  {
    number: "06",
    title: "AI & Data Analysis",
    description:
      "Exploring data analysis and machine learning through academic work and ongoing learning.",
    icon: Database,
    items: [
      "Pandas",
      "NumPy",
      "Scikit-learn",
      "XGBoost",
      "Machine Learning",
      "Data Analysis",
    ],
  },
];

const accentStyles: Record<string, string> = {
  orange:
    "bg-gradient-to-br from-[#e36c43]/45 via-[#38231c] to-[#1e1a18] border-b border-[#e36c43]/30",
  emerald:
    "bg-gradient-to-br from-emerald-500/40 via-[#18332b] to-[#151e1b] border-b border-emerald-400/30",
  blue: "bg-gradient-to-br from-sky-500/35 via-[#182838] to-[#151b22] border-b border-sky-400/30",
  green:
    "bg-gradient-to-br from-teal-500/35 via-[#172e2a] to-[#141d1c] border-b border-teal-400/30",
  purple:
    "bg-gradient-to-br from-violet-500/35 via-[#281d38] to-[#191621] border-b border-violet-400/30",
};

const accentIconColor: Record<string, string> = {
  orange: "text-[#ff8f66] border-[#e36c43]/40 bg-[#e36c43]/15",
  emerald: "text-emerald-300 border-emerald-400/40 bg-emerald-500/15",
  blue: "text-sky-300 border-sky-400/40 bg-sky-500/15",
  green: "text-teal-300 border-teal-400/40 bg-teal-500/15",
  purple: "text-violet-300 border-violet-400/40 bg-violet-500/15",
};

const researchData = {
  title: "SmartStock AI",
  badge: "Final Year Project",
  subtitle:
    "A Cost-Effective Machine Learning Approach to Demand Forecasting and Inventory Decision Support for SMEs with Limited Sales History.",
  overview:
    "I am working on a machine learning-based demand forecasting approach to help small and medium-sized businesses make better inventory decisions, even when they have limited historical sales data.",
  problem:
    "Many small businesses do not have enough historical sales records to generate reliable demand forecasts. This makes inventory planning difficult and can lead to overstocking or stock shortages.",
  objectives: [
    "Explore demand forecasting with limited sales history.",
    "Evaluate how forecasting reliability changes with different amounts of historical data.",
    "Support better inventory planning for SMEs.",
  ],
  focusAreas: [
    "Demand Forecasting",
    "Limited Historical Sales Data",
    "Forecast Reliability",
    "Inventory Decision Support",
    "Machine Learning",
  ],
  tools: [
    "Python",
    "Pandas",
    "NumPy",
    "Scikit-learn",
    "XGBoost",
    "Matplotlib",
    "Google Colab",
  ],
  contributions: [
    "Research problem identification and literature review.",
    "Dataset exploration and preprocessing.",
    "Feature engineering and model development.",
    "Model evaluation using RMSE.",
    "Analysis of forecasting performance across different historical data periods.",
  ],
};

const socialLinks = [
  {
    name: "GitHub",
    href: "https://github.com/mahim157",
    icon: Github,
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/md-moynol-islam-mahim",
    icon: Linkedin,
  },
  {
    name: "Facebook",
    href: "https://www.facebook.com/ma.him.3040",
    icon: Facebook,
  },
];

function AnimatedLetters({
  text,
  className = "",
}: {
  text: string;
  className?: string;
}) {
  let charIndex = 0;

  return (
    <span className={`inline ${className}`} aria-label={text}>
      {text.split(" ").map((word, wordIdx, arr) => (
        <span key={wordIdx} className="inline-block whitespace-nowrap">
          {word.split("").map((char) => {
            const currentIdx = charIndex++;
            return (
              <span
                key={currentIdx}
                className="animated-letter"
                style={{
                  animationDelay: `${currentIdx * 0.03}s, ${currentIdx * 0.07}s`,
                }}
              >
                {char}
              </span>
            );
          })}
          {wordIdx < arr.length - 1 && (
            <span className="inline-block">&nbsp;</span>
          )}
        </span>
      ))}
    </span>
  );
}

function SectionHeading({
  number,
  label,
  title,
  description,
  dark = false,
}: {
  number: string;
  label: string;
  title: string;
  description?: string;
  dark?: boolean;
}) {
  return (
    <div className="mb-12 grid gap-5 md:grid-cols-[160px_1fr] md:gap-10">
      <div className="group flex items-start gap-3 pt-2">
        <span
          className={`inline-block text-xs font-bold tracking-widest transition-transform duration-300 group-hover:-translate-y-1 ${
            dark ? "text-[#e88a66]" : "text-[#e36c43]"
          }`}
        >
          {number}
        </span>
        <span
          className={`text-xs font-semibold uppercase tracking-[0.2em] ${
            dark ? "text-white/65" : "kicker-shimmer"
          }`}
        >
          {label}
        </span>
      </div>

      <div>
        <h2
          className={`max-w-4xl cursor-default text-3xl font-bold leading-[1.15] tracking-[-0.04em] sm:text-5xl lg:text-[3.4rem] ${
            dark ? "text-[#f5f4ef]" : "text-[#20201e]"
          }`}
        >
          <AnimatedLetters text={title} />
        </h2>

        {description && (
          <p
            className={`mt-4 max-w-2xl text-sm leading-7 sm:text-base ${
              dark ? "text-white/65" : "text-[#696761]"
            }`}
          >
            {description}
          </p>
        )}
      </div>
    </div>
  );
}

export default function HomePage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#f5f4ef] text-[#20201e] selection:bg-[#e36c43] selection:text-white">
      {/* NAVIGATION */}
      <header className="sticky top-0 z-50 border-b border-[#20201e]/10 bg-[#f5f4ef]/90 backdrop-blur-xl">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8 lg:px-12">
          <Link
            href="#home"
            className="group inline-flex items-center text-base font-bold tracking-tight transition-transform duration-300 hover:-translate-y-0.5 hover:text-[#e36c43]"
          >
            Moynol Islam Mahim
            <span className="ml-1 inline-block text-[#e36c43] transition-transform duration-300 group-hover:scale-150">
              .
            </span>
          </Link>

          <div className="hidden items-center gap-6 text-xs font-semibold text-[#66645f] lg:flex">
            {[
              { label: "About", href: "#about" },
              { label: "Skills", href: "#skills" },
              { label: "Education", href: "#education" },
              { label: "Projects", href: "#projects" },
              { label: "Research", href: "#research" },
              { label: "Experience", href: "#experience" },
              { label: "Contact", href: "#contact" },
            ].map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="relative py-1 transition-all duration-300 hover:-translate-y-0.5 hover:text-[#e36c43]"
              >
                {item.label}
              </Link>
            ))}
          </div>

          <a
            href="mailto:moynolmahim58@gmail.com"
            className="inline-flex items-center gap-2 rounded-full border border-[#20201e]/20 bg-white/60 px-4 py-2.5 text-xs font-semibold shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#e36c43] hover:bg-[#e36c43] hover:text-white hover:shadow-md"
          >
            Let&apos;s Talk
            <ArrowUpRight size={14} />
          </a>
        </nav>
      </header>

      {/* HERO */}
      <section id="home" className="relative border-b border-[#20201e]/10">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 sm:px-8 sm:py-24 lg:grid-cols-[1.15fr_.85fr] lg:gap-16 lg:px-12 lg:py-28">
          <div className="order-2 lg:order-1">
            <div className="mb-6 inline-flex items-center gap-3 rounded-full border border-[#e36c43]/25 bg-[#e36c43]/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#e36c43] transition-transform duration-300 hover:-translate-y-0.5">
              <span className="status-dot-pulse h-2 w-2 rounded-full bg-[#e36c43]" />
              Full-Stack Web Developer & ML Researcher
            </div>

            <h1 className="max-w-3xl text-5xl font-bold leading-[1.06] tracking-[-0.055em] sm:text-6xl lg:text-[5.25rem]">
              <AnimatedLetters text="Moynol Islam" />
              <span className="mt-1 block text-[#e36c43]">
                <AnimatedLetters text="Mahim." />
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-8 text-[#575550] sm:text-lg">
              I am a Computer Science and Engineering student at{" "}
              <span className="font-semibold text-[#20201e]">
                Daffodil International University
              </span>
              . I build scalable full-stack web applications using{" "}
              <span className="font-semibold text-[#e36c43]">
                React, Next.js, TypeScript, Node.js, Express.js, and MongoDB
              </span>
              .
            </p>

            <p className="mt-4 max-w-xl text-sm leading-7 text-[#77746e]">
              My experience spans responsive UI engineering, REST APIs,
              authentication, database architecture, and machine learning-based
              demand forecasting research.
            </p>

            <div className="mt-9 flex flex-wrap gap-3.5">
              <a
                href="#projects"
                className="group inline-flex items-center gap-3 rounded-full bg-[#20201e] px-7 py-3.5 text-sm font-semibold text-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:bg-[#e36c43] hover:shadow-lg"
              >
                Explore Projects
                <ArrowDown
                  size={16}
                  className="transition-transform duration-300 group-hover:translate-y-1"
                />
              </a>

              <a
                href="#research"
                className="inline-flex items-center gap-2.5 rounded-full border border-[#e36c43]/40 bg-[#e36c43]/10 px-6 py-3.5 text-sm font-semibold text-[#e36c43] transition-all duration-300 hover:-translate-y-1 hover:bg-[#e36c43] hover:text-white hover:shadow-md"
              >
                <BrainCircuit size={16} />
                Research Work
              </a>

              <a
                href="/resume.pdf"
                download="Moynol_Islam_Mahim_CV.pdf"
                className="inline-flex items-center gap-2.5 rounded-full border border-[#20201e]/20 bg-white/60 px-6 py-3.5 text-sm font-semibold transition-all duration-300 hover:-translate-y-1 hover:border-[#20201e] hover:bg-[#20201e] hover:text-white hover:shadow-md"
              >
                Download CV
                <ArrowUpRight size={16} />
              </a>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-6 border-t border-[#20201e]/10 pt-6">
              {socialLinks.map((social) => {
                const Icon = social.icon;

                return (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={social.name}
                    className="inline-flex items-center gap-2 text-xs font-semibold text-[#696761] transition-all duration-300 hover:-translate-y-0.5 hover:text-[#e36c43]"
                  >
                    <Icon size={16} />
                    {social.name}
                    <ArrowUpRight size={12} />
                  </a>
                );
              })}
            </div>
          </div>

          {/* PROFILE IMAGE */}
          <div className="order-1 mx-auto w-full max-w-[440px] lg:order-2 lg:ml-auto">
            <div className="group rounded-2xl border-2 border-[#e36c43]/50 bg-white/40 p-3 shadow-sm transition-all duration-500 hover:-translate-y-1.5 hover:border-[#e36c43] hover:shadow-xl sm:p-4">
              <div className="relative aspect-[4/4.3] overflow-hidden rounded-xl bg-[#2b343b]">
                <Image
                  src="/images/profile-mahim.jpeg"
                  alt="Moynol Islam Mahim"
                  fill
                  priority
                  sizes="(max-width: 768px) 90vw, 440px"
                  className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]"
                />

                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent p-6 pt-24">
                  <p className="text-base font-bold tracking-tight text-white">
                    Moynol Islam Mahim
                  </p>
                  <p className="mt-1 flex items-center gap-1.5 text-xs text-white/80">
                    <MapPin size={12} className="text-[#e36c43]" />
                    Savar, Dhaka, Bangladesh
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-4 flex items-center justify-between text-xs font-semibold uppercase tracking-[0.18em] text-[#88857e]">
              <span className="text-[#e36c43]">Available for Opportunities</span>
              <span>Bangladesh · 2026</span>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="scroll-mt-24 py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <SectionHeading
            number="01"
            label="Introduction"
            title="About Me"
            description="A little about my background, development interests, and the work I do."
          />

          <div className="grid gap-12 md:grid-cols-[160px_1fr] md:gap-10">
            <div className="hidden md:block">
              <span className="text-xs font-semibold uppercase tracking-widest text-[#aaa69c]">
                MY BACKGROUND
              </span>
            </div>

            <div className="grid gap-10 lg:grid-cols-[1.2fr_.8fr]">
              <div className="space-y-5 text-[15px] leading-8 text-[#5c5a54]">
                <p>
                  I am{" "}
                  <strong className="font-semibold text-[#20201e]">
                    Moynol Islam Mahim
                  </strong>
                  , a Computer Science and Engineering student at Daffodil
                  International University. My primary focus is building
                  reliable, user-centric{" "}
                  <span className="font-medium text-[#e36c43]">
                    full-stack web applications
                  </span>
                  .
                </p>

                <p>
                  I work with modern frontend technologies such as React,
                  Next.js, TypeScript, and Tailwind CSS. On the backend, I use
                  Node.js, Express.js, and MongoDB to architect secure APIs and
                  manage application data.
                </p>

                <p>
                  Through my development projects, I have gained practical
                  experience with authentication, database operations,
                  responsive interfaces, API integration, and cloud deployment.
                </p>

                <p>
                  Alongside web engineering, I am actively conducting research
                  in{" "}
                  <span className="font-medium text-[#20201e]">
                    machine learning and demand forecasting
                  </span>{" "}
                  to solve real-world inventory challenges for small and
                  medium-sized enterprises.
                </p>
              </div>

              <div className="rounded-2xl border border-[#20201e]/10 bg-white/70 p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#e36c43]/40 hover:shadow-md">
                <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#e36c43]">
                  <Sparkles size={14} />
                  At a Glance
                </p>

                <div className="mt-6 space-y-6">
                  <div className="border-b border-[#20201e]/10 pb-4">
                    <p className="text-xs text-[#8e8a82]">Current Education</p>
                    <p className="mt-1.5 text-sm font-bold text-[#20201e]">
                      B.Sc. in Computer Science & Engineering
                    </p>
                    <p className="mt-0.5 text-xs text-[#77746e]">
                      Daffodil International University
                    </p>
                  </div>

                  <div className="border-b border-[#20201e]/10 pb-4">
                    <p className="text-xs text-[#8e8a82]">Primary Focus</p>
                    <p className="mt-1.5 text-sm font-bold text-[#20201e]">
                      Full-Stack Web Development & Applied ML
                    </p>
                  </div>

                  <div className="border-b border-[#20201e]/10 pb-4">
                    <p className="text-xs text-[#8e8a82]">Location</p>
                    <p className="mt-1.5 text-sm font-bold text-[#20201e]">
                      Savar, Dhaka, Bangladesh
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-[#8e8a82]">Career Interest</p>
                    <p className="mt-1.5 text-sm font-bold text-[#e36c43]">
                      Junior Developer & Internship Roles
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section
        id="skills"
        className="scroll-mt-24 border-y border-[#20201e]/10 bg-[#ebe9e1] py-24 sm:py-32"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <SectionHeading
            number="02"
            label="Technical Expertise"
            title="Skills & Technologies"
            description="Technologies and tools I have used in my projects, academic work, and ongoing research."
          />

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {skills.map((skill) => {
              const Icon = skill.icon;

              return (
                <article
                  key={skill.number}
                  className="group rounded-2xl border border-[#20201e]/10 bg-[#f5f4ef] p-7 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-[#e36c43]/50 hover:bg-white hover:shadow-xl sm:p-8"
                >
                  <div className="flex items-center justify-between">
                    <span className="rounded-md bg-[#e36c43]/10 px-2.5 py-1 text-xs font-bold tracking-widest text-[#e36c43]">
                      {skill.number}
                    </span>

                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#20201e]/5 text-[#696761] transition-all duration-300 group-hover:scale-110 group-hover:bg-[#e36c43] group-hover:text-white">
                      <Icon size={20} strokeWidth={1.75} />
                    </div>
                  </div>

                  <h3 className="mt-6 text-xl font-bold tracking-tight transition-colors duration-300 group-hover:text-[#e36c43]">
                    {skill.title}
                  </h3>

                  <p className="mt-3 min-h-[68px] text-sm leading-6 text-[#696761]">
                    {skill.description}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {skill.items.map((item) => (
                      <span
                        key={item}
                        className="rounded-md border border-[#20201e]/10 bg-white/70 px-3 py-1.5 text-[11px] font-semibold text-[#4e4c47] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#e36c43] hover:bg-[#e36c43] hover:text-white"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* EDUCATION */}
      <section id="education" className="scroll-mt-24 py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <SectionHeading
            number="03"
            label="Education"
            title="Academic Background"
            description="My educational journey and relevant professional certifications."
          />

          <div className="grid gap-12 md:grid-cols-[160px_1fr] md:gap-10">
            <div className="hidden md:block">
              <span className="text-xs font-semibold uppercase tracking-widest text-[#aaa69c]">
                EDUCATION HISTORY
              </span>
            </div>

            <div className="space-y-5">
              <article className="group rounded-2xl border border-[#20201e]/10 bg-white/70 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#e36c43]/50 hover:bg-white hover:shadow-md sm:p-8">
                <div className="grid gap-4 sm:grid-cols-[170px_1fr]">
                  <div>
                    <span className="inline-block rounded-full bg-[#e36c43]/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#e36c43]">
                      2023 – Present
                    </span>
                  </div>

                  <div>
                    <h3 className="text-xl font-bold transition-colors duration-300 group-hover:text-[#e36c43]">
                      B.Sc. in Computer Science & Engineering
                    </h3>

                    <p className="mt-1.5 text-sm font-medium text-[#696761]">
                      Daffodil International University
                    </p>

                    <p className="mt-3 inline-block rounded-md bg-[#20201e] px-3 py-1 text-xs font-semibold text-white">
                      Current CGPA: 3.22
                    </p>

                    <p className="mt-4 max-w-2xl text-sm leading-7 text-[#696761]">
                      Currently pursuing my undergraduate degree. My academic
                      studies include programming, object-oriented programming,
                      data structures, algorithms, database systems, machine
                      learning, and software engineering.
                    </p>
                  </div>
                </div>
              </article>

              <article className="group rounded-2xl border border-[#20201e]/10 bg-white/70 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#e36c43]/50 hover:bg-white hover:shadow-md sm:p-8">
                <div className="grid gap-4 sm:grid-cols-[170px_1fr]">
                  <div>
                    <span className="inline-block rounded-full bg-[#20201e]/5 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#e36c43]">
                      2021
                    </span>
                  </div>

                  <div>
                    <h3 className="text-xl font-bold transition-colors duration-300 group-hover:text-[#e36c43]">
                      Higher Secondary Certificate (HSC)
                    </h3>

                    <p className="mt-1.5 text-sm font-medium text-[#696761]">
                      Palash Thana Central College
                    </p>

                    <p className="mt-3 text-sm font-bold text-[#20201e]">
                      GPA: 4.92 / 5.00
                    </p>
                  </div>
                </div>
              </article>

              <article className="group rounded-2xl border border-[#20201e]/10 bg-white/70 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#e36c43]/50 hover:bg-white hover:shadow-md sm:p-8">
                <div className="grid gap-4 sm:grid-cols-[170px_1fr]">
                  <div>
                    <span className="inline-block rounded-full bg-[#20201e]/5 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#e36c43]">
                      2019
                    </span>
                  </div>

                  <div>
                    <h3 className="text-xl font-bold transition-colors duration-300 group-hover:text-[#e36c43]">
                      Secondary School Certificate (SSC)
                    </h3>

                    <p className="mt-1.5 text-sm font-medium text-[#696761]">
                      Charsindur Govt. High School
                    </p>

                    <p className="mt-3 text-sm font-bold text-[#20201e]">
                      GPA: 4.39 / 5.00
                    </p>
                  </div>
                </div>
              </article>
            </div>
          </div>

          {/* CERTIFICATIONS */}
          <div className="mt-16 grid gap-8 md:grid-cols-[160px_1fr] md:gap-10">
            <div className="pt-2">
              <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#e36c43]">
                <Award size={15} />
                Certifications
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="group rounded-2xl border border-[#20201e]/10 bg-white/70 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#e36c43]/50 hover:bg-white hover:shadow-md">
                <CheckCircle2
                  size={22}
                  className="text-[#e36c43] transition-transform duration-300 group-hover:scale-110"
                />

                <h3 className="mt-4 text-base font-bold transition-colors group-hover:text-[#e36c43]">
                  AWS Academy Cloud Foundations
                </h3>

                <p className="mt-1.5 text-sm text-[#696761]">AWS Academy</p>
              </div>

              <div className="group rounded-2xl border border-[#20201e]/10 bg-white/70 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#e36c43]/50 hover:bg-white hover:shadow-md">
                <CheckCircle2
                  size={22}
                  className="text-[#e36c43] transition-transform duration-300 group-hover:scale-110"
                />

                <h3 className="mt-4 text-base font-bold transition-colors group-hover:text-[#e36c43]">
                  AI-Pro Aptitude Hacks
                </h3>

                <p className="mt-1.5 text-sm text-[#696761]">
                  Grameenphone Academy
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section
        id="projects"
        className="scroll-mt-24 border-y border-[#20201e]/10 bg-[#20201e] py-24 text-[#f5f4ef] sm:py-32"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <SectionHeading
            number="04"
            label="Selected Work"
            title="Projects & Development Work"
            description="A selection of web applications I have developed to apply my frontend and backend development skills."
            dark
          />

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((project) => (
              <article
                key={project.slug}
                className="group flex flex-col overflow-hidden rounded-2xl border border-white/15 bg-[#292926] shadow-lg transition-all duration-500 hover:-translate-y-2 hover:border-[#e88a66] hover:bg-[#2f2f2b] hover:shadow-2xl"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-[#30302d]">
                  {project.image ? (
                    <Image
                      src={project.image}
                      alt={`${project.name} project preview`}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                    />
                  ) : (
                    <div
                      className={`relative flex h-full flex-col items-center justify-center p-6 text-center ${
                        accentStyles[project.accent] || "bg-[#30302d]"
                      }`}
                    >
                      {/* Subtle Grid Overlay */}
                      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.08)_1px,transparent_1px)] [background-size:16px_16px]" />

                      <div
                        className={`relative flex h-14 w-14 items-center justify-center rounded-2xl border shadow-lg transition-transform duration-500 group-hover:scale-110 ${
                          accentIconColor[project.accent] ||
                          "border-white/20 bg-white/10 text-[#e88a66]"
                        }`}
                      >
                        {project.slug === "pizzahub" ? (
                          <UtensilsCrossed size={26} strokeWidth={1.8} />
                        ) : project.slug === "kindora" ? (
                          <HeartHandshake size={26} strokeWidth={1.8} />
                        ) : (
                          <Code2 size={26} strokeWidth={1.8} />
                        )}
                      </div>

                      <span className="relative mt-3.5 text-base font-bold tracking-tight text-white">
                        {project.name}
                      </span>
                      <span className="relative mt-1 rounded-full border border-white/15 bg-black/30 px-3 py-0.5 text-[10px] font-semibold uppercase tracking-widest text-white/75">
                        Full-Stack Web App
                      </span>
                    </div>
                  )}

                  <span className="absolute left-4 top-4 rounded-md border border-white/10 bg-[#181816]/90 px-3 py-1 text-[10px] font-bold tracking-widest text-white backdrop-blur-md">
                    {project.number || "PROJECT"}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#ff9670]">
                    {project.eyebrow}
                  </p>

                  <h3 className="mt-2.5 text-xl font-bold tracking-tight text-white transition-colors duration-300 group-hover:text-[#ff9670]">
                    {project.name}
                  </h3>

                  <p className="mt-3 flex-1 text-sm leading-7 text-white/70">
                    {project.summary}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.stack.slice(0, 5).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-white/15 bg-white/[0.07] px-2.5 py-1 text-[10px] font-semibold text-white/85"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="mt-7 flex items-center justify-between border-t border-white/10 pt-5">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="inline-flex items-center gap-2 text-xs font-bold text-white transition-colors hover:text-[#ff9670]"
                    >
                      View Project Details
                      <ArrowRight
                        size={14}
                        className="transition-transform duration-300 group-hover:translate-x-1"
                      />
                    </Link>

                    <div className="flex items-center gap-2">
                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noreferrer"
                          title="GitHub Repository"
                          aria-label={`${project.name} GitHub`}
                          className="flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-white/5 text-white/85 transition-all duration-300 hover:scale-110 hover:border-[#e36c43] hover:bg-[#e36c43] hover:text-white"
                        >
                          <Github size={14} />
                        </a>
                      )}

                      <a
                        href={project.live}
                        target="_blank"
                        rel="noreferrer"
                        title="Live Preview"
                        aria-label={`Visit ${project.name}`}
                        className="flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-white/5 text-white/85 transition-all duration-300 hover:scale-110 hover:border-[#e36c43] hover:bg-[#e36c43] hover:text-white"
                      >
                        <ArrowUpRight size={15} />
                      </a>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-14 flex justify-center">
            <a
              href="https://github.com/mahim157"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-3 rounded-full border border-white/25 bg-white/10 px-7 py-3.5 text-xs font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:border-[#e36c43] hover:bg-[#e36c43] hover:shadow-lg"
            >
              <Github size={16} />
              View GitHub Profile
              <ArrowUpRight size={14} />
            </a>
          </div>
        </div>
      </section>

      {/* RESEARCH EXPERIENCE */}
      <section
        id="research"
        className="scroll-mt-24 border-b border-[#20201e]/10 bg-[#ebe9e1] py-24 sm:py-32"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <SectionHeading
            number="05"
            label="Academic Research"
            title="Research Experience"
            description="Machine learning research focused on solving real-world inventory and demand forecasting challenges for SMEs."
          />

          <div className="grid gap-12 md:grid-cols-[160px_1fr] md:gap-10">
            <div className="hidden md:block">
              <span className="text-xs font-semibold uppercase tracking-widest text-[#aaa69c]">
                THESIS & RESEARCH
              </span>
            </div>

            <div className="space-y-8">
              <div className="rounded-3xl border border-[#e36c43]/30 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#e36c43] hover:shadow-xl sm:p-10">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-2 rounded-full bg-[#e36c43] px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-white shadow-sm">
                    <BrainCircuit size={14} />
                    {researchData.badge}
                  </span>

                  <span className="rounded-full border border-[#20201e]/15 bg-[#f5f4ef] px-3.5 py-1 text-xs font-semibold text-[#696761]">
                    Machine Learning · Time-Series Forecasting
                  </span>
                </div>

                <h3 className="mt-6 text-3xl font-bold tracking-tight text-[#20201e] sm:text-4xl">
                  <AnimatedLetters text={researchData.title} />
                </h3>

                <p className="mt-3 text-base font-semibold leading-relaxed text-[#e36c43] sm:text-lg">
                  {researchData.subtitle}
                </p>

                <div className="mt-8 grid gap-6 border-t border-[#20201e]/10 pt-8 lg:grid-cols-2">
                  <div className="rounded-2xl border border-[#20201e]/10 bg-[#f5f4ef] p-6 transition-all duration-300 hover:border-[#e36c43]/40 hover:bg-[#faf9f5]">
                    <h4 className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-[#20201e]">
                      <Sparkles size={16} className="text-[#e36c43]" />
                      Research Overview
                    </h4>
                    <p className="mt-3 text-sm leading-7 text-[#5c5a54]">
                      {researchData.overview}
                    </p>
                  </div>

                  <div className="rounded-2xl border border-[#20201e]/10 bg-[#f5f4ef] p-6 transition-all duration-300 hover:border-[#e36c43]/40 hover:bg-[#faf9f5]">
                    <h4 className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-[#20201e]">
                      <AlertCircle size={16} className="text-[#e36c43]" />
                      Research Problem
                    </h4>
                    <p className="mt-3 text-sm leading-7 text-[#5c5a54]">
                      {researchData.problem}
                    </p>
                  </div>
                </div>

                <div className="mt-6 grid gap-6 lg:grid-cols-2">
                  <div className="rounded-2xl border border-[#20201e]/10 bg-[#f5f4ef] p-6">
                    <h4 className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-[#20201e]">
                      <Target size={16} className="text-[#e36c43]" />
                      Research Objectives
                    </h4>
                    <ul className="mt-4 space-y-3">
                      {researchData.objectives.map((objective, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2.5 text-sm leading-6 text-[#5c5a54]"
                        >
                          <CheckCircle2
                            size={16}
                            className="mt-1 shrink-0 text-[#e36c43]"
                          />
                          <span>{objective}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-2xl border border-[#20201e]/10 bg-[#f5f4ef] p-6">
                    <h4 className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-[#20201e]">
                      <CheckCircle2 size={16} className="text-[#e36c43]" />
                      My Contribution
                    </h4>
                    <ul className="mt-4 space-y-3">
                      {researchData.contributions.map((item, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2.5 text-sm leading-6 text-[#5c5a54]"
                        >
                          <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#e36c43]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-8 grid gap-6 border-t border-[#20201e]/10 pt-7 lg:grid-cols-2">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-widest text-[#77746e]">
                      Research Focus Areas
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {researchData.focusAreas.map((focus) => (
                        <span
                          key={focus}
                          className="rounded-full border border-[#e36c43]/30 bg-[#e36c43]/10 px-3.5 py-1.5 text-xs font-semibold text-[#e36c43] transition-transform duration-300 hover:-translate-y-0.5"
                        >
                          {focus}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#77746e]">
                      <Wrench size={13} className="text-[#e36c43]" />
                      Tools & Technologies
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {researchData.tools.map((tool) => (
                        <span
                          key={tool}
                          className="rounded-md bg-[#20201e] px-3 py-1.5 text-xs font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#e36c43]"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* DEVELOPMENT EXPERIENCE */}
      <section id="experience" className="scroll-mt-24 py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <SectionHeading
            number="06"
            label="Practical Experience"
            title="Project-Based Experience"
            description="My practical development experience comes from academic work and building full-stack applications."
          />

          <div className="grid gap-8 md:grid-cols-[160px_1fr] md:gap-10">
            <div className="hidden md:block">
              <span className="text-xs font-semibold uppercase tracking-widest text-[#aaa69c]">
                DEVELOPMENT
              </span>
            </div>

            <div className="grid gap-8 rounded-2xl border border-[#20201e]/10 bg-white/70 p-7 shadow-sm transition-all duration-300 hover:border-[#e36c43]/40 hover:bg-white sm:p-9 md:grid-cols-[1fr_260px]">
              <div>
                <h3 className="text-2xl font-bold tracking-tight text-[#20201e]">
                  Full-Stack Web Development
                </h3>

                <p className="mt-5 max-w-2xl text-sm leading-8 text-[#5c5a54]">
                  Through my projects, I have worked on different parts of web
                  application development. This includes creating responsive
                  frontend interfaces, developing backend APIs, connecting
                  databases, implementing authentication, and integrating
                  external services.
                </p>

                <p className="mt-4 max-w-2xl text-sm leading-8 text-[#5c5a54]">
                  These projects have helped me understand how frontend and
                  backend systems work together. I am looking for an internship
                  or junior developer opportunity where I can contribute to real
                  development work and continue learning.
                </p>
              </div>

              <div className="border-t border-[#20201e]/15 pt-6 md:border-l md:border-t-0 md:pl-7 md:pt-0">
                <p className="text-xs font-bold uppercase tracking-widest text-[#e36c43]">
                  Current Focus
                </p>

                <ul className="mt-5 space-y-4 text-sm font-medium text-[#4e4c47]">
                  <li className="flex items-center gap-2.5 transition-transform duration-300 hover:translate-x-1 hover:text-[#e36c43]">
                    <Code2 size={16} className="text-[#e36c43]" />
                    Frontend Development
                  </li>
                  <li className="flex items-center gap-2.5 transition-transform duration-300 hover:translate-x-1 hover:text-[#e36c43]">
                    <Database size={16} className="text-[#e36c43]" />
                    Backend & Database
                  </li>
                  <li className="flex items-center gap-2.5 transition-transform duration-300 hover:translate-x-1 hover:text-[#e36c43]">
                    <Workflow size={16} className="text-[#e36c43]" />
                    API Development
                  </li>
                  <li className="flex items-center gap-2.5 transition-transform duration-300 hover:translate-x-1 hover:text-[#e36c43]">
                    <Globe size={16} className="text-[#e36c43]" />
                    Web Application Development
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section
        id="contact"
        className="scroll-mt-24 border-t border-[#20201e]/10 bg-[#ebe9e1] py-24 sm:py-32"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="grid gap-12 md:grid-cols-[160px_1fr] md:gap-10">
            <div className="flex items-start gap-3 pt-2">
              <span className="text-xs font-bold tracking-widest text-[#e36c43]">
                07
              </span>

              <span className="kicker-shimmer text-xs font-semibold uppercase tracking-[0.2em]">
                Contact
              </span>
            </div>

            <div>
              <h2 className="max-w-3xl text-4xl font-bold leading-[1.1] tracking-[-0.05em] sm:text-6xl lg:text-7xl">
                <AnimatedLetters text="Let's discuss" />
                <span className="block text-[#e36c43]">
                  <AnimatedLetters text="opportunities." />
                </span>
              </h2>

              <p className="mt-7 max-w-xl text-sm leading-8 text-[#5c5a54] sm:text-base">
                I am interested in internship opportunities, junior developer
                roles, research collaborations, and web development projects.
                Feel free to contact me through email or LinkedIn.
              </p>

              <div className="mt-10 grid gap-4 sm:grid-cols-2">
                <a
                  href="mailto:moynolmahim58@gmail.com"
                  className="group flex items-center justify-between rounded-2xl border border-[#20201e]/15 bg-[#f5f4ef] p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#e36c43] hover:bg-white hover:shadow-md"
                >
                  <div className="flex items-center gap-4">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#e36c43]/10 text-[#e36c43] transition-colors group-hover:bg-[#e36c43] group-hover:text-white">
                      <Mail size={20} />
                    </div>

                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-widest text-[#8e8a82]">
                        Email
                      </p>
                      <p className="mt-1 text-sm font-bold">
                        moynolmahim58@gmail.com
                      </p>
                    </div>
                  </div>

                  <ArrowUpRight
                    size={18}
                    className="text-[#77746e] transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#e36c43]"
                  />
                </a>

                <a
                  href="tel:+8801965206699"
                  className="group flex items-center justify-between rounded-2xl border border-[#20201e]/15 bg-[#f5f4ef] p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#e36c43] hover:bg-white hover:shadow-md"
                >
                  <div className="flex items-center gap-4">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#e36c43]/10 text-[#e36c43] transition-colors group-hover:bg-[#e36c43] group-hover:text-white">
                      <Phone size={20} />
                    </div>

                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-widest text-[#8e8a82]">
                        Phone
                      </p>
                      <p className="mt-1 text-sm font-bold">
                        +880 1965-206699
                      </p>
                    </div>
                  </div>

                  <ArrowUpRight
                    size={18}
                    className="text-[#77746e] transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#e36c43]"
                  />
                </a>

                <a
                  href="https://www.linkedin.com/in/md-moynol-islam-mahim"
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center justify-between rounded-2xl border border-[#20201e]/15 bg-[#f5f4ef] p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#e36c43] hover:bg-white hover:shadow-md"
                >
                  <div className="flex items-center gap-4">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#e36c43]/10 text-[#e36c43] transition-colors group-hover:bg-[#e36c43] group-hover:text-white">
                      <Linkedin size={20} />
                    </div>

                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-widest text-[#8e8a82]">
                        LinkedIn
                      </p>
                      <p className="mt-1 text-sm font-bold">
                        md-moynol-islam-mahim
                      </p>
                    </div>
                  </div>

                  <ArrowUpRight
                    size={18}
                    className="text-[#77746e] transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#e36c43]"
                  />
                </a>

                <div className="flex items-center gap-4 rounded-2xl border border-[#20201e]/15 bg-[#f5f4ef] p-5 shadow-sm">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#e36c43]/10 text-[#e36c43]">
                    <MapPin size={20} />
                  </div>

                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-widest text-[#8e8a82]">
                      Location
                    </p>
                    <p className="mt-1 text-sm font-bold">
                      Savar, Dhaka, Bangladesh
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-[#20201e]/10 bg-[#f5f4ef] py-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-5 text-xs font-medium text-[#696761] sm:flex-row sm:px-8 lg:px-12">
          <p>
            © {new Date().getFullYear()} Moynol Islam Mahim. All rights
            reserved.
          </p>

          <div className="flex items-center gap-6">
            {socialLinks.map((social) => (
              <a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                className="transition-all duration-300 hover:-translate-y-0.5 hover:text-[#e36c43]"
              >
                {social.name}
              </a>
            ))}
          </div>
        </div>
      </footer>
    </main>
  );
}