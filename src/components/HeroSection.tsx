import { motion } from "framer-motion";
import { ArrowRight, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";
import heroDashboard from "@/assets/hero-dashboard.png";

const morphWords = ["Secure", "Reliable", "Fast", "Smart"];

const HeroSection = () => {
  const [wordIndex, setWordIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setWordIndex((i) => (i + 1) % morphWords.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden pt-20">
      {/* Retro grid background */}
      <div className="absolute inset-0 retro-grid opacity-40" />
      {/* Gradient orbs */}
      <div className="absolute top-20 left-10 w-96 h-96 rounded-full bg-primary/10 blur-3xl animate-float" />
      <div className="absolute bottom-20 right-10 w-80 h-80 rounded-full bg-accent/10 blur-3xl animate-float" style={{ animationDelay: "3s" }} />

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left content */}
          <div className="space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/5 px-4 py-1.5 text-sm font-medium text-primary"
            >
              <span className="h-2 w-2 rounded-full bg-primary animate-pulse" />
              Smart Healthcare Platform
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight tracking-tight"
            >
              Manage Appointments.{" "}
              <span className="gradient-text">Empower Doctors.</span>{" "}
              Delight Patients.
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex items-center gap-3 text-xl text-muted-foreground"
            >
              <span>Built to be</span>
              <span className="relative h-8 w-28 overflow-hidden">
                {morphWords.map((word, i) => (
                  <motion.span
                    key={word}
                    className="absolute inset-0 font-semibold gradient-text"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{
                      opacity: wordIndex === i ? 1 : 0,
                      y: wordIndex === i ? 0 : -20,
                    }}
                    transition={{ duration: 0.4 }}
                  >
                    {word}
                  </motion.span>
                ))}
              </span>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-lg text-muted-foreground max-w-lg"
            >
              The all-in-one appointment management solution for hospitals, doctors, and patients — with multi-branch support and OTP-secured access.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-wrap gap-4"
            >
              <Button size="lg" className="group glow-primary">
                Get Started
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
              <Button size="lg" variant="outline" className="group">
                <Play className="mr-2 h-4 w-4" />
                Book a Demo
              </Button>
            </motion.div>
          </div>

          {/* Right dashboard image */}
          <motion.div
            initial={{ opacity: 0, x: 50, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative hidden lg:block"
          >
            <div className="relative rounded-2xl overflow-hidden glow-border">
              <img
                src={heroDashboard}
                alt="MediSlot Dashboard showing appointment calendar and patient management"
                className="w-full rounded-2xl"
                loading="eager"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/20 to-transparent rounded-2xl" />
            </div>
            {/* Floating notification cards */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute -left-6 top-1/4 glass-card rounded-xl p-3 shadow-xl"
            >
              <div className="flex items-center gap-2 text-sm">
                <div className="h-8 w-8 rounded-full bg-accent/20 flex items-center justify-center">
                  <span className="text-accent text-xs font-bold">✓</span>
                </div>
                <div>
                  <p className="font-medium text-xs">Appointment Confirmed</p>
                  <p className="text-muted-foreground text-xs">Dr. Reddy – 10:30 AM</p>
                </div>
              </div>
            </motion.div>
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 5, repeat: Infinity }}
              className="absolute -right-4 bottom-1/4 glass-card rounded-xl p-3 shadow-xl"
            >
              <div className="flex items-center gap-2 text-sm">
                <div className="h-8 w-8 rounded-full bg-primary/20 flex items-center justify-center">
                  <span className="text-primary text-xs font-bold">+</span>
                </div>
                <div>
                  <p className="font-medium text-xs">New Patient Registered</p>
                  <p className="text-muted-foreground text-xs">Just now</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
