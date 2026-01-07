import { motion } from "framer-motion";
import { Github, Linkedin, Mail } from "lucide-react";

const team = [
  { name: "Alex Chen", role: "Team Captain", image: "bg-blue-500/20" },
  { name: "Sarah Miller", role: "Chief Engineer", image: "bg-purple-500/20" },
  { name: "James Wilson", role: "Software Lead", image: "bg-green-500/20" },
  { name: "Priya Patel", role: "Design Lead", image: "bg-yellow-500/20" },
];

export default function Team() {
  return (
    <section id="team" className="py-24 bg-zinc-950 border-y border-white/5">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-6">
            MEET THE <span className="text-primary">CREW</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            The minds behind the machines. Our diverse team brings together talent from aerospace, computer science, and mechanical engineering.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {team.map((member, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="group relative"
            >
              <div className="relative overflow-hidden aspect-[3/4] rounded-lg bg-zinc-900 border border-white/10">
                {/* Member Image Placeholder */}
                <div className={`absolute inset-0 ${member.image} opacity-50 group-hover:opacity-80 transition-opacity`} />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80" />
                
                {/* Hover Info */}
                <div className="absolute inset-0 flex flex-col justify-end p-6 translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  <h3 className="text-xl font-display font-bold text-white mb-1">{member.name}</h3>
                  <p className="text-primary text-sm font-mono mb-4">{member.role}</p>
                  
                  <div className="flex gap-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">
                    <a href="#" className="text-zinc-400 hover:text-white"><Linkedin className="w-5 h-5" /></a>
                    <a href="#" className="text-zinc-400 hover:text-white"><Github className="w-5 h-5" /></a>
                    <a href="#" className="text-zinc-400 hover:text-white"><Mail className="w-5 h-5" /></a>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        
        <div className="mt-16 text-center">
            <a href="#" className="inline-flex items-center gap-2 text-primary hover:text-white transition-colors border-b border-primary pb-1">
                View Full Alumni List &rarr;
            </a>
        </div>
      </div>
    </section>
  );
}
