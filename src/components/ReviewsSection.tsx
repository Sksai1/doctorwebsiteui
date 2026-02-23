import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Dr. Priya Sharma",
    role: "Cardiologist",
    text: "MediSlot transformed our appointment workflow. The schedule management is intuitive and saves me hours every week.",
    rating: 5,
  },
  {
    name: "Rajesh Kumar",
    role: "Hospital Administrator",
    text: "Managing 5 branches used to be a nightmare. Now everything is centralized and I have real-time visibility into all operations.",
    rating: 5,
  },
  {
    name: "Sunita Reddy",
    role: "Hospital Owner",
    text: "The ROI was immediate. Patient satisfaction improved by 40% and no-shows dropped dramatically with automated reminders.",
    rating: 5,
  },
  {
    name: "Dr. Venkat Rao",
    role: "Orthopedic Surgeon",
    text: "Finally a system that works for doctors. The calendar view is perfect and the OTP login gives me peace of mind.",
    rating: 5,
  },
  {
    name: "Lakshmi Devi",
    role: "Clinic Manager",
    text: "Billing and GST receipts are generated automatically. Our admin work has been cut in half since switching to MediSlot.",
    rating: 5,
  },
  {
    name: "Dr. Anil Prasad",
    role: "Pediatrician",
    text: "Parents love the easy booking experience. My practice has grown 30% since we started using MediSlot.",
    rating: 5,
  },
];

const ReviewCard = ({ t }: { t: typeof testimonials[0] }) => (
  <div className="glass-card rounded-2xl p-6 w-80 shrink-0 mx-3 hover:glow-border transition-all duration-300 hover:-translate-y-1">
    <div className="flex gap-1 mb-3">
      {Array.from({ length: t.rating }).map((_, i) => (
        <Star key={i} className="h-4 w-4 fill-primary text-primary" />
      ))}
    </div>
    <p className="text-sm text-muted-foreground leading-relaxed mb-4">"{t.text}"</p>
    <div className="flex items-center gap-3">
      <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
        <span className="text-primary font-semibold text-sm">{t.name[0]}{t.name.split(" ")[1]?.[0]}</span>
      </div>
      <div>
        <p className="font-medium text-sm">{t.name}</p>
        <p className="text-xs text-muted-foreground">{t.role}</p>
      </div>
    </div>
  </div>
);

const ReviewsSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="reviews" className="py-24 bg-muted/30 overflow-hidden" ref={ref}>
      <div className="container mx-auto px-6 mb-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center"
        >
          <span className="text-sm font-medium text-primary uppercase tracking-widest">Testimonials</span>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold">
            Trusted by{" "}
            <span className="gradient-text">Doctors & Hospitals</span>
          </h2>
        </motion.div>
      </div>

      {/* Marquee */}
      <div className="relative">
        <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-background to-transparent z-10" />
        <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-background to-transparent z-10" />
        <div className="flex animate-scroll-x">
          {[...testimonials, ...testimonials].map((t, i) => (
            <ReviewCard key={i} t={t} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ReviewsSection;
