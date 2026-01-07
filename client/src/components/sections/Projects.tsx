import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowUpRight } from "lucide-react";

import imgCircuit from "@assets/stock_images/futuristic_circuit_b_4e07f01a.jpg";
import imgDrone from "@assets/stock_images/fpv_drone_racing_neo_f0bfae83.jpg";
import imgSky from "@assets/stock_images/drone_flying_in_sky_b689b032.jpg";

const projects = [
  {
    title: "Icarus X1",
    category: "Autonomous Drone",
    year: "2025",
    description: "Long-range autonomous surveillance drone with AI-powered object detection.",
    image: imgDrone
  },
  {
    title: "Stratosphere",
    category: "Fixed Wing",
    year: "2024",
    description: "High-altitude solar-powered glider designed for atmospheric data collection.",
    image: imgSky
  },
  {
    title: "Swarm V2",
    category: "Research",
    year: "2024",
    description: "Coordinated flight algorithms for multi-drone search and rescue operations.",
    image: imgCircuit
  }
];

export default function Projects() {
  return (
    <section id="projects" className="py-24 bg-black relative">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div>
            <span className="text-primary font-mono mb-2 block">OUR PORTFOLIO</span>
            <h2 className="text-4xl md:text-6xl font-display font-bold text-white">
              RECENT <span className="text-outline-white">WORKS</span>
            </h2>
          </div>
          <Button variant="outline" className="text-white border-white/20 hover:bg-white/10 hidden md:flex">
            VIEW ALL PROJECTS
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
            >
              <Card className="bg-zinc-900/50 border-white/10 overflow-hidden group hover:border-primary/50 transition-all duration-500 h-[400px] flex flex-col">
                {/* Image Placeholder Area */}
                <div className="h-48 w-full relative overflow-hidden">
                  <div className="absolute inset-0 bg-primary/20 mix-blend-overlay z-10" />
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 group-hover:scale-110"
                  />
                  
                  <div className="absolute top-4 right-4 z-20">
                    <div className="w-10 h-10 rounded-full bg-black/50 backdrop-blur flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity transform translate-y-2 group-hover:translate-y-0">
                      <ArrowUpRight className="text-white w-5 h-5" />
                    </div>
                  </div>
                  <div className="absolute bottom-0 left-0 p-4 w-full bg-gradient-to-t from-black to-transparent z-20">
                    <Badge variant="secondary" className="bg-primary/20 text-primary border-primary/20 hover:bg-primary/30">
                      {project.year}
                    </Badge>
                  </div>
                </div>
                
                <CardContent className="p-6 flex-1 flex flex-col">
                  <div className="mb-2 text-sm text-muted-foreground uppercase tracking-wider">{project.category}</div>
                  <h3 className="text-2xl font-display font-bold text-white mb-4 group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-zinc-400 text-sm leading-relaxed mb-6 flex-1">
                    {project.description}
                  </p>
                  <div className="w-full h-px bg-white/10 group-hover:bg-primary/50 transition-colors" />
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
