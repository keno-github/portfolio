const PROJECTS = [
  {
    title: "Asset Management Knowledge Graph",
    description:
      "Full-stack knowledge graph for investment management — models portfolios, benchmarks, ESG ratings, and asset classifications using real iShares ETF data. Features OWL 2 ontology, SKOS vocabularies, SPARQL querying, OWL-RL reasoning, Claude-powered NL chat, and PDF document ingestion.",
    tech: ["Neo4j", "FastAPI", "OWL / RDF", "SPARQL", "Claude AI", "React", "Next.js"],
    link: "https://amkg.omoghakeno.dev",
    github: "https://github.com/keno-github/asset-management-knowledge-graph",
  },
  {
    title: "Ambre Personal",
    description:
      "Personal project — web application built and deployed at ambrepersonal.com.",
    tech: [],
    link: "https://ambrepersonal.com",
  },
  {
    title: "Twogether Forward",
    description:
      "Side project — web platform live at twogetherforward.com.",
    tech: [],
    link: "https://twogetherforward.com",
  },
];

const EXPERIENCE = [
  {
    role: "Lead Analytics Engineer",
    company: "IDS GmbH (Allianz Group)",
    period: "Apr 2024 — Present",
    points: [
      "Lead a team of offshore analysts optimising the financial data warehouse powering the Portfolio Information Cockpit for portfolio performance, benchmarks, and sector classification.",
      "Integrate ESG and taxonomy data into core reporting streams for sustainability-aligned investment reporting.",
      "Produce quarterly peer competitor reports analysing mutual fund performance across a €580B asset base.",
    ],
  },
  {
    role: "Data Operations Specialist",
    company: "IDS GmbH (Allianz Group)",
    period: "Jan 2023 — Mar 2024",
    points: [
      "Maintained data warehouse processes for international asset management clients including Allianz Global Investors.",
      "Managed performance reporting solutions and served as technical contact for internal account managers.",
    ],
  },
  {
    role: "Data Warehouse Specialist",
    company: "Deutsche Börse Group",
    period: "May 2021 — Dec 2022",
    points: [
      "Designed warehousing systems for consolidation and modelling of cleared financial assets data.",
      "Implemented an automated robot for counterparty transaction disclosures, eliminating manual processing.",
    ],
  },
];

const LINKS = [
  {
    label: "GitHub",
    href: "https://github.com/keno-github",
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/oghenekeno-omogha-93950b154",
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
  {
    label: "Email",
    href: "mailto:omoghakeno1@gmail.com",
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
      </svg>
    ),
  },
];

export default function Home() {
  return (
    <main className="min-h-screen">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-16">
        <p className="text-sm text-sky-400 tracking-wide mb-3">
          Lead Analytics Engineer — Asset Management
        </p>
        <h1 className="text-4xl font-bold tracking-tight text-white mb-4">
          Keno Omogha
        </h1>
        <p className="text-base text-slate-400 leading-relaxed max-w-2xl">
          I build data systems for investment management — warehouses, pipelines,
          knowledge graphs, and analytics platforms. Currently at Allianz Group
          working on portfolio performance reporting and ESG data integration
          across a €580B asset base.
        </p>

        {/* Links */}
        <div className="flex items-center gap-4 mt-6">
          {LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm text-slate-400 hover:text-sky-400 transition-colors"
            >
              {link.icon}
              <span>{link.label}</span>
            </a>
          ))}
        </div>
      </section>

      {/* Projects */}
      <section className="max-w-3xl mx-auto px-6 pb-16">
        <h2 className="text-xs font-medium text-slate-500 uppercase tracking-widest mb-6">
          Projects
        </h2>
        <div className="space-y-4">
          {PROJECTS.map((project) => (
            <div
              key={project.title}
              className="rounded-xl border border-slate-800 bg-[#0d1321] p-6 hover:border-slate-700 transition-colors"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <h3 className="text-base font-medium text-white mb-2">
                    {project.title}
                  </h3>
                  <p className="text-sm text-slate-400 leading-relaxed mb-3">
                    {project.description}
                  </p>
                  {project.tech.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 mb-3">
                      {project.tech.map((t) => (
                        <span
                          key={t}
                          className="px-2 py-0.5 rounded text-[11px] bg-slate-800 text-slate-400"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  )}
                  <div className="flex items-center gap-4">
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-sky-400 hover:text-sky-300 transition-colors"
                    >
                      Visit
                    </a>
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm text-slate-500 hover:text-slate-300 transition-colors"
                      >
                        Source
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Experience */}
      <section className="max-w-3xl mx-auto px-6 pb-16">
        <h2 className="text-xs font-medium text-slate-500 uppercase tracking-widest mb-6">
          Experience
        </h2>
        <div className="space-y-0 border-l border-slate-800 ml-2">
          {EXPERIENCE.map((job) => (
            <div key={job.role + job.company} className="pl-6 pb-8 relative">
              <div className="absolute left-[-5px] top-1.5 w-2.5 h-2.5 rounded-full bg-slate-700 border-2 border-[#0a0e1a]" />
              <div className="flex items-baseline gap-3 mb-1 flex-wrap">
                <h3 className="text-sm font-medium text-white">{job.role}</h3>
                <span className="text-xs text-slate-500">{job.company}</span>
              </div>
              <p className="text-xs text-slate-600 mb-2">{job.period}</p>
              <ul className="space-y-1.5">
                {job.points.map((point, i) => (
                  <li
                    key={i}
                    className="text-sm text-slate-400 leading-relaxed"
                  >
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Education */}
      <section className="max-w-3xl mx-auto px-6 pb-16">
        <h2 className="text-xs font-medium text-slate-500 uppercase tracking-widest mb-6">
          Education
        </h2>
        <div className="space-y-4">
          <div>
            <h3 className="text-sm font-medium text-white">
              M.Sc. Business Informatics
            </h3>
            <p className="text-xs text-slate-500">
              Technische Universit&auml;t Berlin — Ongoing
            </p>
          </div>
          <div>
            <h3 className="text-sm font-medium text-white">
              B.Sc. Management Information Systems
            </h3>
            <p className="text-xs text-slate-500">
              Cyprus International University — 2018
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="max-w-3xl mx-auto px-6 py-8 border-t border-slate-800/50">
        <p className="text-xs text-slate-600">
          Augsburg, Germany
        </p>
      </footer>
    </main>
  );
}
