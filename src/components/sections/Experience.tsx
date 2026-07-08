import { SectionHeading } from "../ui/SectionHeading";
import { Reveal } from "../ui/Reveal";
import { experience } from "../../data/content";

export function Experience() {
  return (
    <section id="experience" className="section">
      <div className="wrap container-px">
        <SectionHeading
          eyebrow="Experience"
          title="Where I've put in the work"
          description="Internship, campus leadership and an entrepreneurial detour — in the order it happened."
        />

        <div className="relative pl-8 md:pl-10">
          <div
            className="absolute left-[7px] md:left-[9px] top-1 bottom-1 w-px"
            style={{ background: "var(--border)" }}
          />
          <div className="space-y-12">
            {experience.map((item, i) => (
              <Reveal key={item.role + item.org} delay={i * 0.06} className="relative">
                <span
                  className="absolute -left-8 md:-left-10 top-1.5 w-3.5 h-3.5 rounded-full border-2"
                  style={{ background: "var(--bg)", borderColor: "var(--accent)" }}
                />
                <p className="font-mono text-xs text-faint mb-1.5">{item.period}</p>
                <h3 className="font-display text-lg font-semibold text-ink">{item.role}</h3>
                <p className="text-sm text-signal mb-3">
                  {item.org} · {item.location}
                </p>
                <ul className="space-y-1.5">
                  {item.points.map((point) => (
                    <li key={point} className="text-sm text-muted leading-relaxed flex gap-2">
                      <span className="text-faint">—</span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
