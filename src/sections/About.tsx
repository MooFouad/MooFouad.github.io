import Card from "@/components/Card";
import SectionHeader from "@/components/SectionHeader";

const skills = [
  { group: "Programming Languages", items: ["TypeScript", "JavaScript", "SQL", "HTML", "CSS"] },
  { group: "Frontend", items: ["Next.js", "React", "Redux Toolkit", "React Query", "Tailwind CSS", "Three.js"] },
  { group: "Backend", items: ["Node.js", "Express.js", "NestJS", "REST APIs", "Microservices", "JWT and OTP authentication"] },
  { group: "Databases & ORMs", items: ["PostgreSQL", "SQL Server", "MongoDB", "pgvector", "Prisma"] },
  { group: "AI", items: ["RAG", "LLM integration", "Up to date with the latest AI development tools"] },
  { group: "DevOps & Testing", items: ["Docker", "GitHub Actions (CI/CD)", "Linux", "Sentry", "Git", "Vitest", "Playwright"] },
  { group: "Additional Technologies", items: ["C#", ".NET", "Blazor", "EF Core"] },
];

export const AboutSection = () => (
  <section id="about" className="py-20 lg:py-28 section-anchor">
    <div className="container">
      <SectionHeader eyebrow="Skills" title="Technical Skills" description="The technologies I use to design, build and ship software." />
      <Card className="mt-12 p-6 md:p-10">
        <dl className="divide-y divide-white/10">
          {skills.map((row) => (
            <div key={row.group} className="py-5 first:pt-0 last:pb-0 md:grid md:grid-cols-[14rem_1fr] md:gap-6 md:items-center">
              <dt className="text-sm font-semibold text-emerald-300">{row.group}</dt>
              <dd className="mt-3 md:mt-0">
                <ul className="flex flex-wrap gap-2">
                  {row.items.map((item) => (
                    <li key={item} className="rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-sm text-white/80">{item}</li>
                  ))}
                </ul>
              </dd>
            </div>
          ))}
        </dl>
      </Card>
    </div>
  </section>
);
