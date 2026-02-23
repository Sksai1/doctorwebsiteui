import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ShieldCheck, Lock, Activity, FileSearch } from "lucide-react";

const points = [
  { icon: ShieldCheck, title: "Secure Authentication", desc: "OTP-based login ensures only authorized users access the system." },
  { icon: Lock, title: "Protected Schedule Slots", desc: "Doctor schedules are locked and managed with precision controls." },
  { icon: Activity, title: "Real-Time Tracking", desc: "Live appointment status updates from booking to completion." },
  { icon: FileSearch, title: "Audit Logging", desc: "Complete activity trail for compliance and accountability." },
];

const WhySection = () => {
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
          <span className="text-sm font-medium text-primary uppercase tracking-widest">Security</span>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold">
            Why Choose{" "}
            <span className="gradient-text">MediSlot?</span>
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {points.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="glass-card rounded-2xl p-6 hover:glow-border transition-all duration-300"
            >
              <div className="flex items-start gap-4">
                <div className="h-11 w-11 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                  <p.icon className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-display font-semibold text-lg mb-1">{p.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{p.desc}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhySection;
