import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { CheckCircle, UserPlus, CalendarClock, FileText } from "lucide-react";

const notifications = [
  { icon: CheckCircle, title: "Dr. Reddy – Appointment Confirmed", time: "Just now", color: "text-accent" },
  { icon: UserPlus, title: "New Patient Registered", time: "2 min ago", color: "text-primary" },
  { icon: CalendarClock, title: "Schedule Updated", time: "5 min ago", color: "text-primary" },
  { icon: FileText, title: "Prescription Uploaded", time: "10 min ago", color: "text-accent" },
];

const NotificationsShowcase = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="py-24 bg-muted/30" ref={ref}>
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-12"
        >
          <span className="text-sm font-medium text-primary uppercase tracking-widest">Live Updates</span>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold">
            Real-Time{" "}
            <span className="gradient-text">Notifications</span>
          </h2>
        </motion.div>

        <div className="max-w-md mx-auto space-y-4">
          {notifications.map((n, i) => (
            <motion.div
              key={n.title}
              initial={{ opacity: 0, x: -40 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.4, delay: i * 0.2 }}
              className="glass-card rounded-xl p-4 flex items-center gap-4 hover:glow-border transition-all duration-300"
            >
              <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                <n.icon className={`h-5 w-5 ${n.color}`} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-medium text-sm truncate">{n.title}</p>
                <p className="text-xs text-muted-foreground">{n.time}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default NotificationsShowcase;
