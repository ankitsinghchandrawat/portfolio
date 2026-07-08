import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, ArrowUpRight } from "lucide-react";
import { SectionHeading } from "../ui/SectionHeading";
import { Reveal } from "../ui/Reveal";
import { projects } from "../../data/content";
import { GithubIcon } from "../ui/BrandIcons";

function ProjectCard({ project, index }: { project: (typeof projects)[number]; index: number }) {
  const [open, setOpen] = useState(index === 0);

  return (
    <Reveal delay={index * 0.08}>
      <div className="card overflow-hidden">
        <div className="p-6 md:p-8">
          <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
            <div>
              <p className="eyebrow mb-2">{project.tag} · {project.year}</p>
              <h3 className="font-display text-2xl font-semibold text-ink">{project.name}</h3>
            </div>
            <div className="flex gap-2">
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-ghost text-xs py-1.5 px-3"
                >
                  <GithubIcon size={14} /> Code
                </a>
              )}
              {project.live && (
                <a href={project.live} target="_blank" rel="noreferrer" className="btn-primary text-xs py-1.5 px-3">
                  Live <ArrowUpRight size={13} />
                </a>
              )}
            </div>
          </div>

          <p className="text-muted leading-relaxed mb-5">{project.summary}</p>

          <div className="flex flex-wrap gap-2 mb-5">
            {project.stack.map((s) => (
              <span key={s} className="chip">{s}</span>
            ))}
          </div>

          <button
            onClick={() => setOpen((o) => !o)}
            className="flex items-center gap-1.5 text-sm font-medium text-signal"
          >
            {open ? "Hide case study" : "Read case study"}
            <motion.span animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.2 }}>
              <ChevronDown size={15} />
            </motion.span>
          </button>

          <AnimatePresence initial={false}>
            {open && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="overflow-hidden"
              >
                <div className="pt-6 grid md:grid-cols-2 gap-8">
                  <div>
                    <h4 className="text-xs font-mono uppercase tracking-wider text-faint mb-2">Problem</h4>
                    <p className="text-sm text-muted leading-relaxed mb-5">{project.problem}</p>
                    <h4 className="text-xs font-mono uppercase tracking-wider text-faint mb-2">Solution</h4>
                    <p className="text-sm text-muted leading-relaxed mb-5">{project.solution}</p>
                    <h4 className="text-xs font-mono uppercase tracking-wider text-faint mb-2">My contribution</h4>
                    <p className="text-sm text-muted leading-relaxed">{project.contribution}</p>
                  </div>
                  <div>
                    <h4 className="text-xs font-mono uppercase tracking-wider text-faint mb-2">Key features</h4>
                    <ul className="space-y-1.5 mb-5">
                      {project.features.map((f) => (
                        <li key={f} className="text-sm text-muted flex gap-2 leading-relaxed">
                          <span className="text-accent">▸</span>
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                    <h4 className="text-xs font-mono uppercase tracking-wider text-faint mb-2">Results</h4>
                    <ul className="space-y-1.5">
                      {project.results.map((r) => (
                        <li key={r} className="text-sm text-signal flex gap-2 leading-relaxed">
                          <span>✓</span>
                          <span>{r}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </Reveal>
  );
}

export function Projects() {
  return (
    <section id="projects" className="section">
      <div className="wrap container-px">
        <SectionHeading
          eyebrow="Selected work"
          title="Projects worth a closer look"
          description="Two builds that reflect how I actually work: one shipped as a team-led academic platform, one shipped in a single hackathon sprint."
        />
        <div className="space-y-6">
          {projects.map((project, i) => (
            <ProjectCard key={project.slug} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
