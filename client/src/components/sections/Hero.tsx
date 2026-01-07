import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ChevronDown } from "lucide-react";
import heroBg from "@assets/generated_images/futuristic_drone_with_orange_accents_in_dark_environment.png";

export default function Hero() {
  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent z-10" />
        <div className="absolute inset-0 bg-black/40 z-10" />
        <img 
          src={heroBg} 
          alt="Futuristic Drone" 
          className="w-full h-full object-cover scale-105 animate-slow-zoom"
        />
      </div>

      {/* Grid Pattern Overlay */}
      <div className="absolute inset-0 z-0 opacity-20 bg-grid-pattern pointer-events-none" />

      {/* Content */}
      <div className="container relative z-20 px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <div className="inline-block mb-4 px-4 py-1.5 border border-primary/30 rounded-full bg-primary/10 backdrop-blur-sm">
            <span className="text-primary font-mono text-sm tracking-widest uppercase">
              System Online // Ready for Takeoff
            </span>
          </div>
          
          <h1 className="text-5xl md:text-7xl lg:text-9xl font-display font-black text-white mb-6 tracking-tighter leading-none uppercase">
            Team <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-orange-400 to-white">Airnova</span>
          </h1>
          
          <p className="max-w-2xl mx-auto text-lg md:text-xl text-muted-foreground font-sans mb-10 leading-relaxed uppercase tracking-widest">
            Official Drone & Aviation Team
          </p>

          <div className="flex flex-col md:flex-row gap-4 justify-center items-center">
            <Button size="lg" className="bg-primary text-black hover:bg-primary/90 font-display text-lg px-8 h-14 rounded-none skew-x-[-10deg]">
              <span className="skew-x-[10deg]">EXPLORE PROJECTS</span>
            </Button>
            <Button size="lg" variant="outline" className="border-white/20 text-white hover:bg-white/10 font-display text-lg px-8 h-14 rounded-none skew-x-[-10deg]">
              <span className="skew-x-[10deg]">MEET THE TEAM</span>
            </Button>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 text-white/50 flex flex-col items-center gap-2"
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
      >
        <span className="text-xs uppercase tracking-[0.2em]">Scroll to Initialize</span>
        <ChevronDown className="w-6 h-6" />
      </motion.div>
    </section>
  );
}
