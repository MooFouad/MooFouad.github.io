import Card from "@/components/Card";
import SectionHeader from "@/components/SectionHeader";

const roles = [
  {
    title: "Software Engineer",
    org: "German Technical Services Co. (GTS), Riyadh",
    period: "Aug 2025 – Present",
    points: [
      "Develop and maintain internal business systems across construction, sales, administration and HR.",
      "Take ownership of assigned systems end to end, from gathering requirements with department heads to deployment and ongoing support.",
      "Developed the intranet’s employee requests system, where staff apply for services and managers approve online.",
      "Integrated internal systems with Saudi government platforms: TAMM (vehicles) and GOSI (social insurance).",
      "Moved manual work in Excel, paper forms and WhatsApp into automated online workflows.",
    ],
    accent: "border-emerald-300",
    periodColor: "text-emerald-300",
  },
  {
    title: "Front-End Developer",
    org: "Relevance Research & Development Corp. (Remote)",
    period: "Jan 2024 – Jun 2025",
    points: [
      "Built an interactive football cards game platform with Next.js and server-side rendering.",
      "Reduced bundle size by 30% through code splitting and lazy loading.",
    ],
    accent: "border-sky-400",
    periodColor: "text-sky-400",
  },
];

export const ExperienceSection = () => {
  return (
    <div id="experience" className="py-20 lg:py-28 section-anchor">
      <div className="container">
        <SectionHeader
          eyebrow="Career"
          title="Experience & Education"
          description="Where I have worked and studied."
        />
        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-5">
          <Card className="p-6 md:p-8 md:col-span-3">
            <h3 className="font-serif text-2xl">Experience</h3>
            <div className="mt-6 space-y-6">
              {roles.map((role) => (
                <div key={role.title} className={`border-l-4 ${role.accent} pl-4`}>
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                    <h4 className="font-semibold text-lg">{role.title}</h4>
                    <span className={`text-xs font-medium ${role.periodColor}`}>{role.period}</span>
                  </div>
                  <p className="text-white/50 text-sm mt-0.5">{role.org}</p>
                  <ul className="mt-3 space-y-2 list-disc pl-4 marker:text-white/30">
                    {role.points.map((point) => (
                      <li key={point} className="text-white/70 text-sm leading-relaxed">{point}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </Card>

          <Card className="p-6 md:p-8 md:col-span-2">
            <h3 className="font-serif text-2xl">Education</h3>
            <div className="mt-6 border-l-4 border-emerald-300 pl-4">
              <h4 className="font-semibold text-lg">Bachelor of Science in Computer Science</h4>
              <p className="text-emerald-300 text-xs font-medium mt-0.5">2018 – 2022</p>
              <p className="text-white/50 text-sm mt-0.5">Menoufia University, Egypt</p>
            </div>
            <div className="mt-8 pt-6 border-t border-white/10">
              <h4 className="font-semibold text-lg">Languages</h4>
              <p className="text-white/60 text-sm mt-2">Arabic (Native)</p>
              <p className="text-white/60 text-sm">English (Professional)</p>
            </div>
            <div className="mt-8 pt-6 border-t border-white/10">
              <h4 className="font-semibold text-lg">Based in</h4>
              <p className="text-white/60 text-sm mt-2">Riyadh, Saudi Arabia</p>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};
