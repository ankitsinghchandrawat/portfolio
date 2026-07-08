import { SectionHeading } from "../ui/SectionHeading";
import { Reveal } from "../ui/Reveal";
import { skillGroups } from "../../data/content";

export function Skills() {
  return (
    <section id="skills" className="section">
      <div className="wrap container-px">
        <SectionHeading
          eyebrow="Skills"
          title="The stack I reach for"
          description="Grouped by what each tool is actually for, not a proficiency percentage bar — those never mean much anyway."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {skillGroups.map((group, i) => (
            <Reveal key={group.label} delay={(i % 3) * 0.08}>
              <div className="card p-6 h-full transition-colors">
                <h3 className="font-display font-semibold text-ink mb-4">{group.label}</h3>
                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span key={skill} className="chip">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
