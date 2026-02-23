import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Building2, User, Stethoscope, Mail, MessageSquare, Hospital } from "lucide-react";

const nodes = [
  { icon: Hospital, label: "Main Hospital", x: "50%", y: "20%" },
  { icon: Building2, label: "Branch 1", x: "20%", y: "45%" },
  { icon: Building2, label: "Branch 2", x: "80%", y: "45%" },
  { icon: Stethoscope, label: "Doctors", x: "15%", y: "75%" },
  { icon: User, label: "Patients", x: "45%", y: "80%" },
  { icon: MessageSquare, label: "SMS Gateway", x: "75%", y: "75%" },
  { icon: Mail, label: "Email Service", x: "90%", y: "55%" },
];

const connections = [
  [0, 1], [0, 2], [1, 3], [1, 4], [2, 5], [2, 6],
];

const IntegrationSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="py-24" ref={ref}>
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <span className="text-sm font-medium text-primary uppercase tracking-widest">Integrations</span>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold">
            Seamless Integrations{" "}
            <span className="gradient-text">Across Branches</span>
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.6 }}
          className="relative max-w-3xl mx-auto h-[400px] rounded-3xl glass-card p-6"
        >
          {/* SVG connections */}
          <svg className="absolute inset-0 w-full h-full" style={{ zIndex: 0 }}>
            {connections.map(([from, to], i) => {
              const f = nodes[from];
              const t = nodes[to];
              return (
                <motion.line
                  key={i}
                  x1={f.x} y1={f.y} x2={t.x} y2={t.y}
                  stroke="hsl(217 91% 60% / 0.3)"
                  strokeWidth="2"
                  strokeDasharray="6 4"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={inView ? { pathLength: 1, opacity: 1 } : {}}
                  transition={{ duration: 1, delay: 0.3 + i * 0.15 }}
                />
              );
            })}
          </svg>

          {/* Nodes */}
          {nodes.map((node, i) => (
            <motion.div
              key={node.label}
              initial={{ opacity: 0, scale: 0 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.4, delay: 0.2 + i * 0.1 }}
              className="absolute flex flex-col items-center gap-1.5 -translate-x-1/2 -translate-y-1/2"
              style={{ left: node.x, top: node.y, zIndex: 1 }}
            >
              <div className="h-12 w-12 rounded-xl bg-card border border-border shadow-lg flex items-center justify-center hover:glow-border transition-all cursor-default">
                <node.icon className="h-5 w-5 text-primary" />
              </div>
              <span className="text-xs font-medium text-muted-foreground whitespace-nowrap">{node.label}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default IntegrationSection;
