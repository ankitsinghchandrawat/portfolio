import { Award } from "lucide-react";
import { SectionHeading } from "../ui/SectionHeading";
import { Reveal } from "../ui/Reveal";
import { certificates } from "../../data/content";
import awsImg from "../../assets/cert-aws.png";
import hackathonImg from "../../assets/cert-hackathon.png";

const images: Record<string, string> = {
  aws: awsImg,
  hackathon: hackathonImg,
};

export function Certificates() {
  return (
    <section id="certificates" className="section">
      <div className="wrap container-px">
        <SectionHeading
          eyebrow="Certificates"
          title="Continuous, documented learning"
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {certificates.map((cert, i) => (
            <Reveal key={cert.title} delay={(i % 3) * 0.07}>
              <div className="card overflow-hidden h-full flex flex-col">
                {images[cert.image] ? (
                  <div className="h-36 overflow-hidden border-b" style={{ borderColor: "var(--border)" }}>
                    <img src={images[cert.image]} alt={cert.title} className="w-full h-full object-cover" />
                  </div>
                ) : (
                  <div
                    className="h-36 flex items-center justify-center border-b"
                    style={{ borderColor: "var(--border)", background: "var(--bg-elevated)" }}
                  >
                    <Award size={30} className="text-accent" />
                  </div>
                )}
                <div className="p-5 flex-1 flex flex-col">
                  <h3 className="font-display font-semibold text-ink leading-snug mb-1.5">{cert.title}</h3>
                  <p className="text-sm text-signal">{cert.issuer}</p>
                  <p className="text-xs text-faint font-mono mt-auto pt-3">{cert.date}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
