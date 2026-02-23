const phrases = [
  "Smart Healthcare Management",
  "Secure OTP Login",
  "Multi-Branch Support",
  "Real-Time Dashboard",
  "Doctor Schedule Calendar",
  "Patient Management",
];

const ScrollBanner = () => (
  <div className="py-6 bg-primary overflow-hidden">
    <div className="flex animate-scroll-x whitespace-nowrap">
      {[...phrases, ...phrases, ...phrases].map((p, i) => (
        <span key={i} className="mx-8 text-primary-foreground font-display font-semibold text-lg flex items-center gap-4">
          {p}
          <span className="text-primary-foreground/40">•</span>
        </span>
      ))}
    </div>
  </div>
);

export default ScrollBanner;
