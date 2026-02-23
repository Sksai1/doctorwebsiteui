import { Activity } from "lucide-react";

const Footer = () => (
  <footer className="border-t border-border py-12 bg-muted/20">
    <div className="container mx-auto px-6">
      <div className="grid sm:grid-cols-4 gap-8">
        <div className="sm:col-span-1">
          <div className="flex items-center gap-2 mb-4">
            <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center">
              <Activity className="h-4 w-4 text-primary-foreground" />
            </div>
            <span className="font-display text-lg font-bold gradient-text">MediSlot</span>
          </div>
          <p className="text-sm text-muted-foreground">Smart Appointment Portal for modern healthcare management.</p>
        </div>
        {[
          { title: "Product", links: ["Features", "Pricing", "Integrations", "Changelog"] },
          { title: "Company", links: ["About", "Blog", "Careers", "Contact"] },
          { title: "Legal", links: ["Privacy", "Terms", "Security", "HIPAA"] },
        ].map((col) => (
          <div key={col.title}>
            <h4 className="font-semibold text-sm mb-4">{col.title}</h4>
            <ul className="space-y-2">
              {col.links.map((l) => (
                <li key={l}>
                  <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">{l}</a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="mt-12 pt-6 border-t border-border text-center text-sm text-muted-foreground">
        © {new Date().getFullYear()} MediSlot. All rights reserved.
      </div>
    </div>
  </footer>
);

export default Footer;
