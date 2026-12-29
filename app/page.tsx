import { ContactSection } from "@/components/ContactSection";
import {
  ArrowUpRightIcon,
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
  MapPinIcon,
} from "@/components/Icons";
import { Navbar } from "@/components/Navbar";
import {
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCE,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
} from "@/data/portfolio";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      <main className="mx-auto w-full max-w-5xl flex-1 px-6">
        {/* Hero & About Me */}
        <section
          id="about"
          className="scroll-mt-20 border-b border-zinc-200/80 py-20 sm:py-28"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50/80 px-3 py-1 text-xs font-medium text-emerald-800">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-600" />
            <span>{PROFILE.availability}</span>
          </div>

          <h1 className="mt-6 text-4xl font-semibold tracking-tight text-zinc-950 sm:text-5xl">
            {PROFILE.name}
          </h1>
          <p className="mt-3 font-mono text-sm text-zinc-600 sm:text-base">
            {PROFILE.headline} &mdash; {PROFILE.tagline}
          </p>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-zinc-600 sm:text-lg">
            {PROFILE.summary}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="inline-flex items-center justify-center rounded-lg bg-zinc-900 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-zinc-800"
            >
              View Projects
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center rounded-lg border border-zinc-200 bg-white px-5 py-2.5 text-sm font-medium text-zinc-800 transition-colors hover:border-zinc-300 hover:bg-zinc-50"
            >
              Get in Touch
            </a>

            <div className="ml-0 flex items-center gap-2 sm:ml-3">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-600 transition-colors hover:border-zinc-300 hover:text-zinc-950"
              >
                <GitHubIcon className="h-4 w-4" />
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-600 transition-colors hover:border-zinc-300 hover:text-zinc-950"
              >
                <LinkedInIcon className="h-4 w-4" />
              </a>
              <a
                href={`mailto:${PROFILE.email}`}
                aria-label="Send email"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-600 transition-colors hover:border-zinc-300 hover:text-zinc-950"
              >
                <MailIcon className="h-4 w-4" />
              </a>
            </div>
          </div>

          <dl className="mt-12 grid grid-cols-1 gap-4 border-t border-zinc-200/80 pt-8 sm:grid-cols-3">
            <div>
              <dt className="font-mono text-xs uppercase tracking-wider text-zinc-400">
                Current Role
              </dt>
              <dd className="mt-1 text-sm font-medium text-zinc-800">
                Python Developer (Trainee) &middot; Altos Technologies
              </dd>
            </div>
            <div>
              <dt className="font-mono text-xs uppercase tracking-wider text-zinc-400">
                Education
              </dt>
              <dd className="mt-1 text-sm font-medium text-zinc-800">
                MCA &middot; University of Kerala
              </dd>
            </div>
            <div>
              <dt className="font-mono text-xs uppercase tracking-wider text-zinc-400">
                Location &amp; Languages
              </dt>
              <dd className="mt-1 flex items-center gap-1.5 text-sm font-medium text-zinc-800">
                <MapPinIcon className="h-3.5 w-3.5 text-zinc-400" />
                <span>
                  Kollam, India &middot; {PROFILE.languages.join(", ")}
                </span>
              </dd>
            </div>
          </dl>
        </section>

        {/* Projects Showcase */}
        <section
          id="projects"
          className="scroll-mt-20 border-b border-zinc-200/80 py-20"
        >
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono text-xs font-medium uppercase tracking-widest text-emerald-700">
                02 / Projects
              </p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-zinc-950 sm:text-3xl">
                Selected Work
              </h2>
            </div>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-zinc-600 transition-colors hover:text-zinc-950"
            >
              <span>All repositories on GitHub</span>
              <ArrowUpRightIcon className="h-4 w-4" />
            </a>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {PROJECTS.map((project) => (
              <article
                key={project.title}
                className="group flex flex-col justify-between rounded-2xl border border-zinc-200 bg-white p-6 shadow-xs transition-all hover:border-zinc-300 hover:shadow-sm"
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="text-lg font-semibold text-zinc-950">
                        {project.title}
                      </h3>
                      <p className="mt-0.5 text-xs font-medium text-zinc-500">
                        {project.subtitle}
                      </p>
                    </div>
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View ${project.title} on GitHub`}
                      className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-zinc-200 text-zinc-500 transition-colors group-hover:border-zinc-300 group-hover:text-zinc-950"
                    >
                      <ArrowUpRightIcon className="h-4 w-4" />
                    </a>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-zinc-600">
                    {project.description}
                  </p>

                  <ul className="mt-4 space-y-1.5 text-sm text-zinc-600">
                    {project.highlights.map((item) => (
                      <li key={item} className="flex gap-2">
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-zinc-400" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex flex-wrap gap-1.5 border-t border-zinc-100 pt-4">
                  {project.tech.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md bg-zinc-100 px-2.5 py-1 font-mono text-xs text-zinc-700"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Experience & Education Timeline */}
        <section
          id="experience"
          className="scroll-mt-20 border-b border-zinc-200/80 py-20"
        >
          <div className="mb-12">
            <p className="font-mono text-xs font-medium uppercase tracking-widest text-emerald-700">
              03 / Background
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-zinc-950 sm:text-3xl">
              Experience &amp; Education
            </h2>
          </div>

          <div className="grid gap-12 lg:grid-cols-2">
            {/* Experience */}
            <div>
              <h3 className="mb-6 font-mono text-xs font-semibold uppercase tracking-wider text-zinc-500">
                Professional Experience
              </h3>
              <div className="space-y-8 border-l border-zinc-200 pl-6">
                {EXPERIENCE.map((item) => (
                  <div key={`${item.company}-${item.period}`} className="relative">
                    <span
                      className={`absolute -left-[29px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-[#fafaf9] ${
                        item.current ? "bg-emerald-600" : "bg-zinc-400"
                      }`}
                    />
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h4 className="text-base font-semibold text-zinc-950">
                        {item.role}
                      </h4>
                      <span className="font-mono text-xs text-zinc-500">
                        {item.period}
                      </span>
                    </div>
                    <p className="mt-0.5 text-sm font-medium text-zinc-600">
                      {item.company} &middot; {item.location}
                    </p>
                    <ul className="mt-3 space-y-1.5 text-sm leading-relaxed text-zinc-600">
                      {item.bullets.map((bullet) => (
                        <li key={bullet} className="flex gap-2">
                          <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-zinc-400" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            {/* Education & Certifications */}
            <div className="space-y-12">
              <div>
                <h3 className="mb-6 font-mono text-xs font-semibold uppercase tracking-wider text-zinc-500">
                  Education
                </h3>
                <div className="space-y-7 border-l border-zinc-200 pl-6">
                  {EDUCATION.map((edu) => (
                    <div key={edu.degree} className="relative">
                      <span className="absolute -left-[29px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-[#fafaf9] bg-zinc-400" />
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h4 className="text-base font-semibold text-zinc-950">
                          {edu.degree}
                        </h4>
                        <span className="font-mono text-xs text-zinc-500">
                          {edu.period}
                        </span>
                      </div>
                      <p className="mt-0.5 text-sm font-medium text-zinc-600">
                        {edu.institution} &middot; {edu.location}
                      </p>
                      <p className="mt-0.5 text-xs text-zinc-500">
                        {edu.university}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="mb-5 font-mono text-xs font-semibold uppercase tracking-wider text-zinc-500">
                  Certifications
                </h3>
                <div className="space-y-3">
                  {CERTIFICATIONS.map((cert) => (
                    <div
                      key={cert.title}
                      className="flex items-start justify-between gap-4 rounded-xl border border-zinc-200 bg-white px-4 py-3"
                    >
                      <div>
                        <p className="text-sm font-medium text-zinc-900">
                          {cert.title}
                        </p>
                        <p className="mt-0.5 text-xs text-zinc-500">
                          {cert.issuer}
                        </p>
                      </div>
                      <span className="shrink-0 font-mono text-xs text-zinc-500">
                        {cert.date}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Skills & Tech Stack */}
        <section
          id="skills"
          className="scroll-mt-20 border-b border-zinc-200/80 py-20"
        >
          <div className="mb-10">
            <p className="font-mono text-xs font-medium uppercase tracking-widest text-emerald-700">
              04 / Capabilities
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-zinc-950 sm:text-3xl">
              Skills &amp; Tech Stack
            </h2>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            {SKILL_GROUPS.map((group) => (
              <div
                key={group.category}
                className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-xs"
              >
                <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-zinc-500">
                  {group.category}
                </h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-1.5 text-sm font-medium text-zinc-800"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Contact */}
        <ContactSection />
      </main>

      <footer className="border-t border-zinc-200/80 bg-white/60 py-8">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 px-6 text-xs text-zinc-500 sm:flex-row">
          <p>
            &copy; 2026 {PROFILE.name}. All rights reserved.
          </p>
          <p className="font-mono">Built with Next.js &amp; Tailwind CSS</p>
        </div>
      </footer>
    </div>
  );
}
