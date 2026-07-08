import { SectionHeading } from "../ui/SectionHeading";
import { Reveal } from "../ui/Reveal";
import { profile } from "../../data/content";
import profileImg from "../../assets/profile.jpg";
import { CheckCircle2 } from "lucide-react";

export function About() {
  return (
    <section id="about" className="section">
      <div className="wrap container-px">
        <SectionHeading eyebrow="About" title="A backend engineer who likes finishing things." />

        <div className="grid md:grid-cols-[280px_1fr] gap-12 items-start">
          <Reveal>
            <div className="relative w-full max-w-[280px]">
              <div
                className="absolute -inset-3 rounded-2xl opacity-60"
                style={{ background: "linear-gradient(135deg, var(--accent-soft), var(--signal-soft))" }}
              />
              <img
                src={profileImg}
                alt={profile.name}
                className="relative rounded-2xl w-full aspect-[4/5] object-cover border"
                style={{ borderColor: "var(--border)" }}
              />
            </div>
          </Reveal>

          <div className="space-y-5">
            {profile.bio.map((para, i) => (
              <Reveal key={i} delay={i * 0.08}>
                <p className="text-muted leading-relaxed">{para}</p>
              </Reveal>
            ))}

            <Reveal delay={0.3} className="pt-4 grid sm:grid-cols-2 gap-3">
              {profile.focusAreas.map((item) => (
                <div key={item} className="flex items-start gap-2.5 text-sm text-ink">
                  <CheckCircle2 size={16} className="text-signal mt-0.5 shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
