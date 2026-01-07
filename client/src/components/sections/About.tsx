import { motion } from "framer-motion";
import { Target, Lightbulb, Trophy, Cpu } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const features = [
  {
    icon: Target,
    title: "Our Mission",
    description: "To foster a community of aerospace enthusiasts and engineers dedicated to pushing the boundaries of drone technology."
  },
  {
    icon: Lightbulb,
    title: "Our Vision",
    description: "To become a leading collegiate aviation team known for innovation, technical excellence, and competitive spirit."
  },
  {
    icon: Trophy,
    title: "Competition",
    description: "Participating in national and international UAV challenges, consistently ranking among the top teams."
  },
  {
    icon: Cpu,
    title: "Innovation",
    description: "Researching autonomous flight, swarm intelligence, and advanced aerodynamics for next-gen solutions."
  }
];

export default function About() {
  return (
    <section id="about" className="py-24 bg-background relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-primary/5 skew-x-12 blur-3xl" />
      <div className="absolute bottom-0 left-0 w-1/4 h-1/2 bg-blue-500/5 -skew-x-12 blur-3xl" />

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-4">
            WHO WE <span className="text-primary">ARE</span>
          </h2>
          <div className="w-24 h-1 bg-primary mx-auto mb-6" />
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            We are a multidisciplinary team of engineers, designers, and pilots passionate about the future of aviation.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="bg-card/50 border-white/10 backdrop-blur-sm h-full hover:border-primary/50 transition-colors group">
                <CardContent className="p-6 flex flex-col items-center text-center h-full">
                  <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                    <feature.icon className="w-8 h-8 text-primary group-hover:text-black transition-colors" />
                  </div>
                  <h3 className="text-xl font-display font-bold text-white mb-3">{feature.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Stats Section */}
        <div className="mt-24 grid grid-cols-2 md:grid-cols-4 gap-8 border-y border-white/10 py-12">
          {[
            { label: "Members", value: "50+" },
            { label: "Projects", value: "24" },
            { label: "Awards", value: "12" },
            { label: "Flight Hours", value: "500+" },
          ].map((stat, i) => (
            <div key={i} className="text-center">
              <div className="text-4xl md:text-5xl font-display font-bold text-white mb-2">{stat.value}</div>
              <div className="text-primary font-mono uppercase tracking-widest text-sm">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
