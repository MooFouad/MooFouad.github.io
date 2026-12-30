"use client";
import { motion } from "framer-motion";
import Image, { type StaticImageData } from "next/image";
import daftaarImage from "@/assets/images/daftaar.webp";
import CheckCircleIcon from "@/assets/icons/check-circle.svg";
import ArrowUpRightIcon from "@/assets/icons/arrow-up-right.svg";
import SectionHeader from "@/components/SectionHeader";
import Card from "@/components/Card";
import { ProjectIllustration, type IllustrationKind } from "@/components/ProjectIllustration";

type Project = {
  label: string;
  title: string;
  description: string;
  stack: string[];
  results: string[];
  link?: string;
  image?: StaticImageData;
  illustration?: IllustrationKind;
};

const portfolioProjects: Project[] = [
  {
    label: "Founder & Developer",
    title: "Daftaar – Sales & Installments SaaS",
    description:
      "Helps installment merchants track what each customer owes, what was collected and the stock each sales rep holds. 30+ paying merchants use it.",
    stack: ["TypeScript", "Next.js", "NestJS", "Prisma", "PostgreSQL", "Docker", "GitHub Actions"],
    link: "https://www.daftaar.app",
    image: daftaarImage,
    results: [
      "A payment sent twice over a weak connection is still recorded only once.",
      "One return updates the refund, remaining installments, stock and profit together, with no manual recalculation.",
      "Each merchant’s data is isolated at the database level, so no merchant can see another’s records.",
      "Every release is tested automatically and rolls back if it fails, and backups are tested weekly to confirm they restore.",
    ],
  },
  {
    label: "Construction",
    title: "Construction Progress Tracking (BIM)",
    description:
      "Shows construction progress on the building’s 3D model, so managers see what is done or late on each floor and zone.",
    stack: ["TypeScript", "Next.js", "NestJS", "Prisma", "PostgreSQL", "Three.js"],
    illustration: "building",
    results: [
      "Opens Revit models (IFC) of up to 70 MB directly in the browser, without heavy load on the server.",
      "Site teams mark the exact work area on a 3D view of the zone, so everyone sees the same location.",
      "Compares actual with planned progress and shows which projects are on track, at risk or behind.",
      "Daily site reports update progress and remaining material quantities together.",
    ],
  },
  {
    label: "Microservices Platform · Contributor",
    title: "Employee Services Intranet",
    description:
      "Lets 800+ employees request leave, medical insurance and other services online, and follow each request to final approval.",
    stack: ["C#", ".NET", "Blazor", "EF Core", "SQL Server", "RabbitMQ"],
    illustration: "approval",
    results: [
      "Each request follows its own approval route of up to four levels, set by HR.",
      "Employees log in with their ID number and a one-time code sent by SMS, or by email if the SMS fails.",
      "Excel employee imports catch duplicates and conflicts, keep salary history and log every row.",
    ],
  },
  {
    label: "Sales",
    title: "Sales Pricing & Quotation System",
    description:
      "Lets the sales department price products and issue branded Arabic and English PDF quotations from one system.",
    stack: ["Next.js", "TypeScript", "Prisma", "PostgreSQL"],
    illustration: "quotation",
    results: [
      "Past quotations keep their original prices when product prices or rates change.",
      "Unit prices are calculated from cost, supply, installation and fitting rates, then discount and VAT.",
      "Shared Arabic and English templates keep every quotation in one consistent format.",
    ],
  },
  {
    label: "Artificial Intelligence",
    title: "AI Assistant",
    description: "Gives 200+ employees instant answers about company policies in Arabic and English.",
    stack: ["TypeScript", "Next.js", "PostgreSQL (pgvector)", "Drizzle", "Gemini", "Groq"],
    illustration: "assistant",
    results: [
      "Answers come only from approved HR and IT content, using RAG and vector search, which reduces inaccurate answers.",
      "Unanswered questions are logged for an admin, whose reply becomes part of the knowledge base.",
      "Keeps answering when an AI service fails, using keyword search and stored answers.",
    ],
  },
  {
    label: "Administration",
    title: "Administration Dashboard",
    description:
      "Brings company cars, housing, bills and health insurance into one place for the administration team.",
    stack: ["React", "Node.js", "Express", "MongoDB"],
    illustration: "operations",
    results: [
      "Updates housing records from Excel, detecting arrivals, moves and departures while keeping full history.",
      "Shows the real housing cost per bed and per person, including vacant homes.",
      "Alerts the team daily by email and browser before renewal and payment deadlines.",
    ],
  },
];

export const ProjectsSection = () => {
  return (
    <section id="projects" className="pb-16 lg:py-24 section-anchor">
      <div className="container">
        <SectionHeader
          eyebrow="Projects"
          title="Products & Systems"
          description="What each system does and the problem it solves."
        />
        <div className="flex flex-col mt-10 gap-10 md:mt-20 md:gap-14">
          {portfolioProjects.map((project) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
            >
              <Card className="px-6 py-8 md:px-10 md:py-12 lg:pl-16 lg:pr-0 lg:py-14">
                <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-12 lg:items-center">
                  <div className="relative lg:pr-0">
                    <div className="font-bold uppercase tracking-widest bg-gradient-to-r from-emerald-300 to-sky-400 text-transparent bg-clip-text text-sm">
                      <span>{project.label}</span>
                    </div>
                    <h3 className="font-serif text-2xl mt-2 md:mt-4 md:text-4xl">{project.title}</h3>
                    <p className="text-white/60 text-sm md:text-base mt-3 md:mt-4">{project.description}</p>
                    <ul aria-label="Technologies" className="mt-5 flex flex-wrap gap-2">
                      {project.stack.map((tech) => (
                        <li key={tech} className="rounded-md border border-white/10 bg-white/5 px-2.5 py-1 text-xs text-white/70">
                          {tech}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="relative mt-8 lg:mt-0">
                    {project.image && <Image
                      src={project.image}
                      alt="Daftaar home page in Arabic, with a sample sales and collections dashboard"
                      className="w-full h-auto rounded-xl border border-white/10 shadow-2xl shadow-black/40 pointer-events-none lg:rounded-r-none lg:border-r-0"
                    />}
                    {project.illustration && <ProjectIllustration kind={project.illustration} />}
                  </div>
                </div>

                <div className="lg:pr-16">
                  <hr className="border-t-2 border-white/10 mt-8 md:mt-10" />
                  <ul className="mt-6 grid gap-4 md:grid-cols-2 md:gap-x-10">
                    {project.results.map((result) => (
                      <li key={result} className="flex gap-2 text-sm text-white/70 md:text-base">
                        <CheckCircleIcon className="size-5 flex-shrink-0" />
                        <span>{result}</span>
                      </li>
                    ))}
                  </ul>
                  {project.link ? (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Visit ${project.title} (opens in a new tab)`}
                      className="relative bg-white text-gray-950 h-12 w-full rounded-xl font-semibold flex items-center justify-center gap-2 mt-8 px-6 md:w-auto md:inline-flex text-center py-3 z-10 hover:bg-white/90 transition-colors"
                    >
                      Visit Live Site
                      <ArrowUpRightIcon className="size-4 md:size-5 ml-2" />
                    </a>
                  ) : (
                    <p className="border border-white/15 text-white/60 min-h-12 py-2 w-full rounded-xl font-medium text-sm flex items-center justify-center gap-2 mt-8 px-6 md:w-auto md:inline-flex text-center">
                      <span className="size-1.5 rounded-full bg-emerald-300 flex-shrink-0" aria-hidden="true" />
                      Internal system
                    </p>
                  )}
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
