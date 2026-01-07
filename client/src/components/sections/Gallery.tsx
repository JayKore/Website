import { motion } from "framer-motion";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { ZoomIn } from "lucide-react";

import img1 from "@assets/stock_images/drone_flying_in_sky_b689b032.jpg";
import img2 from "@assets/stock_images/engineers_working_on_cfd7aa75.jpg";
import img3 from "@assets/stock_images/futuristic_circuit_b_4e07f01a.jpg";
import img4 from "@assets/stock_images/fpv_drone_racing_neo_f0bfae83.jpg";

const images = [
  { src: img1, alt: "High Altitude Flight Test", category: "Field Testing" },
  { src: img2, alt: "Team Collaboration", category: "Lab Work" },
  { src: img3, alt: "Circuit Design", category: "R&D" },
  { src: img4, alt: "Neon Racing Course", category: "Competition" },
  { src: img1, alt: "Autonomous Navigation", category: "Field Testing" },
  { src: img2, alt: "Hardware Assembly", category: "Lab Work" },
];

export default function Gallery() {
  return (
    <section id="gallery" className="py-24 bg-background border-b border-white/5">
      <div className="container mx-auto px-4">
        <div className="flex flex-col items-center mb-16 text-center">
          <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-6">
            VISUAL <span className="text-primary">LOGS</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl">
            Capturing the moments where code meets the sky.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {images.map((image, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className={`relative group overflow-hidden rounded-lg aspect-square cursor-pointer ${index === 0 || index === 3 ? 'md:col-span-2' : ''}`}
            >
              <Dialog>
                <DialogTrigger asChild>
                  <div className="w-full h-full relative">
                    <img 
                      src={image.src} 
                      alt={image.alt} 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center p-4">
                      <ZoomIn className="text-primary w-8 h-8 mb-2" />
                      <h3 className="text-white font-display font-bold text-xl">{image.alt}</h3>
                      <span className="text-primary text-sm font-mono uppercase">{image.category}</span>
                    </div>
                  </div>
                </DialogTrigger>
                <DialogContent className="max-w-4xl bg-black/95 border-white/10 p-0 overflow-hidden">
                  <img src={image.src} alt={image.alt} className="w-full h-auto max-h-[80vh] object-contain" />
                </DialogContent>
              </Dialog>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
