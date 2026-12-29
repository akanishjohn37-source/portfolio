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
  return (
    <div className="flex min-h-screen flex-col bg-[#0a0a0a] text-white">
      <Navbar />

      <main className="flex-1">
        {/* Hero Section */}
        <section
          id="hero"
          className="relative flex min-h-screen items-center overflow-hidden pt-20"
        >
          <div className="mx-auto grid w-full max-w-[1200px] items-center gap-12 px-6 py-16 sm:px-8 lg:grid-cols-2">
            <div className="relative z-10 max-w-[600px]">
              <p className="text-sm font-semibold uppercase tracking-[2px] text-[#00d2ff] sm:text-base">
                HELLO, I&apos;M
              </p>

              <h1 className="mt-3 text-5xl leading-[1.1] font-extrabold uppercase tracking-tight sm:text-[4.25rem]">
                <span className="block text-white">{PROFILE.firstName}</span>
                <span className="gradient-text block">{PROFILE.lastName}</span>
              </h1>

              <h2 className="mt-4 text-lg font-medium text-[#a0a0a0] sm:text-2xl">
                {PROFILE.headline}
              </h2>

              <p className="mt-5 text-base leading-relaxed text-[#a0a0a0]">
                {PROFILE.shortBio}
              </p>

              {/* Circular Social Buttons */}
              <div className="mt-7 flex items-center gap-3.5">
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile"
                  className="inline-flex h-[45px] w-[45px] items-center justify-center rounded-full border border-white/10 bg-white/5 text-white transition-all duration-300 hover:-translate-y-1 hover:border-[#00d2ff] hover:bg-[#00d2ff] hover:text-[#0a0a0a]"
                >
                  <GitHubIcon className="h-5 w-5" />
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                  className="inline-flex h-[45px] w-[45px] items-center justify-center rounded-full border border-white/10 bg-white/5 text-white transition-all duration-300 hover:-translate-y-1 hover:border-[#00d2ff] hover:bg-[#00d2ff] hover:text-[#0a0a0a]"
                >
                  <LinkedInIcon className="h-5 w-5" />
                </a>
                <a
                  href={`mailto:${PROFILE.email}`}
                  aria-label="Send email"
                  className="inline-flex h-[45px] w-[45px] items-center justify-center rounded-full border border-white/10 bg-white/5 text-white transition-all duration-300 hover:-translate-y-1 hover:border-[#00d2ff] hover:bg-[#00d2ff] hover:text-[#0a0a0a]"
                >
                  <MailIcon className="h-5 w-5" />
                </a>
                <a
                  href={`tel:${PROFILE.phone.replace(/\s+/g, "")}`}
                  aria-label="Call phone"
                  className="inline-flex h-[45px] w-[45px] items-center justify-center rounded-full border border-white/10 bg-white/5 text-white transition-all duration-300 hover:-translate-y-1 hover:border-[#00d2ff] hover:bg-[#00d2ff] hover:text-[#0a0a0a]"
                >
                  <PhoneIcon className="h-5 w-5" />
                </a>
              </div>

              {/* Pill CTA Buttons */}
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#projects"
                  className="gradient-bg inline-flex items-center justify-center rounded-full px-7 py-3 text-sm font-semibold text-white shadow-[0_4px_15px_rgba(0,210,255,0.3)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_8px_25px_rgba(0,210,255,0.45)]"
                >
                  View My Work
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center justify-center rounded-full border-2 border-[#00d2ff] px-7 py-2.5 text-sm font-semibold text-[#00d2ff] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#00d2ff]/10"
                >
                  Contact Me
                </a>
              </div>
            </div>

            {/* Ambient Glow Orbs */}
            <div
              className="pointer-events-none relative hidden h-[420px] items-center justify-center lg:flex"
              aria-hidden="true"
            >
              <div className="animate-orb-pulse absolute h-[380px] w-[380px] rounded-full bg-gradient-to-br from-[#00d2ff]/40 to-[#3a7bd5]/35 blur-[80px]" />
              <div className="animate-orb-float absolute right-10 bottom-10 h-[280px] w-[280px] rounded-full bg-[#7f00ff]/35 blur-[65px]" />
            </div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="scroll-mt-20 py-20">
          <div className="mx-auto max-w-[800px] px-6 text-center sm:px-8">
            <h2 className="gradient-text mb-10 text-3xl font-bold tracking-tight sm:text-[2.5rem]">
              About Me
            </h2>

            <p className="text-sm font-semibold uppercase tracking-[2px] text-[#00d2ff]">
              Who I Am
            </p>

            <div className="mt-5 space-y-5 text-base leading-[1.8] text-[#a0a0a0] sm:text-lg">
              {PROFILE.aboutParagraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-12 grid grid-cols-1 gap-8 border-t border-white/10 pt-10 sm:grid-cols-3">
              {PROFILE.stats.map((stat) => (
                <div key={stat.label}>
                  <p className="text-4xl font-bold text-[#7f00ff]">
                    {stat.value}
                  </p>
                  <p className="mt-2 text-xs font-medium uppercase tracking-wider text-[#a0a0a0]">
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
                  className="group flex flex-col items-center justify-center rounded-[15px] border border-white/5 bg-[#111111] px-4 py-7 text-center transition-all duration-300 hover:-translate-y-2.5 hover:border-[#00d2ff] hover:bg-white/[0.03] hover:shadow-[0_10px_30px_rgba(0,210,255,0.15)]"
                >
                  {renderSkillIcon(
                    skill.icon,
                    "h-10 w-10 text-[#a0a0a0] transition-all duration-300 group-hover:scale-110 group-hover:text-[#00d2ff]"
                  )}
                  <span className="mt-4 text-sm font-medium text-white">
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
                  className="group relative overflow-hidden rounded-[20px] border border-white/10 bg-[#111111] px-7 py-10 text-center transition-all duration-300 hover:-translate-y-2.5 hover:border-[#00d2ff]"
                >
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#00d2ff]/5 to-[#7f00ff]/5 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                  <div className="relative z-10 flex flex-col items-center">
                    {renderSkillIcon(
                      service.icon,
                      "h-12 w-12 text-[#3a7bd5] transition-all duration-300 group-hover:scale-110 group-hover:text-[#00d2ff]"
                    )}
                    <h3 className="mt-5 text-xl font-semibold text-white">
                      {service.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#a0a0a0]">
                      {service.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Experience & Education Timeline */}
        <section id="experience" className="scroll-mt-20 py-20">
          <div className="mx-auto max-w-[800px] px-6 sm:px-8">
            <h2 className="gradient-text mb-12 text-center text-3xl font-bold tracking-tight sm:text-[2.5rem]">
              Experience &amp; Education
            </h2>

            <div className="relative space-y-6 before:absolute before:top-0 before:bottom-0 before:left-5 before:w-0.5 before:bg-white/10 md:before:left-1/2 md:before:-translate-x-1/2">
              {EXPERIENCE.map((item) => (
                <article
                  key={`${item.company}-${item.period}`}
                  className="relative z-10 ml-10 rounded-[15px] border border-white/10 bg-[#111111] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#00d2ff] md:ml-0"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#00d2ff]">
                      {item.period}
                    </span>
                    {item.current && (
                      <span className="rounded-full bg-[#00d2ff]/10 px-2.5 py-0.5 text-xs font-medium text-[#00d2ff]">
                        Current
                      </span>
                    )}
                  </div>
                  <h3 className="mt-2 text-lg font-semibold text-white">
                    {item.role}
                  </h3>
                  <p className="mt-0.5 text-sm italic text-[#a0a0a0]">
                    {item.company} &middot; {item.location}
                  </p>
                  <ul className="mt-3 space-y-1.5 text-sm leading-relaxed text-[#a0a0a0]">
                    {item.bullets.map((bullet) => (
                      <li key={bullet} className="flex gap-2">
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#00d2ff]" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}

              {EDUCATION.map((edu) => (
                <article
                  key={edu.degree}
                  className="relative z-10 ml-10 rounded-[15px] border border-white/10 bg-[#111111] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#7f00ff] md:ml-0"
                >
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#7f00ff]">
                    {edu.period} &middot; Education
                  </span>
                  <h3 className="mt-2 text-lg font-semibold text-white">
                    {edu.degree}
                  </h3>
                  <p className="mt-0.5 text-sm italic text-[#a0a0a0]">
                    {edu.institution} &middot; {edu.location} ({edu.university})
                  </p>
                </article>
              ))}
            </div>

            {/* Certifications */}
            <div className="mt-12">
              <h3 className="mb-5 text-center text-sm font-semibold uppercase tracking-[2px] text-[#00d2ff]">
                Certifications
              </h3>
              <div className="grid gap-4 sm:grid-cols-3">
                {CERTIFICATIONS.map((cert) => (
                  <div
                    key={cert.title}
                    className="rounded-[15px] border border-white/10 bg-[#111111] p-4 transition-all duration-300 hover:-translate-y-1 hover:border-[#00d2ff]"
                  >
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#7f00ff]">
                      {cert.date}
                    </p>
                    <p className="mt-1.5 text-sm font-medium text-white">
                      {cert.title}
                    </p>
                    <p className="mt-1 text-xs text-[#a0a0a0]">{cert.issuer}</p>
                  </div>
                ))}
              </div>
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
                  className="group flex h-full flex-col justify-between rounded-[20px] border border-white/10 bg-[#111111] p-7 transition-all duration-300 hover:-translate-y-2.5 hover:border-[#00d2ff] hover:shadow-[0_14px_35px_rgba(0,0,0,0.6)]"
                >
                  <div>
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h3 className="text-xl font-semibold text-white">
                          {project.title}
                        </h3>
                        <p className="mt-1 text-xs font-medium text-[#00d2ff]">
                          {project.subtitle}
                        </p>
                      </div>
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`View ${project.title} on GitHub`}
                        className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/5 text-[#a0a0a0] transition-colors group-hover:border-[#00d2ff] group-hover:text-[#00d2ff]"
                      >
                        <ArrowUpRightIcon className="h-4 w-4" />
                      </a>
                    </div>

                    <p className="mt-4 text-sm leading-relaxed text-[#a0a0a0]">
                      {project.description}
                    </p>

                    <ul className="mt-4 space-y-1.5 text-sm text-[#a0a0a0]">
                      {project.highlights.map((item) => (
                        <li key={item} className="flex gap-2">
                          <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#7f00ff]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-4">
                    <div className="flex flex-wrap gap-2">
                      {project.tech.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full bg-[#00d2ff]/10 px-3 py-1 text-xs font-medium text-[#00d2ff]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-white transition-colors hover:text-[#00d2ff]"
                    >
                      <GitHubIcon className="h-4 w-4" />
                      <span>Code</span>
                    </a>
                  </div>
                </article>
              ))}
            </div>

            <div className="mt-12 text-center">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-full border-2 border-[#00d2ff] px-8 py-3 text-sm font-semibold text-[#00d2ff] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#00d2ff]/10"
              >
                View All Projects on GitHub
              </a>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <ContactSection />
      </main>

      {/* Pure Black Footer */}
      <footer className="border-t border-white/10 bg-black py-10">
        <div className="mx-auto flex max-w-[1200px] flex-col items-center gap-4 px-6 text-center sm:px-8">
          <div className="flex items-center gap-5">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="text-[#a0a0a0] transition-all duration-300 hover:-translate-y-1 hover:text-[#00d2ff]"
            >
              <GitHubIcon className="h-5 w-5" />
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="text-[#a0a0a0] transition-all duration-300 hover:-translate-y-1 hover:text-[#00d2ff]"
            >
              <LinkedInIcon className="h-5 w-5" />
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              aria-label="Email"
              className="text-[#a0a0a0] transition-all duration-300 hover:-translate-y-1 hover:text-[#00d2ff]"
            >
              <MailIcon className="h-5 w-5" />
            </a>
          </div>

          <p className="text-xs text-[#a0a0a0]">
            &copy; 2026 {PROFILE.name}. All rights reserved.
          </p>
          <p className="text-xs text-[#a0a0a0]">
            Made with{" "}
            <span className="animate-heart text-[#ff4757]" aria-label="love">
              &#9829;
            </span>{" "}
            and Code.
          </p>
        </div>
      </footer>
    </div>
  );
}
