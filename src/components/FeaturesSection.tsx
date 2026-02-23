import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import {
  ShieldCheck,
  Building,
  CalendarDays,
  ClipboardList,
  UserCheck,
  FileUp,
  Receipt,
} from "lucide-react";

const features = [
  { icon: ShieldCheck, title: "OTP Secure Login", desc: "Two-factor authentication with OTP for maximum security" },
  { icon: Building, title: "Multi-Branch Management", desc: "Manage multiple hospital branches from a single portal" },
  { icon: CalendarDays, title: "Doctor Schedule Calendar", desc: "Visual calendar for managing doctor availability and slots" },
  { icon: ClipboardList, title: "Appointment Tracking", desc: "Real-time tracking from booking to completion" },
  { icon: UserCheck, title: "Patient Listing", desc: "Comprehensive patient profiles and history management" },
  { icon: FileUp, title: "Prescription Upload", desc: "Digital prescriptions with secure cloud storage" },
  { icon: Receipt, title: "GST & Fee Receipts", desc: "Automated billing with GST-compliant receipt generation" },
];

const FeaturesSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="features" className="py-24 bg-muted/30" ref={ref}>
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <span className="text-sm font-medium text-primary uppercase tracking-widest">Features</span>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold">
            Everything You Need to{" "}
            <span className="gradient-text">Run Your Hospital</span>
          </h2>
          <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
            A comprehensive suite of tools designed for modern healthcare management.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="glass-card rounded-2xl p-6 hover:glow-border transition-all duration-300 group"
            >
              <div className="h-11 w-11 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                <f.icon className="h-5 w-5 text-primary" />
              </div>
              <h3 className="font-display font-semibold text-lg mb-2">{f.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
