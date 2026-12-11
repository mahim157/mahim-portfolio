import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  Github,
  CheckCircle2,
  Lightbulb,
  Rocket,
  Code2,
  Layers,
  Server,
} from "lucide-react";

import { projects } from "@/lib/projects";

const accentStyles: Record<string, string> = {
  orange: "bg-gradient-to-br from-[#e36c43]/25 via-[#2b221e] to-[#1a1917]",
  emerald: "bg-gradient-to-br from-emerald-500/25 via-[#1d2b26] to-[#171c1a]",
  blue: "bg-gradient-to-br from-sky-500/25 via-[#1c2530] to-[#171a1f]",
  green: "bg-gradient-to-br from-teal-500/25 via-[#1b2926] to-[#161c1b]",
  purple: "bg-gradient-to-br from-violet-500/25 via-[#241e30] to-[#19171f]",
};

function AnimatedLetters({
  text,
  className = "",
}: {
  text: string;
  className?: string;
}) {
  let charIndex = 0;

  return (
    <span className={`inline-block ${className}`} aria-label={text}>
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

export async function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export default async function ProjectDetailsPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const projectIndex = projects.findIndex((p) => p.slug === slug);
  const project = projects[projectIndex];

  if (!project) {
    notFound();
  }

  const nextProject = projects[(projectIndex + 1) % projects.length];

  return (
    <main className="min-h-screen bg-[#f5f4ef] text-[#20201e] selection:bg-[#e36c43] selection:text-white">
      {/* TOP BAR */}
      <header className="sticky top-0 z-50 border-b border-[#20201e]/10 bg-[#f5f4ef]/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8 lg:px-12">
          <Link
            href="/#projects"
            className="group inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#5c5a54] transition-colors hover:text-[#e36c43]"
          >
            <ArrowLeft
              size={15}
              className="transition-transform duration-300 group-hover:-translate-x-1"
            />
            Back to all projects
          </Link>

          <Link
            href="/"
            className="text-sm font-bold tracking-tight text-[#20201e] transition-colors hover:text-[#e36c43]"
          >
            Moynol Islam Mahim<span className="text-[#e36c43]">.</span>
          </Link>
        </div>
      </header>

      {/* HERO SECTION */}
      <section className="border-b border-[#20201e]/10 py-14 sm:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-[1.15fr_.85fr] lg:px-12">
          {/* Left Content */}
          <div>
            <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-[#e36c43]/30 bg-[#e36c43]/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-[#e36c43]">
              <span>Project {project.number}</span>
              <span>·</span>
              <span>{project.eyebrow}</span>
            </div>

            <h1 className="mt-6 text-4xl font-bold tracking-[-0.05em] text-[#20201e] sm:text-6xl lg:text-[4.5rem]">
              <AnimatedLetters text={project.name} />
              <span className="text-[#e36c43]">.</span>
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-8 text-[#5c5a54] sm:text-lg">
              {project.description}
            </p>

            {/* Action Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href={project.live}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2.5 rounded-full bg-[#e36c43] px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:bg-[#20201e] hover:shadow-lg"
              >
                View Live Project
                <ArrowUpRight size={15} />
              </a>

              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2.5 rounded-full border border-[#20201e]/20 bg-white px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-[#20201e] shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#20201e] hover:bg-[#20201e] hover:text-white hover:shadow-md"
              >
                <Github size={15} />
                {project.githubServer ? "Client Repository" : "Source Code"}
                <ArrowUpRight size={14} />
              </a>

              {project.githubServer && (
                <a
                  href={project.githubServer}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2.5 rounded-full border border-[#20201e]/20 bg-white px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-[#20201e] shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#e36c43] hover:bg-[#e36c43] hover:text-white hover:shadow-md"
                >
                  <Server size={15} />
                  Server Repository
                  <ArrowUpRight size={14} />
                </a>
              )}
            </div>

            {/* Tech Stack */}
            <div className="mt-10 border-t border-[#20201e]/10 pt-6">
              <p className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#77746e]">
                <Layers size={14} className="text-[#e36c43]" />
                Technologies Used
              </p>
              <div className="flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-[#20201e]/15 bg-white px-3.5 py-1.5 text-xs font-semibold text-[#20201e] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#e36c43] hover:text-[#e36c43]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right Preview Card */}
          <div className="w-full">
            <div className="group overflow-hidden rounded-2xl border-2 border-[#e36c43]/40 bg-[#20201e] p-3 shadow-lg transition-all duration-500 hover:-translate-y-1.5 hover:border-[#e36c43] hover:shadow-2xl">
              <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-[#2a2a28]">
                {project.image ? (
                  <Image
                    src={project.image}
                    alt={`${project.name} preview`}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 45vw"
                    className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  />
                ) : (
                  <div
                    className={`flex h-full flex-col items-center justify-center p-8 text-center ${
                      accentStyles[project.accent] || "bg-[#20201e]"
                    }`}
                  >
                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-white/15 bg-white/10 text-[#e36c43] shadow-inner transition-transform duration-500 group-hover:scale-110">
                      <Code2 size={32} strokeWidth={1.6} />
                    </div>
                    <h2 className="mt-4 text-2xl font-bold tracking-tight text-white">
                      {project.name}
                    </h2>
                    <p className="mt-1.5 text-xs uppercase tracking-[0.2em] text-white/60">
                      {project.eyebrow}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* DETAILS CARDS SECTION */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="grid gap-6 lg:grid-cols-3">
            {/* Key Features */}
            <div className="rounded-2xl border border-[#20201e]/10 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-[#e36c43]/50 hover:shadow-xl sm:p-8">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#e36c43]/10 text-[#e36c43]">
                  <CheckCircle2 size={20} />
                </div>
                <h2 className="text-xl font-bold tracking-tight text-[#20201e]">
                  Key Features
                </h2>
              </div>

              <ul className="mt-6 space-y-4">
                {project.features.map((feature, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3 text-sm leading-7 text-[#4e4c47]"
                  >
                    <span className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-[#e36c43]" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Challenges & Learnings */}
            <div className="rounded-2xl border border-[#20201e]/10 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-[#e36c43]/50 hover:shadow-xl sm:p-8">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#e36c43]/10 text-[#e36c43]">
                  <Lightbulb size={20} />
                </div>
                <h2 className="text-xl font-bold tracking-tight text-[#20201e]">
                  Challenges & Learnings
                </h2>
              </div>

              <ul className="mt-6 space-y-4">
                {project.challenges.map((challenge, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3 text-sm leading-7 text-[#4e4c47]"
                  >
                    <span className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-[#20201e]" />
                    <span>{challenge}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Future Improvements */}
            <div className="rounded-2xl border border-[#20201e]/10 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-[#e36c43]/50 hover:shadow-xl sm:p-8">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#e36c43]/10 text-[#e36c43]">
                  <Rocket size={20} />
                </div>
                <h2 className="text-xl font-bold tracking-tight text-[#20201e]">
                  Future Improvements
                </h2>
              </div>

              <ul className="mt-6 space-y-4">
                {project.future.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3 text-sm leading-7 text-[#4e4c47]"
                  >
                    <span className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-[#e36c43]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* NEXT PROJECT NAVIGATION */}
          <div className="mt-14 flex flex-col items-center justify-between gap-4 rounded-2xl border border-[#20201e]/10 bg-[#ebe9e1] p-6 sm:flex-row sm:px-8">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[#77746e]">
                Next Project ({nextProject.number})
              </p>
              <p className="mt-1 text-xl font-bold text-[#20201e]">
                {nextProject.name}
              </p>
            </div>

            <Link
              href={`/projects/${nextProject.slug}`}
              className="inline-flex items-center gap-2 rounded-full bg-[#20201e] px-6 py-3 text-xs font-bold uppercase tracking-wider text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#e36c43]"
            >
              Explore {nextProject.name}
              <ArrowUpRight size={15} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}