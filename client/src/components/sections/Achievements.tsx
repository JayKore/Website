import { motion } from "framer-motion";
import { Trophy, Award, Star, TrendingUp, ChevronRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const achievements = [
  {
    title: "1st Place - National UAV Challenge 2025",
    description: "Secured top position in autonomous navigation and precision landing modules.",
    icon: Trophy,
    date: "March 2025",
    highlight: "Autonomous Mastery"
  },
  {
    title: "Best Design Award - AeroDesign 2024",
    description: "Recognized for the most innovative airframe structural integrity and lightweight design.",
    icon: Award,
    date: "October 2024",
    highlight: "Engineering Excellence"
  },
  {
    title: "Top 5 Global Finalist - Inter-Collegiate Flight",
    description: "Competed against 100+ international teams, demonstrating superior endurance and speed.",
    icon: Star,
    date: "June 2024",
    highlight: "Global Recognition"
  }
];

export default function Achievements() {
  return (
    <section id="achievements" className="py-24 bg-black relative">
      <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent pointer-events-none" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div>
            <span className="text-primary font-mono mb-2 block tracking-[0.3em]">HALL OF FAME</span>
            <h2 className="text-4xl md:text-6xl font-display font-bold text-white">
              MAJOR <span className="text-outline-white">MILESTONES</span>
            </h2>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground font-mono text-sm">
            <TrendingUp className="w-4 h-4 text-primary" />
            <span>CONTINUOUS GROWTH SINCE 2018</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {achievements.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="cursor-pointer group"
            >
              <Card className="bg-zinc-900/50 border-white/10 hover:border-primary/50 transition-all duration-500 h-full overflow-hidden">
                <CardContent className="p-8">
                  <div className="flex justify-between items-start mb-6">
                    <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary transition-colors duration-500">
                      <item.icon className="w-7 h-7 text-primary group-hover:text-black transition-colors" />
                    </div>
                    <span className="text-xs font-mono text-primary/60 uppercase tracking-widest">{item.date}</span>
                  </div>
                  
                  <h3 className="text-xl font-display font-bold text-white mb-3 group-hover:text-primary transition-colors">
                    {item.title}
                  </h3>
                  
                  <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                    {item.description}
                  </p>
                  
                  <div className="flex items-center justify-between mt-auto">
                    <span className="text-[10px] font-mono text-white/30 uppercase tracking-[0.2em]">
                      {item.highlight}
                    </span>
                    <div className="flex items-center gap-1 text-primary text-xs font-bold opacity-0 group-hover:opacity-100 transition-opacity translate-x-[-10px] group-hover:translate-x-0 transition-transform duration-300">
                      DETAILS <ChevronRight className="w-3 h-3" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
