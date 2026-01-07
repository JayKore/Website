import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { MapPin, Mail, Phone } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-background relative">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-6">
              INITIATE <span className="text-primary">CONTACT</span>
            </h2>
            <p className="text-muted-foreground text-lg mb-10">
              Interested in sponsoring us, joining the team, or just want to talk about drones? 
              We'd love to hear from you.
            </p>
            
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                  <MapPin className="text-primary w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-white font-bold mb-1">HQ Location</h4>
                  <p className="text-muted-foreground">
                    Engineering Building, Room 404<br />
                    123 Innovation Drive<br />
                    Tech City, CA 90210
                  </p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                  <Mail className="text-primary w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-white font-bold mb-1">Email Frequency</h4>
                  <p className="text-muted-foreground">contact@skyforge.edu</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                  <Phone className="text-primary w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-white font-bold mb-1">Comms Line</h4>
                  <p className="text-muted-foreground">+1 (555) 123-4567</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Card className="bg-zinc-900 border-white/10 p-2">
              <CardContent className="p-6">
                <form className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-zinc-400">Name</label>
                      <Input placeholder="John Doe" className="bg-black/50 border-white/10 focus-visible:ring-primary" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-zinc-400">Email</label>
                      <Input placeholder="john@example.com" className="bg-black/50 border-white/10 focus-visible:ring-primary" />
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-zinc-400">Subject</label>
                    <Input placeholder="Project Inquiry" className="bg-black/50 border-white/10 focus-visible:ring-primary" />
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-zinc-400">Message</label>
                    <Textarea placeholder="Transmission content..." className="min-h-[150px] bg-black/50 border-white/10 focus-visible:ring-primary" />
                  </div>
                  
                  <Button className="w-full bg-primary text-black hover:bg-primary/90 font-display font-bold tracking-wide py-6">
                    SEND TRANSMISSION
                  </Button>
                </form>
              </CardContent>
            </Card>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}
