import { ContactSection } from "@/components/ContactSection";
import {
  ArrowUpRightIcon,
  CloudIcon,
  CodeIcon,
  CpuIcon,
  DatabaseIcon,
  GitHubIcon,
  GlobeIcon,
  LayersIcon,
  LinkedInIcon,
  MailIcon,
  PhoneIcon,
  ServerIcon,
  TerminalIcon,
} from "@/components/Icons";
import { Navbar } from "@/components/Navbar";
import {
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCE,
  PROFILE,
  PROJECTS,
  SERVICES,
  SKILL_CARDS,
  type SkillCard,
} from "@/data/portfolio";

function renderSkillIcon(icon: SkillCard["icon"], className: string) {
  switch (icon) {
    case "code":
      return <CodeIcon className={className} />;
    case "server":
      return <ServerIcon className={className} />;
    case "database":
      return <DatabaseIcon className={className} />;
    case "layers":
      return <LayersIcon className={className} />;
    case "cpu":
      return <CpuIcon className={className} />;
    case "terminal":
      return <TerminalIcon className={className} />;
    case "cloud":
      return <CloudIcon className={className} />;
    case "globe":
      return <GlobeIcon className={className} />;
  }
}

export default function Home() {
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

  return (
    <div className="flex min-h-screen flex-col bg-[#090d16] text-slate-50">
      <Navbar />

      <main className="flex-1">
        {/* Hero Section */}
        <section
          id="hero"
          className="relative flex min-h-screen items-center overflow-hidden pt-20"
        >
          <div className="mx-auto grid w-full max-w-[1200px] items-center gap-12 px-6 py-16 sm:px-8 lg:grid-cols-2">
            <div className="relative z-10 max-w-[600px]">
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1 text-xs font-medium text-emerald-300">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                <span>Open to Software Engineering Roles</span>
              </div>

              <h1 className="mt-5 text-5xl leading-[1.1] font-extrabold uppercase tracking-tight sm:text-[4rem]">
                <span className="block bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 bg-clip-text text-transparent">
                  {PROFILE.firstName}
                </span>
                <span className="block bg-gradient-to-r from-cyan-400 via-teal-300 to-emerald-400 bg-clip-text text-transparent">
                  {PROFILE.lastName}
                </span>
              </h1>

              <h2 className="mt-4 font-mono text-base font-medium text-slate-300 sm:text-lg">
                Software Developer &amp; AI Enthusiast
              </h2>

              <p className="mt-5 text-base leading-relaxed text-slate-400">
                MCA Graduate with hands-on enterprise experience as a Python
                Developer at Infopark Kochi. Experienced in designing secure
                MySQL architectures, building robust web applications with
                Django, optimizing backend queries, and implementing functional
                machine learning systems.
              </p>

              {/* Circular Social Buttons */}
              <div className="mt-7 flex items-center gap-3.5">
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile"
                  className="inline-flex h-[45px] w-[45px] items-center justify-center rounded-full border border-slate-800 bg-slate-900/70 text-slate-200 transition-all duration-300 hover:-translate-y-1 hover:border-emerald-400 hover:bg-emerald-400 hover:text-slate-950"
                >
                  <GitHubIcon className="h-5 w-5" />
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                  className="inline-flex h-[45px] w-[45px] items-center justify-center rounded-full border border-slate-800 bg-slate-900/70 text-slate-200 transition-all duration-300 hover:-translate-y-1 hover:border-emerald-400 hover:bg-emerald-400 hover:text-slate-950"
                >
                  <LinkedInIcon className="h-5 w-5" />
                </a>
                <a
                  href={`mailto:${PROFILE.email}`}
                  aria-label="Send email"
                  className="inline-flex h-[45px] w-[45px] items-center justify-center rounded-full border border-slate-800 bg-slate-900/70 text-slate-200 transition-all duration-300 hover:-translate-y-1 hover:border-emerald-400 hover:bg-emerald-400 hover:text-slate-950"
                >
                  <MailIcon className="h-5 w-5" />
                </a>
                <a
                  href={`tel:${PROFILE.phone.replace(/\s+/g, "")}`}
                  aria-label="Call phone"
                  className="inline-flex h-[45px] w-[45px] items-center justify-center rounded-full border border-slate-800 bg-slate-900/70 text-slate-200 transition-all duration-300 hover:-translate-y-1 hover:border-emerald-400 hover:bg-emerald-400 hover:text-slate-950"
                >
                  <PhoneIcon className="h-5 w-5" />
                </a>
              </div>

              {/* Pill CTA Buttons */}
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href={`${basePath}/A_K_Anish_John_CV.pdf`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="gradient-bg inline-flex items-center justify-center gap-2 rounded-full px-7 py-3 text-sm font-semibold text-slate-950 shadow-[0_4px_15px_rgba(16,185,129,0.3)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_8px_25px_rgba(16,185,129,0.45)]"
                >
                  <span>View CV</span>
                  <ArrowUpRightIcon className="h-4 w-4" />
                </a>
                <a
                  href="#projects"
                  className="inline-flex items-center justify-center rounded-full border-2 border-emerald-400 px-7 py-2.5 text-sm font-semibold text-emerald-400 transition-all duration-300 hover:-translate-y-0.5 hover:bg-emerald-400/10"
                >
                  View My Work
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center justify-center rounded-full border border-slate-700 px-6 py-2.5 text-sm font-semibold text-slate-300 transition-all duration-300 hover:-translate-y-0.5 hover:border-amber-400 hover:text-amber-400"
                >
                  Contact Me
                </a>
              </div>
            </div>

            {/* Clean Developer Profile Details Card */}
            <div className="relative z-10">
              <div className="overflow-hidden rounded-2xl border border-slate-800 bg-[#111827] shadow-[0_20px_50px_rgba(0,0,0,0.45)]">
                <div className="flex items-center justify-between border-b border-slate-800 bg-slate-950/60 px-6 py-4">
                  <div>
                    <p className="text-sm font-semibold text-slate-100">
                      Profile Snapshot
                    </p>
                    <p className="text-xs text-slate-400">
                      Software Developer &amp; AI Enthusiast
                    </p>
                  </div>
                  <span className="rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-300">
                    Python &middot; Django &middot; ML
                  </span>
                </div>

                <dl className="divide-y divide-slate-800/80 px-6 text-sm">
                  <div className="flex items-start justify-between gap-4 py-3.5">
                    <dt className="text-slate-400">Current Role</dt>
                    <dd className="text-right font-medium text-slate-100">
                      Python Developer (Trainee)
                    </dd>
                  </div>
                  <div className="flex items-start justify-between gap-4 py-3.5">
                    <dt className="text-slate-400">Company</dt>
                    <dd className="text-right font-medium text-slate-100">
                      Altos Technologies, Infopark Kochi
                    </dd>
                  </div>
                  <div className="flex items-start justify-between gap-4 py-3.5">
                    <dt className="text-slate-400">Education</dt>
                    <dd className="text-right font-medium text-slate-100">
                      MCA &middot; University of Kerala
                    </dd>
                  </div>
                  <div className="flex items-start justify-between gap-4 py-3.5">
                    <dt className="text-slate-400">Location</dt>
                    <dd className="text-right font-medium text-slate-100">
                      Kottarakkara, Kollam, India
                    </dd>
                  </div>
                  <div className="flex items-start justify-between gap-4 py-3.5">
                    <dt className="text-slate-400">Languages</dt>
                    <dd className="text-right font-medium text-slate-100">
                      English, Malayalam
                    </dd>
                  </div>
                </dl>

                <div className="grid grid-cols-2 gap-3 border-t border-slate-800 bg-slate-950/40 p-5">
                  <div className="rounded-xl border border-slate-800/80 bg-[#111827] p-3">
                    <p className="text-[11px] font-medium uppercase tracking-wider text-slate-400">
                      Core Focus
                    </p>
                    <p className="mt-1 text-xs font-medium text-slate-100">
                      Django MVC, MySQL &amp; AI/ML
                    </p>
                  </div>
                  <div className="rounded-xl border border-slate-800/80 bg-[#111827] p-3">
                    <p className="text-[11px] font-medium uppercase tracking-wider text-slate-400">
                      Curriculum Vitae
                    </p>
                    <a
                      href={`${basePath}/A_K_Anish_John_CV.pdf`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-emerald-400 hover:underline"
                    >
                      <span>View CV (PDF)</span>
                      <ArrowUpRightIcon className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="scroll-mt-20 py-20">
          <div className="mx-auto max-w-[800px] px-6 text-center sm:px-8">
            <h2 className="gradient-text mb-10 text-3xl font-bold tracking-tight sm:text-[2.5rem]">
              About Me
            </h2>

            <p className="text-sm font-semibold uppercase tracking-[2px] text-emerald-400">
              Who I Am
            </p>

            <div className="mt-5 space-y-5 text-base leading-[1.8] text-slate-400 sm:text-lg">
              {PROFILE.aboutParagraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-12 grid grid-cols-1 gap-8 border-t border-slate-800 pt-10 sm:grid-cols-3">
              {PROFILE.stats.map((stat) => (
                <div key={stat.label}>
                  <p className="text-4xl font-bold text-amber-400">
                    {stat.value}
                  </p>
                  <p className="mt-2 text-xs font-medium uppercase tracking-wider text-slate-400">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Skills Section */}
        <section id="skills" className="scroll-mt-20 py-20">
          <div className="mx-auto max-w-[1200px] px-6 sm:px-8">
            <h2 className="gradient-text mb-12 text-center text-3xl font-bold tracking-tight sm:text-[2.5rem]">
              Skills &amp; Expertise
            </h2>

            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
              {SKILL_CARDS.map((skill) => (
                <div
                  key={skill.name}
                  className="group flex flex-col items-center justify-center rounded-[15px] border border-slate-800/80 bg-[#111827] px-4 py-7 text-center transition-all duration-300 hover:-translate-y-2.5 hover:border-emerald-400 hover:bg-slate-800/60 hover:shadow-[0_10px_30px_rgba(16,185,129,0.15)]"
                >
                  {renderSkillIcon(
                    skill.icon,
                    "h-10 w-10 text-slate-400 transition-all duration-300 group-hover:scale-110 group-hover:text-emerald-400"
                  )}
                  <span className="mt-4 text-sm font-medium text-slate-100">
                    {skill.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* What I Do / Services Section */}
        <section id="services" className="scroll-mt-20 py-20">
          <div className="mx-auto max-w-[1200px] px-6 sm:px-8">
            <h2 className="gradient-text mb-12 text-center text-3xl font-bold tracking-tight sm:text-[2.5rem]">
              What I Do
            </h2>

            <div className="grid gap-6 md:grid-cols-3">
              {SERVICES.map((service) => (
                <div
                  key={service.title}
                  className="group relative overflow-hidden rounded-[20px] border border-slate-800 bg-[#111827] px-7 py-10 text-center transition-all duration-300 hover:-translate-y-2.5 hover:border-emerald-400"
                >
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-emerald-500/5 to-amber-500/5 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                  <div className="relative z-10 flex flex-col items-center">
                    {renderSkillIcon(
                      service.icon,
                      "h-12 w-12 text-emerald-500 transition-all duration-300 group-hover:scale-110 group-hover:text-amber-400"
                    )}
                    <h3 className="mt-5 text-xl font-semibold text-slate-50">
                      {service.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-slate-400">
                      {service.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Projects Section */}
        <section id="projects" className="scroll-mt-20 py-20">
          <div className="mx-auto max-w-[1200px] px-6 sm:px-8">
            <h2 className="gradient-text mb-12 text-center text-3xl font-bold tracking-tight sm:text-[2.5rem]">
              Featured Projects
            </h2>

            <div className="grid gap-6 md:grid-cols-2">
              {PROJECTS.map((project) => (
                <article
                  key={project.title}
                  className="group flex h-full flex-col justify-between rounded-[20px] border border-slate-800 bg-[#111827] p-7 transition-all duration-300 hover:-translate-y-2.5 hover:border-emerald-400 hover:shadow-[0_14px_35px_rgba(0,0,0,0.6)]"
                >
                  <div>
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h3 className="text-xl font-semibold text-slate-50">
                          {project.title}
                        </h3>
                        <p className="mt-1 text-xs font-medium text-emerald-400">
                          {project.subtitle}
                        </p>
                      </div>
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`View ${project.title} on GitHub`}
                        className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-slate-800 bg-slate-900/70 text-slate-400 transition-colors group-hover:border-emerald-400 group-hover:text-emerald-400"
                      >
                        <ArrowUpRightIcon className="h-4 w-4" />
                      </a>
                    </div>

                    <p className="mt-4 text-sm leading-relaxed text-slate-400">
                      {project.description}
                    </p>

                    <ul className="mt-4 space-y-1.5 text-sm text-slate-400">
                      {project.highlights.map((item) => (
                        <li key={item} className="flex gap-2">
                          <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-amber-400" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-slate-800 pt-4">
                    <div className="flex flex-wrap gap-2">
                      {project.tech.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-300"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center gap-4">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-400 transition-colors hover:text-emerald-300"
                        >
                          <span>Live Demo</span>
                          <ArrowUpRightIcon className="h-3.5 w-3.5" />
                        </a>
                      )}
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-200 transition-colors hover:text-emerald-400"
                      >
                        <GitHubIcon className="h-4 w-4" />
                        <span>Code</span>
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <div className="mt-12 text-center">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-full border-2 border-emerald-400 px-8 py-3 text-sm font-semibold text-emerald-400 transition-all duration-300 hover:-translate-y-0.5 hover:bg-emerald-400/10"
              >
                View All Projects on GitHub
              </a>
            </div>
          </div>
        </section>

        {/* Experience & Education Timeline */}
        <section id="experience" className="scroll-mt-20 py-20">
          <div className="mx-auto max-w-[800px] px-6 sm:px-8">
            <h2 className="gradient-text mb-12 text-center text-3xl font-bold tracking-tight sm:text-[2.5rem]">
              Experience &amp; Education
            </h2>

            <div className="relative space-y-6 before:absolute before:top-0 before:bottom-0 before:left-5 before:w-0.5 before:bg-slate-800 md:before:left-1/2 md:before:-translate-x-1/2">
              {EXPERIENCE.map((item) => (
                <article
                  key={`${item.company}-${item.period}`}
                  className="relative z-10 ml-10 rounded-[15px] border border-slate-800 bg-[#111827] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-emerald-400 md:ml-0"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
                      {item.period}
                    </span>
                    {item.current && (
                      <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-xs font-medium text-emerald-300">
                        Current
                      </span>
                    )}
                  </div>
                  <h3 className="mt-2 text-lg font-semibold text-slate-50">
                    {item.role}
                  </h3>
                  <p className="mt-0.5 text-sm italic text-slate-400">
                    {item.company} &middot; {item.location}
                  </p>
                  <ul className="mt-3 space-y-1.5 text-sm leading-relaxed text-slate-400">
                    {item.bullets.map((bullet) => (
                      <li key={bullet} className="flex gap-2">
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-emerald-400" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}

              {EDUCATION.map((edu) => (
                <article
                  key={edu.degree}
                  className="relative z-10 ml-10 rounded-[15px] border border-slate-800 bg-[#111827] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-amber-400 md:ml-0"
                >
                  <span className="text-xs font-semibold uppercase tracking-wider text-amber-400">
                    {edu.period} &middot; Education
                  </span>
                  <h3 className="mt-2 text-lg font-semibold text-slate-50">
                    {edu.degree}
                  </h3>
                  <p className="mt-0.5 text-sm italic text-slate-400">
                    {edu.institution} &middot; {edu.location} ({edu.university})
                  </p>
                </article>
              ))}
            </div>

            {/* Certifications */}
            <div className="mt-12">
              <h3 className="mb-5 text-center text-sm font-semibold uppercase tracking-[2px] text-emerald-400">
                Certifications
              </h3>
              <div className="grid gap-4 sm:grid-cols-3">
                {CERTIFICATIONS.map((cert) => (
                  <div
                    key={cert.title}
                    className="rounded-[15px] border border-slate-800 bg-[#111827] p-4 transition-all duration-300 hover:-translate-y-1 hover:border-emerald-400"
                  >
                    <p className="text-xs font-semibold uppercase tracking-wider text-amber-400">
                      {cert.date}
                    </p>
                    <p className="mt-1.5 text-sm font-medium text-slate-100">
                      {cert.title}
                    </p>
                    <p className="mt-1 text-xs text-slate-400">{cert.issuer}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <ContactSection />
      </main>

      {/* Deep Slate Footer */}
      <footer className="border-t border-slate-800/80 bg-[#060910] py-10">
        <div className="mx-auto flex max-w-[1200px] flex-col items-center gap-4 px-6 text-center sm:px-8">
          <div className="flex items-center gap-5">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="text-slate-400 transition-all duration-300 hover:-translate-y-1 hover:text-emerald-400"
            >
              <GitHubIcon className="h-5 w-5" />
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="text-slate-400 transition-all duration-300 hover:-translate-y-1 hover:text-emerald-400"
            >
              <LinkedInIcon className="h-5 w-5" />
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              aria-label="Email"
              className="text-slate-400 transition-all duration-300 hover:-translate-y-1 hover:text-emerald-400"
            >
              <MailIcon className="h-5 w-5" />
            </a>
          </div>

          <p className="text-xs text-slate-400">
            &copy; 2026 {PROFILE.name}. All rights reserved.
          </p>
          <p className="text-xs text-slate-400">
            Crafted with{" "}
            <span className="font-mono text-emerald-400" aria-hidden="true">
              &lt;/&gt;
            </span>{" "}
            &amp; Curiosity.
          </p>
        </div>
      </footer>
    </div>
  );
}
