import { useState } from "react";
import { Mail, Phone, MapPin, ArrowUpRight } from "lucide-react";
import { SectionHeading } from "../ui/SectionHeading";
import { Reveal } from "../ui/Reveal";
import { profile } from "../../data/content";
import { GithubIcon, LinkedinIcon } from "../ui/BrandIcons";

export function Contact() {
  const [sent, setSent] = useState(false);
  const [values, setValues] = useState({ name: "", email: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // No backend wired up yet — swap this for an API call, Formspree, or an email service.
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(
      "Portfolio inquiry from " + (values.name || "a visitor")
    )}&body=${encodeURIComponent(values.message)}`;
    setSent(true);
  };

  return (
    <section id="contact" className="section">
      <div className="wrap container-px">
        <SectionHeading
          eyebrow="Contact"
          title="Let's build something"
          description="Open to remote internships, freelance backend/AI work, and full-time roles from mid-2027. The fastest way to reach me is email."
        />

        <div className="grid md:grid-cols-[1fr_1.2fr] gap-12">
          <Reveal className="space-y-6">
            <a href={`mailto:${profile.email}`} className="flex items-center gap-3 text-ink group">
              <span className="w-10 h-10 rounded-full flex items-center justify-center card shrink-0">
                <Mail size={16} className="text-accent" />
              </span>
              <span className="group-hover:text-accent transition-colors">{profile.email}</span>
            </a>
            <a href={`tel:${profile.phone.replace(/\s/g, "")}`} className="flex items-center gap-3 text-ink group">
              <span className="w-10 h-10 rounded-full flex items-center justify-center card shrink-0">
                <Phone size={16} className="text-accent" />
              </span>
              <span className="group-hover:text-accent transition-colors">{profile.phone}</span>
            </a>
            <div className="flex items-center gap-3 text-ink">
              <span className="w-10 h-10 rounded-full flex items-center justify-center card shrink-0">
                <MapPin size={16} className="text-accent" />
              </span>
              <span>{profile.location}</span>
            </div>

            <div className="flex gap-3 pt-4">
              <a href={profile.github} target="_blank" rel="noreferrer" className="btn-ghost text-sm py-2 px-4">
                <GithubIcon size={15} /> GitHub
              </a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer" className="btn-ghost text-sm py-2 px-4">
                <LinkedinIcon size={15} /> LinkedIn <ArrowUpRight size={13} />
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <form onSubmit={handleSubmit} className="card p-6 md:p-8 space-y-5">
              <div>
                <label className="text-xs font-mono text-faint uppercase tracking-wider mb-2 block">Name</label>
                <input
                  required
                  value={values.name}
                  onChange={(e) => setValues((v) => ({ ...v, name: e.target.value }))}
                  className="w-full bg-transparent border rounded-lg px-4 py-2.5 text-sm text-ink outline-none focus:border-accent transition-colors"
                  style={{ borderColor: "var(--border)" }}
                  placeholder="Your name"
                />
              </div>
              <div>
                <label className="text-xs font-mono text-faint uppercase tracking-wider mb-2 block">Email</label>
                <input
                  required
                  type="email"
                  value={values.email}
                  onChange={(e) => setValues((v) => ({ ...v, email: e.target.value }))}
                  className="w-full bg-transparent border rounded-lg px-4 py-2.5 text-sm text-ink outline-none focus:border-accent transition-colors"
                  style={{ borderColor: "var(--border)" }}
                  placeholder="you@company.com"
                />
              </div>
              <div>
                <label className="text-xs font-mono text-faint uppercase tracking-wider mb-2 block">Message</label>
                <textarea
                  required
                  rows={4}
                  value={values.message}
                  onChange={(e) => setValues((v) => ({ ...v, message: e.target.value }))}
                  className="w-full bg-transparent border rounded-lg px-4 py-2.5 text-sm text-ink outline-none focus:border-accent transition-colors resize-none"
                  style={{ borderColor: "var(--border)" }}
                  placeholder="What are you looking to build?"
                />
              </div>
              <button type="submit" className="btn-primary w-full justify-center">
                {sent ? "Opening your email client…" : "Send message"}
              </button>
              <p className="text-xs text-faint text-center">
                This opens your email client for now — wire it to Formspree or a serverless function for a fully in-page send.
              </p>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
