import { motion } from "framer-motion";
import { useState } from "react";
import { 
  Wind, 
  Cpu, 
  Zap, 
  DollarSign, 
  FileText, 
  Search, 
  Share2, 
  Box 
} from "lucide-react";
import { cn } from "@/lib/utils";

const subsystems = [
  {
    id: 1,
    title: "Structure & Aero",
    icon: Wind,
    description: "Designing lightweight, high-strength airframes and optimizing aerodynamic profiles for maximum efficiency and stability.",
    details: ["CFD Analysis", "Carbon Fiber Fabrication", "Wind Tunnel Testing"]
  },
  {
    id: 3, // User skipped 2
    title: "Control Systems",
    icon: Cpu,
    description: "Developing robust flight control algorithms and integrating sensors for precise autonomous navigation and stability.",
    details: ["PID Tuning", "Sensor Fusion", "Path Planning"]
  },
  {
    id: 4,
    title: "Propulsion",
    icon: Zap,
    description: "Selecting and optimizing motor-ESC-propeller combinations to maximize thrust-to-weight ratio and battery endurance.",
    details: ["Static Thrust Tests", "Battery Management", "Efficiency Mapping"]
  },
  {
    id: 5,
    title: "Finance & Sponsor",
    icon: DollarSign,
    description: "Managing team budget, securing corporate sponsorships, and handling procurement of high-end aerospace components.",
    details: ["Budget Tracking", "Corporate Relations", "Crowdfunding"]
  },
  {
    id: 6,
    title: "Documentation",
    icon: FileText,
    description: "Maintaining technical reports, design logs, and competition rulebook compliance for all flight operations.",
    details: ["Design Reports", "Flight Logs", "Compliance Checks"]
  },
  {
    id: 7,
    title: "R & D",
    icon: Search,
    description: "Exploring cutting-edge technologies like computer vision, swarm intelligence, and alternative energy sources.",
    details: ["AI Integration", "Experimental Design", "Future Tech Scopes"]
  },
  {
    id: 8,
    title: "Social Media & PR",
    icon: Share2,
    description: "Building the team's brand presence through professional content creation, event coverage, and public outreach.",
    details: ["Content Strategy", "Event Management", "Graphic Design"]
  }
];

export default function Subsystems() {
  const [activeTab, setActiveTab] = useState(subsystems[0].id);

  return (
    <section id="subsystems" className="py-24 bg-zinc-950 relative overflow-hidden">
      {/* Background Decorative Element */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-4">
            CORE <span className="text-primary">SUBSYSTEMS</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Our team is divided into specialized departments, each working in synergy to ensure mission success.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Navigation Tabs */}
          <div className="lg:col-span-4 flex flex-col gap-2">
            {subsystems.map((sub) => (
              <button
                key={sub.id}
                onClick={() => setActiveTab(sub.id)}
                className={cn(
                  "flex items-center gap-4 p-4 rounded-none border-l-2 transition-all duration-300 text-left group",
                  activeTab === sub.id
                    ? "bg-primary/10 border-primary text-white"
                    : "bg-transparent border-white/10 text-muted-foreground hover:bg-white/5 hover:text-white"
                )}
              >
                <sub.icon className={cn(
                  "w-5 h-5 transition-colors",
                  activeTab === sub.id ? "text-primary" : "text-muted-foreground group-hover:text-primary"
                )} />
                <span className="font-display font-bold uppercase tracking-wider text-sm">{sub.title}</span>
              </button>
            ))}
          </div>

          {/* Content Area */}
          <div className="lg:col-span-8 min-h-[400px]">
            {subsystems.map((sub) => (
              activeTab === sub.id && (
                <motion.div
                  key={sub.id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4 }}
                  className="bg-card/50 border border-white/10 p-8 md:p-12 relative overflow-hidden h-full"
                >
                  <div className="absolute top-0 right-0 p-8 opacity-5">
                    <sub.icon className="w-64 h-64 text-primary" />
                  </div>
                  
                  <div className="relative z-10">
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-6">
                      <sub.icon className="w-8 h-8 text-primary" />
                    </div>
                    
                    <h3 className="text-3xl font-display font-bold text-white mb-4 uppercase">{sub.title}</h3>
                    <p className="text-xl text-muted-foreground mb-8 max-w-xl leading-relaxed">
                      {sub.description}
                    </p>

                    <div className="space-y-4">
                      <h4 className="text-primary font-mono text-sm uppercase tracking-[0.2em] mb-4">Key Focus Areas</h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {sub.details.map((detail, idx) => (
                          <div key={idx} className="flex items-center gap-3 text-white/80">
                            <div className="w-1.5 h-1.5 bg-primary" />
                            <span className="font-sans text-sm tracking-wide">{detail}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              )
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
