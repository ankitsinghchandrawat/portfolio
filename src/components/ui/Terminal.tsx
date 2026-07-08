import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const COMMAND = "deploy --engineer ankit --stack python,django,ai";

const RESPONSE_LINES = [
  { text: "resolving stack...", color: "var(--text-faint)" },
  { text: "  python 3.12 · django 5.2 · drf", color: "var(--text-muted)" },
  { text: "  langchain · gemini · ollama fallback", color: "var(--text-muted)" },
  { text: "provisioning agent layer...", color: "var(--text-faint)" },
  { text: "running security checks...", color: "var(--text-faint)" },
  { text: "  sha-256 auth ✓  csrf ✓  cors ✓", color: "var(--signal)" },
  { text: "status: production-ready", color: "var(--accent)" },
];

export function Terminal() {
  const [typed, setTyped] = useState("");
  const [showResponse, setShowResponse] = useState(false);
  const [visibleLines, setVisibleLines] = useState(0);

  useEffect(() => {
    let i = 0;
    const typing = setInterval(() => {
      i++;
      setTyped(COMMAND.slice(0, i));
      if (i >= COMMAND.length) {
        clearInterval(typing);
        setTimeout(() => setShowResponse(true), 350);
      }
    }, 45);
    return () => clearInterval(typing);
  }, []);

  useEffect(() => {
    if (!showResponse) return;
    let n = 0;
    const reveal = setInterval(() => {
      n++;
      setVisibleLines(n);
      if (n >= RESPONSE_LINES.length) clearInterval(reveal);
    }, 220);
    return () => clearInterval(reveal);
  }, [showResponse]);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
      className="card w-full max-w-[560px] overflow-hidden shadow-2xl"
      style={{ boxShadow: "0 30px 80px -30px rgba(0,0,0,0.5)" }}
    >
      <div
        className="flex items-center gap-2 px-4 py-3 border-b"
        style={{ borderColor: "var(--border)", background: "var(--bg-elevated)" }}
      >
        <span className="w-3 h-3 rounded-full" style={{ background: "#ef5b5b" }} />
        <span className="w-3 h-3 rounded-full" style={{ background: "#f5a623" }} />
        <span className="w-3 h-3 rounded-full" style={{ background: "#4fd1c5" }} />
        <span className="ml-3 text-xs font-mono text-faint">ankit@portfolio: ~</span>
      </div>
      <div className="p-5 font-mono text-[13px] md:text-sm leading-relaxed min-h-[220px]">
        <div className="flex flex-wrap gap-x-1">
          <span className="text-signal">$</span>
          <span className="text-ink">{typed}</span>
          {!showResponse && <span className="animate-pulse text-ink">▍</span>}
        </div>
        <div className="mt-3 space-y-1">
          {RESPONSE_LINES.slice(0, visibleLines).map((line, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -6 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3 }}
              style={{ color: line.color }}
            >
              {line.text}
            </motion.div>
          ))}
          {showResponse && visibleLines >= RESPONSE_LINES.length && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="pt-2 flex items-center gap-1"
            >
              <span className="text-signal">$</span>
              <span className="animate-pulse text-ink">▍</span>
            </motion.div>
          )}
        </div>
      </div>
    </motion.div>
  );
}
