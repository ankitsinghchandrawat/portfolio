import { GraduationCap } from "lucide-react";
import { SectionHeading } from "../ui/SectionHeading";
import { Reveal } from "../ui/Reveal";
import { education } from "../../data/content";

export function Education() {
  return (
    <section id="education" className="section">
      <div className="wrap container-px">
        <SectionHeading eyebrow="Education" title="Academic background" />

        <div className="grid md:grid-cols-3 gap-5">
          {education.map((item, i) => (
            <Reveal key={item.degree} delay={i * 0.08}>
              <div className="card p-6 h-full">
                <GraduationCap size={22} className="text-accent mb-4" />
                <p className="font-mono text-xs text-faint mb-2">{item.period}</p>
                <h3 className="font-display font-semibold text-ink leading-snug mb-1.5">{item.degree}</h3>
                <p className="text-sm text-muted mb-3">{item.school}</p>
                <p className="text-sm text-signal font-medium">{item.detail}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
